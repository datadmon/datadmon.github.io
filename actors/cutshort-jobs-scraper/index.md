---
title: "Cutshort API: startup jobs with salary ranges | Daemon Data"
description: "Cutshort startup jobs in India: salary range, remote policy, skills, company size and stage. Read live at each run. 1,000 jobs cost $0.80."
url: https://datadmon.github.io/actors/cutshort-jobs-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# Cutshort API

Cutshort startup jobs in India: salary range, remote policy, skills, company size and stage. Read live at each run. 1,000 jobs cost $0.80.

**89% of 250 startup vacancies** on Cutshort read from 8 to 24 December 2026 showed a salary. The middle upper limit was ₹11.0 lakh a year.

Startup jobs, 14 checks. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Place of work | On site | Remote | Remote possible |
|---|---|---|---|
| Vacancies | 221 | 22 | 7 |

| Job | Company | City | Company size | Salary a year |
|---|---|---|---|---|
| Business Development Executive - B2B Inside… | VS Online Services | Bengaluru (Bangalore) | 0-20 | ₹600,000 to 800,000 |
| Inside Sales Representative | Hello Mentor Private Limited | Bengaluru (Bangalore) | 100-1000 | ₹300,000 to 400,000 |
| Back Office Executives Job. | Job Resource Point | Bankura +2 | 0-20 | ₹160,000 to 200,000 |
| Technical Project Manager | Cspar Enterprises Private Limited | Bengaluru (Bangalore) | 20-100 | ₹600,000 to 800,000 |
| Data engineer | VY SYSTEMS PRIVATE LIMITED | Hyderabad +1 | 100-1000 | ₹100,000 to 1,400,000 |
| business development executive | AcceleratorX | Bengaluru (Bangalore) | 20-100 | ₹400,000 to 700,000 |

Six real rows, read on 22 December 2026.

1,000 jobs cost $0.80

[Open on Apify](https://apify.com/data_daemon/cutshort-jobs-scraper)

A full $5 Apify credit covers up to 6,248 jobs with one start unit at this rate.

List price, checked 29 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 6ae577c062269960ba5d222d |
| `url` | https://cutshort.io/job/Python-Data-Engineer-Pune-Bengaluru-Bangal... |
| `title` | Python Data Engineer |
| `company` | Wissen Technology |
| `companyUrl` | https://cutshort.io/company/wissen-technology-79-09J2iH1M |
| `hiringForClient` | false |
| `locations` | ["Pune", "Bengaluru (Bangalore)", "Mumbai"] |
| `locationsText` | Pune, Bengaluru (Bangalore), Mumbai |
| `remotePolicy` | remote_not_okay |
| `remote` | onsite |

### All 33 fields

`id`, `url`, `title`, `company`, `companyUrl`, `hiringForClient`, `locations`, `locationsText`, `remotePolicy`, `remote`, `roleType`, `skills`, `experienceMin`, `experienceMax`, `experienceText`, `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `salaryText`, `salaryHidden`, `datePosted`, `companyType`, `companySize`, `companyStage`, `companyFounded`, `companyWebsite`, `companyLinkedin`, `companyLogo`, `companyDescription`, `description`, `category`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/cutshort-jobs-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~cutshort-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"categories": ["Python"], "locations": ["Bengaluru"], "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http cutshort "https://mcp.apify.com/?tools=data_daemon/cutshort-jobs-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "cutshort": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/cutshort-jobs-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "cutshort": {
      "url": "https://mcp.apify.com/?tools=data_daemon/cutshort-jobs-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/cutshort-jobs-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/cutshort-jobs-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/cutshort-jobs-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/cutshort-jobs-scraper.json).

### All 15 input fields

| Field | What it does |
|---|---|
| `categories` | Cutshort job pages to read, newest first: a skill or role (`Python`, `React.js`, `DevOps`, `Data Science`, `Sales`, `Product Management`), a page name (`python-jobs`, `remote-python-jobs`, `python-jobs-in-mumbai`) or a page URL. `Python jobs in Mumbai` reads the city page. Short names such as `ML`, `Go` or `C#` read the matching page, which the status message names; names without a page are skipped and named. Empty = the whole board (`startup-jobs`, about 45,000 live jobs). |
| `locations` | City names, e.g. `Bengaluru` (or `Bangalore`), `Mumbai`, `Delhi`, `Hyderabad`, `Pune`, `Chennai`, `Noida`, `Gurgaon`, `Kochi`. For the 14 cities Cutshort has pages for, the city page is read directly; every job is also checked against its own location list. `Delhi` includes the NCR (Gurgaon, Noida, Ghaziabad, Faridabad). Empty = all of India and remote. |
| `keywords` | Whole words in the job title or skills, e.g. `senior`, `django`, `lead`, `intern` (which also finds internships); `java` does not find JavaScript. Empty = all jobs. Jobs without a match are not charged. |
| `remote` | `remote` keeps jobs marked remote-only or remote-okay; `onsite` keeps office-only jobs. With no categories, `remote` reads Cutshort's remote-jobs page. |
| `roleType` | Full-time jobs, internships or both. A job offered as both is kept for either. |
| `minExperience` | Keep jobs whose experience range reaches this many years (e.g. 3 keeps `2 - 5 years`, drops `0 - 2 years`). |
| `maxExperience` | Keep jobs whose experience range starts at or below this many years (e.g. 2 keeps `0 - 2` and `1 - 4`, drops `5 - 8`). |
| `minSalary` | Keep jobs whose shown annual salary range reaches this amount, e.g. `1500000` for 15 LPA. Jobs that hide their salary (`Best in industry`) or show a monthly figure are left out when this is set. |
| `postedWithinDays` | Keep jobs posted in the last N days (`datePosted`). Pages are newest first, so reading stops once a page is older than the window. |
| `includeDescription` | Full job description as text (no extra request; it comes with the listing). |
| `includeCompany` | Company type, size, stage, founding year, website, LinkedIn page, logo and description. |
| `maxResults` | Stop after this many saved jobs (default 50, about $0.04). 0 = no cap: each Cutshort page serves its newest few hundred to few thousand jobs (about 2,400 on the whole-board page, Oct 2026). |
| `onlyNewSinceLastRun` | Remember delivered job ids in a key-value store named `cutshort-jobs-state` and skip them next time (not charged). |
| `stateName` | Name of the only-new memory. By default it follows categories, locations, keywords and the remote setting. |
| `skipIds` | Cutshort job ids you already have (the 24-character `id`). Neither saved nor charged. |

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
| Job | $0.0008 | One Cutshort job saved to the dataset with company profile, locations, remote policy, skills, experience range, salary range as shown, posting date and full description. Jobs left out by filters, only-new mode or skipIds are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [New startup and tech jobs on Cutshort this week](https://apify.com/data_daemon/cutshort-jobs-scraper/examples/cutshort-jobs-api-new-startup-jobs-india-this-week)

## When something else fits better

This does not give you: names of recruiters or company team members.

- **Cutshort website.** Search and apply as a candidate; recruiter plans for employers. No export or job API; one job page at a time.
- **Instahyre or Hirist APIs (same publisher).** Other India tech boards. Different coverage; Cutshort is strongest for funded startups and shows salary ranges on most jobs.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
