---
title: "Dubai real estate projects API: the DLD register | Daemon Data"
description: "Dubai developments: developer, status, percent complete, units, escrow account, dates. Read from the register at each run. 1,000 projects cost $5."
url: https://datadmon.github.io/actors/dubai-real-estate-projects/
updated: 2027-01-01
publisher: Daemon Data
---

# Dubai real estate projects API

Dubai developments: developer, status, percent complete, units, escrow account, dates. Read from the register at each run. 1,000 projects cost $5.

On 9 November 2026 the register held **601 active projects** with 201,889 units. 70% of them report building progress above zero.

Counted in the free sample file. 38 of our 38 checks from 10 November to 24 December 2026 returned rows.

| Planned completion | 2026 | 2027 | 2028 | 2029 | 2030 or later |
|---|---|---|---|---|---|
| Active projects | 238 | 59 | 128 | 104 | 71 |

| No. | Project | Developer | Area | Units | Declared value |
|---|---|---|---|---|---|
| 4661 | Aliso Eight, Aliso Nine & Rancho… | Dhre 3 Bts L.L.C | Hessyan First | 320 | AED 1,098m |
| 4655 | The Grounds by Aldar - Arden 3 | Aurora Spv 4 L.L.C | Warsan Fourth | 510 | AED 582m |
| 4652 | The Grounds by Aldar - Arden 2 | Aurora Spv 4 L.L.C | Warsan Fourth | 520 | AED 629m |
| 4651 | The Grounds by Aldar - Arden 1 | Aurora Spv 4 L.L.C | Warsan Fourth | 796 | AED 854m |
| 4642 | The Foundry C | Binghatti Developers FZE | Al Rowaiyah First | 1,692 | AED 402m |
| 4641 | The Foundry B | Binghatti Developers FZE | Al Rowaiyah First | 1,645 | AED 414m |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/dubai-real-estate-projects-preview.csv) · Display columns only.

1,000 projects cost $5

[Open on Apify](https://apify.com/data_daemon/dubai-real-estate-projects)

A full $5 Apify credit covers up to 1,000 projects at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 17 Dec 2026

The four views of the current-year DLD register returned 1,256 rows covering **971 project numbers**, including **647 active projects**. The default snapshot delivered the 50 highest-numbered active projects for $0.25 at list price. A separate check found 229 developer records. In a repeat import with a $0.01 limit, the Actor skipped both earlier projects and delivered two different ones.

Project runs charge for each saved record. Start with a small limit or open a sample first. The [500-row sample files](https://datadmon.github.io/dubai-property-data/#free-sample-files) also cover [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/) and [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/).

## Import the register in small steps

Two records cost $0.01 at list price. Turn on **Only new or changed** before the first run. Later runs with the same filters and state name skip records that did not change. A regular snapshot keeps no such history.

```
{
  "status": "all",
  "maxItems": 2,
  "onlyNew": true,
  "stateName": "project-register"
}
```

Open **Output, Delivery and fees** or read `RUN-SUMMARY`. Check `saved`, `remaining` and `remainingRecordFeesUsd` before you raise a limit. The remaining fee is an estimate because the register can change.

For an approval period, choose `adoptionDate` and set the dates; project numbers do not follow approval dates. When you match other registers, check doubtful pairs by hand. In an earlier October 2026 export, only 1,962 of 6,848 off-plan sales had the same project name and area in the register of 9 December.

## What is in a row

| Field | Example from a real record |
|---|---|
| `projectNumber` | 4588 |
| `name` | YIGO LUXE |
| `developerNumber` | 2328 |
| `status` | Active |
| `projectValueAed` | 100000000 |
| `valuePerUnitAed` | 274725 |
| `percentCompleted` | 0 |
| `startDate` | 2026-11-30 |
| `endDate` | 2030-03-30 |
| `adoptionDate` | 2026-10-12 |

### All 43 fields

`projectNumber`, `name`, `developer`, `developerNumber`, `status`, `projectType`, `projectValueAed`, `valuePerUnitAed`, `escrowAccountNumber`, `percentCompleted`, `startDate`, `endDate`, `adoptionDate`, `adoptionDateTime`, `inspectionDate`, `completionDate`, `description`, `area`, `masterProject`, `zone`, `landCount`, `buildingCount`, `villaCount`, `unitCount`, `totalUnits`, `registrationDate`, `registrationDateTime`, `licenseNumber`, `licenseIssueDate`, `licenseExpiryDate`, `licenseValid`, `licenseSource`, `licenseType`, `legalStatus`, `phone`, `fax`, `website`, `chamberOfCommerceNumber`, `changeType`, `previouslyDeliveredOn`, `arabic`, `source`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/dubai-real-estate-projects/api/openapi)

## Good to know

- **Build a project table.** DLD presents four views, one for each of start, planned end, approval and completion. On 9 December 2026 those views contained 406, 324, 311 and 191 rows. Merging by project number gave **952 projects** across all statuses.
- **Monitor changes.** Keep `status` set to `all` to see a project move out of active status. Only-new runs return new records and changes in the watched fields. A project missing from the current register does not generate a deletion record.
- **Check dates.** For an approval report, filter by `adoptionDate` and sort your export by that field. The default sort uses project number.
- **Compare areas.** Use a DLD area name or a supported community name such as JVC, Dubai South, Palm Jumeirah or Business Bay. A project appearing under more than one planning zone still gets one row. The output keeps the first nonempty zone.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~dubai-real-estate-projects/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "active", "maxItems": 50}'
```

### Claude Code

```
claude mcp add --transport http dubai-real-estate-projects "https://mcp.apify.com/?tools=data_daemon/dubai-real-estate-projects"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "dubai-real-estate-projects": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/dubai-real-estate-projects"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "dubai-real-estate-projects": {
      "url": "https://mcp.apify.com/?tools=data_daemon/dubai-real-estate-projects"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/dubai-real-estate-projects`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/dubai-real-estate-projects.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/dubai-real-estate-projects.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/dubai-real-estate-projects.json).

### All 14 input fields

| Field | What it does |
|---|---|
| `dataset` | Projects combines four current-year views of the DLD register by project number. A start, planned end, approval or completion can bring a project into scope. Developers reads current-year registrations separately. The gateway has limited historical coverage. |
| `status` | Filter by the status shown on the DLD record. The default is active. Use all to include changes between statuses, cancellations and conditional records. The filter also applies in change feeds. |
| `fromDate` | Optional. Start of a date range (included), `YYYY-MM-DD`, applied to **Date type** (projects) or the registration date (developers). Leave all date fields empty to read the whole current register. |
| `toDate` | Optional. Defaults to today when **From date** or **Days back** is set. |
| `daysBack` | Without From date, count back N days from To date (default today in UTC). Both dates are included. For example, 30 covers the end date plus the preceding 30 dates. |
| `dateType` | Projects only; which project date the range applies to. Ignored when no date range is given. |
| `areas` | Projects only. Official DLD area names or community names, e.g. `Madinat Al Mataar` (Dubai South), `Palm Deira` (Dubai Islands), `Al Barsha South Fourth` (JVC), `Business Bay`, `Wadi Al Safa 5`. Each area is fetched with its own query. Leave empty for all of Dubai. Unknown names are skipped with a suggestion in the run status. |
| `developers` | Keep only records whose developer name contains one of these texts (case-insensitive), e.g. `Emaar`, `Binghatti`, `Damac`, `Sobha`. Works for both registers. Filtered-out rows are not charged. |
| `minProjectValueAed` | Projects only. Keep projects whose declared value is at least this amount, e.g. 500000000 for AED 500 million and above. Filtered-out rows are not charged. |
| `sort` | Sort by project or developer number, highest first by default. To select a period of project approvals, set the date range and use adoptionDate. |
| `includeArabic` | Add an `arabic` object with the Arabic project, developer, area and zone names. |
| `maxItems` | Up to 50 records by default ($0.25 at list price). Set 0 for all matches within your spending limit. Open Delivery and fees to check remaining records. For a staged import, enable Only new or changed before the first run. |
| `onlyNew` | Start with this enabled to continue a capped export. Reuse the same state name, register and filters. Records are charged when first delivered or when watched fields change. Projects track status, progress, completion, planned end, value, total units and escrow account. Developers track name, licence number and expiry. Earlier snapshots taken with this off are not remembered. |
| `stateName` | Name of the only-new memory. Use a different name for each independent feed. |

## Price

Rows left out by your filters or by only-new mode are free.

| Projects | List fees |
|---|---|
| 100 | $0.50 |
| 1,000 | $5 |
| 10,000 | $50 |
| 100,000 | $500 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Project record | $0.005 | One registered Dubai real estate project saved to the dataset (developer, status, value, escrow account, progress, units, dates). Records left out by filters or unchanged in only-new mode are never charged. |
| Developer record | $0.005 | One DLD-registered developer saved to the dataset (dataset: developers): registration and licence number and dates. Records left out by filters or unchanged in only-new mode are never charged. |

## Ready-made examples

- [Active Dubai off-plan projects API (DLD register, escrow)](https://apify.com/data_daemon/dubai-real-estate-projects/examples/dubai-off-plan-projects-api-active-dld-register)
- [Active Dubai projects approved today or in the past 30 days](https://apify.com/data_daemon/dubai-real-estate-projects/examples/dubai-new-project-approvals-dld-last-30-days-json)

## Questions

### Can I export older project years?

This Actor reads the current-year views the public gateway makes available. A project from an earlier year can appear through a date in the current year. A date filter cannot recover a project missing from every view. When the year changes, projects without a date in the new year drop out of the views, so keep a snapshot of the projects you follow.

### What should I do if a run stops?

After a successful capped only-new run, use the same search, state name and history setting to continue. If a run failed while saving history, compare the dataset with the last successful delivery before retrying. A different state name starts a separate history and can lead to repeat charges.

### Why did an only-new run fail with insufficient permissions?

Only-new delivery requires a named key-value store in your Apify account. A token restricted to the current run may lack access. Run the search in Console with access to that store. If you switch off only-new, records from earlier deliveries can be charged again.

### Where can I report a problem?

Open an issue with your filters, the limits and the relevant counts from Delivery and fees. Omit credentials and private data. Check that your intended use of the register complies with applicable rules.

## When something else fits better

This does not give you: unit-level sales (use the DLD transactions Actor); projects outside the current-year register.

- **DLD open-data projects page.** Official search by date type, status and area. Four partial views (start, end, approval, completion date) to merge by hand; CSV download per view.
- **Property portals' project pages.** Marketing content, renders, launch prices. Only advertised projects; no escrow account, declared value or regulator status.
- **Paid off-plan data platforms.** Cleaned project databases with support. Subscriptions; the DLD register itself is open data.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Idealista listings](https://datadmon.github.io/actors/idealista-scraper/)
