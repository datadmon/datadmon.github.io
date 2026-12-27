---
title: "Jobgether jobs API: remote jobs worldwide | Daemon Data"
description: "Remote jobs with salary, skills, seniority, countries and apply link. The site has refused our checks since 11 December 2026. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/jobgether-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# Jobgether jobs API

Remote jobs with salary, skills, seniority, countries and apply link. The site has refused our checks since 11 December 2026. 1,000 jobs cost $0.80.

Of 200 remote vacancies on Jobgether read from 8 to 11 December 2026, **56% stated a salary** and 70% were open to people in the United States.

The newest 50 on each day. 20 of our 30 checks from 18 November to 24 December 2026 returned rows. No check has returned rows since 11 December 2026.

| Level | Entry or junior | Mid-level | Senior | Expert |
|---|---|---|---|---|
| Vacancies | 44 | 61 | 69 | 24 |

| Job | Company | Open to | Level | Posted |
|---|---|---|---|---|
| DevOps Engineer - Platform and Trading | CXM Direct | Poland | Mid-level | 11 Dec 2026 |
| TD Equipment Finance Documentation… | TD Bank | United States | Senior | 11 Dec 2026 |
| Lead Cloud & Agentic AI Infrastructure… | Berkeley Research Group | United States | Senior | 11 Dec 2026 |
| Analyst, Fixed Assets | Dollar Tree Stores | United States | Mid-level | 11 Dec 2026 |
| Agentic AI Lead (Architect) | Synthlane | United States | Senior | 11 Dec 2026 |
| Territory Development Representative… | Sustain.Life | France | Mid-level | 11 Dec 2026 |

Six real rows, read on 11 December 2026.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/jobgether-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 27 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 17 Nov 2026

Jobgether listed **173,013 remote jobs** when a broad search ran on 17 Nov 2026. A default run returned the 50 newest in 2 seconds; `data engineer` 200 jobs in 10 seconds; `python` in Germany 128 jobs; a broad search 1,000 distinct jobs in about a minute. The site serves 500 jobs per search, so wider searches are split by employment type and experience level; one uncapped run reached 9,557 jobs, 2,350 of them posted in the last 24 hours.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 6afbf4e78acd9c1f9b1d225c |
| `url` | https://jobgether.com/offer/6afbf4e78acd9c1f9b1d225c-customer-expe... |
| `title` | Customer Experience Customer Success Technical Leader |
| `company` | Cisco |
| `companyUrl` | https://jobgether.com/remote-jobs/company-cisco |
| `companyWebsite` | http://www.cisco.com |
| `companySize` | XLarge |
| `companyLogo` | https://cdn-s3.jobgether.com/cisco/profile.webp |
| `locations` | ["North America", "Canada"] |
| `locationsText` | North America, Canada |

### All 37 fields

`id`, `url`, `title`, `company`, `companyUrl`, `companyWebsite`, `companySize`, `companyLogo`, `locations`, `locationsText`, `countries`, `regions`, `states`, `worldwide`, `remoteType`, `employmentType`, `seniority`, `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `salaryHidden`, `skills`, `roles`, `postedAt`, `applyUrl`, `easyApply`, `description`, `expiresAt`, `qualifications`, `responsibilities`, `industries`, `languages`, `softSkills`, `search`, `source`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/jobgether-jobs-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~jobgether-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"keywords": ["python"], "locations": ["Europe"], "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http jobgether "https://mcp.apify.com/?tools=data_daemon/jobgether-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "jobgether": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/jobgether-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "jobgether": {
      "url": "https://mcp.apify.com/?tools=data_daemon/jobgether-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/jobgether-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/jobgether-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/jobgether-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/jobgether-jobs-scraper.json).

### All 16 input fields

| Field | What it does |
|---|---|
| `keywords` | Job titles or words, one search each (e.g. `python`, `data engineer`, `customer success`). Uses Jobgether's own keyword search. Empty = all jobs, newest first. |
| `locations` | Where the candidate lives: a country (`Germany`, `United States`, `Brazil`), a region (`Europe`, `Latin America`, `APAC`), a US state (`Texas`) or `Worldwide`. One search per entry. Jobgether returns the jobs open to people there, including jobs open to the whole region or to anyone. Names are looked up in Jobgether's location list; unknown ones are skipped and named in the status message. Empty = everywhere. |
| `employmentTypes` | Only jobs of these employment types (Jobgether's contract filter). |
| `experienceLevels` | Only jobs of these seniority levels (Jobgether's experience filter). Jobs without a level are left out when this is set. |
| `skills` | Jobs tagged with a skill, one search each (e.g. `Python`, `Salesforce`, `Figma`). Wider than a keyword: it matches the skill tags Jobgether puts on each job, not only the title. Names are looked up in Jobgether's skill list. |
| `companies` | Only jobs at these employers (e.g. `GitLab`, `Automattic`). Names are looked up in Jobgether's company list; unknown ones are skipped and named in the status message. |
| `minSalary` | Only jobs whose shown salary range starts at or above this yearly amount, in the job's own currency (e.g. `100000`). Jobs without a salary are left out when this is set. |
| `salaryCurrency` | Only jobs whose salary is shown in this currency, e.g. `USD`, `EUR`, `GBP`, `CAD`. Jobs without a salary are left out when this is set. Left-out jobs are not charged. |
| `postedWithinDays` | Only jobs added to Jobgether in the last N days. Reading stops once a page is older than the window. |
| `sortBy` | Newest first (default) suits feeds and alerts. Relevance is the order Jobgether shows by default. |
| `includeDescription` | On: opens each job page (one extra request per job, about 0.6 seconds each) for the full description as text and the date the posting is valid through, at no extra charge. Off (default): the list fields only, 50 jobs per request. |
| `includeRequirements` | On: one more request per job for the qualifications and responsibilities as lists, the employer's industries, required languages, soft skills and the complete skill list, at no extra charge. Jobgether allows 30 such requests a minute, so this adds about 2 seconds per job. Off by default. |
| `maxResults` | Stop after this many jobs in total. With several searches the cap is shared evenly between them. 0 = no cap (the run's maximum cost still applies). |
| `onlyNewSinceLastRun` | On: deliver only jobs that an earlier run with the same `stateName` (or the same search) has not delivered, and skip the rest without charging. |
| `stateName` | Optional name for the only-new memory, e.g. `python-europe`. Runs with the same name share one memory. Empty = derived from the keywords, skills, locations, companies, employment types and experience levels. |
| `skipJobIds` | Jobgether job IDs you already have (the `id` field, 24 characters); they are skipped and not charged. |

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
| Job | $0.0008 | One job saved to the dataset, with the description and requirements when you ask for them. Jobs left out by a filter, already delivered in only-new mode or listed in skipJobIds are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## When something else fits better

This does not give you: hybrid or on-site jobs; recruiter contact details.

- **Jobgether's website.** Search by title, country, experience and salary in the browser. Pages for reading; no export, and 500 jobs per search.
- **Jobgether's public jobs endpoint.** A documented JSON list of jobs for agents. 25 jobs a page and 250 per search, without skills or the employer's apply link.
- **General job aggregator APIs.** Many boards behind one subscription. Monthly plans; remote-only fields such as the countries a job is open to are often missing.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
