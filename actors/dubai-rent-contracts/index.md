---
title: "Dubai rent contracts API: signed Ejari rents (DLD) | Daemon Data"
description: "Signed Dubai leases from Ejari: yearly rent, size, area, new or renewed. The register grows every working day. 1,000 rent rows cost $2."
url: https://datadmon.github.io/actors/dubai-rent-contracts/
updated: 2026-12-27
publisher: Daemon Data
---

# Dubai rent contracts API

Signed Dubai leases from Ejari: yearly rent, size, area, new or renewed. The register grows every working day. 1,000 rent rows cost $2.

From 1 January to 22 December 2026 our Ejari copy contains **1,131,084 register rows**. Grouping them with **oneRowPerContract** gives **892,333 rows**. The register marks 43% of those as new.

The register has no public contract ID. Grouping combines matching units on a lease and repeated project records. The count is an estimate. The medians use single-unit flats with annual rent from AED 10,000 to AED 2 million. 40 of our 40 checks from 8 November to 24 December 2026 returned rows.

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

A full $5 Apify credit covers up to 2,500 rent rows at this rate.

List price, checked 27 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 8 Nov 2026

From 1 to 6 Nov 2026 Ejari registered **17,857 rent contracts** (24,631 rows: 392 multi-unit contracts repeat their full amount on 5,587 rows, and a lease is printed once for every project on its plot). Of the 17,465 single-unit contracts, 55% were renewals and 75% residential. The median annual rent of 11,552 single-unit residential flats was **AED 61,000**; Marsa Dubai (Dubai Marina) AED 115,000 and Business Bay AED 90,000.

[Check the rent examples](https://datadmon.github.io/dubai-property-data/#full-exports) and request a free quote before you export. The [500-row sample files](https://datadmon.github.io/dubai-property-data/#free-sample-files) also cover [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/) and [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/).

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
| `oneRowPerContract` | DLD lists a contract that covers several units (a building, a labour camp) as one row per unit, and every row repeats the whole contract's amount. The register also prints a lease once for every project on the same plot, for example 12 rows for one Creek Beach lease; only the project name differs. On: a contract with several units is merged into one row with `unitsInContract`, the total `sizeSqm` and the sub-types, so rent totals are not inflated and you pay per saved row, not per unit. The copies of a single-unit lease are merged too: you pay once, and `projects` lists the names. (Nov 1-6 2026: about 24,500 rows, about 17,800 with this on.) Not merged by project: a contract with several units on a plot with several projects, which can still be more than one row. Off (default): every row as DLD publishes it. |
| `sort` | Order by registration time. With **Max items** set, `newestFirst` returns the latest contracts. |
| `includeArabic` | Add an `arabic` object with the Arabic area, project, property type and landmark names. |
| `maxItems` | Maximum rows to save (0 = everything in range). Each saved row is one charged event; 200 is used when the field is left out, which keeps a first try cheap. For a large pull set **Maximum cost per run** in the run options: Apify lowers a run's maximum to what is left of your account's monthly usage limit (Billing > Limits), and with 0 here and **Only new contracts** off, a run whose maximum pays for fewer rows than the range holds (not checked with **One row per contract** or **Property sub-types**), or whose timeout is too short for the range, is refused before its first row (nothing saved or charged). **Free quote only** below counts the rows and their cost first, for free. |
| `estimateOnly` | Free quote. Counts the rows of this job in the live register or our 2026 copy and their cost at your plan's price, then stops: 0 rows are saved to the dataset and $0 is charged. In JSON the field name is case-sensitive, `estimateOnly`, and the value must be the boolean `true`: a misspelt name is ignored and the run is a normal, charged export. With **One row per contract** or **Property sub-types** set, the figure is an upper bound ("at most"): the gateway counts unit rows before contracts are merged and before other sub-types are dropped, so the run saves and charges at most that many. Costs are rounded up to the cent, and the quote gives the maximum cost per run to set (the cost plus a small margin). A range of more than 31 days is counted one calendar month at a time, with a ready input per month, because the gateway does not answer year-wide ranges. The quote is in the run's status message, in the `ESTIMATE` record of the run's key-value store and in the **Daily feed and back-fill** tab of Output, with the same input ready to run. The counts are the gateway's at that moment, so a run made later can return a different number of rows. Turn it off to run the job. Check the quote for uncovered dates. In 2027 this build can read our saved 2026 records from 1 January to 22 December. |
| `onlyNew` | For scheduled runs: skip (and do not charge) rows that an earlier only-new run with the same **State name** and filters already delivered. The memory holds rows registered in the last 120 days: a registration-date range that starts earlier is refused before its first row (nothing saved or charged), so export older dates with this off. |
| `stateName` | Name of the only-new memory. Use a different name for each independent feed. |

## Price

Rows left out by your filters or by only-new mode are free.

| Rent rows | List fees |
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
