---
title: "RealForeclose and RealTaxDeed API: auction rows | Daemon Data"
description: "Foreclosure, tax deed and sheriff sales in 183 counties: case, address, opening bid, sold amount. Read live. 1,000 auction rows cost $5."
url: https://datadmon.github.io/actors/realforeclose-realtaxdeed-auctions/
updated: 2027-01-01
publisher: Daemon Data
---

# RealForeclose and RealTaxDeed API

Foreclosure, tax deed and sheriff sales in 183 counties: case, address, opening bid, sold amount. Read live. 1,000 auction rows cost $5.

Of 219 foreclosure auctions in Miami-Dade and Orange County, Florida, read from 9 to 24 December 2026, **47% were canceled**. Of those sold, 77% went to the plaintiff.

Our check reads the default input, not all 183 sites. 13 of our 13 checks from 9 December to 24 December 2026 returned rows.

| County | Past auctions | Canceled | Sold | Sold to the plaintiff |
|---|---|---|---|---|
| Miami-Dade | 84 | 46% | 49% | 59% |
| Orange | 135 | 47% | 50% | 88% |

| Auction | County | Sale | Status | Judgment | Assessed value |
|---|---|---|---|---|---|
| 15 Dec 2026 | Orange, FL | Foreclosure | Canceled | $386,371 | $428,100 |
| 15 Dec 2026 | Miami-Dade, FL | Foreclosure | Sold | $435,230 | $304,740 |
| 15 Dec 2026 | Orange, FL | Foreclosure | Sold | $87,973 | $239,884 |
| 15 Dec 2026 | Orange, FL | Foreclosure | Canceled | $472,453 | $339,920 |
| 15 Dec 2026 | Orange, FL | Foreclosure | Canceled | $353,502 | $239,480 |
| 15 Dec 2026 | Orange, FL | Foreclosure | Canceled | $345,716 | $246,130 |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/realforeclose-realtaxdeed-auctions-preview.csv) · Display columns only.

1,000 auction rows cost $5

[Open on Apify](https://apify.com/data_daemon/realforeclose-realtaxdeed-auctions)

A full $5 Apify credit covers up to 1,000 auction rows at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `county` | Miami-Dade |
| `state` | FL |
| `siteHost` | www.miamidade.realforeclose.com |
| `saleType` | FORECLOSURE |
| `auctionDate` | 2026-12-02 |
| `auctionTime` | 09:00 AM ET |
| `auctionId` | 1527291 |
| `caseNumber` | 2026-009540-CA-01 |
| `certificateNumber` | null |
| `parcelId` | 28-2203-073-1530 |

### All 31 fields

`county`, `state`, `siteHost`, `saleType`, `auctionDate`, `auctionTime`, `auctionId`, `caseNumber`, `certificateNumber`, `parcelId`, `parcelUrl`, `propertyAddress`, `city`, `stateZip`, `zip`, `finalJudgmentAmount`, `openingBid`, `assessedValue`, `appraisedValue`, `depositRequirement`, `plaintiffMaxBid`, `status`, `statusText`, `soldAt`, `soldAtText`, `soldAmount`, `soldTo`, `area`, `fields`, `url`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/realforeclose-realtaxdeed-auctions/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~realforeclose-realtaxdeed-auctions/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"counties": ["Miami-Dade FL foreclosure", "Orange FL foreclosure"], "maxItems": 50}'
```

### Claude Code

```
claude mcp add --transport http realforeclose-realtaxdeed-auctions "https://mcp.apify.com/?tools=data_daemon/realforeclose-realtaxdeed-auctions"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "realforeclose-realtaxdeed-auctions": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/realforeclose-realtaxdeed-auctions"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "realforeclose-realtaxdeed-auctions": {
      "url": "https://mcp.apify.com/?tools=data_daemon/realforeclose-realtaxdeed-auctions"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/realforeclose-realtaxdeed-auctions`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/realforeclose-realtaxdeed-auctions.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/realforeclose-realtaxdeed-auctions.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/realforeclose-realtaxdeed-auctions.json).

### All 10 input fields

| Field | What it does |
|---|---|
| `counties` | One per line: a county name (`Orange`), with state and sale type if you want one site (`Orange FL foreclosure`), or the host or address of a county site. `Orange` alone reads its foreclosure and its tax deed site. Added to **States**. Empty with no state = Miami-Dade and Orange (Florida), foreclosure sales. A name that matches no site stops the run before any request and lists the closest names. |
| `states` | Every site of these states, in addition to **Counties**. |
| `saleType` | Keeps rows of one sale type. Ohio sheriff sales count as foreclosure. Sites that cannot hold the type are not read, and sale days of the other type are skipped from the calendar without a request. |
| `status` | `upcoming` reads the waiting and running lists only. `sold` keeps closed rows whose status says sold. `canceled` keeps closed rows that were not sold: cancelled, withdrawn, postponed or closed without a sale. Rows the filter leaves out are not charged. |
| `dateFrom` | First sale day to read, `YYYY-MM-DD` (included). Empty: today (US Eastern) minus **Days back**. |
| `dateTo` | Last sale day to read, `YYYY-MM-DD` (included). Empty: today (US Eastern) plus **Days ahead**. One run reads at most 366 days. |
| `daysBack` | Used when **Sale days from** is empty: the window starts this many days before today (US Eastern date). |
| `daysAhead` | Used when **Sale days to** is empty: the window ends this many days after today (US Eastern date). |
| `maxItems` | The run stops after saving this many rows. 0 = no limit. Sites are read side by side, each from its earliest sale day in the window. |
| `estimateOnly` | `true` = free quote: reads the sale calendars only, counts the scheduled sales in the window, prices them at your plan's price per row and stops. No rows are saved, none is charged. The figure is an upper bound: filters on sale type and status can lower it, **Maximum rows** caps it. The quote is in the status message and in the `ESTIMATE` record of the key-value store. Only the boolean `true` or `false` is accepted. |

## Price

Rows left out by your filters are free.

| Auction rows | List fees |
|---|---|
| 100 | $0.50 |
| 1,000 | $5 |
| 10,000 | $50 |
| 100,000 | $500 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Auction row | $0.005 | One auction row saved to the dataset. A free quote (estimateOnly) saves no row and charges nothing. |

## When something else fits better

This does not give you: counties outside those 183 sites; placing bids; title or lien research.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
