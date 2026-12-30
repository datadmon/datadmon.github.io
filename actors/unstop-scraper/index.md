---
title: "Unstop API: internships, hackathons and jobs | Daemon Data"
description: "Internships, jobs, hackathons and quizzes: stipend or prize, deadline, eligibility. Read live at each run. 1,000 entries cost $1.50."
url: https://datadmon.github.io/actors/unstop-scraper/
updated: 2026-12-27
publisher: Daemon Data
---

# Unstop API

Internships, jobs, hackathons and quizzes: stipend or prize, deadline, eligibility. Read live at each run. 1,000 entries cost $1.50.

**28% of 640 internships** on Unstop read from 8 to 24 December 2026 were unpaid. Where a monthly stipend was stated, its upper end was ₹10,000 at the median.

14 checks. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Place of work | From home | In the office | Hybrid | In the field |
|---|---|---|---|---|
| Internships | 347 | 237 | 45 | 11 |

| Listing | By | Kind | Place | Pay a year |
|---|---|---|---|---|
| Data Entry - Tally | PUNAM ENERGY PVT LTD | Job | Ahmedabad | ₹300,000 |
| Marketing Sr. Executive | Profile Data Center Solutions… | Job | Borivali | ₹480,000 to 720,000 |
| Business Analyst | Zingworks LLP | Job | Pune | ₹380,000 |
| Analyst | Wipro | Job | Mumbai |  |
| Harmonic Analysis Engineer | Hitachi | Job | Chennai |  |
| Business Analyst | Cisco | Job | Bangalore Urban |  |

Six real rows, read on 22 December 2026.

1,000 entries cost $1.50

[Open on Apify](https://apify.com/data_daemon/unstop-scraper)

A full $5 Apify credit covers up to 3,332 entries with one start unit at this rate.

List price, checked 30 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 30 Oct 2026

the default run (50 newest jobs + 50 newest internships with descriptions) took **7 seconds** on the Apify platform and cost $0.15 plus the $0.001 start fee. 81 of the 100 were paid, 42 showed a salary or stipend figure, 26 were work from home and 49 were open to freshers; every listing had been posted the day before. On 26 Oct 2026, 137 jobs had been posted in the last 3 days, 47 of them in Bangalore or remote; 60 open jobs and 309 internships were work from home, 146 internships were unpaid, and 89 hackathons were offline (in person). Results come newest first.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 1777503 |
| `type` | job |
| `subtype` | jobs |
| `title` | PEB Marketing & Business Development Executive |
| `url` | https://unstop.com/jobs/peb-marketing-business-development-executi... |
| `organization` | Omniventra Manpower Solutions |
| `organizationUrl` | https://unstop.com/c/omniventra-manpower-solutions-2112886 |
| `mode` | online |
| `locations` | [{"city": "Jamshedpur", "state": "Jharkhand", "country": "India"}, ... |
| `locationText` | Jamshedpur, Jharkhand, India \| Kolkata, West Bengal, India |

### All 44 fields

`id`, `type`, `subtype`, `title`, `url`, `organization`, `organizationUrl`, `organizationLogo`, `program`, `mode`, `locations`, `locationText`, `workplaceType`, `timing`, `paid`, `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `experienceMinYears`, `experienceMaxYears`, `eligibility`, `skills`, `jobFunctions`, `registrationOpen`, `registrationStart`, `registrationDeadline`, `daysLeft`, `startsAt`, `endsAt`, `teamSizeMin`, `teamSizeMax`, `entryFee`, `isPaidEntry`, `prizes`, `totalPrizeCashInr`, `registrations`, `views`, `postedAt`, `updatedAt`, `description`, `descriptionHtml`, `searchTerm`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/unstop-scraper/api/openapi)

## What people use it for

- **Campus recruiters, placement cells and staffing agencies.** Every fresher and graduate-trainee drive on Unstop (Reliance, Polycab, IndiGo and hundreds of startups), with deadlines, eligibility (course, passing-out year) and salary, refreshed daily.
- **Job and internship aggregators.** Unstop as a source with stable ids, full description text, salary or stipend, workplace type and de-duplication across types, keywords and runs. Same conventions as the IIMJobs, Hirist, Foundit and Instahyre Actors by the same publisher.
- **Student communities, college clubs and newsletters.** A weekly digest of hackathons and competitions: online or offline, team size, entry fee and prize pool.
- **EdTech and career-platform builders.** A clean, structured feed of opportunities for freshers and students to show in your app or match against profiles.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~unstop-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"opportunityTypes": ["internships"], "workplaceTypes": ["wfh"], "pay": "paid", "maxResultsPerSearch": 50}'
```

### Claude Code

```
claude mcp add --transport http unstop "https://mcp.apify.com/?tools=data_daemon/unstop-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "unstop": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/unstop-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "unstop": {
      "url": "https://mcp.apify.com/?tools=data_daemon/unstop-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/unstop-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/unstop-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/unstop-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/unstop-scraper.json).

### All 16 input fields

| Field | What it does |
|---|---|
| `opportunityTypes` | Unstop listing types. Each type is one search; a listing is saved and charged once. On 30 Oct 2026 Unstop had about 880 open jobs, 590 internships, 400 competitions, 190 hackathons, 100 workshops, 80 quizzes and 6 scholarships. |
| `searchTerms` | Optional, e.g. `data analyst`, `marketing`, `software engineer`, `Reliance`. A listing is kept when every word of the keyword is in its title or organisation name. Each keyword runs once per type. Leave empty to get every open listing of the chosen types. |
| `workplaceTypes` | Only jobs and internships with these workplace types. Empty = any. |
| `timing` | Only full-time or only part-time jobs and internships. |
| `pay` | Mostly useful for internships: paid (with a stipend) or unpaid. |
| `eligibility` | Only listings open to this group, as set by the organiser. Listings open to all are kept; listings that do not say who may apply are left out. |
| `mode` | Only online or only in-person events. |
| `entryFee` | Only free or only paid-entry events. |
| `postedWithinDays` | Only listings published on Unstop in the last N days (e.g. 1 for a daily feed, 7 for weekly). 0 or empty = any date. |
| `locations` | Only listings whose city, state or country has one of these names, e.g. `Bangalore` (or `Bengaluru`), `Mumbai`, `Maharashtra`. `remote` matches work-from-home jobs. Listings without a location (many online events) are left out when this is set. |
| `includeDescription` | Full description as plain text (`description`) and HTML (`descriptionHtml`). It costs the same either way; turn it off for smaller files. |
| `maxResultsPerSearch` | Cap for each type (and keyword). Newest listings come first. 0 = no cap: every open listing, about 2,350 across all types. |
| `maxResults` | Stop after this many saved listings. |
| `onlyNewSinceLastRun` | For schedules: remember delivered listing ids (in a named key-value store in your account) and save only listings that earlier runs with the same settings did not deliver. Skipped listings are not charged. |
| `stateName` | Name of the only-new memory. Empty = derived from the types, keywords and filters. |
| `skipIds` | Unstop listing ids you already have (the `id` field). |

## Price

Rows left out by your filters or by only-new mode are free.

| Entries | List fees with one start unit |
|---|---|
| 100 | $0.151 |
| 1,000 | $1.501 |
| 10,000 | $15.001 |
| 100,000 | $150.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Opportunity | $0.0015 | One Unstop listing saved to the dataset (job, internship, hackathon, competition, quiz, workshop or scholarship): id, URL, title, organiser, locations, workplace type, salary or stipend, eligibility, skills, registration dates and deadline, team size, entry fee, prizes, registration and view counts, and the full description (text + HTML). Skipped or filtered listings are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Open hackathons in India on Unstop (live list)](https://apify.com/data_daemon/unstop-scraper/examples/open-hackathons-india-unstop)
- [Paid Work-From-Home Internships on Unstop (India JSON)](https://apify.com/data_daemon/unstop-scraper/examples/paid-work-from-home-internships-unstop)

## Questions

### Is there an official Unstop API?

Unstop does not offer a documented public API. This Actor reads the public JSON endpoints (`/api/public/opportunity/...`) that the unstop.com website loads, which robots.txt allows. It exposes them as a REST API with schedules, webhooks and only-new runs, so you do not maintain a scraper or proxies yourself.

### How much does it cost to scrape Unstop?

$0.0015 per listing with its description plus $0.001 per run, so 100 listings cost about $0.15, every open hackathon and competition about $0.90, and a weekly only-new hackathon digest about $0.33 a month.

### Is it legal to scrape Unstop?

The Actor only reads listings that Unstop shows to anyone without a login, through endpoints its robots.txt allows, and it collects no data about candidates or participants. Public listing data is generally collected for aggregation, research and recruiting; you remain responsible for complying with Unstop's terms of use and the law that applies to you.

### Can I get a list of all open hackathons on Unstop?

Yes: `opportunityTypes: ["hackathons"]` with `maxResultsPerSearch: 0` returns every hackathon open for registration (193 on 30 Oct 2026), with organiser, mode, team size, prizes and deadline. Add `competitions` for case-study challenges and other contests. The [open hackathons example](https://apify.com/data_daemon/unstop-scraper/examples/open-hackathons-india-unstop) runs it with one click.

### Does it return closed listings?

No. It returns listings that are open for registration, which is what Unstop shows by default.

### Does it include participants or applicant details?

No. It returns listing data only: the organiser, the role or event, deadlines and counts. No personal data about candidates or participants is collected.

### Why does a salary show as empty?

The organiser chose not to show a figure. On the 30 Oct 2026 default run 81 of 100 jobs and internships were paid and 42 showed a salary or stipend amount; `paid` tells you which unpaid ones to skip.

## When something else fits better

This does not give you: candidate or participant data.

- **Unstop website and app.** Browse and register as a student or professional. No export; one listing at a time.

## Close by

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [Oracle career sites](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
- [OnlineJobs.ph](https://datadmon.github.io/actors/onlinejobs-ph-scraper/)
- [Company career sites](https://datadmon.github.io/actors/career-site-jobs-scraper/)
