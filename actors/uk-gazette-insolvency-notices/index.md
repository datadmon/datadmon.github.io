---
title: "UK Gazette insolvency API: winding-up petitions | Daemon Data"
description: "UK insolvency notices: company number, petitioner, court, hearing date. Read from The Gazette at each run. 1,000 notices with details cost $5."
url: https://datadmon.github.io/actors/uk-gazette-insolvency-notices/
updated: 2026-12-24
publisher: Daemon Data
---

# UK Gazette insolvency API

UK insolvency notices: company number, petitioner, court, hearing date. Read from The Gazette at each run. 1,000 notices with details cost $5.

A winding-up petition appears in The Gazette **21 days before the court hearing** at the median: counted over 114 petitions with a hearing date, read from 8 to 24 December 2026.

14 checks of 40 notices. 40 of our 41 checks from 4 November to 24 December 2026 returned rows. Last check without rows: 30 November 2026.

| Days from notice to hearing | Up to 7 | 8 to 14 | 15 to 28 | 29 or more |
|---|---|---|---|---|
| Petitions | 3 | 24 | 48 | 39 |

| Published | Company | Company no. | Notice | Business |
|---|---|---|---|---|
| 22 Dec 2026 | Norscot Joinery Limited | SC090662 | Appointment of Administrators | Joinery installation |
| 22 Dec 2026 | St. David'S Care (Forfar) Limited | SC304274 | Appointment of Administrators | Residential Care Home |
| 22 Dec 2026 | Crimpit Group Ltd | 13450658 | Appointment of Administrators | Consumer products |
| 22 Dec 2026 | Chapel Windows Limited | 01782706 | Appointment of Administrators | Windows supply and installation |
| 22 Dec 2026 | Bilton & Johnson (Building) Co Ltd | 05174595 | Appointment of Administrators | Construction of other civil… |
| 22 Dec 2026 | Reflo Sports Ltd | 13131817 | Appointment of Administrators | Sports goods manufactutuer and… |

Six real rows, read on 22 December 2026.

1,000 notices with details cost $5

[Open on Apify](https://apify.com/data_daemon/uk-gazette-insolvency-notices)

The free $5 a month on Apify covers about 1,000 notices with details.

List price, checked 25 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 17 Oct 2026

In the week of 11 to 17 Oct 2026 The Gazette published **138 winding-up petitions** and **43 administration appointments**; HMRC presented 56% of the 620 petitions of the prior 30 days. On 21 Oct 2026 the 48-hour corporate-insolvency example returned 100 notices with 98 structured records.

## What is in a row

| Field | Example from a real record |
|---|---|
| `noticeId` | 5232599 |
| `url` | https://www.thegazette.co.uk/notice/5232599 |
| `category` | Petitions to Wind Up (Companies) |
| `noticeCode` | 2450 |
| `published` | 2026-10-17T00:10:08 |
| `publishedDate` | 2026-10-17 |
| `companyName` | DURSLEY HOTEL LIMITED |
| `companyNumber` | 10498473 |
| `tradingAs` | Dursley Hotel Limited |
| `natureOfBusiness` | Public Houses and Bars |

### All 51 fields

`noticeId`, `url`, `title`, `category`, `categories`, `noticeCode`, `published`, `publishedDate`, `updated`, `publisher`, `status`, `summary`, `contentHtml`, `hasDetails`, `companyNumber`, `companyName`, `tradingAs`, `companyTypes`, `natureOfBusiness`, `principalTradingAddress`, `postcode`, `courtName`, `caseNumber`, `petitioner`, `petitionerIsHmrc`, `petitionerAddress`, `presentedBy`, `subjectType`, `dateOfHearing`, `hearingDate`, `placeOfHearing`, `dateOfPetitionPresentation`, `dateToRequestAppearance`, `practitioners`, `practitionerFirm`, `noticeTypes`, `linkedData`, `source`, `scrapedAt`, `registeredOffice`, `courtDistrict`, `meetingLocation`, `dateOfAppointment`, `contactTelephone`, `contactEmail`, `previousCompanyName`, `meetingTime`, `typeOfLiquidation`, `dateOfResolution`, `appointedBy`, `dateWoundUp`

[OpenAPI definition](https://apify.com/data_daemon/uk-gazette-insolvency-notices/api/openapi)

## Good to know

- **Structured, joinable fields.** Company number for Companies House, postcode, nature of business, petitioner, court, case number, practitioner firm. No copy-pasting notice text.
- **Earlier than Companies House.** Petitions are advertised before the hearing; the company record often changes weeks later.
- **Any notice type, any date range.** Petitions, winding-up orders, administrations, liquidator appointments, creditors' meetings, bankruptcy orders, or personal insolvency.
- **Built for schedules.** `publishedWithinDays` gives a rolling window, `onlyNewSinceLastRun` delivers only notices you have not received before, and skipped notices are never charged.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~uk-gazette-insolvency-notices/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"noticeTypes": ["2450"], "includeLinkedData": true, "maxItems": 40}'
```

### Claude Code

```
claude mcp add --transport http uk-gazette-insolvency-notices "https://mcp.apify.com/?tools=data_daemon/uk-gazette-insolvency-notices"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "uk-gazette-insolvency-notices": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/uk-gazette-insolvency-notices"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "uk-gazette-insolvency-notices": {
      "url": "https://mcp.apify.com/?tools=data_daemon/uk-gazette-insolvency-notices"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/uk-gazette-insolvency-notices`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/uk-gazette-insolvency-notices.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/uk-gazette-insolvency-notices.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/uk-gazette-insolvency-notices.json).

### All 12 input fields

| Field | What it does |
|---|---|
| `service` | Which Gazette search to query. Default `insolvency`. The section counts only while no notice type and no category code is sent: `Notice type codes` below apply in every section, so with the default codes `All notices` and `Companies` return petitions and administrations only. Empty that list for every type of the section. `Companies` lists the same notices as `All notices`, deceased estates included. For `Wills and probate` the codes the form fills in (`2450`, `2410`) are left out by the Actor. |
| `noticeTypes` | Gazette notice type codes. `2450` petitions to wind up companies, `2410` appointment of administrators, `2452` winding-up orders, `2441` resolutions to wind up, `2432` and `2443` appointment of liquidators, `2442` creditors' meetings, `2433` notices to creditors, `2451` petitions against partnerships, `2503` bankruptcy orders. Default `2450` and `2410`. An empty list means every type of the section. With a category code, the codes the form fills in are not used and your own codes add to it. |
| `categoryCode` | Optional Gazette category code: `G205010000` corporate insolvency, `G206030000` personal insolvency. It replaces the section. With notice type codes of your own next to it, notices that match either one are returned. A code the Gazette does not have ends the run without a charge. |
| `text` | Optional free-text search, e.g. `Revenue and Customs` for HMRC petitions, a company name, a town, or an insolvency practitioner firm. |
| `publishedWithinDays` | Relative date window for schedules: only notices published in the last N days, counted back from today (UTC). `1` = since yesterday, `7` = the last week. Ignored when `Published from` is set. Combine with `Only new notices` for a daily feed. |
| `startPublishDate` | `YYYY-MM-DD`. Only notices published on or after this date. Leave empty to use `Published within the last N days` instead. |
| `endPublishDate` | `YYYY-MM-DD`. Only notices published on or before this date. |
| `sortBy` | Sort order. Default `latest-date`. |
| `includeLinkedData` | Fetch each notice's linked-data record and add it as top-level fields: company number, registered office and trading address, postcode, nature of business, petitioner (and an HMRC flag), court and case number, hearing, petition, appointment and resolution dates, and the insolvency practitioner's name, firm, IP number and contact details. Charged as one extra `notice-details` event per notice where the record was retrieved. Default on. |
| `onlyNewSinceLastRun` | Deliver only notices that an earlier run with the same search (or the same `State key`) has not already delivered. Skipped notices are not charged. Delivered notice ids are remembered for 180 days in a key-value store named `uk-gazette-notices-state` in your account. Made for daily schedules. |
| `stateName` | Optional name for this saved search's memory when `Only new notices` is on. Leave empty to derive it from the section, notice types, category and search text. Use a different key to track several feeds separately. |
| `maxItems` | Stop after this many notices have been delivered. Default 40, about $0.20 with structured details at FREE prices. |

## Price

Rows left out by your filters or by only-new mode are free.

| Notices with details | Cost |
|---|---|
| 100 | $0.50 |
| 1,000 | $5 |
| 10,000 | $50 |
| 100,000 | $500 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Notice | $0.002 | One Gazette notice from the feed. |
| Notice details | $0.003 | Structured linked-data record for one notice: company number, addresses, court, case, dates, practitioners. |

## Ready-made examples

- [UK winding-up petitions published this week](https://apify.com/data_daemon/uk-gazette-insolvency-notices/examples/winding-up-petitions-today)

## Questions

### How much does it cost to monitor UK winding-up petitions?

$0.002 per notice plus $0.003 for the structured details record. About 140 petitions a week means roughly $3 a month for a daily feed with details.

### Does it return only new notices?

Yes. Turn on `onlyNewSinceLastRun`; each run delivers only notices that earlier runs with the same search have not delivered, and the skipped ones are free.

### Can I reuse the data commercially?

Gazette notices are Crown copyright under the Open Government Licence v3.0, so company-level data can be reused with attribution. Personal data is excluded from the licence.

### Which notice types are supported?

Any Gazette notice type code. The common corporate ones are 2450 petitions to wind up, 2452 winding-up orders, 2410 appointment of administrators, 2441 resolutions for winding up, 2432 and 2443 appointment of liquidators, 2442 meetings of creditors and 2433 notices to creditors.

### Is there a data feed or API for UK winding-up petitions?

The Gazette publishes every insolvency notice in a public feed, with a structured record for each notice, but you have to page the feed, fetch each record and flatten it yourself. This Actor does that and returns one row per notice as JSON, CSV or Excel: company name and number, court and case number, petitioner, petition and hearing dates, practitioners and addresses. With **Only new notices** and a daily schedule it becomes a winding-up petitions data feed that delivers, and charges for, new notices only.

### Do I need a proxy or login?

No. If The Gazette rate-limits the structured-data requests, the Actor switches to Apify datacenter proxy by itself.

### Why does an only-new run fail with "insufficient permissions"?

Only-new mode remembers what it has delivered in a named key-value store in your account (`uk-gazette-notices-state`). A run started with an API token whose permission mode is "Restricted access" may not open named storages, so the run stops before it saves anything and its status message says so. In Apify Console, under Settings > API & Integrations, edit the token and set the permission mode for running Actors to "Full access" (the default for a token with limited permissions), or use a token without limited permissions, or switch `onlyNewSinceLastRun` off. Checked on 29 November 2026: a restricted token was refused even with every Storages permission; the same token in "Full access" mode ran the feed.

## When something else fits better

This does not give you: Companies House filings.

- **The Gazette website and its paid data service.** Official notices; a subscription data service for business. Manual reading, or a subscription contract.
- **Companies House API.** Official company status, free. Changes appear weeks after the petition is advertised.

## Close by

- [New companies in India](https://datadmon.github.io/actors/india-new-company-registrations/)
- [Indian company lookup](https://datadmon.github.io/actors/india-company-data/)
- [Saudi government tenders](https://datadmon.github.io/actors/saudi-etimad-tenders/)
- [US import records](https://datadmon.github.io/actors/importyeti-scraper/)
- [Company website finder](https://datadmon.github.io/actors/company-domain-finder/)
