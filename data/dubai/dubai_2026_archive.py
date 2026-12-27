"""Archive the Dubai Land Department's 2026 property transactions.

Install with pip install apify-client==2.5.0.
Preview offline with --plan. For an export, set APIFY_TOKEN in your environment.
Use the free ESTIMATE to set a separate limit for each end date or a fixed cap.
Match --group to your quote. The default includes sales, mortgages and gifts.
Keep one selection per month in each folder. A broader export may contain rows already purchased.

    python dubai_2026_archive.py --max-usd-per-month 50 --from-month 10 --through 2026-10-31 --plan
    python dubai_2026_archive.py --max-usd-per-month 50 --from-month 10 --through 2026-10-31
    python dubai_2026_archive.py --max-usd-per-month 50 --sales
    python dubai_2026_archive.py --max-usd-per-month 50 --from-month 12 --through 2026-12-31 --plan
    python dubai_2026_archive.py --plan --from-month 10 --through 2026-11-30 --max-usd-total 80.00 --month-caps 2026-10-31=39.50 2026-11-30=40.50

Use --collect to recover existing downloads without buying another month.
Keep dld-2026/manifest.json with the files. Check uncertain starts before attaching a run ID.
"""
import argparse
import calendar
import datetime as dt
import filecmp
import hashlib
import json
import os
import pathlib
import re
from decimal import Decimal, InvalidOperation

ACTOR = "data_daemon/dubai-property-transactions"
ACTOR_ID = "fSoMCyHMdU0YHp4kk"
YEAR = 2026
OUT = pathlib.Path("dld-2026")
TIMEOUT_SECS = 3600
LAST_DAY_NOTICE = " Transactions registered on 31 December 2026 after that read are not in it."
TERMINAL_STATUSES = {"SUCCEEDED", "FAILED", "TIMED-OUT", "ABORTED"}
FILTERS = {
    "all": {},
    "sales": {"transactionGroup": "sales"},
    "mortgages": {"transactionGroup": "mortgages"},
    "gifts": {"transactionGroup": "gifts"},
    "offplan": {"transactionGroup": "sales", "offPlan": "offplan"},
    "ready": {"transactionGroup": "sales", "offPlan": "ready"},
}
LABELS = {"sales": "Sales", "mortgages": "Mortgage", "gifts": "Gifts"}


class ArchiveError(RuntimeError):
    pass


def utc_today():
    return dt.datetime.now(dt.timezone.utc).date()


def months(through, from_month=1):
    if through.year != YEAR or not 1 <= from_month <= through.month:
        raise ArchiveError("Choose a 2026 end date and a start month no later than that date.")
    for month in range(from_month, through.month + 1):
        first = dt.date(YEAR, month, 1)
        last = dt.date(YEAR, month, calendar.monthrange(YEAR, month)[1])
        yield first, min(last, through)


def lock_manifest(lock_file):
    try:
        if os.name == "nt":
            import msvcrt

            msvcrt.locking(lock_file.fileno(), msvcrt.LK_NBLCK, 1)
        else:
            import fcntl

            fcntl.flock(lock_file.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
    except OSError as error:
        raise ArchiveError(f"Cannot lock {lock_file.name}. Check for another archive writer.") from error


def sync_file(stream):
    stream.flush()
    os.fsync(stream.fileno())


def save_manifest(path, manifest):
    temporary_path = path.with_suffix(".json.tmp")
    with temporary_path.open("w", encoding="utf-8") as stream:
        json.dump(manifest, stream, indent=2)
        stream.write("\n")
        sync_file(stream)
    temporary_path.replace(path)


def uncertain_start(key):
    return ArchiveError(
        f"{key}: a start may already have reached Apify. In the Actor's Runs tab, "
        "match the start time, input and limit in manifest.json. If confirmed, run "
        f"python dubai_2026_archive.py --collect --attach {key} RUN_ID with that run ID. "
        "Keep all receipts until the order is resolved."
    )


def incomplete_run(run, recorded_cap):
    message = (run.get("statusMessage") or "").lower()
    if run["status"] != "SUCCEEDED" or not message:
        return True
    if any(word in message for word in (
        "stopped early", "capped", "incomplete", "charge limit", "chargelimit", "spending cap",
        "maximum cost", "usage limit", "updated this date range", "input notes:",
    )):
        return True
    effective_cap = (run.get("options") or {}).get("maxTotalChargeUsd")
    if effective_cap is None:
        effective_cap = recorded_cap
    usage = run.get("usageTotalUsd")
    return (
        effective_cap is not None
        and usage is not None
        and Decimal(str(usage)) >= Decimal(str(effective_cap))
    )


def fingerprint(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def check_run(client, run, run_id, requested):
    """Check the recorded order, especially a run ID added by hand after a lost response."""
    if run.get("id") != run_id or run.get("actId") != ACTOR_ID:
        raise ArchiveError(f"Run {run_id} does not match the Dubai Actor. Check manifest.json.")
    record = client.key_value_store(run["defaultKeyValueStoreId"]).get_record("INPUT")
    data = (record or {}).get("value")
    defaults = {
        "transactionGroup": "all", "dateFilter": "transactionDate", "onlyNew": False,
        "estimateOnly": False, "offPlan": "all", "freehold": "all", "usage": "all",
        "propertyType": "all", "includeArabic": False,
    }
    expected = {**defaults, **requested}
    if (not isinstance(data, dict) or data.get("areaId") or data.get("areas")
            or any(data.get(k, defaults.get(k)) != v for k, v in expected.items())):
        raise ArchiveError(f"Run {run_id} has missing or different input. Verify dates and filters.")


def confirmed_rows(run, data, requested, rows):
    message = (run.get("statusMessage") or "").strip()
    if message.endswith(LAST_DAY_NOTICE):
        # This identifies the supplied snapshot. Its final day was still open when read.
        message = message[:-len(LAST_DAY_NOTICE)]
        if (requested.get("fromDate") != "2026-12-01" or requested.get("toDate") != "2026-12-31"
                or requested.get("maxItems") != 0 or not re.search(
                    r" Dates before 2027 come from our copy of the official register, read "
                    r"(?:on |between \d{1,2} [A-Za-z]+ 2026 and )31 December 2026\.\Z", message)):
            return False
    match = re.fullmatch(
        r"Saved ([\d,]+) transactions for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})\."
        # Sentences about the year that a complete run can add. Any other addition (a cap, an early stop) means a partial file.
        r"(?: Dates before \d{4} come from our copy of the official register, read [^.]*\.)?"
        r"(?: The DLD gateway serves the current calendar year only: [^.]*\."
        r"(?: To get the rows of 31 December, run once more shortly before that time\.)?)?",
        message,
    )
    charged = (run.get("chargedEventCounts") or {}).get("transaction")
    return (
        match is not None and rows > 0
        and match.groups()[1:] == (requested["fromDate"], requested["toDate"])
        and rows == int(match[1].replace(",", "")) == data.get("itemCount")
        and data.get("actRunId") == run["id"] and data.get("id") == run["defaultDatasetId"]
        and (charged is None or charged == rows)
        and not any((run.get("stats") or {}).get(field) for field in (
            "migrationCount", "rebootCount", "restartCount", "resurrectCount"
        ))
    )


def completion_evidence(run, requested, recorded_cap, rows):
    """Recognize the older Actor's exact last-event message. Preserve the original receipt."""
    message = run.get("statusMessage") or ""
    if ("Dates before 2027 come from our copy of the official register," not in message
            or requested.get("maxItems") != 0 or not recorded_cap
            or run.get("chargedEventCounts") != {"transaction": rows}):
        return run
    end = re.search(
        r" Stopped early: the run reached its maximum charge limit\. "
        r"At its first count the range held at most ([\d,]+) transactions, this run saved ([\d,]+)\. "
        r"That is every row this job asked for: the stop came on the last of them\.\Z", message)
    if not end or end[2] != f"{rows:,}" or int(end[1].replace(",", "")) < rows:
        return run
    cap = (run.get("options") or {}).get("maxTotalChargeUsd")
    if cap is None or Decimal(str(cap)) != Decimal(str(recorded_cap)):
        return run
    # The usual checks for dates, terminal state, dataset identity, row counts and restarts still apply.
    return {**run, "statusMessage":message[:end.start()]}


def download_month(client, run, input_data, final_path, recorded_cap):
    temporary_path = final_path.with_suffix(".jsonl.tmp")
    partial_path = final_path.with_suffix(".partial.jsonl")
    rows = 0
    valid = True
    dataset = client.dataset(run["defaultDatasetId"])
    label = LABELS.get(input_data.get("transactionGroup"))
    stage = input_data.get("offPlan")
    try:
        with temporary_path.open("w", encoding="utf-8") as stream:
            for item in dataset.iterate_items():
                stream.write(json.dumps(item, ensure_ascii=False) + "\n")
                rows += 1
                date = str(item.get("transactionDate"))
                try:
                    valid &= dt.date.fromisoformat(date).isoformat() == date
                except ValueError:
                    valid = False
                valid &= input_data["fromDate"] <= date <= input_data["toDate"]
                if label:
                    valid &= item.get("group") == label
                if stage:
                    valid &= item.get("offPlan") is (stage == "offplan")
            sync_file(stream)

        evidence = completion_evidence(run, input_data, recorded_cap, rows)
        complete = (valid and not incomplete_run(evidence, recorded_cap)
                    and confirmed_rows(evidence, dataset.get() or {}, input_data, rows))
        snapshot = None
        if not complete:
            # Never replace an earlier readable prefix with a shorter or different response.
            if rows:
                checksum = fingerprint(temporary_path)
                if partial_path.is_symlink():
                    raise ArchiveError("Use a regular file for the partial download.")
                if partial_path.exists() and fingerprint(partial_path) != checksum:
                    copies = final_path.parent / "partial"
                    if copies.is_symlink():
                        raise ArchiveError("Use a regular directory for partial downloads.")
                    copies.mkdir(exist_ok=True)
                    partial_path = copies / f"{final_path.stem}-{checksum[:16]}.partial.jsonl"
                if partial_path.is_symlink():
                    raise ArchiveError("Use a regular file for the partial download.")
                if partial_path.exists():
                    if fingerprint(partial_path) != checksum:
                        raise ArchiveError("An earlier partial file differs. Keep it and inspect the run.")
                elif os.name == "nt":
                    temporary_path.rename(partial_path)
                else:
                    os.link(temporary_path, partial_path)
                snapshot = (partial_path.relative_to(final_path.parent).as_posix(), checksum)
        elif not final_path.exists():
            temporary_path.replace(final_path)
        elif not filecmp.cmp(temporary_path, final_path, shallow=False):
            raise ArchiveError(
                f"{final_path} already exists and differs from the run dataset. "
                "Check the existing file and the recorded run before moving either file."
            )
        return rows, complete, snapshot
    finally:
        temporary_path.unlink(missing_ok=True)


def limits(windows, fixed, dated, total):
    """Resolve and check the whole plan before opening a client or placing an order."""
    def dollars(value):
        if not re.fullmatch(r"[0-9]{1,9}(?:\.[0-9]{1,2})?", str(value)) or Decimal(str(value)) <= 0:
            raise ArchiveError("Use positive USD amounts with at most two decimal places.")
        return Decimal(str(value))

    if dated is not None:
        if fixed is not None or total is None or len(dated) != len(windows):
            raise ArchiveError("Use one cap per end date and --max-usd-total, with no fixed monthly cap.")
        caps = []
        for (_, end), spec in zip(windows, dated):
            day, separator, value = spec.partition("=")
            if not separator or day != end.isoformat():
                raise ArchiveError(f"Expected {end}=USD. Check the order, dates and final day in the quote.")
            caps.append(dollars(value))
    else:
        if fixed is None or not Decimal(str(fixed)).is_finite() or Decimal(str(fixed)) <= 0:
            raise ArchiveError("Set a positive monthly limit.")
        caps = [fixed] * len(windows)
    # Include every selected month, even on a restart. Existing orders retain
    # their original caps and are never started again by this calculation.
    if total is not None and sum(Decimal(str(cap)) for cap in caps) > dollars(total):
        raise ArchiveError("The combined monthly limits exceed --max-usd-total. No new run started.")
    return caps


def original_cap(entry):
    try:
        cap = Decimal(str(entry.get("maxTotalChargeUsd")))
    except InvalidOperation:
        cap = None
    if cap is None or not cap.is_finite() or cap <= 0:
        raise ArchiveError("The original monthly limit is missing or invalid. Use --collect and check the run.")
    return cap


def recover(client, manifest_path, manifest, key, run_input, final_path):
    entry = manifest[key]
    run_id = entry.get("runId")
    if "input" not in entry:
        entry["input"] = run_input
        save_manifest(manifest_path, manifest)
    run = client.run(run_id).wait_for_finish(wait_secs=TIMEOUT_SECS)
    if not run or run.get("status") not in TERMINAL_STATUSES or not run.get("defaultDatasetId"):
        raise ArchiveError(
            f"{key}: run {run_id} has no downloadable terminal result yet. "
            "Check its status and dataset in Apify, then rerun this command."
        )

    check_run(client, run, run_id, run_input)
    rows, complete, snapshot = download_month(client, run, run_input, final_path, entry.get("maxTotalChargeUsd"))
    message = run.get("statusMessage") or ""
    entry.update(rows=rows, complete=complete, status=run["status"], message=message)
    if snapshot:
        name, checksum = snapshot
        entry.setdefault("partials", {})[name] = {"rows": rows, "sha256": checksum}
    if complete:
        entry["sha256"] = fingerprint(final_path)
        if LAST_DAY_NOTICE in message:
            entry["lastDayOpen"] = True
    entry.pop("pendingStart", None)
    save_manifest(manifest_path, manifest)
    result = "complete" if complete else f"partial, see the status message of run {run_id}"
    if snapshot:
        result += f". For inspection only: {snapshot[0]}"
    elif not complete:
        result += ". No new file. Earlier partial downloads are unchanged."
    if complete and entry.get("lastDayOpen"):
        result = "verified snapshot, final day still open"
    print(f"{key}: {rows:,} rows, {result} | {message if entry.get('lastDayOpen') else message[:160]}")
    if not complete:
        raise ArchiveError(
            f"{key}: check run {run_id} and the dataset count. No later month was ordered. "
            "Use --collect to retry the download without a new order."
        )


def recorded_input(key):
    match = re.fullmatch(r"(2026-\d\d-01)_(2026-\d\d-\d\d)(?:_([a-z]+))?", key)
    if not match:
        raise ArchiveError("Unexpected month key. Use the original manifest.")
    first, last, selection = match.groups()
    if selection is not None and (selection == "all" or selection not in FILTERS):
        raise ArchiveError("Unexpected receipt filter. Check the original manifest.")
    try:
        start, end = dt.date.fromisoformat(first), dt.date.fromisoformat(last)
    except ValueError:
        raise ArchiveError("Invalid date in the original manifest.") from None
    if start.month != end.month:
        raise ArchiveError("A receipt must cover a single month.")
    return {"fromDate":first, "toDate":last, "maxItems":0, **FILTERS[selection or "all"]}


def collect(client, out, attach=None):
    """Download recorded orders only. This path never calls actor().start()."""
    path = out / "manifest.json"
    if not path.is_file():
        raise ArchiveError("No saved manifest. Run --collect from the original directory.")
    with (out / "manifest.lock").open("a+b") as lock_file:
        lock_manifest(lock_file)
        manifest = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(manifest, dict) or not manifest:
            raise ArchiveError("No recorded orders found.")
        if attach and (attach[0] not in manifest or not re.fullmatch("[A-Za-z0-9]{17}", attach[1])):
            raise ArchiveError("Use the exact pending month key and the Apify run ID.")
        orders = []
        for key, entry in manifest.items():
            body = recorded_input(key)
            if not isinstance(entry, dict) or entry.get("input", body) != body:
                raise ArchiveError(f"{key}: dates or filters differ from the saved input.")
            final = out / f"{key}.jsonl"
            if attach and key == attach[0]:
                if not entry.get("pendingStart") or entry.get("runId") or entry.get("input") != body:
                    raise ArchiveError(f"{key}: no pending start to attach.")
            elif not entry.get("runId"):
                raise uncertain_start(key)
            if entry.get("complete") and final.is_file() and entry.get("sha256"):
                if fingerprint(final) != entry["sha256"]:
                    raise ArchiveError(f"{key}: saved file changed. Back up the file and move it aside first.")
                if entry.get("lastDayOpen"):
                    print(entry["message"])
                continue
            orders.append((key, body, final))
        if attach:
            key, run_id = attach
            entry = manifest[key]
            run = client.run(run_id).get()
            if not run:
                raise ArchiveError("Check the run ID in Apify.")
            check_run(client, run, run_id, entry["input"])
            if original_cap(entry) != original_cap(run.get("options") or {}):
                raise ArchiveError("The run and original spending limits differ.")
            entry["runId"] = run_id
            entry.pop("pendingStart", None)
            save_manifest(path, manifest)
        for key, body, final in orders:
            recover(client, path, manifest, key, body, final)
        print(f"Checked {len(manifest)} recorded month(s). No new order submitted.")


def archive(client, out, through, sales, max_usd_per_month, from_month=1, *,
            month_caps=None, max_usd_total=None, group=None):
    if group is not None and (sales or group not in FILTERS):
        raise ArchiveError("Choose one transaction group for this order.")
    selection = "sales" if sales else group or "all"
    windows = list(months(through, from_month))
    caps = limits(windows, max_usd_per_month, month_caps, max_usd_total)
    out.mkdir(exist_ok=True)
    manifest_path = out / "manifest.json"
    with (out / "manifest.lock").open("a+b") as lock_file:
        # Closing the handle releases the lock even if the process exits unexpectedly.
        lock_manifest(lock_file)
        manifest = (
            json.loads(manifest_path.read_text(encoding="utf-8"))
            if manifest_path.exists() else {}
        )
        for key, entry in manifest.items():
            if entry.get("pendingStart") and not entry.get("runId"):
                raise uncertain_start(key)

        # Check the whole request before ordering the first missing month.
        orders = []
        for (first, last), cap in zip(windows, caps):
            suffix = "" if selection == "all" else "_" + selection
            key = f"{first}_{last}{suffix}"
            final_path = out / f"{key}.jsonl"
            entry = manifest.get(key)
            run_input = recorded_input(key)
            if entry is None:
                if last > utc_today():
                    raise ArchiveError(f"{key}: new orders require dates through today (UTC).")
                for previous_key in manifest:
                    if previous_key.startswith(f"{first}_"):
                        raise ArchiveError(
                            f"{key}: {previous_key} already has a manifest entry for this month. "
                            "Recover it with its original dates and filters to avoid paying twice."
                        )
                if any(out.glob(f"{first}_*.jsonl")):
                    raise ArchiveError(
                        f"{key}: a local file already exists without a manifest entry. "
                        "Find the original run and restore its entry before rerunning."
                    )
            elif not entry.get("runId"):
                raise uncertain_start(key)
            elif entry.get("input", run_input) != run_input:
                raise ArchiveError(f"{key}: the manifest input differs from this request.")
            elif entry.get("complete") and final_path.is_file() and entry.get("sha256"):
                if fingerprint(final_path) != entry["sha256"]:
                    raise ArchiveError(
                        f"{key}: saved file changed. Keep a backup outside this folder, then move the "
                        "damaged file aside and rerun to recover the same dataset."
                    )
            orders.append((key, run_input, final_path, cap, entry))

        # A smaller cap typed on a retry cannot reduce an existing authorization.
        if max_usd_total is not None and any(entry is None for *_, entry in orders):
            authorized = sum(original_cap(entry) if entry is not None else Decimal(str(cap))
                             for _, _, _, cap, entry in orders)
            if authorized > Decimal(str(max_usd_total)):
                raise ArchiveError("The original limits plus new months exceed --max-usd-total. Use --collect first.")

        # Resolve recorded orders first. A failed recovery must not trigger a new purchase.
        for key, run_input, final_path, cap, entry in sorted(orders, key=lambda order: order[-1] is None):
            if entry and entry.get("complete") and final_path.is_file() and entry.get("sha256"):
                print(f"{key}: already saved, {entry['rows']:,} rows")
                if entry.get("lastDayOpen"):
                    print(entry["message"])
                continue

            if entry is None:
                entry = {
                    "complete": False,
                    "pendingStart": True,
                    "startRequestedAt": dt.datetime.now(dt.timezone.utc).isoformat(),
                    "input": run_input,
                    "maxTotalChargeUsd": str(cap),
                }
                manifest[key] = entry
                save_manifest(manifest_path, manifest)
                try:
                    started = client.actor(ACTOR).start(
                        run_input=run_input,
                        max_total_charge_usd=cap,
                        timeout_secs=TIMEOUT_SECS,
                        wait_for_finish=0,
                    )
                except Exception:
                    raise uncertain_start(key) from None
                if not started or not started.get("id"):
                    raise uncertain_start(key)
                entry["runId"] = started["id"]
                entry.pop("pendingStart")
                save_manifest(manifest_path, manifest)

            recover(client, manifest_path, manifest, key, run_input, final_path)

        done = [manifest[key] for key, *_ in orders if manifest[key].get("complete")]
        if any(entry.get("lastDayOpen") for entry in done):
            print(f"{len(done)} verified file(s) under {out}/. December covers the stored snapshot only.")
        else:
            print(f"{sum(entry['rows'] for entry in done):,} rows in {len(done)} complete month file(s) under {out}/")


def positive_cap(value):
    try:
        cap = Decimal(value)
    except InvalidOperation:
        raise argparse.ArgumentTypeError("use a positive USD amount") from None
    if not cap.is_finite() or cap <= 0:
        raise argparse.ArgumentTypeError("use a positive USD amount")
    return cap


def main():
    today = utc_today()
    last_month_end = min(dt.date(YEAR, 12, 31), today.replace(day=1) - dt.timedelta(days=1))
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--through", type=dt.date.fromisoformat)
    parser.add_argument("--from-month", type=int, help="first month of 2026 to include (1–12)")
    parser.add_argument("--plan", action="store_true", help="show dates and spending limits offline, then exit")
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument("--sales", action="store_true", help="same as --group sales")
    selection.add_argument("--group", choices=tuple(FILTERS), help="match your quote, default all groups")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument(
        "--max-usd-per-month",
        type=positive_cap,
        help="maximum USD in event charges for each new month run",
    )
    mode.add_argument("--month-caps", nargs="+", metavar="YYYY-MM-DD=USD",
                      help="one limit per monthly end date, in order. Requires --max-usd-total")
    parser.add_argument("--max-usd-total", help="upper bound on the sum of selected event limits, in USD")
    mode.add_argument("--collect", action="store_true", help="download recorded runs only, without submitting any order")
    parser.add_argument("--attach", nargs=2, metavar=("PENDING_KEY", "RUN_ID"),
                        help="use with --collect when the initial submission response was lost")
    args = parser.parse_args()
    if args.attach and not args.collect:
        parser.error("--attach requires --collect")
    if args.collect:
        if args.through is not None or args.from_month is not None or args.plan or args.sales or args.group is not None or args.max_usd_total is not None:
            parser.error("--collect uses only the original dates, filters and limits")
    else:
        args.through = args.through or last_month_end
        args.from_month = 1 if args.from_month is None else args.from_month
        try:
            windows = list(months(args.through, args.from_month))
            caps = limits(windows, args.max_usd_per_month, args.month_caps, args.max_usd_total)
        except ArchiveError as error:
            parser.error(str(error))
    if args.through == dt.date(2026, 12, 31):
        print("Check the last read in your quote. Registrations after the 31 December snapshot can be missing.")
    if args.plan:
        group = "sales" if args.sales else args.group or "all"
        for (first, last), cap in zip(windows, caps):
            print(first, last, "all groups" if group == "all" else group, "cap USD", cap)
        print("If every month needs a new run, combined caps in USD:", sum(caps))
        return

    if not os.environ.get("APIFY_TOKEN"):
        parser.error("Set APIFY_TOKEN in the environment.")
    try:
        from apify_client import ApifyClient
        # A transport retry of the POST could create another paid run before an ID is recorded.
        client = ApifyClient(os.environ["APIFY_TOKEN"], max_retries=0)
        if args.collect:
            collect(client, OUT, args.attach)
        else:
            archive(client, OUT, args.through, args.sales, args.max_usd_per_month, args.from_month,
                    month_caps=args.month_caps, max_usd_total=args.max_usd_total, group=args.group)
    except ArchiveError as error:
        parser.exit(1, f"{error}\n")
    except Exception:
        parser.exit(1, "Stopped. Check the client, manifest and Apify Console. Keep all files and use --collect first.\n")


if __name__ == "__main__":
    main()
