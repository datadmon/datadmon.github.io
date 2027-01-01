---
title: "Abu Dhabi property transactions API: ADREC sales | Daemon Data"
description: "Registered Abu Dhabi sales since 2019: price, price per sqm, district, bedrooms. 1,000 sales cost $2. You pay for the rows you receive."
url: https://datadmon.github.io/actors/abu-dhabi-property-transactions/
updated: 2027-01-01
publisher: Daemon Data
---

# Abu Dhabi property transactions API

Registered Abu Dhabi sales since 2019: price, price per sqm, district, bedrooms. 1,000 sales cost $2. You pay for the rows you receive.

The middle apartment sold in Abu Dhabi in 2026 (to 11 November 2026) cost **AED 20,703 per sqm**, 58% more than in 2022.

Counted in our copy of the ADREC table; sales without a rate are left out of the medians. 28 of our 35 checks from 13 November to 24 December 2026 returned rows. No check has returned rows since 17 December 2026.

| Year | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|
| Sales registered | 9,130 | 15,106 | 16,358 | 25,114 | 27,636 |
| Apartments, AED per sqm | 13,062 | 13,225 | 14,215 | 17,478 | 20,703 |

| Date | Project | District | Type | Size | Price |
|---|---|---|---|---|---|
| 16 Dec 2026 | Hudayriyat Golf Estates - Villas | Al Hidayriyyat | 6+ beds | 1,129 sqm | AED 35,410,000 |
| 16 Dec 2026 | Bashayer Villas - Phase 2 | Al Hidayriyyat | 5 beds | 591 sqm | AED 19,748,000 |
| 16 Dec 2026 | Reem Hills - Phase 1A | Al Reem Island | 6+ beds | 1,317 sqm | AED 18,820,000 |
| 16 Dec 2026 | The Orchard at Sobha City | Al Bahyah | 6+ beds | 628 sqm | AED 15,221,030 |
| 16 Dec 2026 | Jumeirah Residences Al Maryah… | Al Maryah Island | 2 beds | 176 sqm | AED 10,023,448 |
| 16 Dec 2026 | Saadiyat Reserve - The Dunes | Al Saadiyat Island | 4 beds | 629 sqm | AED 9,469,000 |

Six real rows, read on 17 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/abu-dhabi-property-transactions-preview.csv) · Display columns only.

1,000 sales cost $2

[Open on Apify](https://apify.com/data_daemon/abu-dhabi-property-transactions)

A full $5 Apify credit covers up to 2,500 sales at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 12 Nov 2026

ADREC's table held **127,379 sales** from 2 Jan 2019 to 11 Nov 2026 (25,114 in 2025; 27,636 so far in 2026). October 2026: **3,046 sales**, 2,934 of them in Abu Dhabi City, 94 in Al Ain and 18 in Al Dhafra; 2,407 off-plan, 628 ready, 11 court-mandated; 2,152 primary and 894 resale. A full-month run returned all 3,046 rows in 22 seconds, matching the source count.

## What is in a row

| Field | Example from a real record |
|---|---|
| `transactionDate` | 2026-11-11 |
| `municipality` | Abu Dhabi City |
| `district` | Al Bahyah |
| `community` | RBE2 |
| `project` | River Cove Residences |
| `assetClass` | residential |
| `propertyType` | apartment |
| `layout` | 2 beds |
| `bedrooms` | 2 |
| `saleType` | off-plan |

### All 19 fields

`transactionDate`, `municipality`, `district`, `community`, `project`, `assetClass`, `propertyType`, `layout`, `bedrooms`, `saleType`, `offPlan`, `saleSequence`, `transactionValueAed`, `soldAreaSqm`, `plotAreaSqm`, `soldShare`, `pricePerSqmAed`, `source`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/abu-dhabi-property-transactions/api/openapi)

## Good to know

- **Every row, once.** The page's table is paged by a single column, and rows that tie on it change order between requests. On 12 November 2026 a plain read of October 2026 at 1,000 rows per page repeated or lost 71 of 3,046 rows (448 at 300 per page).
- **History in one place.** The table goes back to 2 January 2019, so one run returns almost eight years of sales (the 9,990 sales of 2019 came back in 26 seconds).
- **Municipality on every row.** The source does not put the municipality on a row; the Actor reads each municipality separately and adds it.
- **Update a saved feed.** `onlyNew` remembers recent rows for the chosen feed name and filters. A regular export does not populate that memory.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~abu-dhabi-property-transactions/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"daysBack": 7, "maxItems": 200}'
```

### Claude Code

```
claude mcp add --transport http abu-dhabi-property-transactions "https://mcp.apify.com/?tools=data_daemon/abu-dhabi-property-transactions"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "abu-dhabi-property-transactions": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/abu-dhabi-property-transactions"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "abu-dhabi-property-transactions": {
      "url": "https://mcp.apify.com/?tools=data_daemon/abu-dhabi-property-transactions"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/abu-dhabi-property-transactions`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/abu-dhabi-property-transactions.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/abu-dhabi-property-transactions.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/abu-dhabi-property-transactions.json).

### All 17 input fields

| Field | What it does |
|---|---|
| `fromDate` | Start of the range, `YYYY-MM-DD` (DD/MM/YYYY also accepted), matched against each sale's `transactionDate`. Leave empty to use **Days back** instead, so a scheduled run never needs a date edit. The table starts on 2 January 2019. An invalid date is ignored with a warning. |
| `toDate` | End of the range (included), `YYYY-MM-DD`. Defaults to today (UTC). ADREC publishes a day's sales on the following day. |
| `daysBack` | When **From date** is blank, include **To date** (today UTC by default) and the preceding N dates. With 7 and an end date of 10 December, the range is 3–10 December inclusive. The first run of a new feed can charge for the full window. |
| `municipality` | `all`, `abuDhabiCity`, `alAin` or `alDhafra`. October 2026: Abu Dhabi City 2,934 sales, Al Ain 94, Al Dhafra 18. Every row carries its `municipality`. |
| `offPlan` | Sale type: `all`, `offplan`, `ready` or `courtMandated`. October 2026: 2,407 off-plan, 628 ready, 11 court-mandated. |
| `saleSequence` | `all`, `primary` (first sale by the developer) or `secondary` (resale). October 2026: 2,152 primary, 894 secondary. |
| `assetClass` | `all`, `residential`, `commercial`, `agricultural` or `other`. About 96% of sales are residential. |
| `propertyTypes` | Keep only these property types, e.g. `apartment`, `villa`, `townhouse / attached villa`, `duplex`, `penthouse`, `plot for villa`, `office`, `retail`, `farm`. Use the values of the `propertyType` field. |
| `layouts` | Keep only these layouts: `studio`, `1 bed`, `2 beds`, `3 beds`, `4 beds`, `5 beds`, `5+ beds`, `6+ beds`. |
| `districts` | Keep only these districts, e.g. `Al Reem Island`, `Yas Island`, `Al Saadiyat Island`, `Al Hidayriyyat`, `Khalifa City`. Short forms that fit one ADREC name are read as that name (`Saadiyat`, `Yas`, `Al Reem`), and the run's status says so; a name that fits several or none is reported with suggestions. Case does not matter. |
| `communities` | Keep only these communities (the `community` field, e.g. `RT7`, `Al Hidayriyyat Island`). |
| `projects` | Keep only these projects (the `project` field, e.g. `Reem Hills - Phase 1C`, `River Cove Residences`). Spelling follows ADREC; case does not matter, and a short form that fits one project name is read as that name (the status says so). |
| `maxItems` | Stop after this many sales (0 = all in range). Each sale costs $0.002: the 100 prefilled here = $0.20, 200 (used when the field is left out of an API call) = $0.40, a month of about 3,000 = $6. The whole table since 2019 held 129,252 sales on 30 November 2026 ($258.50). Turn on **Estimate only** first to see the count and cost of a range without paying for it. |
| `estimateOnly` | Count the sales this input would return and price them at your own price per sale, without returning or charging a single row. The status message and `ESTIMATE.json` in the run's key-value store give the count, the cost, the time and the input that runs it (`maxItems` 0). |
| `onlyNew` | Skip unchanged sales delivered by an earlier only-new run with the same account, **Feed state name** and filters. Memory in `abu-dhabi-sales-only-new` covers the last 120 days by sale date. Regular exports do not populate it. An overlapping first run, older sales and changed rows can be charged again. Wait for each run of this feed to finish before starting the next. |
| `stateName` | Name of your only-new feed, e.g. `abu-dhabi-sales-daily`. Separate names keep separate memories. Ignored unless **Only new sales** is on. |
| `sort` | `newest` or `oldest` by sale date. Matters only when `maxItems` cuts the range short. |

## Price

Rows left out by your filters or by only-new mode are free.

| Sales | List fees |
|---|---|
| 100 | $0.20 |
| 1,000 | $2 |
| 10,000 | $20 |
| 100,000 | $200 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Sale | $0.002 | One registered sale saved to the dataset. Sales skipped by only-new mode and rows left out by your filters are never charged. |

## Ready-made examples

- [Abu Dhabi property sold prices, last 7 days (ADREC, JSON)](https://apify.com/data_daemon/abu-dhabi-property-transactions/examples/abu-dhabi-property-transactions-api-last-7-days-json)
- [Al Reem Island apartment sold prices, Abu Dhabi (JSON API)](https://apify.com/data_daemon/abu-dhabi-property-transactions/examples/al-reem-island-apartment-sold-prices-abu-dhabi-json)

## Compare sales across the two registers

The [Python example](https://github.com/datadmon/apify-data-actors-examples/tree/main/examples/uae-property-sales) combines this export with [Dubai sales](https://datadmon.github.io/actors/dubai-property-transactions/) in one CSV. It preserves each register’s original date and source row, excludes mortgages and gifts, and places Dubai’s actual area and Abu Dhabi’s sold area in one column. The five sample records run offline and produce three sales.

## When something else fits better

This does not give you: mortgages, gifts, leases or rents; buyer or seller names.

- **ADREC market-data page.** The official table with filters and an Excel export. Read by hand; the table pages on one column, so a plain copy repeats and drops rows.
- **Property portals.** Asking prices and listings. Not registered prices; no off-plan primary sales by project.
- **Paid market reports and data platforms.** Analysis, indices and cleaned data. Subscriptions or quarterly PDFs, not row-level sales you can query.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
- [Idealista listings](https://datadmon.github.io/actors/idealista-scraper/)
