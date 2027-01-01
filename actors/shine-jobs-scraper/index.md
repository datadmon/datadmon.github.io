---
title: "Shine.com API: India jobs with salary range | Daemon Data"
description: "Shine refused our search on 2 January 2027. Wait before retrying. A start fee applies even if no jobs are returned. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/shine-jobs-scraper/
updated: 2027-01-02
publisher: Daemon Data
---

# Shine.com API

Shine refused our search on 2 January 2027. Wait before retrying. A start fee applies even if no jobs are returned. 1,000 jobs cost $0.80.

**12% of 612 Python vacancies** on Shine read from 8 to 24 December 2026 showed a salary; the middle upper limit was ₹16 lakh a year.

One search, 13 checks. 40 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Experience asked | 0 or 1 year | 2 to 4 | 5 to 7 | 8 or more |
|---|---|---|---|---|
| Vacancies | 155 | 157 | 200 | 100 |

| Job | Company | City | Experience | Posted |
|---|---|---|---|---|
| Insurance Pricing Analyst | Eliterecruitments | All India | 0 years | 21 Dec 2026 |
| Business Analyst - BA | E Web Guide. | Delhi | 0 years | 21 Dec 2026 |
| Azure Databricks Sr.Architect | Birlasoft Limited | Pune | 12 to 16 years | 21 Dec 2026 |
| BPO F & A Operations Processing Senior… | NTT DATA Services | Gurugram | 0 to 4 years | 21 Dec 2026 |
| Financial Analyst | BASUDHAMAX MULTITRADE PRIVATE… | Chittoor +9 | 1 to 5 years | 21 Dec 2026 |
| Payment Analyst - Transactions | Bask HR Consulting Pvt. Ltd. | All India | 4 to 9 years | 21 Dec 2026 |

Six real rows, read on 22 December 2026.

**Pause retries.** Our Python jobs search returned HTTP 403. Each start costs $0.001 at list price for up to 1 GB, even if the search fails. Check the log and saved rows before starting again.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/shine-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 30 Oct 2026

the default run (50 newest `python` jobs with descriptions) took 23 seconds on the Apify platform and cost $0.04 plus the $0.001 start fee. All 50 had a description, 19 showed a salary range, every posting was 1-3 days old, and the cities were Pune 18, Bangalore 17, Hyderabad 16, Chennai 7. On 26 Oct 2026, `data analyst` in Bangalore and Pune with 2 years of experience, posted in the last 3 days, gave 20 jobs from the first few pages (98 others were older, elsewhere or for another experience band, and were not charged).

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 19927000 |
| `url` | https://www.shine.com/jobs/senioor-accountant/shamisha-resources-m... |
| `title` | Senioor Accountant |
| `company` | Shamisha Resources Management LLP Hiring For A leading Pharma comp... |
| `companyId` | 508638 |
| `locations` | ["Mumbai City"] |
| `experienceText` | 6 to 10 Yrs |
| `experienceMinYears` | 6 |
| `experienceMaxYears` | 10 |
| `salaryText` | 8 - 18 Lakh/Yr |

### All 29 fields

`id`, `url`, `title`, `company`, `companyId`, `companyLogo`, `locations`, `places`, `experienceText`, `experienceMinYears`, `experienceMaxYears`, `salaryText`, `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `skills`, `industry`, `functions`, `employmentType`, `badges`, `instantApply`, `postedAt`, `validThrough`, `description`, `descriptionHtml`, `searchTerm`, `searchCity`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/shine-jobs-scraper/api/openapi)

## What people use it for

- **Job aggregators and job-alert apps.** Shine as a source with stable ids, salary, experience band, full description and de-duplication across keywords and runs. Same conventions as the IIMJobs, Hirist, Foundit, Instahyre and Apna Actors by the same publisher.
- **Recruiters and staffing agencies.** Who is hiring accountants in Mumbai or Java developers in Pune this week, at what salary and experience.
- **Salary and labour-market analysts.** Salary ranges by role, city, experience and industry, with dates for trend lines; many Shine employers state a range (19 of 50 on the 30 Oct 2026 default run).
- **B2B sales and lead generation.** Companies with many open roles in a function are buying tools and services for it.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~shine-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"searchTerms": ["data analyst"], "cities": ["Pune"], "postedWithinDays": 7, "includeDescription": true, "maxJobsPerSearch": 50}'
```

### Claude Code

```
claude mcp add --transport http shine "https://mcp.apify.com/?tools=data_daemon/shine-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "shine": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/shine-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "shine": {
      "url": "https://mcp.apify.com/?tools=data_daemon/shine-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/shine-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/shine-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/shine-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/shine-jobs-scraper.json).

### All 10 input fields

| Field | What it does |
|---|---|
| `searchTerms` | Job titles or skills, one Shine search each, e.g. `python`, `data analyst`, `accountant`, `sales executive`, `java developer`, `nurse`. Leave empty to list all jobs (in the given cities, or in India). A job found by two searches is saved and charged once. |
| `cities` | Cities as Shine names them, e.g. `Bangalore`, `Mumbai`, `Delhi`, `Gurgaon`, `Noida`, `Hyderabad`, `Pune`, `Chennai`, `Kolkata`, `Ahmedabad`, `Navi Mumbai`. Each keyword runs once per city. Shine also suggests jobs in nearby cities; the Actor keeps only jobs located in the city you asked for. `Delhi` is the city only; type `Delhi NCR` to keep Gurgaon, Noida, Faridabad and Ghaziabad too. |
| `experienceYears` | Only jobs whose experience range covers this many years, e.g. 2 keeps "1 to 3 Yrs" and "0 to 4 Yrs" but not "5 to 8 Yrs". |
| `postedWithinDays` | Only jobs posted in the last N days (e.g. 1 for a daily feed). Results are read newest first, so the search stops at the first page of older jobs. 0 or empty = any date. |
| `includeDescription` | Open each job page for the full description (text + HTML), numeric salary range, industry, function, employment type and expiry date. Turn off for a fast list of titles, companies, cities, experience, salary text and skills. Price is the same either way. |
| `maxJobsPerSearch` | Cap for each keyword (and city). Newest jobs come first. 0 = no cap (a popular keyword can have tens of thousands of jobs; set a maximum cost per run). |
| `maxJobs` | Stop after this many saved jobs. |
| `onlyNewSinceLastRun` | For schedules: remember delivered job ids (in a named key-value store in your account) and save only jobs that earlier runs with the same settings did not deliver. |
| `stateName` | Name of the only-new memory. Empty = derived from the keywords, cities and experience. |
| `skipJobIds` | Shine job ids you already have (the `id` field). They are neither fetched, saved nor charged. |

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
| Job | $0.0008 | One Shine job saved to the dataset: id, URL, title, company, cities, experience range, salary (text and numbers), skills, industry, function, employment type, badges, posting and expiry dates and the full description (text + HTML). Skipped or filtered jobs are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Accountant jobs in Mumbai posted this week (Shine)](https://apify.com/data_daemon/shine-jobs-scraper/examples/accountant-jobs-mumbai-shine)

## Questions

### Is there an official Shine API?

Not a public one. This Actor reads Shine's public search and job pages, which robots.txt allows, and exposes them as a REST API with schedules, webhooks and only-new runs. Compared with an in-house scraper you get no maintenance, no proxies and pay-per-job pricing.

### How much does it cost to scrape Shine.com?

$0.0008 per job with its description plus $0.001 per run, so 100 jobs cost about $0.08 and a 40-jobs-a-day feed about $1 a month.

### Is it legal to scrape Shine.com?

The Actor only reads listings that Shine shows to anyone without a login, on pages its robots.txt allows, and it does not extract recruiter names, phone numbers or e-mail fields. Public job data is generally collected for aggregation, research and recruiting; you remain responsible for complying with Shine's terms of use and the data-protection law that applies to you.

### Does it include recruiter contact details?

No. Some Shine scrapers sell recruiter e-mails and phone numbers; this Actor deliberately leaves personal contact fields out and returns the job, employer, salary and description data only.

### Why do some jobs have no salary numbers?

The employer chose "Not Disclosed". `salaryText` then says so.

### Do I need a proxy?

No. If Shine starts refusing direct requests, the Actor switches to Apify's anti-bot proxy by itself.

## When something else fits better

This does not give you: a newest-first whole-board export (an empty search is not sorted by date); recruiter contact fields.

- **Shine.com website.** Search and alerts for a logged-in user. No bulk export or API.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
