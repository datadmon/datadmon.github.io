---
title: "WorkIndia API: delivery, sales and office jobs | Daemon Data"
description: "WorkIndia vacancies: monthly salary, locality, PIN code, education, skills, posting date. Read live at each run. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/workindia-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# WorkIndia API

WorkIndia vacancies: monthly salary, locality, PIN code, education, skills, posting date. Read live at each run. 1,000 jobs cost $0.80.

**66% of 600 vacancies** on WorkIndia read from 8 to 24 December 2026 were open to people without experience. The middle pay range was ₹18,000 to 24,500 a month.

14 checks of 50 vacancies. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Schooling asked | Below 10th | 10th | 12th | Graduate |
|---|---|---|---|---|
| Vacancies | 200 | 150 | 165 | 85 |

| Job | Company | City | Kind | Pay a month |
|---|---|---|---|---|
| Data Analyst | Spinxhire AI | Hyderabad | Engineer | ₹20,000 to 28,000 |
| Data Analyst Intern | Suzu Steel (India) | Rohtak | Engineer | ₹14,000 to 16,000 |
| Data Analyst | Vishnu Enterprises | Chennai | Engineer | ₹22,000 to 28,000 |
| Data Analyst | Star Rays (Star Rays) | Surat | Engineer | ₹15,000 to 35,000 |
| Data Analyst | Vishnu Enterprises | Chennai | Engineer | ₹20,000 to 25,000 |

Five real rows, read on 22 December 2026.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/workindia-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 27 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 11167564 |
| `url` | https://www.workindia.in/jobs/tele_caller-thaltej-ahmedabad-111675... |
| `title` | Tele Caller |
| `company` | Wt Technologies Pvt Ltd |
| `category` | Telecalling |
| `locality` | Thaltej |
| `city` | Ahmedabad |
| `state` | Gujarat |
| `pincode` | 380059 |
| `salaryMin` | 10000 |

### All 26 fields

`id`, `url`, `title`, `company`, `category`, `locality`, `city`, `state`, `pincode`, `address`, `salaryMin`, `salaryMax`, `salaryPeriod`, `salaryRangeText`, `currency`, `employmentType`, `workArrangement`, `genderPreference`, `educationRequirement`, `experienceRequirement`, `skills`, `datePosted`, `validThrough`, `responsibilities`, `description`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/workindia-jobs-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~workindia-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cities": ["Mumbai"], "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http workindia "https://mcp.apify.com/?tools=data_daemon/workindia-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "workindia": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/workindia-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "workindia": {
      "url": "https://mcp.apify.com/?tools=data_daemon/workindia-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/workindia-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/workindia-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/workindia-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/workindia-jobs-scraper.json).

### All 10 input fields

| Field | What it does |
|---|---|
| `cities` | City names, e.g. `Mumbai`, `Delhi`, `Bengaluru` (or `Bangalore`), `Pune`, `Hyderabad`. Empty = all cities. WorkIndia files Gurgaon, Noida, Greater Noida, Ghaziabad and Faridabad under Delhi, and Navi Mumbai and Thane under Mumbai; those names select the matching localities. Matched before any job page is opened. |
| `keywords` | Whole words in the job title, e.g. `delivery`, `telecaller`, `accountant`, `driver`, `sales` (which also finds salesman and telesales). Empty = all jobs. Matched before any job page is opened. |
| `categories` | WorkIndia's job category, e.g. `Delivery`, `Telecalling`, `Sales`, `Back Office`, `Accounts`, `Driver`. Checked on the job page; others are not charged. |
| `minSalary` | Keep jobs whose maximum monthly salary is at least this. |
| `postedWithinDays` | Keep jobs posted in the last N days (`datePosted`). |
| `includeDescription` | Full job description and responsibilities text. |
| `maxResults` | Stop after this many saved jobs (default 50, about $0.04). 0 = no cap: the whole current board is about 15,000 jobs and takes about an hour (the default run timeout is 2 hours). |
| `onlyNewSinceLastRun` | Remember delivered job ids in a key-value store named `workindia-jobs-state` and skip them next time (not charged). |
| `stateName` | Name of the only-new memory. By default it follows cities, keywords and categories. |
| `skipIds` | WorkIndia job ids you already have (the number at the end of the job URL). Neither saved nor charged. |

## Price

Rows left out by your filters or by only-new mode are free.

| Jobs | List fees with one start unit |
|---|---|
| 100 | $0.081 |
| 1,000 | $0.801 |
| 10,000 | $8.001 |
| 100,000 | $80.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Job | $0.0008 | One WorkIndia job saved to the dataset with employer, location, monthly salary range, requirements and full description. Jobs left out by filters, only-new mode or skipIds are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Telecaller jobs in Delhi NCR with salary, posted this week](https://apify.com/data_daemon/workindia-jobs-scraper/examples/workindia-jobs-api-telecaller-delhi-ncr)

## When something else fits better

This does not give you: experience filters; normalised gender or work-arrangement values (copied as the employer wrote them).

- **WorkIndia website and app.** Search and apply as a candidate. No export or API; one job at a time.
- **Apna or Shine APIs (same publisher).** Other India boards with salaries. Different coverage; WorkIndia is strongest for delivery, telecaller, office and field jobs.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
