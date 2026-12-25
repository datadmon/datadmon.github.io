---
title: "Dubai rent contracts API: signed Ejari rents (DLD) | Daemon Data"
description: "Signed Dubai leases from Ejari: yearly rent, size, area, new or renewed. The register grows every working day. 1,000 rent rows cost $2."
url: https://datadmon.github.io/actors/dubai-rent-contracts/
updated: 2026-12-25
publisher: Daemon Data
---

# Dubai rent contracts API

Signed Dubai leases from Ejari: yearly rent, size, area, new or renewed. The register grows every working day. 1,000 rent rows cost $2.

From 1 January to 22 December 2026 Ejari registered **1,058,244 rent rows**, each lease counted once: 43% new leases, the rest renewals.

Counted in our copy of the register; a contract for several units has one row per unit. The table leaves those contracts out. Corrected on 24 December 2026: the register prints a lease once for every project on the same plot, up to 12 times. This count now takes each lease once. 40 of our 40 checks from 8 November to 24 December 2026 returned rows.

| Flat, median rent a year | New lease | Renewal |
|---|---|---|
| Jan to Mar | AED 69,000 | AED 57,330 |
| Apr to Jun | AED 65,000 | AED 58,000 |
| Jul to Sep | AED 66,000 | AED 60,000 |
| 1 Oct to 22 Dec | AED 65,000 | AED 60,000 |

| Registered | Area | Type | Lease | Size | Rent a year |
|---|---|---|---|---|---|
| 15 Dec 2026 | Al Barsha South Fourth | Flat | Renewed | 73 sqm | AED 80,000 |
| 15 Dec 2026 | Jabal Ali First | Flat | New | 60 sqm | AED 39,700 |
| 15 Dec 2026 | Ras Al Khor Industrial Third | Flat | Renewed | 143 sqm | AED 66,000 |
| 15 Dec 2026 | Al Thanyah Fifth | Flat | New | 38 sqm | AED 60,000 |
| 15 Dec 2026 | Muhaisanah Fourth | Flat | Renewed | 105 sqm | AED 45,999 |
| 15 Dec 2026 | Al Mamzer | Flat | New | 69 sqm | AED 53,000 |

Six real rows, read on 22 December 2026.

1,000 rent rows cost $2

[Open on Apify](https://apify.com/data_daemon/dubai-rent-contracts)

The free $5 a month on Apify covers about 2,500 rent rows.

List price, checked 25 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 8 Nov 2026

From 1 to 6 Nov 2026 Ejari registered **17,857 rent contracts** (24,631 rows: 392 multi-unit contracts repeat their full amount on 5,587 rows, and a lease is printed once for every project on its plot). Of the 17,465 single-unit contracts, 55% were renewals and 75% residential. The median annual rent of 11,552 single-unit residential flats was **AED 61,000**; Marsa Dubai (Dubai Marina) AED 115,000 and Business Bay AED 90,000.

Taking a lot of rows? The [Dubai property data page](https://datadmon.github.io/dubai-property-data/) has the cost of full exports, a free quote and [sample files](https://datadmon.github.io/dubai-property-data/#free-sample-files) of 500 rows. It covers [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/) and [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/) too.

Curious what the register says? The free [Dubai rent checker](https://datadmon.github.io/tools/dubai-rent-checker/) is built on it.

## What is in a row

| Field | Example from a real record |
|---|---|
| `registrationDate` | 2026-11-05 |
| `registrationDateTime` | 2026-11-05T10:45:57 |
| `startDate` | 2026-11-01 |
| `endDate` | 2027-10-31 |
| `contractDays` | 365 |
| `version` | Renewed |
| `isNewContract` | false |
| `annualAmountAed` | 41000 |
| `contractAmountAed` | 41000 |
| `sizeSqm` | 55.76 |

### All 31 fields

`registrationDate`, `registrationDateTime`, `startDate`, `endDate`, `contractDays`, `version`, `isNewContract`, `annualAmountAed`, `contractAmountAed`, `sizeSqm`, `annualRentPerSqmAed`, `unitsInContract`, `multiUnitContract`, `area`, `project`, `projects`, `masterProject`, `propertyType`, `propertySubType`, `usage`, `freehold`, `rooms`, `parking`, `nearestMetro`, `nearestMall`, `nearestLandmark`, `unitRows`, `propertySubTypes`, `arabic`, `source`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/dubai-rent-contracts/api/openapi)

## Good to know

- **Registered rents.** Every Ejari contract, not a sample of listings. New leases and renewals are both included and labelled.
- **No double counting.** DLD lists a contract that covers several units (a building, a labour camp) as one row per unit, and **each row repeats the whole contract's rent**.
- **Community names work.** DLD uses official area names ("Marsa Dubai", "Al Barsha South Fourth"); this Actor also accepts Dubai Marina, JBR, Downtown, JVC, JVT, JLT, Dubai Hills, Sports City, Motor City, Damac Hills, Discovery Gardens, Al Furjan, International City, Silicon Oasis, Arjan, Town Square, Creek Harbour and Dubai South. A name like "Al Barsha" includes its numbered sub-areas.
- **Complete paging.** Rows come sorted by registration time; the rows of one contract always arrive together, so nothing is repeated or lost between pages. Checked against day-by-day pulls: 24,631 of 24,631 rows, 0 extra, 0 missing.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~dubai-rent-contracts/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"daysBack": 7, "areas": ["Business Bay", "Dubai Marina"], "propertySubTypes": ["Flat"], "maxItems": 200}'
```

### Claude Code

```
claude mcp add --transport http dubai-rent-contracts "https://mcp.apify.com/?tools=data_daemon/dubai-rent-contracts"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "dubai-rent-contracts": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/dubai-rent-contracts"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "dubai-rent-contracts": {
      "url": "https://mcp.apify.com/?tools=data_daemon/dubai-rent-contracts"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/dubai-rent-contracts`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/dubai-rent-contracts.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/dubai-rent-contracts.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/dubai-rent-contracts.json).

### All 16 input fields

| Field | What it does |
|---|---|
| `fromDate` | Start of the range (included), `YYYY-MM-DD` (DD/MM/YYYY also accepted), matched against the date chosen in **Date type** (registration date by default). Leave empty to use **Days back** instead, so a scheduled run never needs a date edit. |
| `toDate` | End of the range (included), `YYYY-MM-DD`. Defaults to today (UTC). |
| `daysBack` | Used when **From date** is empty: the last N days up to **To date** (or today), both ends included, so N=1 covers yesterday and today. Dubai registers about 5,000 rent contract rows per working day (about 25,000-30,000 a week, Nov 2026). For a daily scheduled feed use 2 with **Only new contracts** on. |
| `dateType` | Which contract date the range applies to. `registrationDate` (default) gives a clean daily feed of newly registered contracts; `startDate` finds leases starting in the range; `endDate` finds leases expiring in the range (renewal and churn prospecting). |
| `contractVersion` | Filter by Ejari contract version. About 45% of registrations are new leases and 55% renewals (Nov 2026). |
| `usage` | Filter by property usage: about 76% residential, 24% commercial (Nov 2026). |
| `freehold` | Freehold areas are where foreigners can own property (Dubai Marina, Downtown, JVC...). |
| `areas` | Official DLD area names, e.g. `Business Bay`, `Al Barsha South Fourth`, `Marsa Dubai` (Dubai Marina), `Burj Khalifa` (Downtown). Each area is fetched with its own query. Leave empty for all of Dubai. Unknown names are skipped with a suggestion in the run status. |
| `propertySubTypes` | Keep only these sub-types, e.g. `Flat`, `Villa`, `Office`, `Shop`, `Warehouse`, `Labor Camps`, `Hotel apartments`. Leave empty for all. Filtered-out rows are not charged. |
| `oneRowPerContract` | DLD prints a contract for several units (a building, a labour camp) as one row per unit, each with the whole contract's amount, and one lease once per project on its plot. On: such rows become one, with `unitsInContract`, total `sizeSqm` and `projects`; you pay per saved row and rent totals are not inflated (1-6 Nov 2026: about 24,500 rows became 17,800). A contract with several units on a plot with several projects can still be several rows. Off (default): every row as DLD prints it. |
| `sort` | Order by registration time. With **Max items** set, `newestFirst` returns the latest contracts. |
| `includeArabic` | Add an `arabic` object with the Arabic area, project, property type and landmark names. |
| `maxItems` | Most rows to save, 0 = all in the range; 200 by default. Each row is charged. Apify lowers a run's maximum cost to what is left of your account's monthly limit (Billing > Limits): with 0 here and **Only new contracts** off, a run whose maximum pays for fewer rows than the range holds (not checked with **One row per contract** or **Property sub-types**), or whose timeout is too short, is refused before its first row (nothing saved or charged). **Free quote only** counts rows and cost first. |
| `estimateOnly` | Counts the rows of this job at the DLD gateway and their cost at your plan's price, then stops: nothing is saved or charged. As the gateway counts unit rows before contracts are merged and before other sub-types are dropped, this is an upper bound. Registration dates before 1 January of the current year are not available and are left out. The counts are the gateway's at that moment, so a run made later can return a different number of rows. |
| `onlyNew` | For scheduled runs: skip (and do not charge) rows that an earlier only-new run with the same **State name** and filters already delivered. The memory holds rows registered in the last 120 days: a registration-date range that starts earlier is refused before its first row (nothing saved or charged), so export older dates with this off. |
| `stateName` | Name of the only-new memory. Use a different name for each independent feed. |

## Price

Rows left out by your filters or by only-new mode are free.

| Rent rows | Cost |
|---|---|
| 100 | $0.20 |
| 1,000 | $2 |
| 10,000 | $20 |
| 100,000 | $200 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Rent contract row | $0.002 | One registered Dubai rent contract row (or one merged contract with One row per contract) saved to the dataset. Rows left out by filters or already delivered in only-new mode are never charged. |

## Ready-made examples

- [Dubai Marina Rent Prices API - Ejari Flat Contracts, 7 Days](https://apify.com/data_daemon/dubai-rent-contracts/examples/dubai-marina-rent-prices-api-ejari-flat-contracts)
- [Business Bay Office Rents API - Ejari Commercial Leases](https://apify.com/data_daemon/dubai-rent-contracts/examples/business-bay-office-rents-api-ejari-commercial-leases)
- [JVC Dubai Rents: Ejari Contracts of the Last 7 Days (JSON)](https://apify.com/data_daemon/dubai-rent-contracts/examples/jvc-dubai-flat-rents-ejari-contracts-2026-json)
- [Dubai New Residential Leases 2026: Ejari Rent Contracts (JSON)](https://apify.com/data_daemon/dubai-rent-contracts/examples/dubai-new-residential-leases-2026-ejari-rent-contracts-json)
- [Business Bay Rents 2026: Ejari Rent Contracts, Dubai (JSON)](https://apify.com/data_daemon/dubai-rent-contracts/examples/business-bay-rents-2026-ejari-rent-contracts-json)
- [Dubai Rents November 2026: Every Ejari Contract, Quote & Export](https://apify.com/data_daemon/dubai-rent-contracts/examples/dubai-rents-november-2026-ejari-contracts-quote-export)

## Questions

### How do I join rents with sales by area?

The two DLD registers use different names for many communities. Matched through the projects both registers name, on the rows of 2026:

## When something else fits better

This does not give you: tenant or landlord names; asking rents.

- **DLD open-data rents page.** Official search and CSV download by hand. Manual extracts; multi-unit contracts repeat the full amount on every unit row.
- **RERA rental index.** The official index of an area or building. Averages, not contract-level rows; not a data feed.
- **Paid property data platforms.** Cleaned market data with support. Subscriptions; the Ejari register itself is open data.

## Close by

- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
- [Idealista listings](https://datadmon.github.io/actors/idealista-scraper/)
