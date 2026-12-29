---
title: "Instahyre API: startup and tech jobs in India | Daemon Data"
description: "Instahyre tech jobs: skills, city, experience, full description, company headcount. Read live at each run. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/instahyre-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# Instahyre API

Instahyre tech jobs: skills, city, experience, full description, company headcount. Read live at each run. 1,000 jobs cost $0.80.

Of 82 Python vacancies on Instahyre read from 8 to 24 December 2026, **39% also asked for Django**, 37% for Flask and 33% for FastAPI.

One search, 14 checks. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Skill asked besides Python | Django | Flask | FastAPI | SQL | PostgreSQL |
|---|---|---|---|---|---|
| Vacancies | 32 | 30 | 27 | 16 | 13 |

| Job | Company | City | Experience | Skills |
|---|---|---|---|---|
| Data Analyst | Penteract Solutions | Bangalore | 2 to 6 years | "Data Analyst", ETL, Oracle |
| Data Analyst | Serosoft | Indore | 3 to 7 years | MySQL, Power BI, Python |
| Data Analyst | AECOM | Ahmedabad | 0 to 4 years | SQL |
| Data Analyst | NatWest | Chennai +1 | 4 to 7 years | AWS, Athena, ETL |
| Data Analyst | Target in India | Bangalore | 2 to 6 years | BigQuery, Hive, Looker |
| Data Analyst | PubScale | Bangalore | 2 to 5 years | Looker, Metabase, NumPy |

Six real rows, read on 22 December 2026.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/instahyre-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 29 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 21 Oct 2026

`python` matched **4,300** open Instahyre jobs (2,600 in Bangalore), `react` 1,600, `data science` 8,000 (title and skill-tag matching is broad), `devops` work-from-home 134. The default run (50 `python` jobs with descriptions) took 22 seconds on the Apify platform on 30 Oct 2026 and cost $0.04 plus the $0.001 start fee; 30 of the 50 were in Bangalore and 22 came from companies under 100 people.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 446412 |
| `dedupKey` | instahyre:446412 |
| `url` | https://www.instahyre.com/job-446412-python-engineer-at-nineleaps-... |
| `applyUrl` | https://www.instahyre.com/job-446412-python-engineer-at-nineleaps-... |
| `title` | Python Engineer |
| `company` | {"id": 5003, "name": "Nineleaps", "tagline": "We build high perform... |
| `locations` | ["Bangalore", "Hyderabad"] |
| `remote` | false |
| `acceptsOutstation` | true |
| `experienceMinYears` | 2 |

### All 19 fields

`id`, `dedupKey`, `url`, `applyUrl`, `title`, `company`, `locations`, `remote`, `acceptsOutstation`, `experienceMinYears`, `experienceMaxYears`, `employmentType`, `skills`, `functions`, `postedAt`, `descriptionHtml`, `description`, `query`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/instahyre-jobs-scraper/api/openapi)

## What people use it for

- **Tech recruiters and staffing agencies.** A daily list of new openings by skill, city, experience band and company size, with the hiring company's headcount and founding year, so you know which startups and product companies are hiring right now.
- **Job aggregators and HR-tech products.** Instahyre as a source with stable job IDs (`dedupKey`), full JD text, de-duplication across keywords and runs, and an API you can call on a schedule. Same conventions as the IIMJobs, Hirist and Foundit Actors by the same publisher.
- **B2B sales and lead generation.** A company hiring five backend engineers is buying cloud, tooling and services. Each row carries the company name, size, tagline, website and logo.
- **Workforce and market analysts.** Demand by skill, city, experience band and company size over time; share of remote roles; which skills large companies ask for versus startups.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~instahyre-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"queries": ["python"], "locations": ["Bangalore"], "companySizes": ["small", "medium"], "includeDescription": true, "maxJobsPerQuery": 50}'
```

### Claude Code

```
claude mcp add --transport http instahyre "https://mcp.apify.com/?tools=data_daemon/instahyre-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "instahyre": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/instahyre-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "instahyre": {
      "url": "https://mcp.apify.com/?tools=data_daemon/instahyre-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/instahyre-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/instahyre-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/instahyre-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/instahyre-jobs-scraper.json).

### All 16 input fields

| Field | What it does |
|---|---|
| `queries` | One Instahyre search per item, matched against job titles and skill tags, e.g. `python`, `react`, `data science`, `devops`, `product management`, `java developer`. Put cities in `locations`. Leave the list with one item for a quick first run. |
| `allJobs` | Ignore the keywords and deliver the open jobs of the whole board, for job aggregators and tech-hiring trackers. One search reaches the first 9,975 jobs, because Instahyre opens no result past that; it listed about 131,800 open jobs on 23 Dec 2026. For more of the board, run one search per city, company size or `experienceYears`; each reaches up to 9,975 jobs, and the status message says how many were not reached. Instahyre has no date filter, so combine it with `Only new jobs since the last run`: later runs open only the jobs they have not delivered. `locations`, company size, job type and `maxJobs` still apply; the per-keyword cap does not. |
| `locations` | Optional. Cities as Instahyre lists them: `Bangalore`, `Mumbai`, `Delhi`, `Gurgaon`, `Noida`, `Hyderabad`, `Chennai`, `Pune`, `Kolkata`, `Ahmedabad`, or `Work From Home` for remote roles; regions such as `South India` and about 300 smaller cities also work. Several cities = any of them. Common alternative spellings (`Bengaluru`, `Gurugram`, `Bombay`, `Remote`) are mapped. An unknown name is left out and named in the status message; when no name is known, the run stops before its first search and charges nothing. |
| `minExperience` | Only jobs whose stated experience range reaches at least this many years (0-30). Checked on each job page; jobs that state no range are kept. |
| `maxExperience` | Only jobs whose stated experience range starts at or below this many years (0-30). `1` or `2` is a good early-career filter. |
| `experienceYears` | Instahyre's own experience filter: only jobs open to a candidate with exactly this many years (the job's range must cover it). Applied by the site before anything is fetched, so it is the cheapest way to narrow a search; combine with `minExperience`/`maxExperience` for a band. |
| `postedWithinDays` | Only jobs posted in the last N days (1-365). Instahyre keeps jobs open for months and its search has no date filter, so the Actor reads the posting date from each job page and leaves out older jobs without charging. In only-new mode the jobs that are left out are remembered too, so later runs do not re-check them. |
| `companySizes` | Optional. Any of `small` (under 50 employees), `medium` (50 to 199) and `large` (200 or more): Instahyre's own bands. The site shows headcounts in steps: 1 and 10 are small, 50 is medium, 200, 500 and 1,000 are large. Several values = any of them. Applied by the site, then checked on each job. |
| `jobType` | `all` (default), `full-time` or `internship`. Applied by the site. |
| `companies` | Optional. Only jobs posted by these companies, e.g. `Amazon`, `Deutsche Telekom Digital Labs`. Several names = any of them. Applied by the site; combine with an empty keyword list to watch everything a company posts. |
| `includeDescription` | On (default): one extra request per job reads the public job page and adds the full description (HTML and plain text), posting date, experience range, employment type, job functions and the company website. The price per job is the same either way. Off: listing fields only (title, company profile, cities, skills, URL), about three times as fast, enough for counting jobs or sizing a market. |
| `maxJobsPerQuery` | Stop a keyword after this many new jobs (default 50). Cost: $0.0008 per job with its description, so 50 jobs = $0.04. Raise it for full exports: `python` alone matches about 19,900 open jobs (23 Dec 2026), of which one search reaches 9,975; the site serves 35 per page. |
| `maxJobs` | Hard cap on saved jobs for the whole run across all keywords (0 = no cap). |
| `onlyNewSinceLastRun` | On: deliver only jobs that an earlier run with the same `stateName` has not already delivered, and skip the rest without charging. Set `maxJobsPerQuery` high enough for the first run to take the whole result list (or add `postedWithinDays`), so later runs really return only new postings. |
| `stateName` | Optional name for this search's memory when `onlyNewSinceLastRun` is on, e.g. `python-bangalore-daily`. Leave empty to derive it from the keywords, cities and filters. Use a new name to start over. |
| `skipJobIds` | Array of job IDs you already have (the `id` field from earlier runs), e.g. `["424473", "441980"]`. They are skipped before any page fetch and never charged. Large arrays are fine. |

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
| Job | $0.0008 | One job with its full description: title, company profile, experience range, skills, functions, locations, posted date, job URL. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Python jobs in Bangalore at startups (Instahyre)](https://apify.com/data_daemon/instahyre-jobs-scraper/examples/python-jobs-bangalore-startups)

## Questions

### Is there an official Instahyre API?

No public one. This Actor reads the JSON that the Instahyre website itself loads for its job search, plus the public job pages, and exposes them as a REST API with schedules, webhooks and only-new-jobs runs. Compared with an in-house scraper you get no maintenance, no proxies and pay-per-job pricing.

### How much does it cost to scrape Instahyre?

$0.0008 per job with its full description plus $0.001 per run, so 100 jobs cost about $0.08 and a 50-jobs-a-day feed about $1.25 a month.

### Is it legal to scrape Instahyre?

The Actor only reads job pages and search results that Instahyre shows without a login, and it does not output recruiter names or look up e-mail addresses. Public job data is generally collected for aggregation, research and recruiting; you remain responsible for complying with Instahyre's terms of use and the data-protection law that applies to you.

### Does it include recruiter emails, salaries or applicant counts?

No. Instahyre does not publish salary ranges or applicant counts on public job pages, and this Actor only reads public data and deliberately leaves out recruiter contact details.

### Does it return the full job description?

Yes, as HTML and plain text, plus the experience range, posting date, job functions, skills and the company profile with headcount, founding year and website.

### Why is the posting date old on many jobs?

Instahyre keeps a job open until the employer closes it, so a feed without `postedWithinDays` includes jobs posted months ago (the 30 Oct 2026 default run returned posting dates from March 2022 to the same day). Use `postedWithinDays` for recent postings, or only-new mode, which after the first run delivers only jobs that are new on the site.

### Why does a city return nothing?

The site only accepts the location names it lists; the Actor maps the common alternative spellings and names any location it had to ignore in the status message. Use `Bangalore`, `Delhi`, `Gurgaon`, `Noida`, `Mumbai`, `Hyderabad`, `Chennai`, `Pune`, `Kolkata`, `Ahmedabad` or `Work From Home`.

## When something else fits better

This does not give you: salary or applicant counts (the site does not publish them).

- **Instahyre website.** Candidate and employer accounts. No export or API; salary and applicant counts are not shown publicly anywhere.
- **Hirist or IIMJobs APIs (same publisher).** Applicant counts and salary bands. Different boards; Instahyre is the one with company headcount and size filters.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
