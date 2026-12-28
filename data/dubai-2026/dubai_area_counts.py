"""Compare monthly volumes across Daemon Data's Dubai tables. Python 3.10+, standard library.
Run python dubai_area_counts.py DIRECTORY OUTPUT.csv on downloaded CSVs. No network or API calls.
A blank is missing or below the publication threshold. Counts are for published groups only.
The tables cover different property types and periods. Do not divide these counts or average their medians.
Data attribution: Daemon Data, from Dubai Land Department open data, CC BY 4.0.
https://datadmon.github.io/data/dubai-2026/README.md
"""
from __future__ import annotations

import argparse
import csv
import io
import re
from collections import defaultdict
from pathlib import Path

LINKS = "dubai-area-names-sales-and-rents.csv"
SALES = "dubai-sales-2026-by-area-month.csv"
RENTS = "dubai-rents-2026-by-area-size-month.csv"
COLUMNS = ["month", "coverage", "rent_area", "sales_labels", "sales", "rent_contracts",
           "sale_groups", "rent_groups", "distinct_sale_names"]


def norm(text):
    return " ".join(text.upper().split())


def required(row, name):
    value = row.get(name)
    if not value or not value.strip():
        raise ValueError(f"Missing {name}")
    value = value.strip()
    if value[0] in "=+-@":
        raise ValueError(f"Unexpected start of {name}")
    return value


def rows(directory, name):
    with (directory / name).open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        headers = reader.fieldnames or []
        if len(headers) != len(set(headers)):
            raise ValueError(f"Repeated column in {name}")
        n = 0
        for n, row in enumerate(reader, 1):
            if None in row or None in row.values():
                raise ValueError(f"Malformed row in {name}")
            yield row
        if not n:
            raise ValueError(f"No rows in {name}")


def combine(links, sales, rents):
    # Each sales label may select ONE rent area. A rent area may serve several sales labels.
    by_sale, rent_names = {}, {}
    for row in links:
        name = norm(required(row, "sales_register_area"))
        rent = required(row, "rent_register_area")
        if name in by_sale:
            raise ValueError(f"Duplicate sales mapping for {name}")
        by_sale[name] = norm(rent)
        rent_names.setdefault(norm(rent), rent)

    buckets = defaultdict(lambda: {"sales": 0, "contracts": 0, "sale_groups": 0,
                                  "rent_groups": 0, "names": set()})
    for group, source, fields, count, minimum in (
        ("sale_groups", sales, ("type", "stage"), "sales", 10),
        ("rent_groups", rents, ("size_from_sqm", "size_below_sqm", "lease"), "contracts", 15),
    ):
        seen = set()
        for row in source:
            month = required(row, "month")
            area = required(row, "area_dld")
            number = required(row, count)
            if not re.fullmatch(r"2026-(?:0[1-9]|1[0-2])", month):
                raise ValueError(f"Expected a 2026 month, got {month}")
            if not re.fullmatch(r"[0-9]+", number) or int(number) < minimum:
                raise ValueError(f"Unexpected {count} count in {month}, {area}")
            # Exact case variants in the sales CSV can be distinct original groups.
            source_key = (month, area, *(required(row, key) for key in fields))
            if source_key in seen:
                raise ValueError(f"Repeated source group {source_key}")
            seen.add(source_key)
            if count == "sales":
                destination = by_sale.get(norm(area))
                # Keep an unmatched sale apart even when a rent area has the same spelling.
                key = (month, "rent", destination) if destination else (month, "sale", norm(area))
            else:
                key = (month, "rent", norm(area))
                rent_names.setdefault(norm(area), area)
            bucket = buckets[key]
            bucket[group] += 1
            bucket[count] += int(number)
            if count == "sales":
                bucket["names"].add(area)

    for (month, kind, name), bucket in sorted(buckets.items()):
        active, leases = bucket["sales"], bucket["contracts"]
        if kind == "sale":
            coverage = "unmapped_sales"
        elif not active:
            coverage = "rents_only"
        elif not leases:
            coverage = "mapped_sales_only"
        else:
            coverage = "both"
        labels = sorted(bucket["names"])
        yield dict(month=month, coverage=coverage, rent_area=rent_names[name] if kind == "rent" else "",
                   sales_labels=" | ".join(labels), sales=active or "", rent_contracts=leases or "",
                   sale_groups=bucket["sale_groups"] or "", rent_groups=bucket["rent_groups"] or "",
                   distinct_sale_names=len({norm(v) for v in labels}) or "")


def table(directory):
    return list(combine(*(rows(Path(directory), source) for source in (LINKS, SALES, RENTS))))


def encode(result):
    stream = io.StringIO(newline="")
    writer = csv.DictWriter(stream, fieldnames=COLUMNS, lineterminator="\n")
    writer.writeheader()
    writer.writerows(result)
    return stream.getvalue().encode("utf-8")


def run(directory, output):
    result = table(directory)
    data = encode(result)
    with output.open("xb") as stream:
        stream.write(data)
    print(f"{len(result)} rows written. Check coverage before comparing months.")
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Count sales and rent groups once per area and registration month.")
    parser.add_argument("directory", type=Path, help="folder with the three 2026 CSVs")
    parser.add_argument("output", type=Path, help="a new CSV file")
    args = parser.parse_args()
    run(args.directory, args.output)
