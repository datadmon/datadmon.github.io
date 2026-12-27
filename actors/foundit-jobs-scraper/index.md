---
title: "foundit API: Monster India jobs as JSON | Daemon Data"
description: "foundit.in vacancies: employer, city, experience, skills, salary when shown, full description. Read live at each run. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/foundit-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# foundit API

foundit.in vacancies: employer, city, experience, skills, salary when shown, full description. Read live at each run. 1,000 jobs cost $0.80.

Of 582 data analyst vacancies on foundit read from 8 to 24 December 2026, **4% showed a salary** and 93% came from employers' own career sites.

One search, 14 checks; a vacancy can name several cities. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| City | Bengaluru | Hyderabad | Gurgaon | Pune | Mumbai |
|---|---|---|---|---|---|
| Vacancies | 150 | 55 | 49 | 48 | 32 |

| Job | Company | City | Experience | Posted |
|---|---|---|---|---|
| Senior Data Analyst | Tanla Platforms Limited | Hyderabad | 5 to 7 years | 21 Dec 2026 |
| Manager II, Data Analyst/Engineer | Bristol Myers Squibb | Hyderabad | 5 to 7 years | 21 Dec 2026 |
| Clinical Data Svs Analyst | Accenture | Bengaluru | 3 to 5 years | 21 Dec 2026 |
| Master Data Intercompany Analyst | Atos International | Chennai | 8 to 10 years | 21 Dec 2026 |
| Senior Lead Data Center Engineering Analyst | Sandisk | Bengaluru | 10 to 12 years | 21 Dec 2026 |
| Senior Analyst Salesforce Data Steward | Emerson | Chandigarh | 5 to 7 years | 21 Dec 2026 |

Six real rows, read on 22 December 2026.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/foundit-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 27 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 18 Oct 2026

`data analyst` matched **1,192** open foundit listings (354 in Bangalore, 183 in Delhi NCR, 174 in Hyderabad); **83** of them were posted in the last 7 days. The default run (50 newest `data analyst` jobs with descriptions) finished in 30 seconds on the Apify platform and cost $0.04 plus the $0.001 start fee.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 69497289 |
| `dedupKey` | foundit:69497289 |
| `url` | https://www.foundit.in/job/senior-data-analyst-microchip-technolog... |
| `applyUrl` | https://wd5.myworkdaysite.com/en-US/recruiting/microchiphr/Externa... |
| `title` | Senior Data Analyst |
| `company` | {"id": 488097, "name": "Microchip Technology", "confidential": fals... |
| `locations` | ["Bengaluru / Bangalore"] |
| `locationDetails` | [{"city": "Bengaluru / Bangalore", "state": "Karnataka", "country":... |
| `remote` | false |
| `experienceMinYears` | null |

### All 36 fields

`id`, `dedupKey`, `url`, `applyUrl`, `title`, `company`, `locations`, `locationDetails`, `remote`, `experienceMinYears`, `experienceMaxYears`, `salaryMinInr`, `salaryMaxInr`, `salaryMinLpa`, `salaryMaxLpa`, `salaryCurrency`, `salaryHidden`, `jobTypes`, `employmentTypes`, `industries`, `functions`, `designations`, `skills`, `applicants`, `views`, `postedAt`, `createdAt`, `updatedAt`, `closesAt`, `isActive`, `syndicated`, `urgentlyHiring`, `descriptionHtml`, `description`, `query`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/foundit-jobs-scraper/api/openapi)

## What people use it for

- **Staffing agencies and recruiters.** A daily list of new openings by role, city and experience band, with applicant counts, so you see which mandates are crowded and which companies are hiring right now.
- **Job aggregators and HR-tech products.** foundit as a source with stable job IDs (`dedupKey`), full JD text, de-duplication across keywords and runs, a `syndicated` flag to avoid re-importing postings that originate elsewhere, and an API you can call on a schedule.
- **Compensation and salary-benchmark teams.** INR salary bands by role, experience and city on every posting that discloses pay, with `salaryHidden` on the ones that don't.
- **B2B sales and lead generation.** Companies hiring 20 Java developers or a finance controller are buying tooling and services. Each row carries the company name, profile, industry and foundit company page.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~foundit-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"queries": ["data analyst"], "locations": ["Bangalore"], "postedWithinDays": 7, "includeDescription": true, "maxJobsPerQuery": 50}'
```

### Claude Code

```
claude mcp add --transport http foundit "https://mcp.apify.com/?tools=data_daemon/foundit-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "foundit": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/foundit-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "foundit": {
      "url": "https://mcp.apify.com/?tools=data_daemon/foundit-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/foundit-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/foundit-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/foundit-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/foundit-jobs-scraper.json).

### All 16 input fields

| Field | What it does |
|---|---|
| `queries` | One foundit.in search per keyword, e.g. `data analyst`, `java developer`, `sales manager`, `chartered accountant`, `nurse`. Use role or skill words; put cities in `locations`. Leave the list with one item for a quick first run. |
| `allJobs` | Ignore the keywords and deliver every job foundit lists in the posting window: a full-board feed for job aggregators and labour-market tracking. foundit posts about 2,800 jobs a day (2,815 in the last day on 26 Oct 2026), so `postedWithinDays` defaults to 1 here. `locations`, experience, salary, job types and `maxJobs` still apply; the per-keyword cap does not. Combine with `Only new jobs since the last run` for a daily feed of every new job. |
| `locations` | Optional. Cities as foundit lists them: `Bangalore`, `Mumbai`, `Delhi` (covers Delhi NCR: Gurugram, Noida), `Hyderabad`, `Chennai`, `Pune`, `Kolkata`, `Ahmedabad`, `Remote`. Several cities = any of them. Applied by the site, then checked on each job: the site adds its remote jobs to every city, and those are left out unless they name your city or you add `Remote`. |
| `minExperience` | Only jobs whose experience range reaches at least this many years (0-30). From 1 upwards this also excludes jobs that do not state an experience range; 0 keeps them. |
| `maxExperience` | Only jobs whose experience range starts at or below this many years (0-30). `0` or `1` is a good fresher filter. Many foundit jobs state no range; they are left out when this is set, and not charged. |
| `postedWithinDays` | Only jobs posted or refreshed in the last N days (1-365), e.g. `1` with a daily schedule or `7` for a weekly report. Applied by the site and checked again on each job. |
| `jobTypes` | Optional. Any of `Permanent Job`, `Contract Job`, `Work From Home`, `Internship`, `Temporary`. Several values = any of them. foundit lists no jobs under `Internship` or `Temporary` at present; for internships, search the keyword `intern`. Leave empty for all types. |
| `minSalaryLpa` | Only jobs whose disclosed annual salary range reaches at least this many lakh INR, e.g. `10` = 10 LPA = 1,000,000 INR. Most foundit jobs do not disclose pay or hide it; they are left out when this is set, and not charged. |
| `maxSalaryLpa` | Only jobs whose disclosed annual salary range starts at or below this many lakh INR. Jobs that do not disclose their pay or hide it are left out when this is set, and not charged. |
| `includeDescription` | On (default): one extra request per job adds the full description (HTML and plain text), the company profile, skills with the site's own tags, view count and exact city/state/coordinates. The price per job is the same either way. Off: listing fields only, about twice as fast, enough for counting jobs or sizing a market. |
| `sort` | `newest` (default): newest postings first, best for feeds and schedules. `relevance`: the site's own ranking, best when you only take the first few dozen jobs of a broad keyword. |
| `maxJobsPerQuery` | Stop a keyword after this many new jobs (default 50). Cost: $0.0008 per job with its description, so 50 jobs = $0.04. Raise it for full exports: `data analyst` alone has about 1,200 open jobs and the site serves 100 per page. |
| `maxJobs` | Hard cap on saved jobs for the whole run across all keywords (0 = no cap). |
| `onlyNewSinceLastRun` | On: deliver only jobs that an earlier run with the same `stateName` has not already delivered, and skip the rest without charging. If `postedWithinDays` is empty it is set to 3 so each run stays small. |
| `stateName` | Optional name for this search's memory when `onlyNewSinceLastRun` is on, e.g. `analyst-bangalore-daily`. Leave empty to derive it from the keywords, cities and filters. |
| `skipJobIds` | Array of job IDs you already have (the `id` field from earlier runs), e.g. `["69495391", "69497219"]`. They are skipped before any detail fetch and never charged. Large arrays are fine. |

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
| Job | $0.0008 | One job with its full description: title, company, salary, experience, skills, locations, posted date, apply link. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Data analyst jobs in Bangalore, last 7 days (foundit.in)](https://apify.com/data_daemon/foundit-jobs-scraper/examples/data-analyst-jobs-bangalore)
- [Fresher jobs in India, last 7 days (foundit.in)](https://apify.com/data_daemon/foundit-jobs-scraper/examples/fresher-jobs-india-this-week)
- [Sales jobs in Mumbai posted today (foundit.in)](https://apify.com/data_daemon/foundit-jobs-scraper/examples/sales-jobs-mumbai-today)
- [foundit.in jobs posted today in Mumbai: export to JSON or CSV](https://apify.com/data_daemon/foundit-jobs-scraper/examples/foundit-jobs-posted-today-mumbai-export)
- [Every new foundit job today: full-board feed (sample of 200)](https://apify.com/data_daemon/foundit-jobs-scraper/examples/all-foundit-jobs-full-board-feed)
- [Work From Home Jobs in India on foundit.in (Last 7 Days)](https://apify.com/data_daemon/foundit-jobs-scraper/examples/foundit-work-from-home-remote-jobs-india-7d)

## Questions

### Is there an official foundit API?

No public one. This Actor reads the JSON that the foundit.in website itself loads and exposes it as a REST API with schedules, webhooks and only-new-jobs runs. Compared with an in-house scraper you get no maintenance, no proxies and pay-per-job pricing.

### How much does it cost to scrape foundit?

$0.0008 per job with its full description plus $0.001 per run, so 100 jobs cost about $0.08 and a 50-jobs-a-day feed about $1.25 a month.

### Is it legal to scrape foundit?

The Actor only reads listings that foundit shows to anyone without a login, and it leaves out the recruiter names and phone numbers the API carries. Public job data is generally collected for aggregation, research and recruiting; you remain responsible for complying with foundit's terms of use and the data-protection law that applies to you, especially if you store company data about people.

### Does it return the full job description?

Yes, as HTML and plain text, plus skills, industries, functions, applicant and view counts, salary band when disclosed, the company profile and the direct apply URL.

### Why are so many salaries and experience ranges `null`?

Most postings on foundit are syndicated from employers' career sites without a salary or stated experience band. When the recruiter hides a salary the site does too, and the Actor keeps it hidden (`salaryHidden: true`). Filter on `salaryHidden: false` and non-null `salaryMinLpa` for benchmarking.

### Is foundit the same as Monster India?

Yes. Monster India was renamed foundit in 2022; the site is foundit.in and the data is the same board.

### Does it cover foundit Gulf, Singapore, Malaysia or Indonesia?

Not yet; this Actor covers foundit.in (India, including remote and the occasional overseas posting listed there). Open an issue if you need another region.

### Why does a city return remote jobs only?

foundit answers an unknown city name with its remote jobs. It also adds them to the cities it knows. The Actor leaves out remote jobs that do not name your city, charges nothing for them and tells you in the status message; use the spelling foundit uses (`Bangalore`, `Delhi`, `Mumbai`, `Hyderabad`, `Chennai`, `Pune`, `Kolkata`, `Ahmedabad`, `Remote`).

## When something else fits better

This does not give you: senior management and MBA roles (IIMJobs goes deeper).

- **foundit.in website.** Search for a visitor. No export; syndicated apply links are one click at a time.
- **Naukri, LinkedIn or Indeed Actors.** Larger boards. Different coverage; this API reads foundit only.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
