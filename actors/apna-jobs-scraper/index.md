---
title: "Apna API: local jobs in India with salary | Daemon Data"
description: "Apna vacancies: salary, locality, PIN code, education, openings, work mode. Read live at each run. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/apna-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# Apna API

Apna vacancies: salary, locality, PIN code, education, openings, work mode. Read live at each run. 1,000 jobs cost $0.80.

Of 2,533 Apna vacancies read on 28 October 2026, **71% asked for no experience** and 28% for a degree.

41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Schooling asked | 10th or below | 12th | Diploma or ITI | Graduate |
|---|---|---|---|---|
| Vacancies | 822 | 763 | 202 | 717 |

| Job | Company | City | Shift | Pay a month |
|---|---|---|---|---|
| Data Analyst | Shakti Banking Academy | Rajkot | Day | ₹12,000 to 20,000 |
| Data Analyst Trainer | Swaraj Enterprise | Kolhapur | Day | ₹7,000 to 11,000 |
| Data Analyst | MDS Televentures Private Limited | Chandigarh | Day | ₹25,000 to 35,000 |
| Data Analyst | Ametro Wire And Cables | Delhi-NCR | Day | ₹15,000 to 20,000 |
| Data Analyst | MPB Digital India Private Limited | Pune | Day | ₹22,000 to 32,500 |
| Share Analyst | M Kasilingam FCA | Coimbatore | Day | ₹15,000 to 25,000 |

Six real rows, read on 22 December 2026.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/apna-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 29 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 26 Oct 2026

Delhi-NCR 4,940 open jobs, Bengaluru 3,650, Mumbai 3,400, Hyderabad 1,770, Pune 1,770. By department: Sales & BD 12,540, Banking / Insurance / Financial Services 9,930, Delivery / Driver / Logistics 4,410, Software Engineering 4,280, Finance & Accounting 4,010. There were 8,930 field jobs and 2,960 part-time jobs.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 667781330 |
| `url` | https://apna.co/job/bengaluru-bangalore/casa-officer-667781330 |
| `title` | Casa Officer |
| `company` | Sprs Solutions Private Limited |
| `companyId` | 706383 |
| `department` | Banking / Insurance / Financial Services |
| `category` | Business Development |
| `role` | Casa Officer |
| `city` | Bengaluru |
| `state` | Karnataka |

### All 41 fields

`id`, `url`, `title`, `company`, `companyId`, `companyLogo`, `department`, `category`, `role`, `city`, `state`, `area`, `pincode`, `latitude`, `longitude`, `locationText`, `workMode`, `employmentType`, `shift`, `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `salaryLooksYearly`, `earningPotential`, `incentives`, `experienceMinYears`, `experienceMaxYears`, `experienceText`, `education`, `englishLevel`, `openings`, `tags`, `isExternalJob`, `externalApplyUrl`, `postedAt`, `updatedAt`, `expiresAt`, `description`, `searchTerm`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/apna-jobs-scraper/api/openapi)

## What people use it for

- **Job aggregators and job-alert apps.** Apna as a source: stable ids, salary, locality, department, full description and a board-wide daily feed (`All jobs` + `Last 24 hours` + only-new). Same conventions as the IIMJobs, Hirist, Foundit, Instahyre and Unstop Actors by the same publisher.
- **Staffing agencies and recruiters.** Who is hiring telecallers, delivery riders or field sales staff in your city this week, at what salary, with how many openings.
- **Labour-market and salary analysts.** Entry-level and frontline salaries by city, department and role, the share of field and night-shift jobs, demand trends by locality.
- **B2B sales and lead generation.** A company posting 20 delivery openings in Pune is expanding there. Each row has the company name and Apna organisation id.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~apna-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cities": ["Pune"], "departments": ["Delivery / Driver / Logistics"], "postedWithin": "7d", "maxJobsPerSearch": 50}'
```

### Claude Code

```
claude mcp add --transport http apna "https://mcp.apify.com/?tools=data_daemon/apna-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "apna": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/apna-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "apna": {
      "url": "https://mcp.apify.com/?tools=data_daemon/apna-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/apna-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/apna-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/apna-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/apna-jobs-scraper.json).

### All 16 input fields

| Field | What it does |
|---|---|
| `searchTerms` | Job titles or skills, e.g. `telecaller`, `delivery boy`, `accountant`, `python developer`, `driver`. One Apna search per keyword; Apna returns at most 500 jobs per keyword. Leave empty for the board's own list, filtered by city, department and the options below; it is not in date order, so use `Posted within` for new jobs. |
| `allJobs` | Ignore the keywords and export every open Apna job, department by department (about 71,000 of the 76,800 open jobs on 26 Oct 2026 carry a department). Combine with `Only new jobs since the last run` for a daily feed, or with cities / departments to export a slice. Large: set a maximum cost per run. |
| `cities` | City names, e.g. `Mumbai`, `Delhi`, `Bangalore`, `Hyderabad`, `Pune`, `Chennai`, `Kolkata`, `Ahmedabad`, `Jaipur`, `Lucknow`. Apna filters by 74 cities; Delhi, Gurgaon, Noida and Ghaziabad all map to Delhi-NCR. Other place names are matched as whole words against each job's location. `remote` means work from home. |
| `departments` | Apna departments, e.g. `Sales & BD`, `Customer Support`, `Delivery / Driver / Logistics`, `Software Engineering`, `Finance & Accounting`, `Healthcare / Doctor / Hospital Staff`, `Banking / Insurance / Financial Services`. A word such as `sales`, `delivery`, `HR` or `IT` picks the matching department. If Apna has none of the names, the run stops before its first search and lists them. Applies to runs without keywords. |
| `workModes` | Only jobs with these work modes. Empty = any. |
| `workType` | Only full-time or only part-time jobs. |
| `shift` | Only day-shift or only night-shift jobs. |
| `education` | Jobs open to candidates with this highest education, as Apna filters them. Includes jobs that ask for less. |
| `englishLevel` | Jobs open to candidates with this English level. Includes jobs that ask for less. Without a keyword, `Intermediate` and `Advanced` give the same jobs, and jobs that state no level are left out. |
| `postedWithin` | Only jobs posted or refreshed by the employer recently (Apna's own windows; a refreshed job keeps its original `postedAt`). `Last 24 hours` with `All jobs` is a daily board-wide feed of about 2,000 jobs on an average day. |
| `includeDescription` | Full job description as plain text. Keyword searches fetch each job page for it (slower); the feed already carries it. Price is the same either way. |
| `maxJobsPerSearch` | Cap for each keyword (or each city / department listing). Not used with `All jobs`. |
| `maxJobs` | Stop after this many saved jobs. |
| `onlyNewSinceLastRun` | For schedules: remember delivered job ids (in a named key-value store in your account) and save only jobs that earlier runs with the same settings did not deliver. |
| `stateName` | Name of the only-new memory. Empty = derived from the keywords and filters. |
| `skipJobIds` | Apna job ids you already have (the `id` field). |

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
| Job | $0.0008 | One Apna job saved to the dataset: id, URL, title, company, department, role, city, area, PIN code, coordinates, work mode, shift, salary range and earning potential, experience, education and English level asked for, openings, tags, dates and the full description. Skipped or filtered jobs are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [All Apna jobs from the last 24 hours: full-board daily feed](https://apify.com/data_daemon/apna-jobs-scraper/examples/all-apna-jobs-daily-full-board-feed)

## Questions

### Is there an official Apna API?

Not a public one. This Actor reads the public JSON job feed and job pages that the apna.co website loads. It exposes them as a REST API with schedules, webhooks and only-new runs.

### Does it return candidates or recruiter contacts?

No. It returns job listings only: no candidate data, and no recruiter names, phone numbers or e-mail addresses.

### Why do some jobs have no salary?

The employer did not disclose it, or the job is an external listing applied for on the employer's own career site.

## When something else fits better

This does not give you: recruiter names, phone numbers or e-mail addresses.

- **Apna website and app.** Search and apply as a candidate. No export or API; one job at a time.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
