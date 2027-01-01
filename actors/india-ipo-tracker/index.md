---
title: "India IPO API for subscription, dates and listings | Daemon Data"
description: "Get Indian IPO dates, QIB, NII and retail subscription and listing results. Rupee GMP was absent on 27 December. 1,000 report rows cost $5."
url: https://datadmon.github.io/actors/india-ipo-tracker/
updated: 2027-01-01
publisher: Daemon Data
---

# India IPO API for subscription, dates and listings

Get Indian IPO dates, QIB, NII and retail subscription and listing results. Rupee GMP was absent on 27 December. 1,000 report rows cost $5.

Of 303 Indian IPOs listed from 1 January to 5 November 2026, **26% opened below their issue price**. The median first-day opening was 2.7% above it.

41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| 2026 | Listings | Median opening gain | Opened below | Gained 50% or more |
|---|---|---|---|---|
| Mainboard | 114 | 6.9% | 21% | 8% |
| SME | 189 | 1.4% | 29% | 12% |

| IPO | Market | Status | Opens | Issue price | Lists |
|---|---|---|---|---|---|
| Conceptia Technologies | SME | Upcoming | 28 Dec 2026 | ₹81 | 4 Jan 2027 |
| Oswal Cables | Mainboard | Upcoming | 28 Dec 2026 | ₹106 | 4 Jan 2027 |
| Transline Technologies | Mainboard | Upcoming | 28 Dec 2026 | ₹265 | 4 Jan 2027 |
| Shriram Food Industry | Mainboard | Upcoming | 28 Dec 2026 | ₹57 | 4 Jan 2027 |
| Supreet Chemicals | Mainboard | Closed | 22 Dec 2026 | ₹142 | 30 Dec 2026 |
| Maharaja Polyfab | SME | Closed | 22 Dec 2026 | ₹84 | 30 Dec 2026 |

Six real rows, read on 27 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/india-ipo-tracker-preview.csv) · Display columns only.

1,000 report rows cost $5

[Open on Apify](https://apify.com/data_daemon/india-ipo-tracker)

A full $5 Apify credit covers up to 1,000 report rows at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 27 Dec 2026

The default returned **40 IPOs and 31 calendar days**. None of the 40 IPOs had a rupee premium. All 71 rows count toward the bill. Set `requireGmp` to `true` for quotes only. The same check with this filter returned zero rows and incurred no Actor fees.

## Can a calendar date change?

Yes. The calendar still showed Utazzo Services on 27 December 2026 after [BSE announced the postponement](https://www.bseindia.com/downloads/UploadDocs/Notices/20261224-47/20261224-47.pdf). The export keeps the source dates. [Check dates and status](https://datadmon.github.io/guides/india-ipo-gmp-subscription-data-json/#check-dates-before-sending-an-ipo-alert) before sending an alert.

## Do you need rupee premiums?

For dates or subscription figures, leave `requireGmp` off. If you only need quotes, select the `gmp` report and set `requireGmp` to `true`. The filter skips other reports and detail pages. A percentage alone is insufficient. An actual quote of ₹0 qualifies.

The free [IPO premium explorer](https://datadmon.github.io/tools/ipo-gmp-vs-listing-gain/) uses a snapshot from 6 November 2026. Download that file for historical comparisons. The current report may have no premiums.

## What is in a row

| Field | Example from a real record |
|---|---|
| `reportType` | gmp |
| `ipoName` | Conceptia Technologies |
| `category` | SME |
| `statusLabel` | Upcoming |
| `openDate` | 2026-12-28 |
| `closeDate` | 2026-12-30 |
| `allotmentDate` | 2026-12-31 |
| `listingDate` | 2027-01-04 |

### All 73 fields

`reportType`, `source`, `sourceReportId`, `ipoName`, `slug`, `url`, `category`, `status`, `statusLabel`, `exchange`, `gmp`, `gmpPercent`, `gmpText`, `rating`, `subscriptionText`, `subscriptionX`, `issuePrice`, `issueSizeCr`, `lotSize`, `priceToEarnings`, `openDate`, `closeDate`, `allotmentDate`, `listingDate`, `updatedOn`, `anchorInvestors`, `fields`, `meta`, `scrapedAt`, `listingPrice`, `listingGainPercent`, `date`, `dateLabel`, `opening`, `closing`, `allotment`, `refundUnblock`, `listing`, `holiday`, `listingAt`, `isin`, `bseScripCode`, `nseSymbol`, `listingOpenPrice`, `listingOpenGainPercent`, `listingClosePrice`, `currentPriceBse`, `currentPriceNse`, `currentGainPercent`, `qibX`, `sNiiX`, `bNiiX`, `niiX`, `retailX`, `totalX`, `applications`, `subscriptionAsOn`, `employeeX`, `shareholderX`, `statusText`, `symbol`, `estimatedListingPrice`, `lastTradedPrice`, `lastTradedGainPercent`, `listingVsEstimate`, `lastUpdated`, `listingDayClosePrice`, `closingGainPercent`, `estimatedProfit`, `subjectToSauda`, `subjectToSaudaText`, `gmpTrend`, `isLatest`

[OpenAPI definition](https://apify.com/data_daemon/india-ipo-tracker/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~india-ipo-tracker/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"reports": ["currentIpos"], "category": "all", "maxItems": 20}'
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

### All 7 input fields

| Field | What it does |
|---|---|
| `reports` | The default live list and calendar are billed per row. The live list lacked rupee GMP on 27 December 2026. The performance list lacked both GMP and estimated prices. History was empty. Turn on Require a rupee GMP below to exclude rows without amounts. For subscriptions use only subscription. Rows cost $0.005 each. |
| `requireGmp` | Only save and charge for rows with a numeric premium in gmp, gmpPerformance or gmpHistory. An explicit zero counts. Empty amounts, dashes and percentages alone do not. This excludes calendar rows, other reports and IPO details even if selected. A successful run can return zero rows. |
| `category` | Mainboard IPOs, SME IPOs, or both (`all`). Applies to every report except the event calendar. |
| `year` | Calendar year, YYYY, for the reports that cover a year. Leave empty for the current year; in January that also returns IPOs of last year that are upcoming, open, or closed or listed in the last 30 days. Only gmpPerformance has full older listing tables. Premium fields can be missing in any year. Older years in the other reports have limited rows. `gmp` and `calendar` are always live and ignore this field. An invalid year is ignored with a warning. |
| `includeIpoDetails` | Also fetch each IPO's detail page (price band, lot size, timetable, reservation, anchor investors, financials, objects of the issue). Emits one extra `ipoDetail` record per IPO, charged $0.015 per detail page on top of the rows. |
| `ipoNames` | Limit the gmpHistory report to these IPOs. The source can return an empty history even for matching names. Matches part of the name, any letter case (`Jio Platforms`, `jio`, `jio-platforms-ipo`). An IPO must be in the live GMP list (upcoming, open, closed or listed in about the last four weeks). Leave empty for all of them. A name that matches nothing is reported in the run's status message; the run does not fail. In **Bulk edit**, press **Set** after pasting. |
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

- [Live IPO list for India with dates and GMP availability](https://apify.com/data_daemon/india-ipo-tracker/examples/live-ipo-gmp-today)
- [IPO subscription status API: QIB, NII and retail (JSON)](https://apify.com/data_daemon/india-ipo-tracker/examples/ipo-subscription-status-live)
- [Upcoming IPO calendar API for India (mainboard and SME)](https://apify.com/data_daemon/india-ipo-tracker/examples/upcoming-ipo-calendar-india)
- [SME IPO dates and status with GMP availability](https://apify.com/data_daemon/india-ipo-tracker/examples/sme-ipo-gmp-today)
- [Indian IPO listing prices and gains in 2026](https://apify.com/data_daemon/india-ipo-tracker/examples/ipo-gmp-vs-listing-price-tracker)
- [India IPO GMP history when available (can be empty)](https://apify.com/data_daemon/india-ipo-tracker/examples/ipo-gmp-history-day-by-day-json)

## When something else fits better

This does not give you: unavailable rupee premiums, non-Indian IPOs and secondary-market prices.

- **Broker APIs.** Official IPO calendar and some subscription figures. One broker's view.
- **IPO tracking websites.** Issue dates and subscription tables. Availability of rupee premiums varies.
- **BSE and NSE websites.** Official bid data while an issue is open. No GMP; bot protection; no history joined to listing results.

## Close by

- [NSE filings](https://datadmon.github.io/actors/nse-corporate-announcements/)
- [BSE filings](https://datadmon.github.io/actors/bse-corporate-announcements/)
- [HKEX filings](https://datadmon.github.io/actors/hkex-news-filings/)
- [Indian stocks](https://datadmon.github.io/actors/tickertape-stocks-scraper/)
