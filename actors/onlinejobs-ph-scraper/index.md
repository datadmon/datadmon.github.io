---
title: "OnlineJobs.ph API: remote and VA jobs with wages | Daemon Data"
description: "Remote jobs in the Philippines: wage range, pay period, hours, skills, full description. Read live at each run. 1,000 jobs cost $2."
url: https://datadmon.github.io/actors/onlinejobs-ph-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# OnlineJobs.ph API

Remote jobs in the Philippines: wage range, pay period, hours, skills, full description. Read live at each run. 1,000 jobs cost $2.

OnlineJobs.ph posts paid by the hour offered **$5 at the median**, and those paid by the month $800, over 641 posts read from 8 to 24 December 2026.

The upper end where a post gives a range; 13 checks. 40 of our 41 checks from 4 November to 24 December 2026 returned rows. Last check without rows: 23 December 2026.

| Pay in US dollars | Posts | Lower quarter | Median | Upper quarter |
|---|---|---|---|---|
| An hour | 215 | $4 | $5 | $7.25 |
| A month | 215 | $500 | $800 | $1,400 |

| Job | Hours a week | Pay | Posted |
|---|---|---|---|
| AI Faceless Video Creator (YouTube Shorts & Meta… | 40 | $5 an hour | 22 Dec 2026 |
| Customer Support Chat Assistant | 56 | $3 an hour | 22 Dec 2026 |
| Google Ads and Meta Ads Specialist (Part Time… | 15 | $150 a month | 22 Dec 2026 |
| Customer Success Operations Manager (Talent… | 38 | ₱128,000 to 160,000 a month | 22 Dec 2026 |
| Remote Sales Performance Manager: US Wireless… | 70 | $1,000 a month | 22 Dec 2026 |
| Digital Ads Expert | 36 | $1,000 to 2,000 a month | 22 Dec 2026 |

Six real rows, read on 22 December 2026.

1,000 jobs cost $2

[Open on Apify](https://apify.com/data_daemon/onlinejobs-ph-scraper)

A full $5 Apify credit covers up to 2,499 jobs with one start unit at this rate.

List price, checked 29 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 1759486 |
| `url` | https://www.onlinejobs.ph/jobseekers/job/outbound-phone-calls-ft-1... |
| `title` | Outbound Phone Calls - FT |
| `companyName` | null |
| `companyLogo` | null |
| `workType` | Full Time |
| `postedAt` | 2026-11-01T16:22:43.000Z |
| `postedAtPhilippines` | 2026-11-02 00:22:43 |
| `dateUpdated` | 2026-11-01 |
| `salaryText` | $3.5/hour |

### All 24 fields

`id`, `url`, `title`, `companyName`, `companyLogo`, `workType`, `postedAt`, `postedAtPhilippines`, `dateUpdated`, `salaryText`, `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `salaryInferred`, `hoursPerWeek`, `skills`, `skillCategories`, `summary`, `description`, `employerId`, `detailsAvailable`, `search`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/onlinejobs-ph-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~onlinejobs-ph-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"keywords": ["virtual assistant"], "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http onlinejobs-ph "https://mcp.apify.com/?tools=data_daemon/onlinejobs-ph-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "onlinejobs-ph": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/onlinejobs-ph-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "onlinejobs-ph": {
      "url": "https://mcp.apify.com/?tools=data_daemon/onlinejobs-ph-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/onlinejobs-ph-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/onlinejobs-ph-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/onlinejobs-ph-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/onlinejobs-ph-scraper.json).

### All 9 input fields

| Field | What it does |
|---|---|
| `keywords` | Search words as typed on OnlineJobs.ph, e.g. `virtual assistant`, `bookkeeper`, `video editor`. Leave empty to read the newest jobs across the board. Each search shows a changing window of listings, sometimes less than one day. |
| `workTypes` | Keep only these types. Jobs marked "Any" by the employer match every type. |
| `skills` | Keep only jobs tagged with one of these OnlineJobs.ph skills, e.g. `Shopify`, `Bookkeeping`, `Video Editing` (case-insensitive, partial match). Empty = no skill filter. |
| `postedWithinDays` | Keep jobs posted in the last N days (`postedAt`). Results are newest first, so reading stops at the first older job. |
| `includeDetails` | Open job pages for descriptions, hours, update dates and employer IDs. Jobs without a readable description or with a mismatched ID are deferred without a job charge. See deferredJobIds in RUN-SUMMARY. Turn off for faster, listing-only results with a short excerpt. |
| `maxResults` | Stop after this many saved jobs (default 50, about $0.10). Set 0 for no saved-job cap. The Actor reads up to ten pages per search. Set a maximum run cost to limit spending. |
| `onlyNewSinceLastRun` | Remember delivered job IDs in the key-value store `onlinejobs-ph-state` and skip them on later runs without charging for those jobs. Daily runs can miss older postings. Check `searchWindows` in `RUN-SUMMARY` when choosing an interval. |
| `stateName` | Name of the only-new memory. By default it follows the keywords, work types and skills. |
| `skipIds` | OnlineJobs.ph job ids you already have (the number at the end of the job URL). Neither saved nor charged. |

## Price

Rows left out by your filters or by only-new mode are free.

| Jobs | List fees with one start unit |
|---|---|
| 100 | $0.201 |
| 1,000 | $2.001 |
| 10,000 | $20.001 |
| 100,000 | $200.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Job | $0.002 | One OnlineJobs.ph job saved to the dataset with type of work, wage (as written and parsed), hours per week, skills, posting time and full description. Jobs left out by filters, only-new mode or skipIds, and jobs deleted by the employer, are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Recent OnlineJobs.ph jobs with a 24-hour filter](https://apify.com/data_daemon/onlinejobs-ph-scraper/examples/onlinejobs-ph-api-new-jobs-last-24-hours)
- [Virtual assistant jobs on OnlineJobs.ph with wages, last 7 days](https://apify.com/data_daemon/onlinejobs-ph-scraper/examples/onlinejobs-ph-api-virtual-assistant-jobs-wages)

## Questions

### What if a job page fails?

With `includeDetails` on, a failed request, missing description or mismatched job ID can leave you below `maxResults`. Check `RUN-SUMMARY.deferredJobIds`. These jobs have no job charge and stay out of feed history and the suggested exclusions. If none of the requested jobs could be delivered because details failed, the run reports a failure. A run start can still cost money.

## When something else fits better

This does not give you: employer contact details (not on public pages).

- **OnlineJobs.ph website.** Search and apply as a Filipino job seeker; employer plans to post and contact. No export, API or alerts feed; one job page at a time.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
- [Naukri](https://datadmon.github.io/actors/naukri-jobs-scraper/)
