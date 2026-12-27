---
title: "India IPO data and GMP availability in JSON | Daemon Data"
description: "Get QIB, NII and retail subscription, dates and listing results. Check for rupee premiums and skip missing quotes. 1,000 report rows cost $5."
url: https://datadmon.github.io/guides/india-ipo-gmp-subscription-data-json/
updated: 2026-12-28
publisher: Daemon Data
---

# How to get Indian IPO subscription data and check GMP availability

Written 21 October 2026, checked 28 December 2026. Every number carries the date it was measured.

**On 27 December 2026 the live list had 40 IPOs with dates and status. None had a rupee grey market premium (GMP).** A percentage still appeared for all 40. The 40 daily histories were empty. All 351 rows in the 2026 performance report had listing results but lacked the rupee premium and the estimated listing price.

You can still get subscription figures, IPO dates and listing results. If you need a rupee quote, use the filter below before paying for an export. Leave the filter off for subscription and calendar data.

| IPO | Market | Status | Opens | Issue price | Lists |
|---|---|---|---|---|---|
| Conceptia Technologies | SME | Upcoming | 28 Dec 2026 | ₹81 | 4 Jan 2027 |
| Oswal Cables | Mainboard | Upcoming | 28 Dec 2026 | ₹106 | 4 Jan 2027 |
| Transline Technologies | Mainboard | Upcoming | 28 Dec 2026 | ₹265 | 4 Jan 2027 |
| Shriram Food Industry | Mainboard | Upcoming | 28 Dec 2026 | ₹57 | 4 Jan 2027 |
| Supreet Chemicals | Mainboard | Closed | 22 Dec 2026 | ₹142 | 30 Dec 2026 |
| Maharaja Polyfab | SME | Closed | 22 Dec 2026 | ₹84 | 30 Dec 2026 |

Six real rows, read on 27 December 2026.

## Check dates before sending an IPO alert

On 27 December 2026 the January calendar showed five listings for 4 January. One was stale. [BSE notice 20261224-47](https://www.bseindia.com/downloads/UploadDocs/Notices/20261224-47/20261224-47.pdf) says Utazzo Services postponed the offer scheduled for 28–30 December. The notice gives no replacement dates.

The source still showed Utazzo’s opening, closing, allotment, unblocking and listing dates. The Actor preserves those calendar entries. Check the latest exchange notice before sending an alert.

1. Match each entry’s `slug` to `currentIpos`. A date alone can match several companies.
2. Flag a missing issue or a blank `status` for review. Utazzo had a blank status and was absent from `ipoList`. Absence alone cannot confirm a postponement.
3. In January, leave `year` blank to include recent issues from December. An explicit `2027` limits `currentIpos` to the 2027 list. The `calendar` report always covers the current month in India.

## Get subscription figures

**Subscription** measures the bids received as a multiple of the shares on offer. A multiple of 3 means investors bid for three times as many shares as were available to that group. The report separates qualified institutional buyers (QIB), non-institutional investors (NII) and retail investors. It also includes application counts.

[Inspect a saved subscription report](https://apify.com/data_daemon/india-ipo-tracker/examples/ipo-subscription-status-live) from 14 November 2026. To request up to 20 rows, set `APIFY_TOKEN` in your environment and run the following command.

```bash
curl -fsS -X POST "https://api.apify.com/v2/acts/data_daemon~india-ipo-tracker/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"reports": ["subscription"], "maxItems": 20}'
```

Use the same request with `currentIpos` for status and dates, `calendar` for events or `listingPerformance` for opening and closing prices. Use `category` to narrow the issue reports to `mainboard` or `sme`. The calendar includes both. Where two issue reports share a `slug` or an exchange identifier, join on that field. Calendar rows group events by day.

## Get only rows with a rupee quote

In the [India IPO Tracker input](https://apify.com/data_daemon/india-ipo-tracker/input), choose the live IPO list and turn on **Require a rupee GMP**. The equivalent JSON is below.

```json
{"reports": ["gmp"], "requireGmp": true, "maxItems": 20}
```

The filter accepts published amounts, including zero and negative values. It skips missing quotes and percentage-only values before counting rows and charging. You can also select `gmpPerformance` or `gmpHistory`. With the filter on, the Actor skips all other reports and detail pages.

An empty result means there was no matching quote. A reported ₹0 is a real observation. Keep your previous dated file separate from any empty or partial export.

## What an export costs

1,000 report rows cost $5. Optional detail pages cost $15 per 1,000. These examples leave them off.

| Report | Rows | Standard Actor fee |
|---|---|---|
| Subscription with a cap of 20 | Up to 20 | Up to $0.10 |
| Default on 27 December, 40 IPOs and 31 calendar days | 71 | $0.355 |
| Quote-only check on 27 December | 0 | $0 |

The default bills each saved row even when a premium is missing. The quote-only check returned no billable events.

## What the historical premiums show

GMP is an unofficial quote above or below the issue price. A ₹60 premium on a ₹300 issue represents 20%. It cannot tell you what the opening price will be.

The [original study](https://dev.to/daemondata/how-accurate-is-ipo-gmp-we-checked-all-294-indian-ipos-listed-in-2026-4bdg) covered 294 IPOs listed from 2 January through 28 October 2026. Their opening gain differed from the last reported premium by 8.6 percentage points on average.

The [free explorer and download](https://datadmon.github.io/tools/ipo-gmp-vs-listing-gain/) use a later snapshot taken on 6 November. It includes those 294 listings and nine more through 5 November. That is the file to use for the historical comparison. A new API call may return no premiums.

Regulated firms in India should read [SEBI’s advisory of 16 December 2026](https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1797420314167.pdf) on publication and association with GMP providers. SEBI also explains [the risks for investors](https://www.sebi.gov.in/sebi_data/attachdocs/nov-2026/1795441481174.pdf).

## Get these rows

- [Indian IPO tracker 1,000 report rows cost $5](https://datadmon.github.io/actors/india-ipo-tracker/)
