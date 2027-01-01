---
title: "Dubai Land Department API for sales in JSON or CSV | Daemon Data"
description: "Check Dubai sales by area and project before you export. See the citywide price, filter your own JSON file locally or set up a daily DLD feed."
url: https://datadmon.github.io/guides/dubai-land-department-transactions-json/
updated: 2027-01-01
publisher: Daemon Data
---

# How to get Dubai Land Department transactions as JSON or CSV

Written 21 October 2026, checked 1 January 2027. Every number carries the date it was measured.

To scrape Dubai Land Department (DLD) transactions, choose **sales** for registered sale prices. The same register also includes mortgages and gifts. Use the [official DLD page](https://dubailand.gov.ae/en/open-data/real-estate-data/) for a one-time CSV or the [hosted API](https://datadmon.github.io/actors/dubai-property-transactions/) for JSON and repeat exports.

**Looking for the 2026 file?** The [free district tables](https://datadmon.github.io/data/dubai-2026/) cover prices and monthly counts. For individual rows, [quote the 159,193 sales or all 217,208 transactions](https://datadmon.github.io/dubai-property-data/#quote-menu) before you pay. Our December 31 snapshot stops at 23:16 Dubai time.

## Check an area or project

Business Bay had **458 of Dubai’s 11,865 sales** in October 2026. At the standard rate, these rows cost $23.73. The lookup rounds the estimate up to the next cent. The API charges for the citywide file, even if you keep just the Business Bay rows.

Our 2026 copy contains **159,193 sales** from 1 January through 31 December, across 249 areas. 12,228 rows have no project name. Area totals include them. The final day is partial. Later registrations are missing.

The lookup groups rows by area and project after matching case and spaces. In the copy through 31 December, 20 project names occur in multiple areas. For example, Capital One appears in both Motor City and Jumeirah Village Circle. A name match alone cannot establish building identity.

If you only need typical prices, use the [free table of flat and villa prices by area and month](https://datadmon.github.io/data/dubai-2026/dubai-sales-2026-by-area-month.csv). It omits small groups. To verify a registration number, exact time or procedure, use individual rows like the ones below.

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

| Group | Rows | What the count includes |
|---|---|---|
| Sales | 11,865 | Ready and off-plan |
| Mortgages | 4,629 | See `procedure` for the type |
| Gifts | 1,031 | Registered transfers |
| **All** | **17,525** | Full export by transaction date |

Our December 31 snapshot contains 37 fewer October sales than the earlier 11,902-row export. These 11,865 sales had 11,863 different transaction numbers. If you remove duplicates by number alone, you lose real records.

## What a row holds

Each row gives the transaction number, registration date and time, group and procedure. It can include the area, project, property type, rooms, size, value in AED and price per square metre. The `offPlan` and `freehold` flags describe the registration. Some fields can be empty. Arabic names are optional. The register omits owner names.

## By hand or as a file

**For a spreadsheet**, open [Real Estate Data](https://dubailand.gov.ae/en/open-data/real-estate-data/), select Transactions, enter the two dates and choose a transaction type. The page has area and property type controls. Use **Download as CSV** above the transaction table.

**For an API sample**, set `APIFY_TOKEN` in your environment and use the command below. The call costs at most $0.02. It returns up to ten residential unit sales across eight calendar dates, today in UTC and the seven dates before it. [Download 500 example rows instead](https://datadmon.github.io/data/dubai/dld-sales-sample-500.json) for a free look.

The register sorts by transaction number. A short sample can show the same sales on successive days. For one date, set `fromDate` and `toDate` to that date and request a free count with `estimateOnly` first.

```bash
curl -fsS -X POST "https://api.apify.com/v2/acts/data_daemon~dubai-property-transactions/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"daysBack": 7, "transactionGroup": "sales", "usage": "residential", "propertyType": "unit", "maxItems": 10}'
```

For a past month use `fromDate` and `toDate`. The current sales API ignores `areas`. Use the [sales planner](https://datadmon.github.io/dubai-property-data/#sales-planner) to get the quote input for your dates, select a spending limit and review your quote before paying. One run costs at most $199 even for a whole year, so separate monthly runs can cost more. Keep the saved run if a download fails.

## A daily feed

Start with a free quote. This input covers today and yesterday in UTC, without a row limit.

```json
{"daysBack":1,"transactionGroup":"sales","onlyNew":true,"stateName":"daily-dubai-sales","maxItems":0,"estimateOnly":true}
```

Set your maximum cost, change `estimateOnly` to `false` and run it. When the first run completes, save it as a daily task with the same name and filters.

- The feed remembers rows for 120 days. A changed row can be charged again.
- An ordinary export leaves the feed’s memory empty. End older exports one day before the feed’s first window so you avoid paying twice for the overlap.
- A wider window can catch late entries.

## What it costs

1,000 transactions cost $2. October sales come to about $23.73. All three groups come to about $35.05. The [Dubai page](https://datadmon.github.io/dubai-property-data/#free-sample-quote-your-slice-set-the-cap-export) lists bigger exports with row counts.

A quote is free. Spell `"estimateOnly": true` exactly. A misspelt option can start a paid run. The live gateway reads extra days around the requested dates, so its quote can be high. Only saved rows incur transaction fees.

## Questions and answers

### Is this official Dubai Land Department data?

DLD publishes the data. Daemon Data runs the hosted API. Check the department’s terms for your use.

### Are these asking prices or sold prices?

The sales group gives registered values. Mortgage and gift amounts have different meanings.

### How do I tell off-plan sales from ready ones?

Use the `offPlan` input or the flag in the rows. The `procedure` field names the registration type.

### Does the register include owner names?

No. The API provides no owner names or contact details.

### How far back can I go?

To 1 January 2026. The DLD gateway serves the current calendar year. On 30 November 2026 it returned nothing for 2025 dates. The Actor keeps a 2026 copy through 23:16 Dubai time on 31 December. It reads 2027 from the live register. Late changes can be missing. Use a fresh quote to verify the last date available for your order.

## Get these rows

- [Dubai property sales 1,000 transactions cost $2](https://datadmon.github.io/actors/dubai-property-transactions/)
