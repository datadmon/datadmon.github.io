---
title: "Dubai property data 2026 · DLD sales & Ejari rent CSVs | Daemon Data"
description: "Download free Dubai Land Department sales and Ejari rent CSVs for 2026. Compare districts by month and check the cost of individual records."
url: https://datadmon.github.io/data/dubai-2026/
updated: 2027-01-01
publisher: Daemon Data
---

# Dubai property sales and Ejari rents in 2026

Download monthly Dubai Land Department data, or pick a district to see how many sales and leases went into the tables.

130,827 qualifying sales in 116 areas and 467,026 estimated flat leases in 103 areas. Free CSVs, no account required.

January 1 to December 31. The last day stops at 23:16 for sales and 23:50 for rents, Dubai time. Later changes can be missing.

Explore a district ↓ · Get individual records

## Free CSV downloads

[Flat rents By size and lease type 8,167 rows CSV ↓](https://datadmon.github.io/data/dubai-2026/dubai-rents-2026-by-area-size-month.csv)

[Sale prices Ready and off-plan 1,514 rows CSV ↓](https://datadmon.github.io/data/dubai-2026/dubai-sales-2026-by-area-month.csv)

[Monthly counts Sales and leases together 1,325 rows CSV ↓](https://datadmon.github.io/data/dubai-2026/dubai-area-month-counts-2026.csv)

[Rent index January = 100 12 rows CSV ↓](https://datadmon.github.io/data/dubai-2026/dubai-rents-2026-index.csv)

[Area names Sales to Ejari labels 111 rows CSV ↓](https://datadmon.github.io/data/dubai-2026/dubai-area-names-sales-and-rents.csv)

## Check district coverage

Dubai Marina and Jumeirah Beach Residence share one rent district, Marsa Dubai. Counting its leases against each sales label separately would inflate the total.

Link to this district

Dubai Marina, JBR · Marsa Dubai in 2026

**2,812** Sales in price groups

**18,750** Estimated flat leases

Sales labels in these groups

BLUEWATERS, DUBAI HARBOUR, DUBAI MARINA, JUMEIRAH BEACH RESIDENCE, Marsa Dubai

A dash means no published group. Rent groups need 15 leases and sale groups need 10 sales. The two columns can cover different properties. They cannot establish a rental yield.

Marsa Dubai · published groups

| 2026 | Sales | Leases |
|---|---|---|
| Jan | 292 | 1,491 |
| Feb | 400 | 1,444 |
| Mar | 192 | 926 |
| Apr | 229 | 1,118 |
| May | 148 | 1,024 |
| Jun | 203 | 1,620 |
| Jul | 274 | 1,615 |
| Aug | 232 | 1,863 |
| Sep | 190 | 2,446 |
| Oct | 218 | 2,228 |
| Nov | 222 | 1,596 |
| Dec | 212 | 1,379 |

## Need individual registrations?

Use the free tables above for medians. Individual rows add registration dates, project names and reported amounts. You can check a quote without buying the export.

### Rent rows for Marsa Dubai

23,285 unit rows in 2026. Estimated fee $46.57 on Starter.

All property types, before merging units or applying the flat table filters. Price shown for the smallest plan that fits, before subscription fees. A fresh quote uses your plan.

### Free quote input

```
{
  "fromDate": "2026-01-01",
  "toDate": "2026-12-31",
  "areas": [
    "Marsa Dubai"
  ],
  "maxItems": 0,
  "estimateOnly": true
}
```

Replace the entire JSON input in Apify. Confirm `estimateOnly` is `true` before starting. A default run is paid.

[Open the rent form ↗](https://console.apify.com/actors/sWQ0zNlAEiVGQhnkG?addFromActorId=sWQ0zNlAEiVGQhnkG)

[See the rent fields and pricing](https://datadmon.github.io/actors/dubai-rent-contracts/)

### Sales across Dubai

The sales API charges for the citywide export. It cannot limit the order to your selected district. Use the free project lookup to check how many rows you would keep.

[Check sales by area or project](https://datadmon.github.io/guides/dubai-land-department-transactions-json/#check-an-area-or-project)

[Get a sales quote by month](https://datadmon.github.io/dubai-property-data/#sales-planner)

### Inspect the files first

[Download two free 500-row samples](https://datadmon.github.io/dubai-property-data/#free-sample-files) from November 2026. Check the available fields before buying an export.

Each paid run costs at most $199 for transactions or $299 for rent rows. Check your plan, remaining credit, timeout and the quote’s spending limit. A second run can charge again.

## How to read these files

The price file covers flats and villas. The rent file covers single flats on leases of about a year. Use registration month to line up the two series. A lease can start in a different month. An area name can cover multiple communities.

For the same area and size bands, the new-lease index went from 100 in January to 89.2 in December. Renewals ended at 102.3. [Compare a flat by size](https://datadmon.github.io/tools/dubai-rent-checker/) or [see earlier years](https://datadmon.github.io/tools/dubai-rent-checker/#history).

Derived by Daemon Data from [Dubai Land Department open data](https://dubailand.gov.ae/en/open-data/real-estate-data/). The five tables are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Methods, revisions and column definitions](https://datadmon.github.io/data/dubai-2026/README.md).
