---
title: "Gupy API: vagas and jobs in Brazil as JSON | Daemon Data"
description: "Brazilian vacancies: company, city, state, contract type, workplace, full description. Read live at each run. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/gupy-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# Gupy API

Brazilian vacancies: company, city, state, contract type, workplace, full description. Read live at each run. 1,000 jobs cost $0.80.

Vacancies posted on Gupy from 26 to 29 October 2026 gave applicants **59 days** at the median; 11% closed within two weeks.

Counted from the deadline of 9,879 vacancies. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Time to apply | Up to 14 days | 15 to 30 | 31 to 58 | 59 or more |
|---|---|---|---|---|
| Vacancies | 1,081 | 828 | 2,704 | 5,249 |

| Job | Company | City | Workplace | Posted |
|---|---|---|---|---|
| Estagiário(a) de Gerontologia | Geros Center | São Paulo | On-site | 22 Dec 2026 |
| Help Desk Analyst N1 | Stefanini Latam | Barranquilla | On-site | 22 Dec 2026 |
| Estagiário(a) Bilíngue | Maple Bear Tatuapé | São Paulo | On-site | 22 Dec 2026 |
| BANCO DE RESERVA SENAI \| Instrutor(a) de… | FINDES | Vitória | On-site | 22 Dec 2026 |
| Assistente Fiscal | MOTTA AGROPECUÁRIA | Goiânia | On-site | 22 Dec 2026 |
| Vendedor (a) - Shopping Parque Dom Pedro | Centauro Talentos | Campinas | On-site | 22 Dec 2026 |

Six real rows, read on 22 December 2026.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/gupy-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 29 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 30 Oct 2026

the default run (the 50 newest jobs with descriptions) took **3.5 seconds** on the Apify platform and cost $0.04 plus the $0.001 start fee. A full pull of **every job the portal listed (9,879 jobs from 1,571 employers, published 26–29 October)** took 308 seconds: 91.8% on-site, 6.7% hybrid, 1.5% remote; 85.4% regular CLT jobs, 3.7% apprenticeships, 3.5% temporary, 3.0% internships, 1.2% PJ; 76% marked open to people with disabilities (PcD; an earlier 240-job sample was misread as 30%); 42% in São Paulo state; every job had a description and deadline, 98% a city and state. Results come newest first. The full numbers, by state, city, employer and role, are in [Brazil job postings on Gupy: what 9,879 new jobs in October 2026 show](https://dev.to/datadaemon/brazil-job-postings-on-gupy-what-9879-new-jobs-in-october-2026-show-remote-share-pcd-clt-vs-4bjj).

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 12774503 |
| `title` | 22463-Arquiteto Devops |
| `url` | https://globalhitss.gupy.io/job/eyJqb2JJZCI6MTI3NzQ1MDMsInNvdXJjZS... |
| `company` | Hitss Brasil |
| `companyUrl` | https://globalhitss.gupy.io/ |
| `companyLogo` | https://attachments.gupy.io/production/companies/57061/career/1425... |
| `careerPage` | globalhitss |
| `jobType` | effective |
| `jobTypeRaw` | vacancy_type_effective |
| `workplaceType` | remote |

### All 20 fields

`id`, `title`, `url`, `company`, `companyUrl`, `companyLogo`, `careerPage`, `jobType`, `jobTypeRaw`, `workplaceType`, `isRemote`, `city`, `state`, `locationText`, `acceptsPwd`, `postedAt`, `applicationDeadline`, `description`, `searchTerm`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/gupy-jobs-scraper/api/openapi)

## What people use it for

- **Job aggregators and job boards.** Every new posting on Brazil's largest ATS portal as a daily feed (about 2,700 a day), with stable ids, full description text, location, workplace and vacancy type, de-duplicated across keywords and runs. Same conventions as the Welcome to the Jungle, Foundit, Apna and Shine Actors by the same publisher.
- **Recruiters and staffing agencies.** Who is hiring for which roles, where and on which terms (CLT, PJ, estágio), refreshed daily, with the application deadline.
- **HR-tech and career-platform builders.** A clean, structured job feed to show in your app, match against candidate profiles or power job alerts.
- **Labour-market analysts and employer-branding teams.** Postings per company, state, city and workplace type; the share of remote and hybrid roles; PcD-inclusive vacancies.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~gupy-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"searchTerms": ["analista de dados"], "states": ["São Paulo"], "postedWithinDays": 7, "includeDescription": true, "maxResultsPerSearch": 50}'
```

### Claude Code

```
claude mcp add --transport http gupy "https://mcp.apify.com/?tools=data_daemon/gupy-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "gupy": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/gupy-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "gupy": {
      "url": "https://mcp.apify.com/?tools=data_daemon/gupy-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/gupy-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/gupy-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/gupy-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/gupy-jobs-scraper.json).

### All 14 input fields

| Field | What it does |
|---|---|
| `searchTerms` | Optional. Gupy matches them against job titles only, not descriptions, e.g. `analista de dados`, `python`, `vendedor`, `enfermeiro`. Each keyword is one search. Leave empty to get every job on the portal, newest first (about 2,700 new jobs a day in late October 2026). |
| `states` | Brazilian states, e.g. `São Paulo`, `Minas Gerais`, `Rio de Janeiro`, `Paraná`. Accent-less names (`Sao Paulo`) and two-letter codes (`SP`, `MG`, `RJ`) work too and are mapped to Gupy's spelling. Each state is one search (combined with every keyword). States and cities add up: a job in any of these states or cities is saved. For one city only, leave this field empty. Applied by Gupy before anything is downloaded. |
| `cities` | City names exactly as Gupy writes them, with capitals and accents: `São Paulo`, `Curitiba`, `Belo Horizonte` (`curitiba` finds nothing). Each city is one search (combined with every keyword), added to those of the states above. For a city within one state, choose the state above and write the city under Location words. Applied by Gupy before anything is downloaded. |
| `workplaceTypes` | Only jobs with these workplace types (checked on each job; on 30 Oct 2026 about 96% of the newest jobs were on-site). Empty = any. |
| `jobTypes` | Only these Gupy vacancy types (checked on each job). Empty = any. `effective` is a regular (CLT) job; `legal_entity` is a PJ contract. |
| `pwdOnly` | Only jobs the employer marked as open to people with disabilities (`acceptsPwd`). |
| `postedWithinDays` | Only jobs published on Gupy in the last N days (e.g. 1 for a daily feed, 7 for weekly). Jobs come newest first, so the search stops at the first page of older jobs. 0 or empty = any date. |
| `locations` | Only jobs in one of these cities or states, e.g. `Campinas`, `Paraná`, `PR`. Whole words are compared; accents and capitals do not matter. `remote` matches remote jobs. Unlike `states` and `cities`, this is checked after download; use it to combine a keyword search with several places in one run. |
| `includeDescription` | Full job description as plain text (`description`). It costs the same either way; turn it off for smaller files. |
| `maxResultsPerSearch` | Cap for each keyword × place search. Newest jobs come first. 0 = no cap (the portal lists its newest 10,000 jobs, about six days of postings on 30 Oct 2026). |
| `maxResults` | Stop after this many saved jobs. |
| `onlyNewSinceLastRun` | For schedules: remember delivered job ids (in a named key-value store in your account) and save only jobs that earlier runs with the same settings did not deliver. |
| `stateName` | Name of the only-new memory. Empty = derived from the keywords, places and filters. |
| `skipIds` | Gupy job ids you already have (the `id` field). |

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
| Job | $0.0008 | One Gupy job saved to the dataset: id, URL, title, company and career site, city, state, workplace type (remote/hybrid/on-site), job type (CLT, internship, apprentice, temporary, PJ, ...), PcD flag, published date, application deadline and the full description. Skipped or filtered jobs are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Remote jobs in Brazil on Gupy (home office, last 7 days)](https://apify.com/data_daemon/gupy-jobs-scraper/examples/remote-jobs-brazil-gupy)
- [Analista de dados jobs in São Paulo on Gupy (last 7 days)](https://apify.com/data_daemon/gupy-jobs-scraper/examples/data-analyst-jobs-sao-paulo-gupy)
- [Vagas PcD em São Paulo na Gupy (Last 7 Days, JSON)](https://apify.com/data_daemon/gupy-jobs-scraper/examples/vagas-pcd-sao-paulo-gupy-7d)

## Questions

### Is there an official Gupy jobs API?

Gupy offers no public job-search API. This Actor reads the JSON page data that portal.gupy.io's own search page loads (robots.txt allows the whole portal), and exposes it as a REST API with schedules, webhooks and only-new runs, so you do not maintain a scraper or proxies yourself.

### How much does it cost to scrape Gupy?

$0.0008 per job with its description plus $0.001 per run, so 50 jobs cost about $0.04, every job posted on the portal in a day about $2.20, and a weekly keyword × state feed a few cents a month.

### Is it legal to scrape Gupy?

The Actor only reads job postings that Gupy shows to anyone without a login, through pages its robots.txt allows, and it collects no data about candidates or recruiters. Public job-posting data is generally collected for aggregation, research and recruiting; you remain responsible for complying with Gupy's terms of use and the law that applies to you (including the LGPD, which this Actor's output, company job postings, does not concern).

### Can I get every job posted on Gupy today?

Yes: leave the keywords empty, set `postedWithinDays: 1` and `maxResultsPerSearch: 0`. That was about 2,700 jobs (about $2.20) on 29 Oct 2026. Switch on only-new mode so a daily schedule delivers each job once.

### Does it return the salary?

No. The Gupy portal does not show salaries; the description sometimes mentions one.

### Can I filter by remote jobs or by internships?

Yes, with `workplaceTypes: ["remote"]` and `jobTypes: ["internship"]`. Both are checked on each job after download (the portal's search cannot filter them), so combine them with a keyword or a state to keep the run short. Of the 9,879 jobs the portal listed on 29 Oct 2026, 1.5% were remote, 6.7% hybrid and 3.0% internships.

### How many jobs are posted on Gupy per day, and what do they look like?

About 2,700 on a weekday in late October 2026 (2,692 on Tuesday 27 and 2,793 on Wednesday 28 October). Shares by workplace type, vacancy type, PcD flag, state, city, employer and role, with the analysis code, are in the study [Brazil job postings on Gupy: what 9,879 new jobs in October 2026 show](https://dev.to/datadaemon/brazil-job-postings-on-gupy-what-9879-new-jobs-in-october-2026-show-remote-share-pcd-clt-vs-4bjj) (FAQ in English and Portuguese).

### Does it include candidate or recruiter details?

No. It returns job postings only: the employer, the role, where and on which terms, the deadline and the description.

## When something else fits better

This does not give you: salaries (the portal does not show them).

- **Gupy job portal (portal.gupy.io).** Search and apply as a candidate. No export; one job page at a time.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
