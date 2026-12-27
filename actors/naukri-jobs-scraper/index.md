---
title: "Naukri API: India jobs with salary in LPA | Daemon Data"
description: "Naukri vacancies: salary in LPA, experience, skills, applicants, views, full description. Read live at each run. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/naukri-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# Naukri API

Naukri vacancies: salary in LPA, experience, skills, applicants, views, full description. Read live at each run. 1,000 jobs cost $0.80.

The middle data analyst vacancy on Naukri had **998 applicants** when we read it, counted over 297 vacancies from 8 to 24 December 2026. 24% showed a salary.

One search, 14 checks. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Applicants | Under 100 | 100 to 999 | 1,000 to 4,999 | 5,000 or more |
|---|---|---|---|---|
| Vacancies | 29 | 120 | 88 | 60 |

| Job | Company | City | Experience | Salary a year | Applicants |
|---|---|---|---|---|---|
| Data Analyst | Profound Human Resource… | Kolkata | 0 to 2 years | ₹2 to 3 lakh |  |
| Data Analyst | Fintech Cloud | Mumbai | 0 to 2 years | ₹2.8 to 4 lakh |  |
| Data Analyst | Thyrocare | Navi Mumbai | 1 to 3 years | ₹8 to 10 lakh |  |
| Data Analyst - Inventory | Aster Pharmacy | Bengaluru | 0 to 2 years | ₹2 to 3 lakh |  |
| Data analyst | Doosrigaadi Services | Chennai +1 | 2 to 7 years | ₹0.8 to 2 lakh |  |

Five real rows, read on 22 December 2026.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/naukri-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 27 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

### All 35 fields

`id`, `dedupKey`, `url`, `title`, `company`, `experienceMinYears`, `experienceMaxYears`, `experienceText`, `salaryMinInr`, `salaryMaxInr`, `salaryMinLpa`, `salaryMaxLpa`, `salaryHidden`, `salaryText`, `locations`, `locationText`, `workMode`, `skills`, `roleCategory`, `role`, `functionalArea`, `industry`, `employmentType`, `education`, `openings`, `applicants`, `views`, `postedByConsultant`, `walkIn`, `postedAt`, `summary`, `descriptionHtml`, `description`, `query`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/naukri-jobs-scraper/api/openapi)

## Good to know

- **Job aggregators and job boards:** a complete daily feed of new Indian jobs in one schema.
- **Recruiters and staffing firms:** see which companies are hiring for which roles and cities, and how many people already applied.
- **HR analytics and salary research:** salary bands in LPA by role, city and experience; demand by skill.
- **Sales teams:** companies that are hiring are companies that are growing; use hiring as a buying signal.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~naukri-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"queries": ["data analyst"], "locations": ["Bangalore"], "postedWithinDays": 3, "maxJobsPerQuery": 50}'
```

### Claude Code

```
claude mcp add --transport http naukri "https://mcp.apify.com/?tools=data_daemon/naukri-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "naukri": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/naukri-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "naukri": {
      "url": "https://mcp.apify.com/?tools=data_daemon/naukri-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/naukri-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/naukri-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/naukri-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/naukri-jobs-scraper.json).

### All 14 input fields

| Field | What it does |
|---|---|
| `queries` | Job titles, skills or company names, one search each (e.g. `data analyst`, `java developer`, `Infosys`). Leave empty and turn on **All jobs** to export the whole board. |
| `allJobs` | Export every job posted on Naukri in the posting window instead of keyword searches (about 12,000 new jobs a day). Searches larger than Naukri's paging limit (~15,000) are split automatically by job function and city. If `postedWithinDays` is empty it is set to 1. |
| `locations` | Cities to search, one search per city (e.g. `Bangalore`, `Mumbai`, `Delhi`, `Pune`, `Hyderabad`). Only jobs whose location names the city are saved: `Delhi` means Delhi itself, `Delhi NCR` also covers Gurugram, Noida, Ghaziabad and Faridabad. A state such as `Karnataka` covers its cities. `Remote` or `Work From Home` finds the remote jobs of all of India. A place Naukri does not know gives no jobs and no charge, and the run names it. Empty = all of India. |
| `experienceYears` | Only jobs open to a candidate with this many years of experience (Naukri's experience filter). |
| `workModes` | Only jobs with these work modes. |
| `postedWithinDays` | Only jobs posted in the last N days (1-30). Empty = any date, including posts older than a year. |
| `sortBy` | Relevance (default) puts true keyword matches first; Naukri's date order mixes in loosely related jobs. All jobs always runs newest first. |
| `keywordInTitle` | Keep only jobs whose title contains every word of the keyword (e.g. `data analyst` keeps "Senior Data Analyst", drops "Business Analyst"). Left-out jobs are not charged. Off by default. |
| `includeDescription` | On (default): opens each job for the full description, applicants, views, role, function, industry, education, employment type and the company's website and address, at no extra charge. Off: faster, search-card fields only (title, company, salary, experience, city, skills, short summary). |
| `maxJobsPerQuery` | Stop each keyword (per city) after this many jobs. Not used with All jobs. |
| `maxJobs` | Stop the run after this many jobs in total. 0 = no limit (the run's maximum cost still applies). |
| `onlyNewSinceLastRun` | On: deliver only jobs that an earlier run with the same `stateName` (or the same search) has not delivered, and skip the rest without charging. If `postedWithinDays` is empty it is set to 3. |
| `stateName` | Optional name for the only-new memory, e.g. `bangalore-data-jobs`. Runs with the same name share one memory. Empty = derived from the keywords, cities, experience and work mode. |
| `skipJobIds` | Naukri job IDs you already have (the `id` field, e.g. `041126017601`); they are skipped and not charged. |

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
| Job | $0.0008 | One Naukri job saved to the dataset, including the full description and job-page details when descriptions are on. Jobs skipped by only-new mode, skipJobIds or the title filter are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Naukri jobs API: newest jobs posted in the last 24 hours](https://apify.com/data_daemon/naukri-jobs-scraper/examples/naukri-jobs-api-new-jobs-last-24-hours)

## When something else fits better

This does not give you: recruiter names or contact details (not collected).

- **Naukri.com website and employer integrations.** Candidate search/apply and employer integration products. Employer integrations are distinct from a public bulk-reading API for job listings.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
