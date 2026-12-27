---
title: "Dubai property transactions API: DLD sold prices | Daemon Data"
description: "Registered Dubai sales, mortgages and gifts: price, price per sqm, area, project. The register grows every working day. 1,000 transactions cost $2."
url: https://datadmon.github.io/actors/dubai-property-transactions/
updated: 2026-12-28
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

A full $5 Apify credit covers up to 2,500 transactions at this rate.

List price, checked 27 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 18 Oct 2026

In the week to 18 Oct 2026 the register recorded about **4,100 transactions**: 2,600 sales (1,650 off-plan, 950 ready), 1,300 mortgages and 160 gifts; about 2,500 of the sales were residential and 220 were land plots. On 21 Oct 2026 the last-24-hours example returned 1,000 transactions in 6 seconds.

[Plan a 2026 export](https://datadmon.github.io/dubai-property-data/#sales-planner) by month and transaction group, then check your free quote against a budget. The [500-row sample files](https://datadmon.github.io/dubai-property-data/#free-sample-files) also cover [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/) and [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/).

## How many rows cover your area?

[Check an area or project before ordering](https://datadmon.github.io/guides/dubai-land-department-transactions-json/#check-an-area-or-project). The 2026 lookup shows matching rows and the citywide cost. An area name in your input does not narrow the paid sales export. Filter a saved JSON file in the lookup.

## Which dates will the first rows cover?

A small export follows the DLD transaction number. The newest dates can appear much later. In each of five default API checks from 22 to 26 December 2026, all 200 rows were the same transactions dated 21 December. The register already contained newer sales during that period.

For one date, set `fromDate` and `toDate` to the same day. Use `estimateOnly` for a free count first. For repeated exports, [set up a feed](https://datadmon.github.io/guides/dubai-land-department-transactions-json/#a-daily-feed) with `onlyNew` from the first paid delivery. A plain export can charge for the same rows again.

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

### All 32 fields

`transactionNumber`, `transactionDate`, `transactionDateTime`, `group`, `groupId`, `procedure`, `procedureId`, `usage`, `offPlan`, `freehold`, `area`, `areaId`, `project`, `masterProject`, `propertyType`, `propertySubType`, `rooms`, `parking`, `buildingAge`, `parcelId`, `propertyId`, `transactionValueAed`, `procedureAreaSqm`, `actualAreaSqm`, `pricePerSqmAed`, `nearestMetro`, `nearestMall`, `nearestLandmark`, `totalSellers`, `totalBuyers`, `source`, `scrapedAt`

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

### All 16 input fields

| Field | What it does |
|---|---|
| `fromDate` | Start of the range, `YYYY-MM-DD` (DD/MM/YYYY also accepted), matched against each row's `transactionDate`. Leave empty to use **Days back** instead, so a scheduled run never needs a date edit. An invalid date is ignored with a warning. DLD’s live register covers this calendar year. In 2027 this build can also read our saved 2026 transactions from 1 January to 22 December. For the year, run one month at a time: a whole-year range is slow and can reach the run's time limit. If a run stops before the end, resurrect it: it goes on from where it stopped and charges no saved row twice. A new export of the same dates starts from the first row and charges for every row again. |
| `toDate` | End of the range (included), `YYYY-MM-DD`. Defaults to today (UTC). |
| `daysBack` | Used when **From date** is empty: fetch the last N days up to **To date** (or today). Both ends are included, so N=1 covers yesterday and today. Default 7, minimum 1, maximum 365; values outside that range are clamped. For a daily scheduled feed use 2 with **Only new transactions** on: late registrations are caught, and the feed skips the rows its earlier runs delivered (while their transaction date is within the last 120 days). All transactions run about 600-1,000 rows per working day; DLD registers little or nothing on weekends. |
| `transactionGroup` | Filter by DLD transaction group: `all`, `sales`, `mortgages` or `gifts`. Weekly volume in Oct 2026: all about 4,000 rows ($8.00), sales about 2,600 ($5.20), mortgages about 1,300 ($2.60), gifts about 160 ($0.32), at $0.002 a row. |
| `offPlan` | Off-plan (developer pre-registration) vs completed properties: `all`, `offplan` or `ready`. Of about 2,600 weekly sales, roughly 1,650 are off-plan and 950 ready. |
| `freehold` | Freehold vs non-freehold tenure: `all`, `freehold` or `nonfreehold`. |
| `usage` | Property usage: `all`, `residential` or `commercial`. Of about 2,600 weekly sales, roughly 2,500 are residential and 70 commercial. |
| `propertyType` | Property type: `all`, `unit` (apartments and villa units), `building` or `land`. Land plots are about 220 of the 2,600 weekly sales. |
| `includeArabic` | Add an `arabic` object with the Arabic names for area, project, procedure etc. No extra charge. |
| `maxItems` | Stop after this many transactions (0 = no row cap). Each transaction costs $0.002 on the Apify Free and Starter plans, so 100 = $0.20, 200 (used when the field is left out) = $0.40 and 2,000 = $4.00. A typical week has 3,000-6,000 transactions. Without a maximum cost per run, Apify stops a run at what is left of your account's monthly usage limit. |
| `estimateOnly` | Free quote. Counts the rows of this job in the live register or our 2026 copy and their cost at your plan's price, then stops: nothing is saved to the dataset and nothing is charged. In JSON the field name is case-sensitive, `estimateOnly`: a misspelt name is ignored and the run is a normal, charged export. Costs are rounded up to the cent, and only the figure given as the maximum cost to set is a limit (the comparison figure is not). The quote is in the run's status message, in the `ESTIMATE` record of the run's key-value store and in the **Daily feed and back-fill** tab of Output, with the same input ready to run. In the default date mode the figure is an upper bound ("at most": the rows the run reads, of which it keeps those dated in your range); with **Date filter** `dldBusinessDay` it is the gateway's own count for the range. A range of more than 31 days also gets a count per calendar month, for running it month by month. The counts are the gateway's at that moment, so a run made later can return a different number of rows. Turn it off to run the job. Check the quote for uncovered dates. In 2027 this build can read our saved 2026 records from 1 January to 22 December. |
| `onlyNew` | For scheduled feeds: skip transactions an earlier only-new run of the same feed delivered, so overlapping date windows are not charged again while the memory holds the row. The memory is kept per **Feed state name** and filter combination in the named key-value store `dubai-dld-only-new` and holds a row while its transaction date is within the last 120 days: a row with an older transaction date would be delivered and charged again on every run, so a run with this option whose range reaches more than 120 days back into the current year is refused before its first row (nothing saved or charged): export dates older than 120 days without this option. Another feed name or changed filters also deliver and charge a row again. Without this option a run for dates you already pulled charges their rows again. Recommended schedule: daily with **Days back** 2-3 and this on. Don't run two only-new runs of the same feed at the same time. |
| `stateName` | Name of your only-new feed, e.g. `dubai-sales-daily`. Separate names keep separate memories. Ignored unless **Only new transactions** is on. |
| `sort` | Sort order by DLD transaction number: `TRANSACTION_NUMBER_ASC` or `TRANSACTION_NUMBER_DESC`. Matters only when `maxItems` cuts the range short. |
| `dateFilter` | `transactionDate` (default) keeps rows whose `transactionDate` falls in your range, weekends included: each row has one date, so back-to-back ranges do not overlap (the query is widened by 4 days before and 7 after to find the rows). `dldBusinessDay` passes the dates straight to the DLD gateway, which files each transaction under a working day (cut-off around 15:15, Fridays 11:45) and returns 0 rows for a weekend-only range; versions before 0.2 always worked this way. |
| `areaId` | Advanced: DLD internal area id, passed through to the gateway. The transactions feed returns areaId 0 on every row and, as of October 2026, 0 rows for any id sent here, so ids cannot be looked up from the output and this filter is not usable. Leave empty and filter on the `area` name in the results. |

## Price

Rows left out by your filters or by only-new mode are free.

| Transactions | List fees |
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

## Compare sales across the two registers

The [Python example](https://github.com/datadmon/apify-data-actors-examples/tree/main/examples/uae-property-sales) combines this export with [Abu Dhabi sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/) in one CSV. It preserves each register’s original date and source row, excludes mortgages and gifts, and places Dubai’s actual area and Abu Dhabi’s sold area in one column. The five sample records run offline and produce three sales.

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
