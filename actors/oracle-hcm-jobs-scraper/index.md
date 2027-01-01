---
title: "Oracle Recruiting Cloud API: career site jobs | Daemon Data"
description: "Every open job on an employer's Oracle career site: title, places, date, full description. Read live at each run. 1,000 jobs cost $5."
url: https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# Oracle Recruiting Cloud API

Every open job on an employer's Oracle career site: title, places, date, full description. Read live at each run. 1,000 jobs cost $5.

Of 533 vacancies on Oracle's own career site read from 8 to 24 December 2026, **57% were in the United States** and 18% in India.

14 checks of 50 vacancies. Other employers on the same system differ. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Country | United States | India | United Kingdom | Morocco |
|---|---|---|---|---|
| Vacancies | 306 | 98 | 23 | 23 |

| Job | Employer | Place | Function | Posted |
|---|---|---|---|---|
| Lead Principal Network Engineer | Oracle | Santa Clara, CA, United States | Network Engineering | 12 Dec 2026 |
| Guest Service Associate - Food & Beverage Service | Marriott International | Kochi, Kerala, India | Food and Beverage Services | 13 Dec 2026 |
| Business Analyst 1-Ops | Oracle | BENGALURU, KARNATAKA, India | BUSPRAC-BUSPRAC | 12 Dec 2026 |
| HCM Cloud Payroll Functional Consultant… | Oracle | BENGALURU, KARNATAKA, India | CONS-IMPDEL | 12 Dec 2026 |
| Executive Sous Chef-Expat | Marriott International | Cairo, Egypt, Egypt | Culinary | 13 Dec 2026 |
| IT-Coordinator | Marriott International | Egypt, Egypt | Information Systems &… | 13 Dec 2026 |

Six real rows, read on 13 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/oracle-hcm-jobs-scraper-preview.csv) · Display columns only.

1,000 jobs cost $5

[Open on Apify](https://apify.com/data_daemon/oracle-hcm-jobs-scraper)

A full $5 Apify credit covers up to 999 jobs with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 18 Oct 2026

Open jobs on verified career sites: Kotak Mahindra Bank **16,521**, Marriott International **13,286**, JPMorgan Chase **7,262**, EXL Service **2,841**, Oracle **2,372**, DTCC **452**. On 21 Oct 2026 one run read Oracle's and Marriott's sites together and returned 80 jobs posted in the last 7 days in 15 seconds.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 210800903 |
| `dedupKey` | jpmc.fa.oraclecloud.com/210800903 |
| `title` | Software Engineer III - Java E-Trading Developer |
| `url` | https://jpmc.fa.oraclecloud.com/hcmUI/CandidateExperience/en/sites... |
| `applyUrl` | https://jpmc.fa.oraclecloud.com/hcmUI/CandidateExperience/en/sites... |
| `company` | JPMorgan Chase |
| `companySource` | tenant |
| `tenantHost` | jpmc.fa.oraclecloud.com |
| `careerSite` | {"origin": "https://jpmc.fa.oraclecloud.com", "siteNumber": "CX_100... |
| `postedDate` | 2026-10-16 |

### All 40 fields

`id`, `dedupKey`, `title`, `url`, `applyUrl`, `company`, `companySource`, `tenantHost`, `careerSite`, `postedDate`, `language`, `primaryLocation`, `country`, `locations`, `remote`, `jobFunction`, `hotJob`, `trending`, `beFirstToApply`, `mediaThumbnail`, `shortDescription`, `description`, `descriptionHtml`, `qualifications`, `responsibilities`, `corporateDescription`, `category`, `externalPostedStartDate`, `skills`, `flexFields`, `scrapedAt`, `workplaceType`, `workplaceTypeCode`, `jobFamily`, `organizationDescription`, `jobSchedule`, `businessUnit`, `externalPostedEndDate`, `jobShift`, `studyLevel`

[OpenAPI definition](https://apify.com/data_daemon/oracle-hcm-jobs-scraper/api/openapi)

## What people use it for

- **Job boards and aggregators.** Enterprise employers that only post on their own Oracle site, with stable requisition IDs, posted dates and direct apply URLs. One run can walk many tenants.
- **Talent-intelligence and recruiting teams.** Track competitors' hiring by job family, function, country and city, and get only the new requisitions every day with **Only new jobs since the last run**.
- **B2B sales (hiring signals).** A bank opening 40 data-engineering roles in Bengaluru is a buying signal. Get it the morning it posts.
- **Workforce and labour-market researchers.** Hiring trends at Fortune-500-scale employers, including full JD text for skills extraction.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~oracle-hcm-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"careerSiteUrls": ["https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_45001/requisitions"], "keyword": "engineer", "postedWithinDays": 30, "includeDetails": true, "maxJobsPerSite": 50}'
```

### Claude Code

```
claude mcp add --transport http oracle-hcm "https://mcp.apify.com/?tools=data_daemon/oracle-hcm-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "oracle-hcm": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/oracle-hcm-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "oracle-hcm": {
      "url": "https://mcp.apify.com/?tools=data_daemon/oracle-hcm-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/oracle-hcm-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/oracle-hcm-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/oracle-hcm-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/oracle-hcm-jobs-scraper.json).

### All 11 input fields

| Field | What it does |
|---|---|
| `careerSiteUrls` | One or more Oracle Recruiting Cloud (Oracle HCM) career site URLs. They look like https://{tenant}.fa.{region}.oraclecloud.com/hcmUI/CandidateExperience/en/sites/{siteNumber}; any page of the site works, including a single job URL. Example: JPMorgan Chase = https://jpmc.fa.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001. To find a company's site, web-search: site:oraclecloud.com CandidateExperience " ". Taleo and Workday sites are not supported. |
| `keyword` | Optional. Searched the way the career site's own search box does, e.g. `data`, `nurse`, `sales manager`. Leave empty to export every open job. |
| `location` | Country, state or city, for example `India`, `London` or `Bengaluru, Karnataka, India`. Empty = everywhere. Write countries in full (`United Kingdom`, not `UK`); states work by name or code (`California`, `CA`). `Washington` and `New York` alone mean the cities. After a comma every part counts: `London, Ontario, Canada` returns nothing from London, UK. If the site does not list the place, jobs are matched on their location text. Only matching jobs are charged. |
| `postedWithinDays` | Only jobs posted recently. Integer 1-30; Oracle supports two buckets, so 1-7 means the last 7 days and 8-30 the last 30 days. |
| `workplaceTypes` | Optional: only remote, hybrid or on-site jobs. Works only on career sites that tag workplace type; some tag every job on-site (Oracle's own site does), and then Remote returns 0 jobs. |
| `includeDetails` | On (default): full description, qualifications, responsibilities, skills and the employer's custom fields. No extra charge since 2 November 2026. Off: list fields only, faster. |
| `maxJobsPerSite` | Stop after this many jobs per career site (default 50, about $0.25 with details at FREE prices). Set 0 to export the whole site; large employers list 2,000-13,000 open jobs. |
| `onlyNewSinceLastRun` | Deliver only jobs that an earlier run with the same search (or the same `stateName`) has not delivered; skipped jobs are not charged. Made for daily schedules. The memory is a key-value store named `oracle-hcm-jobs-state` in your account. When this is on and `postedWithinDays` is empty, the last 7 days are searched. |
| `stateName` | Optional name for this saved search's memory when Only new jobs is on, e.g. `jpmc-india`. Leave empty to derive it from the career site URLs, keyword, location and workplace types. |
| `skipJobIds` | Optional requisition IDs to leave out, e.g. the `id` values from an earlier run. |
| `maxJobs` | Hard cap for the whole run across all sites (0 = no cap). |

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
| Job | $0.005 | One job with full details: title, locations, posted date, job function/family, description, qualifications, custom fields, apply URL. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Up to 300 open jobs on Oracle's career site](https://apify.com/data_daemon/oracle-hcm-jobs-scraper/examples/all-open-jobs-oracle-careers)
- [JPMorgan Chase jobs in India posted this week (Oracle HCM)](https://apify.com/data_daemon/oracle-hcm-jobs-scraper/examples/jpmorgan-chase-jobs-india-this-week)
- [Weekly hiring tracker: JPMorgan, Kotak, DTCC (Oracle HCM)](https://apify.com/data_daemon/oracle-hcm-jobs-scraper/examples/hiring-tracker-jpmorgan-kotak-dtcc)

## Questions

### How much does it cost to scrape an Oracle career site?

$0.005 per job with its full detail record, plus $0.001 per run. A 500-job site with details costs about $2.50. The price is in force since 3 December 2026 ($0.002 per job before).

### Does Oracle Recruiting Cloud have a public API for job postings?

The documented Oracle HCM REST API needs customer credentials. Public career sites load their jobs from an unauthenticated candidate-experience endpoint (`/hcmRestApi/resources/latest/recruitingCEJobRequisitions`), which is what this Actor reads, with the same filters the careers page uses. The three endpoints, their parameters and the silent wrong-site fallback are documented in [Oracle Recruiting Cloud jobs API: the public JSON endpoints behind every Oracle HCM career site](https://dev.to/datadaemon/oracle-recruiting-cloud-jobs-api-the-public-json-endpoints-behind-every-oracle-hcm-career-site-5eal).

### What is the difference between Oracle HCM, Oracle Fusion and Oracle Recruiting Cloud?

Oracle Fusion Cloud HCM is the suite. Oracle Recruiting Cloud (ORC) is its recruiting module. The public careers page is called Candidate Experience, which is why the URLs contain `CandidateExperience`.

### Does it read Taleo or Workday sites?

No. Taleo is Oracle's older, separate ATS and Workday is a different vendor. This Actor covers Oracle Recruiting Cloud (`oraclecloud.com/hcmUI/CandidateExperience`) sites only. Other hosts are skipped with a warning, not an error.

### Why do I see several sites (CX_1, CX_1001, CX_45001) for one employer?

Tenants keep backup, campus and alumni sites. Use the one in the table above, or the one your browser shows on the employer's careers page. Oracle's own retired `CX_1` still answers, but the live site is `CX_45001`.

### Can I filter by city?

Yes. Cities and states are matched against the site's own location filter (for example `LONDON, United Kingdom` on JPMorgan Chase or `Dubai, United Arab Emirates` on Marriott). If a site only lists states, as Kotak does, the Actor matches the city against each job's location text instead, and only matching jobs are charged.

### Which companies use Oracle Cloud HCM career sites?

Thousands of large employers: banks, hospitals, universities, manufacturers, retailers, hotel groups and governments. Their career pages live under `oraclecloud.com/hcmUI/CandidateExperience/`.

## When something else fits better

This does not give you: Workday, Greenhouse, Lever, Ashby, SmartRecruiters (use Career Site Jobs API).

- **The employer's own career site.** Browse and apply. One employer at a time, no export.
- **Multi-ATS job APIs (Workday, Greenhouse, Lever and others).** Several ATS platforms in one product. Usually higher price per 1,000; check whether Oracle Recruiting Cloud is actually covered.
- **Open-source ATS crawlers.** Free. You host, schedule and maintain them.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
- [Naukri](https://datadmon.github.io/actors/naukri-jobs-scraper/)
