---
title: "Dubai property transactions API: DLD sold prices | Daemon Data"
description: "Registered Dubai sales, mortgages and gifts: price, price per sqm, area, project. The register grows every working day. 1,000 transactions cost $2."
url: https://datadmon.github.io/actors/dubai-property-transactions/
updated: 2026-12-24
publisher: Daemon Data
---

# Dubai property transactions API

Registered Dubai sales, mortgages and gifts: price, price per sqm, area, project. The register grows every working day. 1,000 transactions cost $2.

From 1 January to 22 December 2026 the register took in **153,356 sales**, 67% of them off-plan, plus 47,012 mortgages and 9,636 gifts.

Counted in our copy of the DLD register. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| 2026 | Sales | Off-plan | Flats, median per sqm |
|---|---|---|---|
| Jan to Mar | 47,893 | 65% | AED 18,744 |
| Apr to Jun | 38,201 | 73% | AED 18,407 |
| Jul to Sep | 37,151 | 68% | AED 18,169 |
| 1 Oct to 22 Dec | 30,111 | 59% | AED 17,957 |

| Date | Project | Area | Type | Size | Price |
|---|---|---|---|---|---|
| 21 Dec 2026 | The Pulse C | Al Rowaiyah First | Flat | 110 sqm | AED 1,394,070 |
| 21 Dec 2026 | The Atelier | Al Rowaiyah First | Flat | 74 sqm | AED 861,180 |
| 21 Dec 2026 | Oceanz 2 By Danube | Dubai Maritime City | Flat | 69 sqm | AED 1,791,800 |
| 21 Dec 2026 | Serenz by Danube | Jumeirah Village Circle | Flat | 37 sqm | AED 988,000 |
| 21 Dec 2026 | Greenfield 2 by Samana Developers | International City Ph 2 & 3 | Flat | 57 sqm | AED 966,965 |
| 21 Dec 2026 | Portside by Samana Developers | Down Town Jabal Ali | Flat | 58 sqm | AED 1,189,000 |

Six real rows, read on 22 December 2026.

1,000 transactions cost $2

[Open on Apify](https://apify.com/data_daemon/dubai-property-transactions)

The free $5 a month on Apify covers about 2,500 transactions.

List price, checked 24 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 18 Oct 2026

In the week to 18 Oct 2026 the register recorded about **4,100 transactions**: 2,600 sales (1,650 off-plan, 950 ready), 1,300 mortgages and 160 gifts; about 2,500 of the sales were residential and 220 were land plots. On 21 Oct 2026 the last-24-hours example returned 1,000 transactions in 6 seconds.

Taking a lot of rows? The [Dubai property data page](https://datadmon.github.io/dubai-property-data/) has the cost of full exports, a free quote and [sample files](https://datadmon.github.io/dubai-property-data/#free-sample-files) of 500 rows. It covers [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/) and [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/) too.

## Dubai and Abu Dhabi in one file

Get the [Abu Dhabi sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/) too. A [Python example](https://github.com/datadmon/apify-data-actors-examples/tree/main/examples/uae-property-sales) turns both exports into one CSV. It keeps each sale, leaves out mortgages and gifts, and puts Dubai’s actual area and Abu Dhabi’s sold area in one column. It runs on the sample files first, offline.

## What is in a row

| Field | Example from a real record |
|---|---|
| `transactionNumber` | 11-29816-2026 |
| `transactionDate` | 2026-10-14 |
| `transactionDateTime` | 2026-10-14T12:19:09 |
| `group` | Sales |
| `procedure` | Sale |
| `usage` | Residential |
| `offPlan` | false |
| `freehold` | true |
| `area` | BURJ KHALIFA |
| `project` | BURJ KHALIFA TOWERS |

### All 33 fields

`transactionNumber`, `transactionDate`, `transactionDateTime`, `group`, `groupId`, `procedure`, `procedureId`, `usage`, `offPlan`, `freehold`, `area`, `areaId`, `project`, `masterProject`, `propertyType`, `propertySubType`, `rooms`, `parking`, `buildingAge`, `parcelId`, `propertyId`, `transactionValueAed`, `procedureAreaSqm`, `actualAreaSqm`, `pricePerSqmAed`, `nearestMetro`, `nearestMall`, `nearestLandmark`, `totalSellers`, `totalBuyers`, `source`, `scrapedAt`, `community`

[OpenAPI definition](https://apify.com/data_daemon/dubai-property-transactions/api/openapi)

## Good to know

- **Registered prices, not asking prices.** Listing portals show what sellers want; DLD shows what buyers actually paid.
- **Careful paging.** A typical week has 3,000–6,000 transactions; the Actor reads them 2,000 at a time and keeps the rows that share one transaction number (portfolio mortgages, up to ~100 rows) in a single page, so that a page boundary does not split them.
- **Analysis-ready.** Numeric AED values and areas, ISO dates, boolean off-plan/freehold flags, `pricePerSqmAed` precomputed, optional Arabic names.
- **Pre-registration vs completed sale.** The `procedure` field separates developer pre-registrations (`Sell - Pre registration`) from completed sales (`Sale`, `Delayed Sell`), and mortgage registrations from modifications.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~dubai-property-transactions/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"transactionGroup": "sales", "maxItems": 500}'
```

### Claude Code

```
claude mcp add --transport http dubai-property-transactions "https://mcp.apify.com/?tools=data_daemon/dubai-property-transactions"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "dubai-property-transactions": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/dubai-property-transactions"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "dubai-property-transactions": {
      "url": "https://mcp.apify.com/?tools=data_daemon/dubai-property-transactions"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/dubai-property-transactions`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/dubai-property-transactions.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/dubai-property-transactions.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/dubai-property-transactions.json).

### All 17 input fields

| Field | What it does |
|---|---|
| `fromDate` | Start of the range, `YYYY-MM-DD` (DD/MM/YYYY also accepted), matched against each row's `transactionDate`. Leave empty to use **Days back** instead, so a scheduled run never needs a date edit. An invalid date is ignored with a warning. DLD serves the current calendar year only: dates before 1 January return no rows (checked 30 Nov 2026), so 2026 rows can be read here until 31 December 2026. For the year, run one month at a time: a whole-year range is slow and can reach the run's time limit. If a run stops before the end, resurrect it: it goes on from where it stopped and charges no saved row twice. A new export of the same dates starts from the first row and charges for every row again. |
| `toDate` | End of the range (included), `YYYY-MM-DD`. Defaults to today (UTC). |
| `daysBack` | Used when **From date** is empty: fetch the last N days up to **To date** (or today). Both ends are included, so N=1 covers yesterday and today. Default 7, minimum 1, maximum 365; values outside that range are clamped. For a daily scheduled feed use 2 with **Only new transactions** on: late registrations are caught, and the feed skips the rows its earlier runs delivered (while their transaction date is within the last 120 days). All transactions run about 600-1,000 rows per working day; DLD registers little or nothing on weekends. |
| `transactionGroup` | Filter by DLD transaction group: `all`, `sales`, `mortgages` or `gifts`. Weekly volume in Oct 2026: all about 4,000 rows ($8.00), sales about 2,600 ($5.20), mortgages about 1,300 ($2.60), gifts about 160 ($0.32), at $0.002 a row. |
| `offPlan` | Off-plan (developer pre-registration) vs completed properties: `all`, `offplan` or `ready`. Of about 2,600 weekly sales, roughly 1,650 are off-plan and 950 ready. |
| `freehold` | Freehold vs non-freehold tenure: `all`, `freehold` or `nonfreehold`. |
| `usage` | Property usage: `all`, `residential` or `commercial`. Of about 2,600 weekly sales, roughly 2,500 are residential and 70 commercial. |
| `propertyType` | Property type: `all`, `unit` (apartments and villa units), `building` or `land`. Land plots are about 220 of the 2,600 weekly sales. |
| `areas` | Only these areas of Dubai, e.g. `Business Bay`, `JVC`, `Dubai Marina`, `Downtown Dubai`. Write the official DLD name or the name in daily use; case, accents and extra spaces do not matter. Only rows of these areas are saved and charged, and the free quote counts them alone. A name the register does not have stops the run before the first row, with the closest names in the status message and nothing charged. Leave empty for all of Dubai. |
| `includeArabic` | Add an `arabic` object with the Arabic names for area, project, procedure etc. No extra charge. |
| `maxItems` | Stop after this many transactions (0 = no row cap). Each transaction costs $0.002 on the Apify Free and Starter plans, so 100 = $0.20, 200 (used when the field is left out) = $0.40 and 2,000 = $4.00. With no filter set, 200 gives a sample spread evenly over the dates; any other number gives the first rows by transaction number. A typical week has 3,000-6,000 transactions. Without a maximum cost per run, Apify stops a run at what is left of your account's monthly usage limit. |
| `estimateOnly` | Free quote. Counts the rows of this job at the DLD gateway and their cost at your plan's price, then stops: nothing is saved to the dataset and nothing is charged. In JSON the field name is case-sensitive, `estimateOnly`: a misspelt name is ignored (the status message names it) and the run is a normal, charged export. Costs are rounded up to the cent, and only the figure given as the maximum cost to set is a limit (the comparison figure is not); dates before 1 January of the current year are not available and are left out. The quote is in the run's status message, in the `ESTIMATE` record of the run's key-value store and in the **Daily feed and back-fill** tab of Output, with the same input ready to run. In the default date mode the figure is an upper bound ("at most": the rows the run reads, of which it keeps those dated in your range); with **Date filter** `dldBusinessDay` it is the gateway's own count for the range. A range of more than 31 days also gets a count per calendar month, for running it month by month. The counts are the gateway's at that moment, so a run made later can return a different number of rows. Turn it off to run the job. |
| `onlyNew` | For scheduled feeds: skip transactions an earlier only-new run of the same feed delivered, so overlapping date windows are not charged again while the memory holds the row. The memory is kept per **Feed state name** and filter combination in the named key-value store `dubai-dld-only-new` and holds a row while its transaction date is within the last 120 days: a row with an older transaction date would be delivered and charged again on every run, so a run with this option whose range reaches more than 120 days back into the current year is refused before its first row (nothing saved or charged): export dates older than 120 days without this option. Another feed name or changed filters also deliver and charge a row again. Without this option a run for dates you already pulled charges their rows again. Recommended schedule: daily with **Days back** 2-3 and this on. Don't run two only-new runs of the same feed at the same time. |
| `stateName` | Name of your only-new feed, e.g. `dubai-sales-daily`. Separate names keep separate memories. Ignored unless **Only new transactions** is on. |
| `sort` | Sort order by DLD transaction number: `TRANSACTION_NUMBER_ASC` or `TRANSACTION_NUMBER_DESC`. Matters only when `maxItems` cuts the range short. |
| `dateFilter` | `transactionDate` (default) keeps rows whose `transactionDate` falls in your range, weekends included: each row has one date, so back-to-back ranges do not overlap (the query is widened by 4 days before and 7 after to find the rows). `dldBusinessDay` passes the dates straight to the DLD gateway, which files each transaction under a working day (cut-off around 15:15, Fridays 11:45) and returns 0 rows for a weekend-only range; versions before 0.2 always worked this way. |
| `areaId` | Advanced: DLD internal area id, passed through to the gateway. The transactions feed returns areaId 0 on every row and 0 rows for a plain area number, so this field is not usable. Leave it empty and name the areas in **Areas**. |

## Price

Rows left out by your filters or by only-new mode are free.

| Transactions | Cost |
|---|---|
| 100 | $0.20 |
| 1,000 | $2 |
| 10,000 | $20 |
| 100,000 | $200 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Transaction | $0.002 | One Dubai Land Department transaction record. |

## Ready-made examples

- [Dubai property sales over 8 calendar dates (DLD)](https://apify.com/data_daemon/dubai-property-transactions/examples/dubai-sales-last-7-days)
- [Dubai off-plan sales over 8 calendar dates (DLD)](https://apify.com/data_daemon/dubai-property-transactions/examples/dubai-off-plan-transactions)
- [Dubai mortgages over 8 calendar dates (DLD)](https://apify.com/data_daemon/dubai-property-transactions/examples/dubai-mortgages-registered)
- [Dubai ready property sales over 8 calendar dates (DLD)](https://apify.com/data_daemon/dubai-property-transactions/examples/dubai-ready-property-sales-last-7-days)
- [Dubai DLD transactions dated yesterday or today](https://apify.com/data_daemon/dubai-property-transactions/examples/dld-transactions-last-24-hours-json)

## When something else fits better

This does not give you: listings or asking prices; rent contracts; other emirates.

- **Data.Dubai open-data portal.** Official bulk files, free, reachable from inside the UAE. Downloads by hand, no row filter or schedule.
- **Public dashboards on the register.** Charts and single lookups. Not a data feed.
- **Paid DLD data products.** Cleaned data with support. Subscriptions; the register itself is open data.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
- [Idealista listings](https://datadmon.github.io/actors/idealista-scraper/)
