# Dubai property sales and Ejari rents in 2026

[Explore a district and download the CSVs](https://datadmon.github.io/data/dubai-2026/). These five tables summarize Dubai Land Department (DLD) registrations. They contain counts and prices, with no individual sale or tenancy record.

**Coverage.** Our stored register starts on 1 January 2026. On 31 December, the last sales read ended at 23:16 and the rent read at 23:50, Dubai time. Later registrations and corrections can be missing. Earlier dates are snapshots, including April sales and 20 December rents. The official source can differ.

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) applies to these tables. Credit “Daemon Data, from Dubai Land Department open data” and [link to the tables](https://datadmon.github.io/data/dubai-2026/). Include the licence link and note any changes.

| File | Rows | What it covers |
|---|---:|---|
| `dubai-rents-2026-by-area-size-month.csv` | 8,167 | Annual rent quartiles from 467,026 estimated flat leases in 103 areas, split by month, size and lease type. At least 15 leases per row. |
| `dubai-rents-2026-index.csv` | 12 | New and renewed flat rents by registration month, January 2026 = 100. |
| `dubai-sales-2026-by-area-month.csv` | 1,514 | Price and price per square metre for 130,827 qualifying sales in 116 areas. Separate groups for flats, villas, ready and off-plan properties. At least ten sales per row. |
| `dubai-area-names-sales-and-rents.csv` | 111 | Sales and rent areas matched through projects. In 76 pairs the two names differ. Areas with fewer than 30 matched rent rows are omitted. |
| `dubai-area-month-counts-2026.csv` | 1,325 | Counts for published groups by registration month. Preserves areas where only one side has data. |

**Correction history.** On 27 December we removed 6,377 extra rows from sales counts in the earlier area mapping. That version covered 110 area pairs through 22 December and summed to 122,693 sales. The 31 December release uses only the approved register snapshots and sums to 125,360 sales across 111 pairs. The price table has a different population and includes areas without a match.

## Compare sales and rents in a spreadsheet

[Download the monthly counts](https://datadmon.github.io/data/dubai-2026/dubai-area-month-counts-2026.csv). Filter the `rent_area` column to **Marsa Dubai** to see all the sales labels mapped there. Dubai Marina and Jumeirah Beach Residence both use this rent area. If you paste the same rent total beside each sales label and sum the column, you will count those leases more than once.

Each row covers one registration month and rent area. The file adds counts from the published flat and villa sales groups and the published flat rent groups separately. `sales_labels` lists the source names with visible sales that month. An empty count means there is no published group for that side. Small groups can be missing. Both registers stop partway through December 31. The two sides may cover different properties. These figures cannot give the rental yield for a home.

| `coverage` | How to read the row |
|---|---|
| `both` | The two tables have observations for this area and month. |
| `rents_only` | The rent table has observations. No mapped sales group is visible. |
| `mapped_sales_only` | Sales have a rent-area match, but there is no rent group for this month. |
| `unmapped_sales` | No mapping is available. The sales remain on a separate row. |

**Working with your own copy.** Use the three files from the same release. The [Python script](https://datadmon.github.io/data/dubai-2026/dubai_area_counts.py) matches sales names after normalizing capitalization and spacing. It adds each published count once. It leaves prices in their original groups because combining medians can give the wrong price. Save the three CSVs below in a folder named `tables`.

- [Area names](https://datadmon.github.io/data/dubai-2026/dubai-area-names-sales-and-rents.csv)
- [Sale prices](https://datadmon.github.io/data/dubai-2026/dubai-sales-2026-by-area-month.csv)
- [Rents](https://datadmon.github.io/data/dubai-2026/dubai-rents-2026-by-area-size-month.csv)

```sh
python dubai_area_counts.py tables monthly-counts.csv
```

Use Python 3.10 or newer. The script runs offline and requires a new output filename. For project-level work, [check individual sales coverage](https://datadmon.github.io/guides/dubai-land-department-transactions-json/#check-an-area-or-project) before ordering any rows.

## How to reproduce a comparison

The index compares the same area and size bands each month. From January to December the new-lease index moved from 100 to 89.2. The renewal index moved from 100 to 102.3. Differences in the mix of homes, timing and seasonal effects can still affect these figures.

- The rent register has 1,160,707 unit rows. The checker keeps 526,437 estimated single-flat leases of 355 to 372 days, 15 to under 600 square metres and AED 10,000 to AED 2,000,000 a year. The monthly groups then apply the 15-lease minimum. Month means registration month.
- A lease can appear under several projects on the same plot. On 24 December we corrected the first version, which counted those copies. Since 1 January we also account for repeated project names. For rows alike apart from project and technical fields, count occurrences per English and Arabic name pair. Use the smallest count if a strict majority share it and all counts are multiples of it. Otherwise use the largest count. This estimates leases without a contract identifier. The API's grouped export keeps the largest count and can return more rows, especially in Remraam.
- The index needs at least ten leases in each month of the same area, size band and lease type. The 427,668 observations include 149,784 new and 277,884 renewed leases. We compare each group's median with January and weight the changes by contract counts.
- The transaction register has 217,208 rows, including 159,193 sales. The price table keeps single-row sales of flats and villas at AED 100,000 or more, covering at least 15 square metres. It leaves out mortgages, gifts and groups smaller than ten sales.
- `area_dld` is the official area. The everyday name in `area_name` can cover only part of it. Use the area mapping to check which labels overlap.

## Columns

| Column | Meaning |
|---|---|
| `month` | month of registration, `YYYY-MM` |
| `area_dld`, `area_name` | official area and everyday name |
| `size_from_sqm`, `size_below_sqm` | size band in square metres |
| `lease` | `new` or `renewed` |
| `type`, `stage` | `flat` or `villa`; `off-plan` or `ready` |
| `contracts`, `sales` | number behind the row |
| `median_rent_aed_year`, `lower_quarter_aed`, `upper_quarter_aed` | yearly rent in AED: the middle value, and the values a quarter from the bottom and a quarter from the top |
| `median_price_aed`, `median_aed_per_sqm`, `lower_quarter_aed_per_sqm`, `upper_quarter_aed_per_sqm` | sale price in AED and price per square metre |

## Individual registrations

For a price trend, use the free CSVs. For registration timestamps, projects or individual values, [inspect 500 sample rows](https://datadmon.github.io/dubai-property-data/#free-sample-files) and [get a free quote](https://datadmon.github.io/dubai-property-data/#quote-menu) before a paid export. Sales exports cover the whole city for the selected dates and filters. Rent exports can be limited by district. The quoted counts can differ from the statistical tables.
