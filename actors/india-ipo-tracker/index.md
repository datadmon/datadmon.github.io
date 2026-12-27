---
title: "India IPO API: live GMP, subscription, listings | Daemon Data"
description: "Indian IPOs: grey market premium, subscription by investor group, dates, listing gain. Read live at each run. 1,000 report rows cost $5."
url: https://datadmon.github.io/actors/india-ipo-tracker/
updated: 2026-12-27
publisher: Daemon Data
---

# India IPO API

Indian IPOs: grey market premium, subscription by investor group, dates, listing gain. Read live at each run. 1,000 report rows cost $5.

Of 303 Indian IPOs listed from 1 January to 5 November 2026, **26% opened below their issue price**. The median first-day opening was 2.7% above it.

41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| 2026 | Listings | Median opening gain | Opened below | Gained 50% or more |
|---|---|---|---|---|
| Mainboard | 114 | 6.9% | 21% | 8% |
| SME | 189 | 1.4% | 29% | 12% |

| IPO | Market | Status | Opens | Issue price | GMP |
|---|---|---|---|---|---|
| Conceptia Technologies | SME | Upcoming | 28 Dec 2026 | ₹81 | +24.7% |
| Transline Technologies | Mainboard | Upcoming | 28 Dec 2026 | ₹265 | +6.8% |
| Supreet Chemicals | Mainboard | Open | 22 Dec 2026 | ₹142 | +9.2% |
| Krishna Buildspace | Mainboard | Open | 22 Dec 2026 | ₹136 | +5.2% |
| Sagar Defence Engineering | Mainboard | Open | 22 Dec 2026 | ₹98 | +1.3% |
| Ecofuel Systems India | SME | Open | 21 Dec 2026 | ₹108 | +21.3% |

Six real rows, read on 22 December 2026.

1,000 report rows cost $5

[Open on Apify](https://apify.com/data_daemon/india-ipo-tracker)

A full $5 Apify credit covers up to 1,000 report rows at this rate.

List price, checked 27 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 18 Oct 2026

A live GMP report had about **50 rows** (every upcoming, open and recently listed IPO), the calendar about 30, and the year-to-date subscription, IPO-list and listing-performance reports about **280 to 300 rows** each. The default run (GMP plus calendar, about 80 rows) costs about $0.40 and finishes in under 30 seconds.

## How good is the grey market premium?

The free [IPO premium explorer](https://datadmon.github.io/tools/ipo-gmp-vs-listing-gain/) compares the last premium of every 2026 listing in the snapshot with its real first-day opening, with filters and the full file as CSV or JSON.

## What is in a row

| Field | Example from a real record |
|---|---|
| `reportType` | gmp |
| `ipoName` | Paras Healthcare |
| `slug` | paras-healthcare-ipo |
| `url` | https://www.investorgain.com/gmp/paras-healthcare-ipo/1728/ |
| `category` | Mainboard |
| `status` | U |
| `statusLabel` | Upcoming |
| `gmp` | 96 |
| `gmpPercent` | 13.85 |
| `rating` | 🔥🔥🔥 |

### All 73 fields

`reportType`, `source`, `sourceReportId`, `ipoName`, `slug`, `url`, `category`, `status`, `statusLabel`, `exchange`, `gmp`, `gmpPercent`, `gmpText`, `rating`, `subscriptionText`, `subscriptionX`, `issuePrice`, `issueSizeCr`, `lotSize`, `priceToEarnings`, `openDate`, `closeDate`, `allotmentDate`, `listingDate`, `updatedOn`, `anchorInvestors`, `fields`, `meta`, `scrapedAt`, `listingPrice`, `listingGainPercent`, `date`, `dateLabel`, `opening`, `closing`, `allotment`, `refundUnblock`, `listing`, `holiday`, `listingAt`, `isin`, `bseScripCode`, `nseSymbol`, `listingOpenPrice`, `listingOpenGainPercent`, `listingClosePrice`, `currentPriceBse`, `currentPriceNse`, `currentGainPercent`, `qibX`, `sNiiX`, `bNiiX`, `niiX`, `retailX`, `totalX`, `applications`, `subscriptionAsOn`, `employeeX`, `shareholderX`, `statusText`, `symbol`, `estimatedListingPrice`, `lastTradedPrice`, `lastTradedGainPercent`, `listingVsEstimate`, `lastUpdated`, `listingDayClosePrice`, `closingGainPercent`, `estimatedProfit`, `subjectToSauda`, `subjectToSaudaText`, `gmpTrend`, `isLatest`

[OpenAPI definition](https://apify.com/data_daemon/india-ipo-tracker/api/openapi)

## Good to know

- **Two sources joined for you.** GMP and subscription come from different public IPO reports. Every record carries the same stable `slug` (e.g. `paras-healthcare-ipo`), so you can join reports without fuzzy name matching.
- **Mainboard and SME in one feed**, with ISIN, BSE scrip code and NSE symbol on subscription, IPO-list and listing-performance rows for joining to your security master.
- **Cheap to poll.** Plain HTTP, no browser: a GMP refresh costs about 25 cents.
- **Never fails on input.** Unknown options are ignored with a warning and the run still succeeds, so schedules and webhooks keep working.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~india-ipo-tracker/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"reports": ["gmp", "subscription"], "category": "all"}'
```

### Claude Code

```
claude mcp add --transport http india-ipo-tracker "https://mcp.apify.com/?tools=data_daemon/india-ipo-tracker"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "india-ipo-tracker": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/india-ipo-tracker"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "india-ipo-tracker": {
      "url": "https://mcp.apify.com/?tools=data_daemon/india-ipo-tracker"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/india-ipo-tracker`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/india-ipo-tracker.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/india-ipo-tracker.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/india-ipo-tracker.json).

### All 6 input fields

| Field | What it does |
|---|---|
| `reports` | Which reports to fetch. Default `gmp` (live premium) and `calendar`, about 55 to 80 rows. Rows cost $0.005 each. `subscription` gives demand per investor group. `currentIpos` gives status, price, lot and dates. These two, `ipoList` and `listingPerformance` hold the whole calendar year, each up to about 360 rows by December. `gmpPerformance` compares the last premium with the listing price. `gmpHistory` gives one row per IPO and day, about 240 rows; limit it with `ipoNames`. |
| `category` | Mainboard IPOs, SME IPOs, or both (`all`). Applies to every report except the event calendar. |
| `year` | Calendar year, YYYY, for the reports that cover a year. Leave empty for the current year; in January that also returns IPOs of last year that are upcoming, open, or closed or listed in the last 30 days. Past years are complete only in `gmpPerformance` (2025 has 377 rows); the other reports return a handful of rows for them. `gmp` and `calendar` are always live and ignore this field. An invalid year is ignored with a warning. |
| `includeIpoDetails` | Also fetch each IPO's detail page (price band, lot size, timetable, reservation, anchor investors, financials, objects of the issue). Emits one extra `ipoDetail` record per IPO, charged $0.015 per detail page on top of the rows. |
| `ipoNames` | Only for the `gmpHistory` report: return the day-by-day GMP of these IPOs instead of every IPO in the live GMP list. Matches part of the name, any letter case (`Jio Platforms`, `jio`, `jio-platforms-ipo`). An IPO must be in the live GMP list (upcoming, open, closed or listed in about the last four weeks). Leave empty for all of them. A name that matches nothing is reported in the run's status message; the run does not fail. |
| `maxItems` | Stop after this many records (0 = no limit). Each record costs $0.005; each IPO detail page $0.015. |

## Price

Rows left out by your filters are free.

| Report rows | List fees |
|---|---|
| 100 | $0.50 |
| 1,000 | $5 |
| 10,000 | $50 |
| 100,000 | $500 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| IPO report row | $0.005 | One record from any IPO report (current IPOs, GMP, subscription, list, listing performance, GMP performance, calendar). |
| IPO detail page | $0.015 | One full IPO detail record (price band, lot size, timetable, reservation, anchors, financials, objects). |

## Ready-made examples

- [Live IPO GMP today (mainboard and SME)](https://apify.com/data_daemon/india-ipo-tracker/examples/live-ipo-gmp-today)
- [IPO subscription status API: QIB, NII and retail (JSON)](https://apify.com/data_daemon/india-ipo-tracker/examples/ipo-subscription-status-live)
- [Upcoming IPO calendar API for India (mainboard and SME)](https://apify.com/data_daemon/india-ipo-tracker/examples/upcoming-ipo-calendar-india)
- [SME IPO GMP today (grey market premium list)](https://apify.com/data_daemon/india-ipo-tracker/examples/sme-ipo-gmp-today)
- [IPO GMP vs listing price tracker (GMP accuracy history)](https://apify.com/data_daemon/india-ipo-tracker/examples/ipo-gmp-vs-listing-price-tracker)
- [IPO GMP history, day by day, for every live Indian IPO (JSON)](https://apify.com/data_daemon/india-ipo-tracker/examples/ipo-gmp-history-day-by-day-json)

## When something else fits better

This does not give you: non-Indian IPOs; secondary-market prices (use Tickertape).

- **Broker APIs.** Official IPO calendar and some subscription figures. One broker's view.
- **IPO tracking websites.** GMP and subscription pages for people. No JSON, no stable key across reports, no schedule.
- **BSE and NSE websites.** Official bid data while an issue is open. No GMP; bot protection; no history joined to listing results.

## Close by

- [NSE filings](https://datadmon.github.io/actors/nse-corporate-announcements/)
- [BSE filings](https://datadmon.github.io/actors/bse-corporate-announcements/)
- [HKEX filings](https://datadmon.github.io/actors/hkex-news-filings/)
- [Indian stocks](https://datadmon.github.io/actors/tickertape-stocks-scraper/)
