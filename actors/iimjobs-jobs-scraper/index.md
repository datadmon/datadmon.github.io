---
title: "IIMJobs API: management, MBA and finance jobs | Daemon Data"
description: "IIMJobs vacancies: full description, experience, salary when shown, skills, applicant count. Read live at each run. 1,000 jobs cost $5."
url: https://datadmon.github.io/actors/iimjobs-jobs-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# IIMJobs API

IIMJobs vacancies: full description, experience, salary when shown, skills, applicant count. Read live at each run. 1,000 jobs cost $5.

Half of 88 product manager vacancies on IIMJobs had **more than 273 applicants** when we read them, from 8 to 24 December 2026. 48% asked for five years of experience or more.

One search, 14 checks. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Applicants | Under 100 | 100 to 299 | 300 to 599 | 600 or more |
|---|---|---|---|---|
| Vacancies | 9 | 38 | 30 | 11 |

| Job | Company | City | Experience | Applicants | Posted |
|---|---|---|---|---|---|
| Thermax - Data Analyst - Finance Analytics | Thermax Limited | Pune | 5 to 10 years | 63 | 17 Dec 2026 |
| SMC Squared - Senior Data Analyst… | SMC Squared | Hyderabad | 5 to 8 years | 134 | 17 Dec 2026 |
| Lead - Data Analyst | Youth4 Talent Solutions | Bangalore | 4 to 8 years | 173 | 15 Dec 2026 |
| Principal Data Scientist | DEUTSCHE TELEKOM DIGITAL LABS… | Gurgaon/Gurugram | 9 to 12 years | 5 | 22 Dec 2026 |
| Credit Analyst - Credit Risk & Trade Credit… | Stellaspire | Bangalore | 10 to 15 years | 7 | 22 Dec 2026 |
| Manager - SAP Finance & Data Analytics | ARIN CONSULTANCY | Mumbai | 7 to 10 years | 10 | 21 Dec 2026 |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/iimjobs-jobs-scraper-preview.csv) · Display columns only.

1,000 jobs cost $5

[Open on Apify](https://apify.com/data_daemon/iimjobs-jobs-scraper)

A full $5 Apify credit covers up to 999 jobs with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 18 Oct 2026

`product manager` matched **4,097** open IIMJobs listings and `investment banking` matched **652**. On the first page of `product manager`, the median job already had about **170 applicants**.

## Finish an export, or turn it into a daily feed

After a trial, open **Output, Run summary**. If the export was limited or interrupted, copy `continueImport.input` when it is there; it keeps the original posting window. For daily updates, copy `nextRun.input` from your latest export. It uses a three-day window. Keep `skipJobIds` in both cases, so you do not pay for those jobs again.

On 17 December 2026 a 30-day keyword search saved three jobs. Its continuation skipped those three and saved three others. At today’s list prices each three-job run costs $0.016, including one start. Each run has its own spending limit. Check `deferredDetails` for withheld jobs before you move on.

[Set up a feed of the whole board](https://datadmon.github.io/guides/iimjobs-hirist-full-board-job-feed/) or [send new jobs to Google Sheets](https://datadmon.github.io/guides/iimjobs-new-jobs-google-sheets/).

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 1739557 |
| `dedupKey` | iimjobs:1739557 |
| `site` | iimjobs |
| `url` | https://www.iimjobs.com/j/khatabook-senior-product-manager-1739557 |
| `title` | Khatabook - Senior Product Manager |
| `designation` | Product Manager |
| `company` | {"name": "ADJ UTILITY APPS PRIVATE LIMITED", "domain": "khatabook.c... |
| `recruiter` | {"name": null, "designation": "NA"} |
| `experienceMinYears` | 4 |
| `experienceMaxYears` | 6 |

### All 31 fields

`id`, `dedupKey`, `site`, `url`, `title`, `designation`, `company`, `recruiter`, `experienceMinYears`, `experienceMaxYears`, `salaryHidden`, `locations`, `remote`, `skills`, `mandatorySkills`, `industryIds`, `functionalAreaId`, `categoryId`, `premium`, `brandedJd`, `applicants`, `views`, `postedAt`, `descriptionHtml`, `description`, `query`, `scrapedAt`, `salaryMinLpa`, `salaryMaxLpa`, `otherLocation`, `companyInfoMatched`

[OpenAPI definition](https://apify.com/data_daemon/iimjobs-jobs-scraper/api/openapi)

## What people use it for

- **Executive search and staffing firms.** A daily list of new mid-senior openings by function, city and experience band, plus applicant counts, so you know which mandates are crowded before you pitch.
- **HR-tech products and job aggregators.** The whole IIMJobs board as a daily feed (**All jobs on the board** + only-new mode), with stable job IDs (`dedupKey`), full JD text and de-duplication across runs, through an API you can call on a schedule.
- **Compensation and salary-benchmark teams.** LPA ranges by role, experience band and city on every posting that discloses pay, with an explicit `salaryHidden` flag on the ones that don't.
- **B2B sales and lead generation.** Companies hiring a CFO, finance controller or CHRO are about to buy finance or HR software. Each row includes the company name, domain, industry, size band and AmbitionBox profile.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~iimjobs-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"queries": ["product manager"], "locations": ["Bangalore", "Mumbai"], "postedWithinDays": 7, "includeDescription": true, "maxJobsPerQuery": 50}'
```

### Claude Code

```
claude mcp add --transport http iimjobs "https://mcp.apify.com/?tools=data_daemon/iimjobs-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "iimjobs": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/iimjobs-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "iimjobs": {
      "url": "https://mcp.apify.com/?tools=data_daemon/iimjobs-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/iimjobs-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/iimjobs-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/iimjobs-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/iimjobs-jobs-scraper.json).

### All 13 input fields

| Field | What it does |
|---|---|
| `queries` | One IIMJobs search per keyword, e.g. `product manager`, `chartered accountant`, `investment banking`, `CFO`, `brand manager`. Use role or skill words; put cities in `locations`. Several specific keywords beat one broad one. |
| `allJobs` | Ignore the keywords and deliver every job IIMJobs lists in the posting window: a full-board feed for job aggregators and market tracking. IIMJobs posts about 170 jobs a day (measured 26 Oct 2026). Uses `postedWithinDays` (the last 3 days when empty), `locations`, experience and `maxJobs`; the per-keyword cap does not apply. Combine with `Only new jobs since the last run` for a daily feed of every new job. |
| `locations` | Optional. Cities as IIMJobs lists them: `Mumbai`, `Bangalore`, `Delhi NCR`, `Gurgaon`, `Pune`, `Hyderabad`, `Chennai`, `Remote`, `Anywhere in India`. Matched as whole words on the job's listed locations, upper and lower case alike. `Delhi` also finds jobs listed under `Delhi NCR`; `Delhi NCR` finds only those. |
| `minExperience` | Only jobs whose experience range reaches at least this many years. Integer 0-40. |
| `maxExperience` | Only jobs whose experience range starts at or below this many years. `0` = only jobs that start at 0 years (freshers). Integer 0-40. |
| `postedWithinDays` | Only jobs posted in the last N days. Integer 1-365. Days count in India time, so 1 means today only: use 3 with a daily only-new schedule, 7 for a weekly report. |
| `includeDescription` | By default, include the full HTML and plain text when available. A failed request or a conflicting job ID defers that job without a job charge. A removed detail page or absent text can leave a charged listing blank. Turn off to get listing fields only. |
| `maxJobsPerQuery` | Check up to this many new matching jobs per keyword (default 40). Failed detail requests can leave fewer saved jobs. At list price, 40 jobs cost $0.20 plus the run start. See RUN-SUMMARY.continueImport.input to continue. |
| `maxJobs` | Hard cap on saved jobs for the whole run across all keywords (0 = no cap). |
| `onlyNewSinceLastRun` | Skip jobs already delivered under this feed name. The posting window defaults to 3 days in this mode. After a trial, copy all of RUN-SUMMARY.nextRun.input to exclude the trial rows. Turning this on alone does not import past job IDs. |
| `stateName` | Optional name for this search's memory when `onlyNewSinceLastRun` is on, e.g. `pm-bangalore-daily`. Leave empty to derive it from the keywords, locations and experience filters. |
| `skipJobIds` | Job IDs you already have (the `id` field from earlier runs). They are skipped before any detail fetch and never charged. |
| `site` | Keep `iimjobs` (default) for management, finance, consulting and MBA jobs. Set `hirist` only for IT and tech jobs from Hirist.tech; the output format is the same, and the dedicated Hirist Jobs Scraper documents it. |

## Price

Rows left out by your filters or by only-new mode are free.

| Jobs | List fees with one start unit |
|---|---|
| 100 | $0.501 |
| 1,000 | $5.001 |
| 10,000 | $50.001 |
| 100,000 | $500.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Job | $0.005 | One job with its full description and company profile: title, company, salary, skills, locations, applicants, AmbitionBox rating. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Product manager jobs in India (IIMJobs)](https://apify.com/data_daemon/iimjobs-jobs-scraper/examples/product-manager-jobs-india)
- [Investment banking and finance jobs in India (IIMJobs)](https://apify.com/data_daemon/iimjobs-jobs-scraper/examples/investment-banking-finance-jobs)
- [Management consulting jobs for MBAs (IIMJobs)](https://apify.com/data_daemon/iimjobs-jobs-scraper/examples/consulting-jobs-mba)
- [FP&A jobs in India posted in the last 3 days (IIMJobs)](https://apify.com/data_daemon/iimjobs-jobs-scraper/examples/fpa-jobs-india-last-3-days)
- [Chief of staff and founder's office jobs in India (IIMJobs)](https://apify.com/data_daemon/iimjobs-jobs-scraper/examples/chief-of-staff-founders-office-jobs)
- [HR business partner and talent acquisition jobs (IIMJobs)](https://apify.com/data_daemon/iimjobs-jobs-scraper/examples/hr-business-partner-talent-acquisition-jobs)
- [Private equity and equity research jobs in Mumbai (IIMJobs)](https://apify.com/data_daemon/iimjobs-jobs-scraper/examples/private-equity-equity-research-jobs-mumbai)
- [IIMJobs full-board feed, up to 600 jobs from the last 3 days](https://apify.com/data_daemon/iimjobs-jobs-scraper/examples/all-iimjobs-jobs-full-board-feed)
- [IIMJobs daily feed: only new product manager jobs (schedule it)](https://apify.com/data_daemon/iimjobs-jobs-scraper/examples/iimjobs-jobs-api-daily-feed-new-product-manager-jobs)

## Questions

### How much does it cost to scrape IIMJobs?

$0.005 per job with its full description (plus $0.001 per run), so 100 jobs cost $0.50 and a 50-jobs-a-day feed about $7.50 a month. The price is in force since 3 December 2026 ($0.002 per job before).

### Is there an official IIMJobs API?

No public one. This Actor reads the JSON that the iimjobs.com website itself loads and exposes it as a REST API with schedules, webhooks and only-new-jobs runs.

### Which roles does IIMJobs cover?

Management, consulting, finance, CA/CFA, sales, marketing, HR and MBA-track roles at Indian and global companies, mostly 2 to 25 years of experience.

### Does it return the full job description?

Yes, when available. The default includes the full HTML and plain text. A removed detail page or an empty source description can leave these fields blank. Check `deferredDetails` for jobs withheld after a lookup problem.

### Why is `recruiter.name` null?

IIMJobs shows recruiter names only to logged-in users. The Actor keeps the recruiter's designation and does not work around the site's choice. Company name and domain come from the job; an AmbitionBox profile is included only when its identity matches.

### IIMJobs vs Naukri: which should I scrape?

IIMJobs is curated mid-to-senior management, finance and consulting hiring. Naukri is all levels. For CXO, VP, CA/CFA and MBA roles, IIMJobs has far less noise.

### Can I get IIMJobs and Hirist jobs together?

Yes. [Hirist.tech Jobs Scraper](https://apify.com/data_daemon/hirist-jobs-scraper) uses the same output schema and the same `onlyNewSinceLastRun` mode, so one pipeline handles both boards.

## When something else fits better

This does not give you: tech roles (use Hirist).

- **IIMJobs website and recruiter dashboard.** Search and email alerts for a logged-in user. No export, no API, no applicant counts in bulk.

## Close by

- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
- [Naukri](https://datadmon.github.io/actors/naukri-jobs-scraper/)
