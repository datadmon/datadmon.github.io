---
title: "Get on Board jobs API: tech jobs in Latin America | Daemon Data"
description: "Latin American tech jobs: monthly pay in US dollars, seniority, skills, country eligibility. Read live at each run. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/getonbrd-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# Get on Board jobs API

Latin American tech jobs: monthly pay in US dollars, seniority, skills, country eligibility. Read live at each run. 1,000 jobs cost $0.80.

**37% of 179 vacancies** on Get on Board read from 8 to 24 December 2026 showed a salary; the middle upper limit was $2,200 a month.

All categories, 14 checks. Salaries are in US dollars. 40 of our 40 checks from 8 November to 24 December 2026 returned rows.

| Level | Junior | Semi senior | Senior | Expert |
|---|---|---|---|---|
| Vacancies | 26 | 69 | 77 | 7 |

| Job | Company | Where | Level | Applicants |
|---|---|---|---|---|
| Ingeniero Analista de Soporte Nivel 2 | Agilistik | Santiago | Semi Senior | 36 |
| Technical Support Engineer (Laravel/PHP) | FansAPI | Remote | Semi Senior | 186 |
| IT Support Engineer | Mediastream | Bogotá | Junior | 83 |
| Sales Executive B2g Mercado Público | Rankmi | Santiago | Semi Senior | 94 |
| Prospectador de Ventas | ComunidadFeliz | Remote | Semi Senior | 45 |
| Business Development Rep. (BDR) | Zerviz Technologies | Santiago | Junior | 1 |

Six real rows, read on 22 December 2026.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/getonbrd-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 30 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | example-developer-acme-santiago |
| `url` | https://www.getonbrd.com/jobs/example-developer-acme-santiago |
| `title` | Software Developer |
| `company` | {"id": "acme", "name": "Acme", "url": "https://www.getonbrd.com/com... |
| `category` | Programming |
| `categoryId` | programming |
| `tags` | ["Python"] |
| `seniority` | Senior |
| `modality` | remote_local |
| `remote` | true |

### All 23 fields

`id`, `url`, `title`, `category`, `categoryId`, `seniority`, `seniorityCode`, `employmentType`, `modality`, `remoteZone`, `description`, `descriptionHtml`, `publishedAt`, `source`, `scrapedAt`, `company`, `salary`, `tags`, `countries`, `remoteCountries`, `cities`, `remote`, `applicationCount`

[OpenAPI definition](https://apify.com/data_daemon/getonbrd-jobs-scraper/api/openapi)

## What people use it for

- **LATAM recruiters and staffing teams.** Hiring companies and open roles filtered by country eligibility, remote modality, seniority and disclosed salary.
- **Job aggregators and career platforms.** Structured job descriptions, skills, locations and stable source IDs for importing into your application.
- **Salary and labour-market analysts.** Disclosed monthly USD salary bands alongside role, seniority and country. Missing salaries stay null.
- **Job-alert and workflow builders.** A persistent only-new feed that skips previously delivered IDs without another job charge.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~getonbrd-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"categories": ["programming"], "remoteOnly": true, "minSalaryUsd": 1000, "maxItems": 20}'
```

### Claude Code

```
claude mcp add --transport http getonbrd "https://mcp.apify.com/?tools=data_daemon/getonbrd-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "getonbrd": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/getonbrd-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "getonbrd": {
      "url": "https://mcp.apify.com/?tools=data_daemon/getonbrd-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/getonbrd-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/getonbrd-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/getonbrd-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/getonbrd-jobs-scraper.json).

### All 13 input fields

| Field | What it does |
|---|---|
| `categories` | Job categories to read, by code, for example `programming` or `data-science-analytics`. Several are combined with OR. Empty reads all 18 public categories. |
| `keywords` | Words or phrases to look for in title, tags and description, for example `python` or `product manager`. A job matches when it has one of them. Whole words only (java does not find JavaScript); case and accents do not matter, singular and plural count as one word. C#, C++, .NET and Node.js work. Empty = any job. |
| `remoteModalities` | Where the work is done, one or more of: `fully_remote`, `remote_local` (remote, limited to certain countries), `hybrid`, `no_remote` (on site). |
| `remoteOnly` | On: only `fully_remote` and `remote_local` jobs. Hybrid jobs are left out. Default: off. |
| `seniorities` | Levels by name or code: `Junior`, `Semi Senior`, `Senior`, `Expert`, or `junior`, `semi_senior`, `senior`, `no_experience`. Case and accents do not matter. Empty = all levels. |
| `countries` | Country names or two-letter codes, for example `Chile`, `CL`, `Mexico`, `CO`. An on-site or hybrid job matches by its country. A remote job matches only when the site limits it to that country; remote jobs that name no country are left out and counted in the status message. |
| `minSalaryUsd` | Lowest pay you accept, in US dollars per month. Keeps jobs whose disclosed minimum is at least this amount; jobs without a disclosed salary are left out. 0 = any (default). |
| `withSalaryOnly` | On: only jobs with a disclosed minimum salary in US dollars. More than half of the jobs disclose none. Default: off. |
| `postedWithinDays` | Only jobs published in the last N days, counted back from now in UTC. Jobs without a date are left out then. 0 = any age (default). |
| `maxItems` | Most jobs to save and pay for, after all filters. Default 50, highest 10000. At $0.0008 a job, 50 jobs cost $0.04 plus the $0.001 run start. An only-new run may later deliver older jobs that this limit left out. |
| `onlyNew` | On: skip jobs that an earlier run with the same filters and the same `stateName` already delivered; skipped jobs are not charged. The memory lies in the key-value store `getonbrd-jobs-state` of your account. Do not start two runs of one feed at the same time. |
| `stateName` | Name of your only-new feed, for example `latam-remote-tech`. Together with the filters it decides which memory is used; changing `maxItems` keeps it. Used only when `onlyNew` is on. |
| `skipIds` | Job ids you already have (the `id` field of earlier rows). |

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
| Job with full description | $0.0008 | One delivered Get on Board job including description and public company profile. Previously delivered jobs skipped in only-new mode are not charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Questions

### Is salary monthly USD or yearly pay?

The public API's numeric bands are **USD per month**. The Actor preserves those figures without annualizing them. Employer prose may also mention local-currency compensation; it remains in the description and is not substituted into the salary object. Undisclosed salary stays null.

### Does remote mean I can apply from any country?

No. `remote_local` restricts remote work geographically. Even for fully remote listings, use the original job page to check eligibility. With the `countries` filter set, `remoteCountries` lists the countries a remote job is limited to. Country filtering never substitutes the employer's headquarters country.

### ¿Puedo exportar empleos remotos de Get on Board con sueldo?

Sí. Usa `remoteOnly: true`, `countries: ["CL"]` (o tu país) y `minSalaryUsd`. Exporta empleos de tecnología en JSON, CSV o Excel, con descripción, empresa, seniority y sueldo en **USD mensuales**. `onlyNew: true` y el mismo `stateName` omiten empleos ya entregados sin volver a cobrar por ellos.

### Posso extrair vagas remotas do Get on Board para o Brasil?

Sim. Use `countries: ["BR"]` e `remoteOnly: true`. O filtro respeita os países elegíveis informados pela vaga; remoto não significa aceitação de candidatos do mundo inteiro. A remuneração estruturada é em **USD por mês**. O modo `onlyNew` evita cobrar novamente por vagas já entregues no mesmo feed.

### Why did a repeat run return more jobs, or no jobs?

The first run may have hit its cap, leaving unseen older jobs for a later run. Once the matching source inventory is exhausted, later runs return zero until new IDs appear. A refreshed existing ID is still considered delivered. See **Run summary** for skipped counts and stop reasons.

### Is this an official Get on Board integration?

This is an independent Actor using public pages and public JSON, with no login or private candidate data. Get on Board publishes its own API; this Actor adds Apify exports, filters, billing and persistent delivered-ID memory. Follow applicable law and source usage conditions for your intended use. Source availability and fields can change.

### How do I report a problem?

Open the [Issues tab](https://apify.com/data_daemon/getonbrd-jobs-scraper/issues) with your input and run ID, without credentials. Custom extraction and integration requests can be discussed there.

### Why does an only-new run fail with "insufficient permissions"?

Only-new mode remembers what it has delivered in a named key-value store in your account (`getonbrd-jobs-state`). A run started with an API token whose permission mode is "Restricted access" may not open named storages, so the run stops before it saves anything and its status message says so. In Apify Console, under Settings > API & Integrations, edit the token and set the permission mode for running Actors to "Full access" (the default for a token with limited permissions), or use a token without limited permissions, or switch `onlyNew` off. Checked on 29 November 2026: a restricted token was refused even with every Storages permission; the same token in "Full access" mode ran the feed.

## When something else fits better

This does not give you: candidate profiles; annual or local-currency salary.

- **Get on Board public API.** Public category job data and company expansion. You maintain pagination, local filters, exports and persistent delivered-ID memory.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
