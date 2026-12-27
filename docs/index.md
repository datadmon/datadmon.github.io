---
title: "How to call a data API on Apify: HTTP, Python, MCP | Daemon Data"
description: "Four ways to get rows from a Daemon Data tool: the form on Apify, one HTTP call, Python or Node.js, or an AI agent over MCP. With cost limits and schedules."
url: https://datadmon.github.io/docs/
updated: 2026-12-27
publisher: Daemon Data
---

# How to use it

Every source on this site is a program on Apify, called an Actor. You give it an input, it runs, and it leaves a table you can download as Excel, CSV or JSON.

## Without code

1. Open a source on [Apify](https://apify.com/data_daemon) and create a free account. It includes $5 of usage a month.
2. Fill in the form: dates, places, keywords, how many rows.
3. Set **Maximum cost per run** and press **Start**.
4. Open **Storage** and download the file.

## Set a limit

You decide what a run may cost. In the form it is **Maximum cost per run**; in a call it is `maxTotalChargeUsd`. The run stops cleanly there and says so.

Two numbers are easy to mix up. The field in the input (`maxItems`, `maxJobs`, `maxEvents` or `maxJobsPerSite`) limits how many rows are read and charged. `limit=50` in the address only shortens the answer you get back; the run can still read, and charge, more.

## What you pay for

Each tool has a price per row, or per minute of audio, per block of text or per run of your code. You pay for the rows you receive. Rows left out by your filters, as duplicates or by only-new mode are free, and so is the computing time. Most tools add a start fee of about a tenth of a cent for each run and gigabyte of memory.

The prices on this site are the list prices of Apify’s Free and Starter plans. Most fall by 15% on Scale and by 30% on Business. Apify bills your account, not us.

| Apify plan | A month | Most you can spend a month | Our prices |
|---|---|---|---|
| Free | $0 | $5 | list price |
| Starter | $19, all usable | $100 | list price |
| Scale | $199, all usable | $1,000 | mostly 15% less |
| Business | $999, all usable | $5,000 | mostly 30% less |

The limit starts at the plan’s own amount. Raise it under **Billing, Limits** before a run that costs more. A job above $100 needs Scale, where it is cheaper too: 100,000 rows of Dubai rents are $200 at the list price and $170 on Scale. Read on [Apify’s price page](https://apify.com/pricing) on 24 December 2026.

## One call

Your token is under [API & Integrations](https://console.apify.com/account/integrations) in the Apify Console. Keep it in a variable and out of addresses. This call starts a run, waits for it and returns the rows:

```bash
curl -X POST "https://api.apify.com/v2/actors/data_daemon~iimjobs-jobs-scraper/run-sync-get-dataset-items?clean=1&maxTotalChargeUsd=0.30" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"queries": ["product manager"], "locations": ["Bangalore"], "postedWithinDays": 7, "maxJobsPerQuery": 50}'
```

Add `format=csv` for CSV. The id of a tool is `data_daemon~` and its name, as in its address on Apify.

The [synchronous call](https://docs.apify.com/api/v2/actor-run-sync-get-dataset-items-post) waits up to 300 seconds. For a big export, start the run with `POST /v2/actors/{id}/runs`, ask `GET /v2/actor-runs/{runId}` until `status` is `SUCCEEDED`, then read `GET /v2/datasets/{defaultDatasetId}/items`. Scripts that do this: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/examples/run-sync/run_sync.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/examples/run-sync/run_sync.mjs), [curl](https://github.com/datadmon/apify-data-actors-examples/blob/main/examples/run-sync/curl.sh).

## Python and Node.js

```python
# pip install "apify-client>=3"   (Python 3.11 or newer)
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("data_daemon/india-ipo-tracker").call(run_input={"reports": ["currentIpos"], "maxItems": 20})
if getattr(run.status, "value", run.status) != "SUCCEEDED":
    raise RuntimeError(f"IPO export ended with {run.status}")
rows = list(client.dataset(run.default_dataset_id).iterate_items())
```

```javascript
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('data_daemon/dubai-property-transactions').call({ transactionGroup: 'sales', daysBack: 7, maxItems: 2000 });
const { items } = await client.dataset(run.defaultDatasetId).listItems();
```

There is a file for each source, with an input checked against its form, in the [examples on GitHub](https://github.com/datadmon/apify-data-actors-examples).

## New rows every day

Save your input as a task on Apify, give it a schedule, and connect Google Sheets, Slack, e-mail or a webhook under **Integrations**.

Most job boards, the Dubai registers and the Gazette have an only-new mode. Each run remembers what it delivered, in your own account, and the next one returns and charges only what you have not had. [A complete daily loop](https://github.com/datadmon/apify-data-actors-examples/tree/main/examples/only-new-jobs) in Python and Node.js.

Four sources have a free client of ours that needs no account: [NSE filings](https://github.com/datadmon/nse-corporate-announcements-api), [Oracle career sites](https://github.com/datadmon/oracle-recruiting-cloud-jobs-api), [Idealista](https://github.com/datadmon/idealista-api-python) and [US county tax deed auctions](https://github.com/datadmon/county-tax-deed-auctions-api). Each says when the free script is enough.

GitHub templates cover [India job alerts](https://github.com/datadmon/india-job-alerts), a [UK insolvency monitor](https://github.com/datadmon/uk-insolvency-monitor) and [India IPO premiums](https://github.com/datadmon/india-ipo-gmp-tracker). On 27 December 2026 the IPO source had no rupee quotes. Use `requireGmp` for quotes only and keep your previous file if the result is empty.

## n8n, Make and Zapier

Use their Apify module with the tool’s id or your saved task. Start the run, then fetch the rows on “run finished”: a synchronous call ends after 300 seconds, and some platforms cut a step at 30. There is an n8n workflow for each source on GitHub, and one that sends [new jobs to Google Sheets and Slack](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/iimjobs-new-jobs-to-google-sheets-and-slack.json).

## AI assistants

Claude, ChatGPT, Cursor, VS Code and other agents can call the tools through Apify’s MCP server. The page of each tool has the settings ready to paste. The address is always built the same way:

```text
https://mcp.apify.com/?tools=data_daemon/india-ipo-tracker
```

When you connect for the first time, your client opens Apify and asks you to sign in. Where that is not possible, send your token in a header, `Authorization: Bearer YOUR_APIFY_TOKEN`. In Claude Code that is one command:

```bash
claude mcp add --transport http india-ipo-tracker "https://mcp.apify.com/?tools=data_daemon/india-ipo-tracker" --header "Authorization: Bearer $APIFY_TOKEN"
```

Separate several tools with commas. Then ask: “Which IPOs are open today, and what is their premium?” The assistant fills in the input and runs the tool at the same price. Every page here is also there as Markdown: add `index.md` to its address. [llms.txt](https://datadmon.github.io/llms.txt) lists them all, and the listing of a tool on Apify is plain text at `https://apify.com/data_daemon/<name>.md`.
