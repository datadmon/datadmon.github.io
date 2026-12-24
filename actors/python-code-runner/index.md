---
title: "Python code runner API: pandas and SQL on rows | Daemon Data"
description: "Your Python or SQL on a dataset or JSON rows, with pandas and DuckDB installed. Answered in one call. 1,000 runs cost $2."
url: https://datadmon.github.io/actors/python-code-runner/
updated: 2026-12-24
publisher: Daemon Data
---

# Python code runner API

Your Python or SQL on a dataset or JSON rows, with pandas and DuckDB installed. Answered in one call. 1,000 runs cost $2.

From start to result our daily pandas example took **8 seconds** at the median; the slowest of 27 runs to 24 December 2026 took 15.

27 of our 27 checks from 23 November to 24 December 2026 returned rows.

1,000 runs cost $2

[Open on Apify](https://apify.com/data_daemon/python-code-runner)

The free $5 a month on Apify covers about 2,500 runs.

List price, checked 24 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `category` | monitors |
| `total` | 646.0 |

### All 4 fields

`_status`, `errorType`, `error`, `traceback`

[OpenAPI definition](https://apify.com/data_daemon/python-code-runner/api/openapi)

## Good to know

- **Post-process another Actor's results** without downloading them: deduplicate, filter, join, pivot, compute totals, then read the result from this run's Dataset.
- **SQL on an Apify Dataset.** `SELECT company, count(*) FROM rows GROUP BY company` works on any Dataset; no database to set up.
- **A Python step for n8n, Make and Zapier** with pandas and the standard library available, called over HTTP.
- **A calculator for AI agents.** An agent sends code and rows and gets rows back, with the traceback as data when the code is wrong, so it can correct itself.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~python-code-runner/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"code": "import pandas as pd\n\n\ndef main(rows, ctx):\n    df = pd.DataFrame(rows)\n    df[\"total\"] = df[\"price\"] * df[\"qty\"]\n    return df.groupby(\"category\", as_index=False)[\"total\"].sum().sort_values(\"total\", ascending=False)\n", "rows": [{"sku": "A-1", "category": "cables", "price": 12.5, "qty": 4}, {"sku": "B-2", "category": "cables", "price": 3.2, "qty": 20}, {"sku": "C-3", "category": "monitors", "price": 199, "qty": 1}, {"sku": "D-4", "category": "monitors", "price": 149, "qty": 3}]}'
```

### Claude Code

```
claude mcp add --transport http python-code-runner "https://mcp.apify.com/?tools=data_daemon/python-code-runner"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "python-code-runner": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/python-code-runner"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "python-code-runner": {
      "url": "https://mcp.apify.com/?tools=data_daemon/python-code-runner"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/python-code-runner`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/python-code-runner.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/python-code-runner.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/python-code-runner.json).

### All 12 input fields

| Field | What it does |
|---|---|
| `code` | Python 3.12. Define `main(rows, ctx)` and return a list of dicts, a dict, a pandas DataFrame or None; or write a plain script that sets a variable named `result`. `rows` is the list of input rows, `ctx.df()` gives them as a DataFrame, `ctx.sql('SELECT ... FROM rows')` runs DuckDB SQL, `ctx.input` holds the Parameters, `ctx.save_file(name, data)` saves a file. Installed: pandas, numpy, duckdb, pyarrow, openpyxl, requests, httpx, beautifulsoup4, lxml. Empty = run only the SQL. |
| `sql` | A DuckDB query over the input rows, which are the table named rows. Example: SELECT category, sum(price * qty) AS total FROM rows GROUP BY category ORDER BY total DESC. With SQL only, the query result is the output. With SQL and Python, the SQL runs first and its result is what main receives as rows. |
| `rows` | JSON objects passed to your code, up to 50,000, for example the items of the previous n8n, Make or Zapier step. Ignored when a Dataset ID is set. |
| `datasetId` | An Apify Dataset whose items are the input rows, for example the Dataset of another Actor's run. The run gets read access to this Dataset only. In an integration use {{resource.defaultDatasetId}}. |
| `maxRows` | How many Dataset items to read in this run (1 to 200,000). The rows are held in memory: give the run more memory for large Datasets. |
| `datasetOffset` | First Dataset item to read (0-based). Use it with Max Dataset rows to work through a large Dataset in several runs. |
| `fields` | Optional top-level field names to read from each Dataset item. Leave empty for whole items; fewer fields use less memory. |
| `input` | Any JSON object. Your code reads it as ctx.input, for example ctx.input["minPrice"]. Lets you save one piece of code as several Tasks with different settings. |
| `packages` | Extra packages to install before the code runs, up to 15, for example polars or rapidfuzz==3.9.0. Plain names with an optional version; URLs, paths and pip options are not accepted. Installation time counts as compute time. |
| `env` | Stored encrypted. Your code reads them with os.environ["NAME"]: the place for API keys and passwords your script needs. Keep them out of the code. |
| `timeoutSecs` | The code is stopped after this many seconds (5 to 900). |
| `failRunOnError` | Off (default): the run succeeds and the Dataset gets one row with _status, error and traceback, so a workflow can branch on it. On: the run ends as FAILED, which stops an n8n, Make or Zapier workflow. |

## Price

You pay for each run of your code. The computing time is included.

| Runs | Cost with one start |
|---|---|
| 100 | $0.20 |
| 1,000 | $2 |
| 10,000 | $20 |
| 100,000 | $200 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Code run | $0.002 | One execution of your Python or SQL, including the first 10 seconds of run time. Charged once per run before the code starts. Rows returned and files saved are not charged. |
| Extra 10 seconds of run time | $0.002 | Each started 10 seconds after the first 10, counted from the start of package installation to the end of your code, per GB of run memory. A run of 1-10 seconds has none. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [DuckDB SQL on JSON Rows: GROUP BY Through One API Call](https://apify.com/data_daemon/python-code-runner/examples/python-duckdb-sql-transform-json-dataset)

## Questions

### Can I run pandas in n8n Cloud?

n8n Cloud's Code node does not allow importing pandas. Call this Actor from an HTTP Request node with the body above; pandas, numpy and DuckDB are available and the response holds the rows.

### Can I run SQL on an Apify Dataset?

Yes. Set `datasetId` and `sql`; the Dataset's items are the table `rows`. DuckDB's SQL dialect covers joins, window functions, `unnest`, JSON functions and regular expressions.

### Which Python version and packages?

Python 3.12 with pandas, numpy, duckdb, pyarrow, openpyxl, requests, httpx, beautifulsoup4, lxml and python-dateutil. Anything else from PyPI through `packages`.

### Can my code call the internet?

Yes: `requests` and `httpx` are installed. Calls go out from Apify's servers without a proxy.

### Limits

50,000 inline rows, 200,000 Dataset rows in, 200,000 rows out (8 MB per row), 20 saved files of at most 50 MB each and 100 MB together, 900 seconds of code time. A DataFrame's named index (for example the keys of a `groupby`) becomes columns; an unnamed index is dropped.

### Something is wrong or missing

Open an issue on the **Issues** tab with the run ID. More data tools from the same maker: [Daemon Data on Apify](https://apify.com/data_daemon).

## When something else fits better

This does not give you: jobs over 15 minutes, GPU work, code that needs the run's Apify token (withheld on purpose).

## Close by

- [Podcast transcripts](https://datadmon.github.io/actors/podcast-transcript-api/)
- [Reels and TikTok transcripts](https://datadmon.github.io/actors/reels-transcript-api/)
- [ElevenLabs text to speech](https://datadmon.github.io/actors/elevenlabs-text-to-speech-api/)
- [SpyFu domain figures](https://datadmon.github.io/actors/spyfu-seo-ppc-scraper/)
- [ChatGPT product feed](https://datadmon.github.io/actors/chatgpt-product-feed-generator/)
