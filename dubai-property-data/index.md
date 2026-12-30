---
title: "Dubai property data API: DLD sales, Ejari rents | Daemon Data"
description: "Get a free quote for a month or a year of Dubai sales or Ejari rents. Check the price per run, download 500-row samples and see project fees."
url: https://datadmon.github.io/dubai-property-data/
updated: 2026-12-29
publisher: Daemon Data
---

# Dubai property data

Download registered sales, signed rents and building projects from the Dubai Land Department as CSV or JSON. Get a free quote for a month or a year of sales or rents.

What a full export costs

Dubai rent contracts, read on 22 December 2026

| Registered | Area | Type | Lease | Size | Rent a year |
|---|---|---|---|---|---|
| 15 Dec 2026 | Al Barsha South Fourth | Flat | Renewed | 73 sqm | AED 80,000 |
| 15 Dec 2026 | Jabal Ali First | Flat | New | 60 sqm | AED 39,700 |
| 15 Dec 2026 | Ras Al Khor Industrial Third | Flat | Renewed | 143 sqm | AED 66,000 |
| 15 Dec 2026 | Al Thanyah Fifth | Flat | New | 38 sqm | AED 60,000 |
| 15 Dec 2026 | Muhaisanah Fourth | Flat | Renewed | 105 sqm | AED 45,999 |
| 15 Dec 2026 | Al Mamzer | Flat | New | 69 sqm | AED 53,000 |

**1,000 rent rows cost $2.** These six were read on 22 December 2026.

[All fields](https://datadmon.github.io/actors/dubai-rent-contracts/)[Open on Apify](https://apify.com/data_daemon/dubai-rent-contracts?utm_source=datadmon_site&utm_medium=product_page&utm_campaign=dubai_data)

Dubai property sales, read on 22 December 2026

| Date | Project | Area | Type | Size | Price |
|---|---|---|---|---|---|
| 21 Dec 2026 | The Pulse C | Al Rowaiyah First | Flat | 110 sqm | AED 1,394,070 |
| 21 Dec 2026 | The Atelier | Al Rowaiyah First | Flat | 74 sqm | AED 861,180 |
| 21 Dec 2026 | Oceanz 2 By Danube | Dubai Maritime City | Flat | 69 sqm | AED 1,791,800 |
| 21 Dec 2026 | Serenz by Danube | Jumeirah Village Circle | Flat | 37 sqm | AED 988,000 |
| 21 Dec 2026 | Greenfield 2 by Samana Developers | International City Ph 2 & 3 | Flat | 57 sqm | AED 966,965 |
| 21 Dec 2026 | Portside by Samana Developers | Down Town Jabal Ali | Flat | 58 sqm | AED 1,189,000 |

**1,000 transactions cost $2.** These six were read on 22 December 2026.

[All fields](https://datadmon.github.io/actors/dubai-property-transactions/)[Open on Apify](https://apify.com/data_daemon/dubai-property-transactions?utm_source=datadmon_site&utm_medium=product_page&utm_campaign=dubai_data)

Dubai building projects, read on 22 December 2026

| No. | Project | Developer | Area | Units | Declared value |
|---|---|---|---|---|---|
| 4661 | Aliso Eight, Aliso Nine & Rancho… | Dhre 3 Bts L.L.C | Hessyan First | 320 | AED 1,098m |
| 4655 | The Grounds by Aldar - Arden 3 | Aurora Spv 4 L.L.C | Warsan Fourth | 510 | AED 582m |
| 4652 | The Grounds by Aldar - Arden 2 | Aurora Spv 4 L.L.C | Warsan Fourth | 520 | AED 629m |
| 4651 | The Grounds by Aldar - Arden 1 | Aurora Spv 4 L.L.C | Warsan Fourth | 796 | AED 854m |
| 4642 | The Foundry C | Binghatti Developers FZE | Al Rowaiyah First | 1,692 | AED 402m |
| 4641 | The Foundry B | Binghatti Developers FZE | Al Rowaiyah First | 1,645 | AED 414m |

**1,000 projects cost $5.** These six were read on 22 December 2026.

[All fields](https://datadmon.github.io/actors/dubai-real-estate-projects/)[Open on Apify](https://apify.com/data_daemon/dubai-real-estate-projects?utm_source=datadmon_site&utm_medium=product_page&utm_campaign=dubai_data)

## What a full export costs

Even for a whole year, one run costs **at most $199 for sales or $299 for rents**. Set **Maximum cost per run** to that amount and check you have that much left under **Billing, Limits**. Below the cap, you pay by the row.

Until 31 December 2026, DLD’s server can time out on a whole year of rents in one run, and from 1 January 2027 (Dubai time) we read 2026 from our stored copy.

For building projects, [check the price and limit the number of rows](https://datadmon.github.io/actors/dubai-real-estate-projects/) before you run the export. The projects tool has no free quote mode.

Looking for one building or community? [Check how many sales match your area or project](https://datadmon.github.io/guides/dubai-land-department-transactions-json/#check-an-area-or-project) and filter your saved file there. Sales exports cover the city, so a narrow search can cost more per useful row.

### Plan a 2026 Dubai transaction export

The planner counts transactions from 1 January to 24 December 2026. Choose a different last day to request a fresh count. The Actor build checked on 27 December stores 1 January to 22 December 2026. The live gateway serves dates in the current Dubai year. Check coverage in a fresh quote.

The default timeout is 120 minutes. Saved tasks keep their own timeout. Copying `readyInput` from a quote leaves Apify’s timeout and maximum cost unchanged. Compare both with the quote in `ESTIMATE` before paying. A run that stopped after saving rows may have charged for them. Check that run before ordering the same dates again.

### Examples from 8 December 2026

Use the quote input under each example for a current count. Rent estimates count unit rows. Turn on `oneRowPerContract` to merge units and project copies of a lease when you export.

| Export | Rows | Costs |
|---|---|---|
| Rents |  |  |
| All rents of 2026 | 1,080,729 | at most $299 on Scale |
| New home leases of 2026 | 359,843 | at most $299 on Scale |
| Commercial rents of 2026 | 241,809 | at most $299 on Scale |
| All rents of November 2026 | 100,166 | $170.29 on Scale |
| Business Bay rents of 2026 | 51,298 | $87.21 on Scale |
| Sales |  |  |
| Sales, mortgages and gifts of 2026 | up to 201,603 | at most $199 on Scale |
| Sales of 2026 | up to 147,673 | at most $199 on Scale |
| Off-plan sales of 2026 | up to 98,466 | up to $167.40 on Scale |
| Ready sales of 2026 | up to 49,207 | up to $98.42 on Starter |
| Mortgages of 2026 | up to 44,767 | up to $89.54 on Starter |
| Sales, mortgages and gifts of November 2026 | up to 21,313 | up to $42.63 on Starter |
| Abu Dhabi |  |  |
| Abu Dhabi sales of 2026 | 29,758 | $59.52 on Starter |

Quotes of 8 December 2026, rounded up to cents on the smallest Apify plan that can pay them. Apify bills you through a monthly plan, and each plan has a ceiling. Free stops at $5 a month. Starter is $19, all of it usable, and goes up to $100. Scale is $199, all usable, up to $1,000, and our Dubai rows cost 15% less on it. Business is $999, all usable, up to $5,000, and 30% less. The limit starts at the plan’s own amount, so raise it under Billing, Limits before a large run. [Apify’s prices](https://apify.com/pricing), read 24 December 2026.

In this table “2026” runs from 1 January to 8 December. Rent counts are unit rows before merging contracts. A sales quote can include extra days, so the exported file may be smaller.

The Dubai register itself answers for the current year only. Check the dates shown in the quote before ordering the final days of December. Abu Dhabi has sales back to January 2019.

## From sample to full file

1. **Open a sample.** The files below are real output, 500 rows each.
2. **Quote sales or rents.** Enter your dates and filters. Set `"maxItems": 0` for the full range and `"estimateOnly": true` for a free quote. Check the spelling and the boolean value. A misspelt field can start a paid export.
3. **Check the quote.** Set **Maximum cost per run** to the amount suggested in the run’s `ESTIMATE` record. Check the timeout and your balance under **Billing, Limits**. The lower spending limit applies.
4. **Export the full range.** Check your dates and filters. Change `estimateOnly` to `false` only when ready to pay. Separate runs each have their own cap and can cost more. A run that stops after saving rows can still charge for those rows.
5. **Check delivery.** Read the saved count and any “Stopped early” message before starting another run. Starting a new export for the same dates can charge for the same rows again.

## Free sample files

No form, no account. Read on 9 November 2026 from the Dubai Land Department’s [open data](https://dubailand.gov.ae/en/open-data/real-estate-data/). They hold no names of owners, buyers, tenants or landlords. [Columns, inputs and run numbers](https://datadmon.github.io/data/dubai/README.md).

| File | Rows | Size | Download |
|---|---|---|---|
| All active projects in the register | 601 | 484 KB | [CSV](https://datadmon.github.io/data/dubai/dld-projects-active.csv) or [JSON](https://datadmon.github.io/data/dubai/dld-projects-active.json) |
| Property sales, 2 to 9 November 2026 | 500 | 398 KB | [CSV](https://datadmon.github.io/data/dubai/dld-sales-sample-500.csv) or [JSON](https://datadmon.github.io/data/dubai/dld-sales-sample-500.json) |
| Rent contracts, registered 9 November 2026 | 500 | 343 KB | [CSV](https://datadmon.github.io/data/dubai/ejari-rent-contracts-sample-500.csv) or [JSON](https://datadmon.github.io/data/dubai/ejari-rent-contracts-sample-500.json) |

**Can I trace the same flat across sales?** The register has no reliable unit ID. In the [500 sale records](https://datadmon.github.io/data/dubai/dld-sales-sample-500.csv), every `propertyId` is zero and 74 give a `parcelId`. Several homes can share one plot. For comparable sales, match project, property type, bedrooms and floor area.

**2026 medians through part of December.** [Flat rents by area, size and month](https://datadmon.github.io/data/dubai-2026/dubai-rents-2026-by-area-size-month.csv) cover 453,532 Ejari contracts through 21 December. [Flat and villa sale prices by area and month](https://datadmon.github.io/data/dubai-2026/dubai-sales-2026-by-area-month.csv) cover 125,405 sales through 22 December. Both files are free to use with a link. [How the tables are made](https://datadmon.github.io/data/dubai-2026/README.md).

### The same area under two names

[Compare monthly sales and rent counts in one CSV](https://datadmon.github.io/data/dubai-2026/dubai-area-month-counts-2026.csv). Several sales names can share one rent area. The file counts each published group once. [Read the coverage notes](https://datadmon.github.io/data/dubai-2026/README.md).

Dubai Marina is "Marsa Dubai" in the rent register, Jumeirah Village Circle is "Al Barsha South Fourth". Matched through the projects that both registers name, on the rows of 2026:

| Community | Sales register | Rent register |
|---|---|---|
| Jumeirah Village Circle (JVC) | JUMEIRAH VILLAGE CIRCLE | Al Barsha South Fourth |
| Jumeirah Village Triangle (JVT) | JUMEIRAH VILLAGE TRIANGLE | Al Barsha South Fifth |
| Dubai Marina, JBR | DUBAI MARINA | Marsa Dubai |
| Jumeirah Lakes Towers (JLT) | JUMEIRAH LAKES TOWERS | Al Thanyah Fifth |
| Dubai Creek Harbour | DUBAI CREEK HARBOUR | Al Khairan First |
| Dubai Hills | DUBAI HILLS | Hadaeq Sheikh Mohammed Bin Rashid |
| Arjan | ARJAN | Al Barshaa South Third |
| Majan | MAJAN | Wadi Al Safa 3 |
| Dubailand Residence Complex | DUBAI LAND RESIDENCE COMPLEX | Wadi Al Safa 5 |
| Dubai Sports City | DUBAI SPORTS CITY | Al Hebiah Fourth |
| Motor City | MOTOR CITY | Al Hebiah First |
| Damac Hills | DAMAC HILLS | Al Hebiah Third |
| Dubai Studio City | DUBAI STUDIO CITY | Al Hebiah Second |
| Dubai Production City (IMPZ) | DUBAI PRODUCTION CITY | Me'Aisem First |
| Dubai Science Park | DUBAI SCIENCE PARK | Al Barshaa South Second |
| Dubai Silicon Oasis | SILICON OASIS | Nadd Hessa |
| International City, phase 1 | INTERNATIONAL CITY PH 1 | Al Warsan First |
| International City, phases 2 and 3 | INTERNATIONAL CITY PH 2 & 3 | Warsan Fourth |
| Al Furjan | AL FURJAN | Jabal Ali First |
| Dubai South | DUBAI SOUTH | Madinat Al Mataar |
| Meydan One | MEYDAN ONE | Al Merkadh |
| Al Jaddaf waterfront | JADDAF WATERFRONT | Al Jadaf |

All 110 matched areas are in [one CSV](https://datadmon.github.io/data/dubai-2026/dubai-area-names-sales-and-rents.csv), 75 of them with two names.

## New rows every day

Turn on `onlyNew` and give the feed a name. Each run then delivers, and charges, only what it has not sent you before.

| Feed | New rows a day | Costs a month |
|---|---|---|
| Sales, mortgages and gifts | 520 to 570 | $31.20 to $34.20 |
| Rents | 3,300 to 3,600 | $198 to $216 |

```json
{"daysBack":2,"onlyNew":true,"stateName":"dld-daily","maxItems":0}
```

The same input works for rents; call that feed `ejari-daily`. Building projects take `{"status":"all","maxItems":0,"onlyNew":true,"stateName":"register-watch"}` and return only projects that are new or changed.

Counted on 9 November 2026. A feed looks at today and the two days before it (UTC). Start it first, then end your older export one day before its window, so you do not pay for the overlap. Keep the same filters and name on every run. It remembers rows for 120 days, project records for 400.

The [Python archive script](https://datadmon.github.io/data/dubai/dubai_2026_archive.py) orders each month separately, which can cost more than one run. Preview dates, filters and spending limits offline with `--plan`. Use `--sales` for sales only or `--group` with `mortgages`, `gifts`, `offplan` or `ready`. Without a filter, it orders all groups. Keep the manifest. To recover an existing download, use `--collect` in the original folder. Check any partial month on Apify before ordering again.

## What to watch for in the rows

- **One lease, many rows.** Each unit can repeat the whole rent. DLD can also list the same lease under several project names. Set `oneRowPerContract` to merge both kinds of repeats before adding up rents.
- **Registration is not move-in.** Rents are picked by registration date. Of 5,511 rows registered for Business Bay in October 2026, 1,496 have a lease that starts in another month. Use `"dateType": "startDate"` if you need that instead.
- **The quote can be high.** For sales it reads a few extra days around your range. The October 2026 quote allowed 23,904 rows; the export saved 17,562.
- **A portfolio mortgage can repeat its full amount.** In our copy from 1 January through 22 December 2026, 6,804 mortgage rows belonged to 336 multi-row portfolio groups. Each group shared a `transactionNumber`, `transactionDateTime`, `procedure` and AED amount. Check those fields together before adding values. Each property row can be useful even when the amount repeats.
- **Two sales can share a number.** The 11,902 October sales have 11,900 transaction numbers. Do not remove duplicates by number alone.
- **Project names repeat.** Of 6,848 off-plan sales in October, 4,105 matched a project by name and 1,962 by name and area. Check the doubtful ones.
- **Filters differ.** `areas` works on rents. Sales ignore it and send the whole city, so filter those by area after the download.

## Questions and answers

### Is there an official DLD API?

The Dubai Land Department has a [real-estate data page](https://dubailand.gov.ae/en/open-data/real-estate-data/) and the official Data.Dubai portal offers files. Our tools read the department’s gateway and return typed rows.

### How fresh is the data?

The department adds and corrects records after registration. A daily feed with `daysBack: 2` checks today and the two days before. Later corrections need a wider check.

### How far back does it go?

Sales and rents go back to 1 January 2026, and we store a copy of that year. On 9 and 30 November 2026 a query for 2025 returned no Dubai records, neither by transaction date nor by registration date. Lease start and end dates can lie outside the year. The project register lists only projects with a date in the current year. Our tools do not read the historical files on Data.Dubai.

### How much is a full month, and how much is a year?

At the list price, 17,562 transaction rows for October 2026 cost about $35.124. The 11,902 sales alone cost about $23.804. For a year, use the single-run prices above. Splitting the year into monthly orders can cost more.

### Why can one Ejari contract appear as many rows?

A contract for several units can repeat the whole rent on every row. The same lease can appear under several project names. Set `oneRowPerContract: true` to merge those rows and pay once for each merged contract.

### Is there personal data?

No. The registers hold no names of owners, buyers, tenants or landlords, no contract numbers and no contact details. Developer records carry the business phone or website when the department publishes it.

### How do I get an invoice, and where do I ask for help?

Apify bills your account and issues the invoice; we never see card details. Ask questions in the Issues tab of the tool on Apify, with the input you used. They are usually answered within a day.

## Need something else?

A feed into your own database, several registers in one go, sales and rents joined by community: [describe the job](https://docs.google.com/forms/d/e/1FAIpQLSe6-DIlUBUuXLnb0Wc9U93EiqzFqrXE1RZLo2lzhBN0atbrMQ/viewform) and the volume, and we will say what it costs and when it can run.

Written 9 November 2026, checked 29 December 2026. Costs use the list prices of today; the other counts keep the dates beside them.
