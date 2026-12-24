# Dubai rents and property prices 2026: open tables

Medians by area and month, computed by Daemon Data from the **open data of the Dubai Land Department (DLD)**: the Ejari rent contracts and the sales register, read day by day during 2026 through the DLD's open-data gateway. The files hold medians only. No single contract or sale is in them, and no names.

Free to use, also commercially. Please name the source: "Daemon Data, from Dubai Land Department open data", with a link to https://datadmon.github.io/tools/dubai-rent-checker/

| File | Rows | What it is | Registered until |
|---|---|---|---|
| `dubai-rents-2026-by-area-size-month.csv` | 8,267 | yearly rent of flats: median, lower and upper quarter for each month, area, size band and kind of lease; 102 areas, 517,584 contracts, 15 or more in every row | 21 December 2026 |
| `dubai-rents-2026-index.csv` | 12 | rent index for flats, January 2026 = 100, new and renewed leases apart | 21 December 2026 |
| `dubai-sales-2026-by-area-month.csv` | 1,512 | flats and villas sold: median price and price per square metre for each month and area, off-plan and ready apart; 116 areas, 125,405 sales, 10 or more in every row | 22 December 2026 |

December is not complete in any file.

## What the year looks like

- **New leases of flats fell by about 13%** between January and December (index 100 to 87.4). Most of the fall came between March and June. A stricter comparison, the same building and the same size to 10 square metres, gives a fall of 16% between January/February and October to December.
- **Renewed leases hardly moved**: index 100 to 102.1.

## How the numbers are made

- Rents: contracts for one flat, for about one year (355 to 372 days), 15 to 600 square metres, AED 10,000 to 2,000,000 a year. The month is the month of registration in Ejari, not the start of the lease.
- Index: only area and size-band pairs with 10 contracts or more in every month are used (471,853 contracts). Each pair's median is compared with its own January median; the changes are averaged with the number of contracts as weight.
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
