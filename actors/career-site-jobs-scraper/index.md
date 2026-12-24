---
title: "Career site jobs API: Workday, Greenhouse, Lever | Daemon Data"
description: "Open jobs from company career sites: title, place, salary range, description, apply link. Read live at each run. 1,000 jobs cost $1."
url: https://datadmon.github.io/actors/career-site-jobs-scraper/
updated: 2026-12-24
publisher: Daemon Data
---

# Career site jobs API

Open jobs from company career sites: title, place, salary range, description, apply link. Read live at each run. 1,000 jobs cost $1.

Of 554 vacancies read from employer career sites from 8 to 24 December 2026, **58% stated a salary**.

Newest vacancies across employers, 14 checks; not a sample of every employer. 40 of our 40 checks from 8 November to 24 December 2026 returned rows.

| System | Vacancies | Salary stated | Remote or on-site stated |
|---|---|---|---|
| Greenhouse | 406 | 62% | under 1% |
| Ashby | 118 | 55% | 98% |
| SmartRecruiters | 30 | 10% | 100% |

| Job | Company | Place | From | Posted |
|---|---|---|---|---|
| HR Assistant | MedElite Group, LLC. | Brooklyn, NY | Greenhouse | 21 Dec 2026 |
| 2nd Shift Auto Body Technician – $4,000… | Carvana | Heath, Ohio | Greenhouse | 16 Dec 2026 |
| Arabic Speaking Behavior Technician | Centria Autism | Hamtramck, Michigan, United… | Greenhouse | 18 Dec 2026 |
| Aide à domicile H/F | Ouihelp | Ailly sur somme | Greenhouse | 19 Dec 2026 |
| Compliance Operations Lead | Sailorhealth | New York City (Soho) | Ashby | 21 Dec 2026 |
| Accounts Payable Specialist | EquipmentShare | Columbia, MO (Headquarters) | Greenhouse | 15 Dec 2026 |

Six real rows, read on 22 December 2026.

1,000 jobs cost $1

[Open on Apify](https://apify.com/data_daemon/career-site-jobs-scraper)

The free $5 a month on Apify covers about 5,000 jobs.

List price, checked 24 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | ashby:ramp:34413f8d-26bf-4bbc-8ade-eb309a0e2245 |
| `jobId` | 34413f8d-26bf-4bbc-8ade-eb309a0e2245 |
| `title` | Security Engineer, Cloud |
| `platform` | ashby |
| `company` | Ramp |
| `legalEntity` | null |
| `careerSite` | https://jobs.ashbyhq.com/ramp |
| `requisitionId` | null |
| `url` | https://jobs.ashbyhq.com/ramp/34413f8d-26bf-4bbc-8ade-eb309a0e2245 |
| `applyUrl` | https://jobs.ashbyhq.com/ramp/34413f8d-26bf-4bbc-8ade-eb309a0e2245... |

### All 37 fields

`id`, `platform`, `company`, `legalEntity`, `careerSite`, `jobId`, `requisitionId`, `title`, `url`, `applyUrl`, `locations`, `country`, `workplaceType`, `department`, `team`, `employmentType`, `experienceLevel`, `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `salaryText`, `postedAt`, `postedText`, `descriptionHtml`, `description`, `scrapedAt`, `organization`, `date_posted`, `locations_derived`, `description_text`, `ai_work_arrangement`, `ai_salary_min_value`, `ai_salary_max_value`, `ai_salary_currency`, `ai_salary_unit_text`, `source`

[OpenAPI definition](https://apify.com/data_daemon/career-site-jobs-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~career-site-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"careerSiteUrls": ["https://boards.greenhouse.io/airbnb", "https://jobs.lever.co/palantir", "https://jobs.ashbyhq.com/ramp", "https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite"], "keywords": ["engineer"], "maxJobsPerSite": 50}'
```

### Claude Code

```
claude mcp add --transport http career-site "https://mcp.apify.com/?tools=data_daemon/career-site-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "career-site": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/career-site-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "career-site": {
      "url": "https://mcp.apify.com/?tools=data_daemon/career-site-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/career-site-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/career-site-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/career-site-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/career-site-jobs-scraper.json).

### All 17 input fields

| Field | What it does |
|---|---|
| `careerSiteUrls` | Company careers pages on Workday (`https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite`), Greenhouse (`https://boards.greenhouse.io/airbnb`), Lever (`https://jobs.lever.co/palantir`), Ashby (`https://jobs.ashbyhq.com/ramp`) or SmartRecruiters (`https://jobs.smartrecruiters.com/BoschGroup`). Short forms like `greenhouse:airbnb` work too. **Leave empty to search every company in the built-in list** (cross-company search, see below). |
| `keywords` | Keep jobs whose title contains all words of any keyword (`data engineer`, `account executive`). Prefix match: `engineer` also matches "Engineering". Japanese, Chinese, Korean and Thai words are found anywhere in the title. Empty = all jobs. |
| `excludeKeywords` | Drop jobs whose title matches any of these (same matching as title keywords), e.g. `senior`, `intern`. Applied before anything is charged. |
| `locations` | Keep jobs whose location or country contains any of these (`New York`, `London`, `Remote`) as whole words; accents and capitals do not matter. A two-letter text is a code: `CA` finds "Palo Alto, CA", not "Canberra". Country names also match the country's code and big cities, so `United States` finds "San Francisco, CA" and `Korea` finds "Seoul". Empty = everywhere. |
| `workplaceTypes` | Keep only these workplace types (as the employer states them). Jobs that state none are left out and not charged. |
| `postedWithinDays` | Only jobs first published in the last N days. Empty = all open jobs (cross-company search: last 7 days). |
| `includeDescription` | On (default): the full job description as text and HTML. Workday and SmartRecruiters read each job page for it; the price is the same either way. Off: Workday job pages are still read where a location or workplace filter needs them. |
| `maxJobsPerSite` | Stop each career site after this many jobs. Workday sites with more than 2,000 jobs are split by job family automatically when you ask for more. |
| `maxJobs` | Stop the run after this many jobs in total. Empty = no limit for your own career sites, 100 for a cross-company search; 0 = no limit. |
| `searchAllCompanies` | On: search the built-in company list as well as the career-site URLs you gave. Off (default): the list is searched only when no URL is given. |
| `platforms` | Cross-company search only: search companies on these platforms. Empty = all five. |
| `maxCompanies` | Cross-company search only: search at most this many companies from the list (most active boards first, platforms mixed). Empty or 0 = the whole list, within the time limit. |
| `maxSearchSeconds` | Cross-company search: stop searching after this many seconds and finish with the jobs found. Default 240, so a synchronous API call (5-minute limit) gets its results; 0 = until the run timeout. With 'Also search the built-in company list' on, the limit covers your own URLs too. |
| `compatibleOutput` | Also write each job under the key names many existing career-site job API clients read: `organization`, `date_posted`, `locations_derived`, `description_text`, `ai_work_arrangement`, `ai_salary_min_value`, `ai_salary_max_value`, `ai_salary_currency`, `ai_salary_unit_text`, `source`. Empty = on when the input uses `titleSearch`, `locationSearch`, `timeRange`, `ats` or another field name of those clients (`limit` alone does not count), off otherwise. |
| `onlyNewSinceLastRun` | On: deliver only jobs an earlier run with the same `stateName` (or the same sites and filters) has not delivered; skip the rest without charging. Off (default): every matching job. |
| `stateName` | Optional name for the only-new memory, e.g. `fintech-companies-us`. Empty = derived from the sites and filters. |
| `skipJobIds` | `id` or `jobId` values you already have; skipped and not charged. |

## Price

Rows left out by your filters or by only-new mode are free.

| Jobs | Cost with one start |
|---|---|
| 100 | $0.10 |
| 1,000 | $1 |
| 10,000 | $10 |
| 100,000 | $100 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Job | $0.001 | One job posting saved to the dataset, with the full description when descriptions are on. Jobs left out by the filters, skipped by only-new mode or skipJobIds are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Workday jobs: software engineer jobs posted in the last 7 days](https://apify.com/data_daemon/career-site-jobs-scraper/examples/workday-jobs-api-software-engineer-jobs-last-7-days)
- [Greenhouse, Lever and Ashby jobs: data engineer, last 7 days](https://apify.com/data_daemon/career-site-jobs-scraper/examples/greenhouse-lever-ashby-jobs-api-data-engineer-last-7-days)

## When something else fits better

This does not give you: Oracle Recruiting Cloud sites (use the Oracle Actor); employers not on the list unless their URL is given.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Naukri](https://datadmon.github.io/actors/naukri-jobs-scraper/)
