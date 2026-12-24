---
title: "India jobs API: Naukri and nine more job boards | Daemon Data"
description: "One search over ten Indian job boards: company, city, experience, pay, skills. Read live. No own fee: you pay each board's price and start fee."
url: https://datadmon.github.io/actors/india-jobs-feed/
updated: 2026-12-24
publisher: Daemon Data
---

# India jobs API

One search over ten Indian job boards: company, city, experience, pay, skills. Read live. No own fee: you pay each board's price and start fee.

Of 1,171 data analyst vacancies from ten Indian boards read from 8 to 24 December 2026, **23% showed a salary**, from 100% on Apna to 0% on Instahyre.

One search, 14 checks. The table leaves out boards with fewer than 90 vacancies. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Board | Vacancies | Salary shown |
|---|---|---|
| Naukri | 106 | 26% |
| Hirist | 90 | 21% |
| Shine | 249 | 19% |
| IIMJobs | 94 | 18% |
| Unstop | 142 | 12% |
| foundit | 279 | 2% |

| Board | Job | Company | City | Salary a year |
|---|---|---|---|---|
| Apna | SEO Analyst | Dream Wealth Research Private… | Indore | ₹1.6 to 2.4 lakh |
| WorkIndia | Data Analyst | Spinxhire AI | Hyderabad | ₹2.4 to 3.4 lakh |
| Apna | Data Analyst Trainer | Swaraj Enterprise | Kolhapur | ₹0.8 to 1.3 lakh |
| Apna | Business Analyst | Ve-Raj Data Mind Solutions… | Hyderabad | ₹12 to 16 lakh |
| WorkIndia | Data Analyst Intern | Suzu Steel (India) | Rohtak | ₹1.7 to 1.9 lakh |
| Unstop | Data Entry - Tally | PUNAM ENERGY PVT LTD | Ahmedabad | ₹3 lakh |

Six real rows, read on 22 December 2026.

No fee of its own

The boards it searches charge their own price per job, plus a small start fee each, in your Apify account. Platform usage may apply.

[Open on Apify](https://apify.com/data_daemon/india-jobs-feed)

Listing and fields checked 24 December 2026.

## The ten boards behind it

Salaries are turned into LPA so that boards can be compared, and the same job on two boards becomes one row. What a board publishes about pay and duties differs.

- [Naukri](https://datadmon.github.io/actors/naukri-jobs-scraper/)
- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [foundit](https://datadmon.github.io/actors/foundit-jobs-scraper/)
- [Instahyre](https://datadmon.github.io/actors/instahyre-jobs-scraper/)
- [Shine](https://datadmon.github.io/actors/shine-jobs-scraper/)
- [Cutshort](https://datadmon.github.io/actors/cutshort-jobs-scraper/)
- [Apna](https://datadmon.github.io/actors/apna-jobs-scraper/)
- [WorkIndia](https://datadmon.github.io/actors/workindia-jobs-scraper/)
- [Unstop](https://datadmon.github.io/actors/unstop-scraper/)

## See the board fees before you search

On build 0.1.19 or later, check that **Preview board fees only** appears in Input. Turn it on (`estimateOnly` set to `true`) and open **Board fees** in Output. You see how many listings fit each board’s cap; no board starts and your job history stays as it is. The feed still uses platform resources. Older builds can ignore the flag and start paid searches.

[Four board combinations compared](https://datadmon.github.io/guides/india-job-boards-data-compared/) on one data analyst search, with the cost before duplicates were merged.

## A paid trial: two jobs each from IIMJobs and Hirist

At the Free rate, four job listings and two board starts cost **$0.022** before platform usage. The input caps each board at $0.03. You may see fewer than four rows because matching jobs share a row. Both boards charge for their listings before the merge.

```
{
  "boards": [
    "iimjobs",
    "hirist"
  ],
  "keywords": [
    "data analyst"
  ],
  "postedWithinDays": 7,
  "maxJobsPerBoard": 2,
  "maxCostPerBoardUsd": 0.03,
  "maxConcurrentBoards": 1,
  "stateName": "analyst-trial"
}
```

## Keep the trial jobs out of your daily import

1. Run the example on Apify or through the [API](https://datadmon.github.io/docs/). Save the dataset.
2. Open **Storage, Key-value store, RUN-SUMMARY**. Check `deliveryConfirmed` and the board statuses. Copy `nextRun.input` if it is there.
3. Use that input on repeat runs. Keep `skipIds` for the original trial, including IDs in `alsoListedOn`. Keep the same memory name for the new jobs. Check the per-board limits before raising them.

If there is no suggested input, check the board datasets before you retry. Only-new mode remembers jobs delivered while it is on. Each board still charges for starting.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~india-jobs-feed/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"keywords": ["data analyst"], "postedWithinDays": 7, "maxJobsPerBoard": 20}'
```

### Claude Code

```
claude mcp add --transport http india-jobs-feed "https://mcp.apify.com/?tools=data_daemon/india-jobs-feed"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "india-jobs-feed": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/india-jobs-feed"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "india-jobs-feed": {
      "url": "https://mcp.apify.com/?tools=data_daemon/india-jobs-feed"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/india-jobs-feed`. Your client opens Apify to sign in; a token in a header works too.

## Ready-made examples

- [India jobs feed from 10 boards with a one-day filter](https://apify.com/data_daemon/india-jobs-feed/examples/india-jobs-feed-new-jobs-last-24-hours-all-boards)
- [Software Engineer Jobs in Bangalore Across 4 Indian Boards](https://apify.com/data_daemon/india-jobs-feed/examples/india-jobs-feed-software-engineer-bangalore-4-boards)

## Questions

### Is there an API for Indian job boards like IIMJobs, foundit or Apna?

We found no documented public API for reading job listings on these boards (checked November 2026). India Jobs Feed gives you one REST API over ten of them: start a run with `POST https://api.apify.com/v2/acts/data_daemon~india-jobs-feed/runs` and read the dataset items, or use the Apify Python/JavaScript clients, Make, Zapier, n8n or the Apify MCP server.

### How is a job posted on two boards handled?

When the title and the named company match on two boards and the job is in at least one of the same cities (Bangalore and Bengaluru count as one), the job is kept once, from the board listed first in `boards`, and the other listing (board, link, id) goes into `alsoListedOn`. Jobs without a shared city, jobs with different specializations in brackets and distinct listings from the same board stay separate. Hidden or "confidential" employers are excluded from matching. Each board charges for its own listings before the merge.

### Why is the salary empty for some jobs?

Many employers hide pay (common on IIMJobs, Hirist and Instahyre). Pay quoted per hour, per task or in another currency is kept in `salaryText` but not converted. Apna shows what the employer typed; when an Apna "monthly" figure looks yearly (₹1.5 lakh or more a month for an entry-level job), it is left unconverted with a `salaryNote`.

### Why does a board show fewer jobs than I expected?

Each board has its own search; a keyword that suits Hirist (`kubernetes`) may find nothing on WorkIndia. The status message and `RUN-SUMMARY` list jobs per board. LinkedIn and Indeed are not included.

### Why does a run fail saying the API token may not read the board datasets?

The feed starts each board's Actor in your account and then reads that run's dataset to merge the jobs. A run started with an API token whose permission mode is "Restricted access" may start the board runs but may not read their datasets. The feed checks this right after the first board has started: it stops that board run, starts no other board and fails with a message that says so; the stopped board run is charged its run start and any job it had already saved. In Apify Console, under Settings > API & Integrations, edit the token and set the permission mode for running Actors to "Full access", or start the feed with a token without limited permissions.

### Is it legal to scrape job listings?

The feed reads publicly visible job listings, the same information any visitor sees, without logging in; it does not collect recruiter contact details. Check that your use complies with the laws that apply to you.
