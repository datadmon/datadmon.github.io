# Dubai flat rents 2012 to 2026, by area and bedrooms: open tables

What tenants in Dubai signed for, year by year: the middle yearly rent of studios and flats with one to five bedrooms in 134 official areas, new and renewed leases apart. Computed by Daemon Data from the **open data of the Dubai Land Department (DLD)**, the Ejari rent register as it stood on 15 December 2026. The files hold medians only. No single contract is in them, and no names.

Free to use, also commercially (licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Please name the source: "Daemon Data, from Dubai Land Department open data", with a link to https://datadmon.github.io/tools/dubai-rent-checker/#history

| File | Rows | What it is |
|---|---|---|
| `dubai-flat-rents-by-area-bedrooms-year.csv` | 10,057 | yearly rent by area, bedrooms, lease start year and kind of lease: contracts, median, lower and upper quarter, median per square metre; 15 contracts or more in every row, 4,683,344 contracts in all |
| `dubai-flat-rent-index-by-year.csv` | 15 | rent index for Dubai, 2012 = 100, for new leases and renewals, and the median new lease by number of bedrooms |

## What the years look like

- **Rents on new leases** rose 44% from 2012 to 2016, fell 40% to 2021, and had climbed back to the 2016 level by 2025. In 2026 they were 2% lower than in 2025.
- **Renewals move less and later**: 30% up to 2017, down 29% to 2021, up 39% since. In 2026 they still rose, by 5%.
- A new one-bedroom flat cost AED 63,500 a year in 2016, AED 37,000 in 2021 and AED 65,000 in 2026 (median of all Dubai).

## How the numbers are made

- Source: the official files "rent contracts" of data.dubai, 10,824,831 rows with 9,035,427 contract numbers. We used the unmodified copy that [AIgnifics keeps on GitHub](https://github.com/AIgnifics/aignifics-dxb-dld-datasets/releases) (release v2026-12-16, checksum compared), because data.dubai does not open from every country.
- Used: 4,704,897 contracts for one flat with a stated bedroom type, for about one year (355 to 372 days), AED 5,000 to 2,000,000 a year. Each contract number counts once. The year is the year the lease starts, not the year of registration.
- 2026 holds the leases registered up to 15 December. Before 2012 the register was still filling up, so the tables start there.
- Index: each year is compared with the year before, area by area and by number of bedrooms, where both years have 30 contracts or more. The changes are averaged with the number of contracts as weight and multiplied from 2012 on. The mix of areas and flat sizes therefore does not move it.
- **Block leases.** In old Deira one tenant often takes a whole building, and every flat gets the same low rent: in Al Muraqqabat 1,294 of the 1,940 new one-bedroom leases of 2024 are at exactly AED 15,000. `share_at_commonest_rent` shows this. The index leaves out areas and years where it is above 0.3; do the same when you compare rents (1,034 of the 10,057 rows).

## Columns

| Column | Meaning |
|---|---|
| `lease_start_year` | year in which the lease starts |
| `area`, `known_as` | official DLD area, and the everyday name where one community makes up most of it |
| `bedrooms` | `Studio`, `1 BR` to `5 BR` |
| `lease` | `new` or `renewed` |
| `contracts` | contracts behind the row |
| `median_yearly_rent_aed`, `lower_quarter_aed`, `upper_quarter_aed` | yearly rent in AED: the middle value, and the values a quarter from the bottom and from the top |
| `median_rent_per_sqm_aed` | yearly rent per square metre, where the size is stated and between 15 and 600 square metres |
| `share_at_commonest_rent` | share of the contracts that carry the most frequent rent; high values mean block leases |

The single contracts since January 2026, with registration date and daily updates, come from a paid Actor on Apify: `data_daemon/dubai-rent-contracts`. Past rents are not a valuation.
