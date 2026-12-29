---
title: "Welcome to the Jungle API: jobs in France | Daemon Data"
description: "Jobs in France and abroad: contract type, salary when shown, company profile, description. Read live at each run. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/welcome-to-the-jungle-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# Welcome to the Jungle API

Jobs in France and abroad: contract type, salary when shown, company profile, description. Read live at each run. 1,000 jobs cost $0.80.

Of 64 Python vacancies on Welcome to the Jungle read from 8 to 24 December 2026, **58% allowed some days at home** and 38% stated a salary.

One search, 14 checks. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Working from home | Some days at home | Now and then | Fully remote | On site | Not stated |
|---|---|---|---|---|---|
| Vacancies | 37 | 6 | 1 | 6 | 14 |

| Job | Company | City | Contract | Posted |
|---|---|---|---|---|
| Développement d'un outil de résilience… | EDF | Palaiseau | Internship | 22 Dec 2026 |
| Développeur Python (H/F) | Link Consulting | Toulouse | Freelance | 22 Dec 2026 |
| Data Analyst Senior Python / GCP H/F | NEXTON | Paris | Full time | 21 Dec 2026 |
| STAGE - Automatisation par Python de… | Thales | Élancourt | Internship | 21 Dec 2026 |
| Analyste Développeur(se) Perl / Python F/H | CGI | Grenoble | Full time | 18 Dec 2026 |
| Développeur Python - Défense & Sécurité… | Sopra Steria | Courbevoie | Full time | 18 Dec 2026 |

Six real rows, read on 22 December 2026.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/welcome-to-the-jungle-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 29 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 30 Oct 2026

the default run (20 `python` jobs with descriptions) took **5 seconds** on the Apify platform and cost $0.017 including the start fee. All 20 were in France (Lyon, Toulouse, Paris, Lille among the offices), 17 full-time and 3 internships, 12 with partial remote, 18 posted in French and 2 in English; 17 listed skills and 5 disclosed a salary.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | WEBNE_2q66Zp5 |
| `dedupKey` | wttj:WEBNE_2q66Zp5 |
| `title` | Développeur Python - LLM/RAG H/F - Paris |
| `company` | {"name": "Webnet", "slug": "webnet", "employeeCount": 200} |
| `url` | https://www.welcometothejungle.com/en/companies/webnet/jobs/develo... |
| `salary` | {"minimum": 45, "maximum": 45, "currency": "EUR", "period": "yearly... |
| `query` | python |

### All 31 fields

`id`, `sourceId`, `dedupKey`, `url`, `applyUrl`, `title`, `slug`, `company`, `locations`, `offices`, `countryCodes`, `remoteMode`, `contractType`, `language`, `salary`, `experienceLevel`, `educationLevel`, `profession`, `sectors`, `postedAt`, `updatedAt`, `startDate`, `skills`, `tools`, `descriptionHtml`, `description`, `candidateProfile`, `recruitmentProcess`, `query`, `source`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/welcome-to-the-jungle-jobs-scraper/api/openapi)

## What people use it for

- **Recruiters and sourcing teams.** New openings by keyword, country, city, contract type and remote mode, with the hiring company's size and sector, so you see which French tech and startup employers are hiring this week.
- **Job aggregators and job boards.** WTTJ as a source with stable ids (`dedupKey`), full job text, company profiles, de-duplication across keywords and runs, and an API you can call on a schedule.
- **HR-tech and labour-market researchers.** Contract types, remote arrangements, languages, skills and disclosed salaries across the French job market, with posting dates for trend lines.
- **B2B sales and lead generation.** A company opening five engineering roles is buying tooling and services. Each row carries the company name, slug, website, headcount, sector and headquarters when published.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~welcome-to-the-jungle-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"queries": ["python"], "countryCodes": ["FR"], "contractTypes": ["FULL_TIME"], "maxJobs": 20}'
```

### Claude Code

```
claude mcp add --transport http welcome-to-the-jungle "https://mcp.apify.com/?tools=data_daemon/welcome-to-the-jungle-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "welcome-to-the-jungle": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/welcome-to-the-jungle-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "welcome-to-the-jungle": {
      "url": "https://mcp.apify.com/?tools=data_daemon/welcome-to-the-jungle-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/welcome-to-the-jungle-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/welcome-to-the-jungle-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/welcome-to-the-jungle-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/welcome-to-the-jungle-jobs-scraper.json).

### All 15 input fields

| Field | What it does |
|---|---|
| `queries` | One public WTTJ search per keyword; jobs shared by several searches are delivered once. Default: python. An empty array runs no searches. Maximum 50 searches. |
| `countryCodes` | Optional two-letter office country codes, for example FR, ES or DE. Several values match any of them. Covers the France-focused public WTTJ board, including its jobs abroad; not the separate Otta/US/UK matching inventory. |
| `locations` | Optional match on public office city, region or country. Whole names only (Pau does not find Sao Paulo); capitals, accents and hyphens do not matter. French regions work in French or English (Bretagne, Brittany). The source writes countries in English (Germany, not Allemagne). Several values match any of them. Applied locally within the source search window; use countryCodes to narrow the source search first. |
| `contractTypes` | Optional: FULL_TIME, TEMPORARY, INTERNSHIP, APPRENTICESHIP, FREELANCE, VIE, PART_TIME or OTHER. Several values match any of them; other filter groups are combined with AND. |
| `remoteModes` | Optional: fulltime (fully remote), partial (hybrid), punctual (occasional), no or unknown. Several values match any of them. This is the source designation, not a promise that applicants can work from any country. |
| `languages` | Optional two-letter posting language codes such as fr or en. Several values match any of them. |
| `companySlugs` | Optional company URL slugs, for example webnet or elis-france. Several values match any of them. These must be slugs, not display names. |
| `salaryCurrency` | Optional three-letter currency such as EUR. Filters on disclosed currency, not salary size. Salary numbers are preserved as provided; employers use inconsistent units. |
| `postedWithinDays` | Optional 1-365 day posting window; 0 means no date filter. Jobs with unknown dates are excluded when enabled. Applied locally before fetching descriptions. |
| `includeDescription` | Read each public job detail endpoint for description HTML, plain text, candidate profile, recruitment process and public company metadata. Off returns search listing data only. Same price per delivered job. |
| `maxJobsPerQuery` | Maximum delivered jobs per keyword, after filters and exclusions. 0 means up to the source maximum of 1,000 accessible hits per search. Narrow broad searches with country/company/contract filters. |
| `maxJobs` | Global delivery cap across keywords. Default 20; 0 removes this cap but the per-keyword and 1,000-hit source windows still apply. Set a maximum charge in Apify for a spending cap. |
| `skipJobIds` | Optional output id, sourceId or dedupKey values. Excluded jobs are skipped before detail requests and are not charged. Suitable for a database or spreadsheet containing jobs you already have. |
| `onlyNewSinceLastRun` | Remember delivered job IDs in a persistent named key-value store. Later runs with the same state name return unseen jobs. First run is a baseline capped by maxJobs; later runs may fill older unseen backlog. Memory expires after 120 days and retains at most 50,000 IDs per feed. |
| `stateName` | Optional stable name for an only-new feed (maximum 120 characters). Same name shares memory across tasks in your account; avoid overlapping runs. Leave empty to derive a name from the search filters. Change the name for a fresh baseline. |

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
| Job | $0.0008 | One delivered public WTTJ job: full description when enabled, company profile, offices, contract and remote labels, disclosed salary as provided. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Welcome to the Jungle fully remote Python jobs as JSON](https://apify.com/data_daemon/welcome-to-the-jungle-jobs-scraper/examples/wttj-fully-remote-python-jobs-json)

## Questions

### Is there an official Welcome to the Jungle API?

Welcome to the Jungle does not publish a public jobs API for third parties. This Actor reads the public search index and job detail endpoints that the welcometothejungle.com site itself loads and exposes them as a REST API with schedules, webhooks and only-new feeds, so you do not maintain a scraper yourself.

### Is it legal to scrape Welcome to the Jungle?

The Actor only reads job and company information that the site shows to anyone without an account, and it collects no applicant data or private recruiter contact details. Public job data is generally collected for aggregation, research and recruiting; you remain responsible for complying with Welcome to the Jungle's terms of use and the data-protection law (including the GDPR) that applies to you.

## When something else fits better

This does not give you: the separate Otta/US/UK matching inventory; salary benchmarks (employer-entered units vary).

- **Public WTTJ company job pages.** Browse and apply to public vacancies. Manual reading; this Actor adds structured export and delivered-ID memory.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
