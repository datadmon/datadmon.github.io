---
title: "Dubai Land Department transactions as JSON | Daemon Data"
description: "Dubai registered 11,902 property sales in October 2026. What a row of the Land Department register holds, a free quote for any export and a daily feed."
url: https://datadmon.github.io/guides/dubai-land-department-transactions-json/
updated: 2026-12-27
publisher: Daemon Data
---

# Dubai Land Department transactions as JSON: registered sold prices, weekly volumes and how to pull them

Written 21 October 2026, checked 27 December 2026. Every number carries the date it was measured.

In October 2026 the Dubai Land Department registered **11,902 sales**. Its register also holds mortgages and gifts, so take the sales group when you want sold prices.

| Date | Project | Area | Type | Size | Price |
|---|---|---|---|---|---|
| 21 Dec 2026 | The Pulse C | Al Rowaiyah First | Flat | 110 sqm | AED 1,394,070 |
| 21 Dec 2026 | The Atelier | Al Rowaiyah First | Flat | 74 sqm | AED 861,180 |
| 21 Dec 2026 | Oceanz 2 By Danube | Dubai Maritime City | Flat | 69 sqm | AED 1,791,800 |
| 21 Dec 2026 | Serenz by Danube | Jumeirah Village Circle | Flat | 37 sqm | AED 988,000 |
| 21 Dec 2026 | Greenfield 2 by Samana Developers | International City Ph 2 & 3 | Flat | 57 sqm | AED 966,965 |
| 21 Dec 2026 | Portside by Samana Developers | Down Town Jabal Ali | Flat | 58 sqm | AED 1,189,000 |

Six real rows, read on 22 December 2026.

## The register in October 2026

| Group | Rows |  |
|---|---|---|
| Sales | 11,902 | Ready and off-plan |
| Mortgages | 4,629 | See `procedure` for the type |
| Gifts | 1,031 | Not a sold price |
| **All** | **17,562** | Complete export by transaction date |

The 11,902 sales had 11,900 different transaction numbers. If you remove duplicates by number alone, you lose real records.

## What a row holds

Date, transaction number, group and procedure; property type, area, project, rooms and size; the value in AED and the price per sqm; flags for off-plan and freehold. Some fields can be empty. Arabic names are optional. Owners are not in the register.

## By hand or as a file

For one lookup, the department’s [real-estate data page](https://dubailand.gov.ae/en/open-data/real-estate-data/) is enough, and Data.Dubai publishes files. Use the tool when you want a filtered export, or the same feed every day.

This call costs at most $0.02. It returns up to ten residential unit sales across eight calendar dates, today in UTC and the seven dates before it.

The register sorts by transaction number. A short sample can show the same sales on successive days. If you want sales for one date, set `fromDate` and `toDate` to that date and request a free count with `estimateOnly` first.

```bash
curl -X POST "https://api.apify.com/v2/acts/data_daemon~dubai-property-transactions/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"daysBack": 7, "transactionGroup": "sales", "usage": "residential", "propertyType": "unit", "maxItems": 10}'
```

For past months use `fromDate` and `toDate`. Filter areas after the download: this tool ignores `areas` and exports, and charges, the whole city.

## A daily feed

Ask for a quote first. This input covers today and yesterday in UTC, without a row limit:

```json
{"daysBack":1,"transactionGroup":"sales","onlyNew":true,"stateName":"daily-dubai-sales","maxItems":0,"estimateOnly":true}
```

Set your maximum cost, change `estimateOnly` to `false` and run it. When the first run is complete, save it as a daily task with the same name and filters.

- The feed remembers rows for 120 days. A row that changed can be charged again.
- An ordinary export does not teach the feed anything. End older exports one day before the feed’s first window, so you do not pay for the overlap.
- A wider window also catches late entries.

## What it costs

1,000 transactions cost $2. The October sales come to about $23.804, all three groups to about $35.124. The [Dubai page](https://datadmon.github.io/dubai-property-data/#free-sample-quote-your-slice-set-the-cap-export) lists bigger exports with their row counts.

A quote is free and changes nothing. Spell `"estimateOnly": true` exactly: a misspelt option is ignored and starts a paid run. The quote is an upper bound, because the search reads a few extra days on each side. Only rows inside your dates are charged.

## Questions and answers

### Is this official Dubai Land Department data?

Yes, it comes from the department’s own open-data service. Check the department’s terms for your use.

### Are these asking prices or sold prices?

Registered values. For sold prices take the sales group; mortgage and gift values mean something else.

### How do I tell off-plan sales from ready ones?

Use the `offPlan` input or the flag in the rows. `procedure` names the exact registration type.

### Does the register include owner names?

No, neither names nor contact details.

### How far back can I go?

To 1 January 2026. The register itself answers for the current year only: on 30 November 2026 it returned nothing for 2025 dates. Our tool also holds a stored copy of 2026. An empty answer for an earlier date does not mean there were no sales.

## Get these rows

- [Dubai property sales 1,000 transactions cost $2](https://datadmon.github.io/actors/dubai-property-transactions/)
