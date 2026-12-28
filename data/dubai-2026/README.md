# Dubai rents and property prices 2026: open tables

Medians by area and month, computed by Daemon Data from the **open data of the Dubai Land Department (DLD)**: the Ejari rent contracts and the sales register, read day by day during 2026 through the DLD's open-data gateway. The files hold medians only. No single contract or sale is in them, and no names.

Free to use, also commercially (licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Please name the source: "Daemon Data, from Dubai Land Department open data", with a link to https://datadmon.github.io/tools/dubai-rent-checker/

| File | Rows | What it is | Registered until |
|---|---|---|---|
| `dubai-rents-2026-by-area-size-month.csv` | 8,049 | yearly rent of flats: median, lower and upper quarter for each month, area, size band and kind of lease; 102 areas, 453,532 contracts, 15 or more in every row | 21 December 2026 |
| `dubai-rents-2026-index.csv` | 12 | rent index for flats, January 2026 = 100, new and renewed leases apart | 21 December 2026 |
| `dubai-sales-2026-by-area-month.csv` | 1,512 | flats and villas sold: median price and price per square metre for each month and area, off-plan and ready apart; 116 areas, 125,405 sales, 10 or more in every row | 22 December 2026 |
| `dubai-area-names-sales-and-rents.csv` | 110 | which area of the sales register is which area of the rent register, matched through the projects that both name; 75 of the 110 have two names. Areas with fewer than 30 matched rent rows are left out | 22 December 2026 |

December is not complete in any file.

**27 December 2026 correction.** The `sales_2026` column counts sales rows in the 110 matched areas through 22 December. Two overlapping December downloads added 6,377 rows in the earlier file. The corrected sum is 122,693. The area matches, rent counts and price tables are unchanged.

## Compare sales and rents in a spreadsheet

[Download the monthly counts](https://datadmon.github.io/data/dubai-2026/dubai-area-month-counts-2026.csv). Filter the `rent_area` column to **Marsa Dubai** to see all the sales labels mapped there. Dubai Marina and Jumeirah Beach Residence both use this rent area. If you paste the same rent total beside each sales label and sum the column, you will count those leases more than once.

Each row covers one registration month and rent area. The file adds counts from the published flat and villa sales groups and the published flat rent groups separately. `sales_labels` lists the source names with visible sales that month. An empty count means there is no published group for that side. Small groups can be missing and the two registers have different cutoffs. The two sides may cover different properties. These figures cannot give the rental yield for a home.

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

## What the year looks like

- **Rents on new flat leases fell by about 11%** between January and December (index 100 to 89.4). Most of the fall came between March and June. In freehold communities the fall was about 12%, in the other areas about 4%. A stricter comparison, the same project and the same size to 10 square metres, gives a fall of 14% between January/February and October to December.
- **Rents on renewed leases rose a little**: index 100 to 102.8.
- The gateway has no 2025 contracts, so a seasonal part of the fall cannot be ruled out.

## How the numbers are made

- Rents: contracts for one flat, for about one year (355 to 372 days), 15 to 600 square metres, AED 10,000 to 2,000,000 a year. The month is the month of registration in Ejari, not the start of the lease.
- One lease counts once. The register prints a lease once for every project on the same plot, for example 12 rows for one Creek Beach lease, with only the project name different. **Corrected on 24 December 2026:** the first version of these files, online for a few hours that day, counted the copies too and showed a fall of 13% for new leases.
- Checked against the [official file with contract numbers](https://github.com/AIgnifics/aignifics-dxb-dld-datasets/releases) (state of 15 December 2026): for flat leases that start from April to September 2026 this rule gives 269,136 leases and the official file 266,623, a difference of 0.9%; with every copy it would be 303,625. One place is still too high: Remraam (Al Hebiah Fifth), where two projects carry the same name and about half of the leases count twice. Its middle rents do not change.
- Index: only area and size-band pairs with 10 contracts or more in every month are used (410,453 contracts). Each pair's median is compared with its own January median; the changes are averaged with the number of contracts as weight.
- Sales: transactions of the group "Sales" with one unit, flats and villas, AED 100,000 or more and 15 square metres or more. Mortgages and gifts are not included.
- `area_dld` is the official DLD area. `area_name` is the everyday name where one community makes up most of it, matched from the projects in the contracts; an official area can hold more than one community.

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

The single contracts and sales behind the tables come from two paid Actors on Apify: `data_daemon/dubai-rent-contracts` and `data_daemon/dubai-property-transactions`. Past prices are not a valuation.
