---
title: "India IPO GMP and subscription data as JSON | Daemon Data"
description: "What grey market premium and QIB, NII and retail subscription mean for Indian IPOs, how often they change, and how to get them. 1,000 report rows cost $5."
url: https://datadmon.github.io/guides/india-ipo-gmp-subscription-data-json/
updated: 2026-12-24
publisher: Daemon Data
---

# India IPO GMP and subscription data as JSON: what the numbers mean and how to get them

Written 21 October 2026. Every number carries the date it was measured.

The **grey market premium (GMP)** is what dealers pay above the issue price before an Indian IPO lists. It is unofficial. For the 294 IPOs listed from 2 January to 28 October 2026 it missed the real opening gain by **8.6 percentage points** on average.

**For regulated firms:** on 16 December 2026 SEBI advised stock exchanges, registered intermediaries and other regulated entities not to publish GMP and not to associate with websites or third parties that provide it, including through links and feeds ([advisory](https://www.sebi.gov.in/legal/advisory-guidance/dec-2026/advisory-on-publication-and-dissemination-of-information-relating-to-grey-market-premium_106308.html)).

| IPO | Market | Status | Opens | Issue price | GMP |
|---|---|---|---|---|---|
| Conceptia Technologies | SME | Upcoming | 28 Dec 2026 | ₹81 | +24.7% |
| Transline Technologies | Mainboard | Upcoming | 28 Dec 2026 | ₹265 | +6.8% |
| Supreet Chemicals | Mainboard | Open | 22 Dec 2026 | ₹142 | +9.2% |
| Krishna Buildspace | Mainboard | Open | 22 Dec 2026 | ₹136 | +5.2% |
| Sagar Defence Engineering | Mainboard | Open | 22 Dec 2026 | ₹98 | +1.3% |
| Ecofuel Systems India | SME | Open | 21 Dec 2026 | ₹108 | +21.3% |

Six real rows, read on 22 December 2026.

See it for yourself in the free [IPO premium explorer](https://datadmon.github.io/tools/ipo-gmp-vs-listing-gain/), a snapshot of 6 November 2026 that you can filter and download.

## What the figures mean

- **GMP** is the premium in rupees and as a percentage of the issue price. A GMP of ₹60 on a ₹300 issue means dealers expect a listing near ₹360. It measures mood; it is not a forecast from the exchange.
- **Subscription** is how many times the shares on offer were bid for. BSE and NSE publish it by group: institutions (QIB), small and big non-institutional investors (NII), retail, employees, shareholders, and the total.
- **Calendar** has the open, close, allotment, refund and listing dates.
- **Listing performance** sets the issue price against the open and close of the first day, and against the last GMP.
- **IPO list** has issue size, fresh and offer-for-sale parts, lead manager, ISIN and exchange codes. A full page per IPO is optional: reservation, anchor investors, financials, valuation.

## How accurate is GMP?

Of the 294 IPOs, 69% opened within 10 points of their last GMP. The average miss was 7.0 points on the mainboard and 9.6 for SME issues. No IPO with a GMP above 25% opened below its issue price. [Method and bands](https://dev.to/daemondata/how-accurate-is-ipo-gmp-we-checked-all-294-indian-ipos-listed-in-2026-4bdg).

## Get the reports

```bash
curl -X POST "https://api.apify.com/v2/acts/data_daemon~india-ipo-tracker/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"reports": ["gmp", "subscription"], "category": "all"}'
```

Every row carries the same `slug`, such as `paras-healthcare-ipo`, so the reports join without matching names. Subscription and listing rows also have the ISIN and exchange symbols. A run takes less than 30 seconds.

## How much, how often, what it costs

1,000 report rows cost $5. IPO detail pages cost $15 per 1,000. Sizes as measured on 18 October 2026:

| What you take | Rows | Costs |
|---|---|---|
| Live GMP and calendar | about 80 | $0.40 |
| The year so far, with subscription and open IPOs | about 680 | $3.40 |
| GMP every 30 minutes for one trading day | about 700 | $3.50 |

GMP moves most during bidding hours, 9:00 to 15:30 IST. The calendar changes daily.

## Questions and answers

### Is there an official API for GMP?

No. Exchanges do not publish grey-market data. Some broker APIs, Upstox’s for example, give the calendar and some subscription figures.

### Where does the subscription data come from?

From the bids BSE and NSE publish while an issue is open, as compiled by the IPO report site the tool reads.

### Does it cover SME IPOs?

Yes, on both exchanges. Use `category` for mainboard or SME alone.

### Is this investment advice?

No. GMP is unofficial, and the data is for information and research.

## Get these rows

- [Indian IPO tracker 1,000 report rows cost $5](https://datadmon.github.io/actors/india-ipo-tracker/)
