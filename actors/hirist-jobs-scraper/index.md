---
title: "Hirist API: IT and tech jobs in India | Daemon Data"
description: "Hirist vacancies: skills, experience, full description, applicants, employer rating. Read live at each run. 1,000 jobs cost $5."
url: https://datadmon.github.io/actors/hirist-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# Hirist API

Hirist vacancies: skills, experience, full description, applicants, employer rating. Read live at each run. 1,000 jobs cost $5.

The middle Python vacancy on Hirist had **320 applicants** and 1,346 views when we read it, counted over 63 vacancies from 8 to 24 December 2026.

One search, 14 checks. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Applicants | Under 100 | 100 to 299 | 300 to 599 | 600 or more |
|---|---|---|---|---|
| Vacancies | 3 | 26 | 19 | 15 |

| Job | Company | City | Experience | Applicants | Posted |
|---|---|---|---|---|---|
| Python Developer | Techno Comp | Bangalore | 5 to 7 years | 799 | 17 Dec 2026 |
| Full Stack Developer - Python/React | Thompsons Hr Consulting | Chennai | 5 to 8 years | 82 | 18 Dec 2026 |
| Tiger Analytics - Senior Full Stack… | Tiger Analytics | Bangalore +2 | 7 to 10 years | 273 | 19 Dec 2026 |
| Python Developer - AI/ML | Vy Systems | Bangalore | 6 to 11 years | 123 | 18 Dec 2026 |
| API Developer - Java/Python | TechnoGen | Hyderabad | 5 to 9 years | 306 | 18 Dec 2026 |
| Latinem - Senior PHP Developer… | LATINEM PRIVATE LIMITED | Hyderabad | 5 to 10 years | 125 | 17 Dec 2026 |

Six real rows, read on 22 December 2026.

1,000 jobs cost $5

[Open on Apify](https://apify.com/data_daemon/hirist-jobs-scraper)

A full $5 Apify credit covers up to 999 jobs with one start unit at this rate.

List price, checked 29 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 18 Oct 2026

`data engineer` matched **3,420** open Hirist jobs (239 posted in the last 7 days), `python developer` **1,884** and `java` **730**. Most rows carry an AmbitionBox company profile, and the median `python developer` job had about 240 applicants.

## Finish an export, or turn it into a daily feed

After a trial, open **Output, Run summary**. If the export was limited or interrupted, copy `continueImport.input` when it is there; it keeps the original posting window. For daily updates, copy `nextRun.input` from your latest export. It uses a three-day window. Keep `skipJobIds` in both cases, so you do not pay for those jobs again.

On 17 December 2026 a 30-day keyword search saved three jobs. Its continuation skipped those three and saved three others. At today’s list prices each three-job run costs $0.016, including one start. Each run has its own spending limit. Check `deferredDetails` for withheld jobs before you move on.

[Set up a feed of the whole board](https://datadmon.github.io/guides/iimjobs-hirist-full-board-job-feed/) or [send new jobs to Google Sheets](https://datadmon.github.io/guides/iimjobs-new-jobs-google-sheets/).

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 1677571 |
| `dedupKey` | hirist:1677571 |
| `site` | hirist |
| `url` | https://www.hirist.tech/j/evalueserve-python-developer-data-struct... |
| `title` | Evalueserve - Python Developer - Data Structure & Algorithm |
| `designation` | Python Developer |
| `company` | {"name": "Evalueserve", "domain": "evalueserve.com", "confidential"... |
| `recruiter` | {"name": null, "designation": "Assistant Manager TA"} |
| `experienceMinYears` | 5 |
| `experienceMaxYears` | 9 |

### All 31 fields

`id`, `dedupKey`, `site`, `url`, `title`, `designation`, `company`, `recruiter`, `experienceMinYears`, `experienceMaxYears`, `salaryHidden`, `locations`, `remote`, `skills`, `mandatorySkills`, `industryIds`, `functionalAreaId`, `categoryId`, `premium`, `brandedJd`, `applicants`, `views`, `postedAt`, `descriptionHtml`, `description`, `query`, `scrapedAt`, `salaryMinLpa`, `salaryMaxLpa`, `otherLocation`, `companyInfoMatched`

[OpenAPI definition](https://apify.com/data_daemon/hirist-jobs-scraper/api/openapi)

## What people use it for

- **IT staffing and tech recruiting firms.** Every new Java, data or DevOps opening by city and experience band, with applicant counts, so you can see which roles are under-supplied.
- **HR-tech products and job aggregators.** The whole Hirist board as a daily feed (**All jobs on the board** + only-new mode), with stable job IDs (`dedupKey`), full JD text and de-duplication across keywords and runs, on the same schema as our IIMJobs scraper: one integration covers India tech and management hiring.
- **Skills-demand and salary analysts.** Count skill tags across thousands of postings (mandatory vs nice-to-have) and track demand for Kafka, Snowflake, GenAI or SAP by city and seniority.
- **B2B sales (tech-stack intent).** A company hiring three Snowflake engineers is a Snowflake account. Rows include the company name, domain, industry, size band, AmbitionBox profile and skills.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~hirist-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"queries": ["python developer"], "locations": ["Bangalore"], "postedWithinDays": 7, "includeDescription": true, "maxJobsPerQuery": 50}'
```

### Claude Code

```
claude mcp add --transport http hirist "https://mcp.apify.com/?tools=data_daemon/hirist-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "hirist": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/hirist-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "hirist": {
      "url": "https://mcp.apify.com/?tools=data_daemon/hirist-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/hirist-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/hirist-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/hirist-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/hirist-jobs-scraper.json).

### All 13 input fields

| Field | What it does |
|---|---|
| `queries` | One Hirist.tech search per keyword, e.g. `python developer`, `data engineer`, `devops`, `react native`, `sap abap`. Use role or skill words; put cities in `locations`. Several specific keywords beat one broad one. |
| `allJobs` | Ignore the keywords and deliver every job Hirist lists in the posting window: a full-board feed for job aggregators and market tracking. Hirist posts about 140 jobs a day (measured 26 Oct 2026). Uses `postedWithinDays` (the last 3 days when empty), `locations`, experience and `maxJobs`; the per-keyword cap does not apply. Combine with `Only new jobs since the last run` for a daily feed of every new job. |
| `locations` | Optional. Cities as Hirist lists them: `Bangalore`, `Hyderabad`, `Pune`, `Chennai`, `Gurgaon`, `Noida`, `Mumbai`, `Remote`, `Anywhere in India`. Matched as whole words on the job's listed locations, upper and lower case alike. `Delhi` also finds jobs listed under `Delhi NCR`; `Delhi NCR` finds only those. |
| `minExperience` | Only jobs whose experience range reaches at least this many years. Integer 0-40. |
| `maxExperience` | Only jobs whose experience range starts at or below this many years. `0` = only jobs that start at 0 years (freshers). Integer 0-40. |
| `postedWithinDays` | Only jobs posted in the last N days. Integer 1-365. Days count in India time, so 1 means today only: use 3 with a daily only-new schedule, 7 for a weekly report. |
| `includeDescription` | By default, include the full HTML and plain text when available. A failed request or a conflicting job ID defers that job without a job charge. A removed detail page or absent text can leave a charged listing blank. Turn off to get listing fields only. |
| `maxJobsPerQuery` | Check up to this many new matching jobs per keyword (default 40). Failed detail requests can leave fewer saved jobs. At list price, 40 jobs cost $0.20 plus the run start. See RUN-SUMMARY.continueImport.input to continue. |
| `maxJobs` | Hard cap on saved jobs for the whole run across all keywords (0 = no cap). |
| `onlyNewSinceLastRun` | Skip jobs already delivered under this feed name. The posting window defaults to 3 days in this mode. After a trial, copy all of RUN-SUMMARY.nextRun.input to exclude the trial rows. Turning this on alone does not import past job IDs. |
| `stateName` | Optional name for this search's memory when `onlyNewSinceLastRun` is on, e.g. `python-bangalore-daily`. Leave empty to derive it from the keywords, locations and experience filters. |
| `skipJobIds` | Job IDs you already have (the `id` field from earlier runs). They are skipped before any detail fetch and never charged. |
| `site` | Keep `hirist` (default) for IT and tech jobs. Set `iimjobs` only for management, finance and MBA jobs from IIMJobs.com; the output format is the same, and the dedicated IIMJobs Jobs Scraper documents it. |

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

- [Python developer jobs in Bangalore posted this week (Hirist)](https://apify.com/data_daemon/hirist-jobs-scraper/examples/python-jobs-bangalore-this-week)
- [Remote tech jobs in India (Hirist)](https://apify.com/data_daemon/hirist-jobs-scraper/examples/remote-tech-jobs-india)
- [Fresher and entry-level IT jobs in India (0–2 years)](https://apify.com/data_daemon/hirist-jobs-scraper/examples/fresher-it-jobs-india)
- [DevOps engineer jobs in India, last 3 days (Hirist)](https://apify.com/data_daemon/hirist-jobs-scraper/examples/devops-engineer-jobs-last-3-days)
- [Hirist tech jobs feed, up to 600 from the last 3 days](https://apify.com/data_daemon/hirist-jobs-scraper/examples/all-hirist-tech-jobs-full-board-feed)
- [Data engineer jobs in India posted this week (Hirist)](https://apify.com/data_daemon/hirist-jobs-scraper/examples/data-engineer-jobs-india-this-week)
- [AI, machine learning and GenAI engineer jobs in India this week](https://apify.com/data_daemon/hirist-jobs-scraper/examples/ai-ml-engineer-jobs-india-this-week-hirist)
- [Hirist daily feed: only new Python developer jobs (schedule it)](https://apify.com/data_daemon/hirist-jobs-scraper/examples/hirist-jobs-api-daily-feed-new-python-developer-jobs)

## Questions

### How much does it cost to scrape Hirist jobs?

$0.005 per job with its full description (plus $0.001 per run at the default memory, one more per GB above 1 GB), so a 100-job run costs $0.501 and a 34-jobs-a-day feed about $5 a month. The price is in force since 3 December 2026 ($0.002 per job before).

### Is there a Hirist API?

Not a public one. This Actor reads the JSON the hirist.tech site itself loads and exposes it as a REST API with schedules, webhooks and only-new-jobs runs.

### Is Hirist.tech real or fake?

Hirist.tech is a legitimate Indian tech job board owned by Info Edge, the Naukri group. Every row links to the original posting, so you can verify it.

### Can I filter by city and experience?

Yes: `locations`, `minExperience`, `maxExperience` and `postedWithinDays`. A single city is passed to Hirist's own search; several cities are matched on our side.

### Does it return the full job description?

Yes, when available. The default includes the full HTML and plain text. A removed detail page or an empty source description can leave these fields blank. Check `deferredDetails` for jobs withheld after a lookup problem.

### Why is `recruiter.name` null?

Hirist shows recruiter names only to logged-in users. The Actor keeps the recruiter's designation and does not work around the site's choice. Company name and domain come from the job; an AmbitionBox profile is included only when its identity matches.

### Hirist vs Naukri?

Hirist is tech-only and every posting carries skill tags and an experience band, which makes it cleaner for skills analytics. Naukri is broader and noisier.

### Can I get Hirist and IIMJobs jobs together?

Yes. [IIMJobs Jobs Scraper](https://apify.com/data_daemon/iimjobs-jobs-scraper) uses the same output schema and the same `onlyNewSinceLastRun` mode, so one pipeline handles both boards.

## When something else fits better

This does not give you: non-tech roles (use IIMJobs).

- **Hirist.tech website.** Search and alerts for a logged-in user. No bulk export or API.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
- [Naukri](https://datadmon.github.io/actors/naukri-jobs-scraper/)
