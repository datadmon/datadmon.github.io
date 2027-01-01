---
title: "BSE announcements API: filings, actions, deals | Daemon Data"
description: "BSE filings as rows: announcements with PDF link, corporate actions, result dates, bulk deals. Read live. 1,000 filing rows cost $3."
url: https://datadmon.github.io/actors/bse-corporate-announcements/
updated: 2027-01-01
publisher: Daemon Data
---

# BSE announcements API

BSE filings as rows: announcements with PDF link, corporate actions, result dates, bulk deals. Read live. 1,000 filing rows cost $3.

The 700 BSE announcements read from 8 to 24 December 2026 came from **522 companies**. 9% closed a trading window and 7% called a postal ballot.

The newest 50 at each of 14 checks. 37 of our 37 checks from 11 November to 24 December 2026 returned rows.

| Subcategory | General | Closure of Trading Window | Postal Ballot | Analyst / Investor Meet | Newspaper Publication |
|---|---|---|---|---|---|
| Announcements | 26% | 9% | 7% | 7% | 6% |

| Date | Scrip | Company | Filing | PDF |
|---|---|---|---|---|
| 22 Dec 2026 | 540647 | Ganges Securities Ltd | Newspaper Publication | 860.76 KB |
| 22 Dec 2026 | 534733 | Aerpace Industries Ltd | General | 2.14 MB |
| 22 Dec 2026 | 532660 | Vivimed Labs Ltd | Board Meeting | 545.96 KB |
| 22 Dec 2026 | 539448 | InterGlobe Aviation Ltd | General | 194.78 KB |
| 22 Dec 2026 | 523752 | Trans India House Impex Ltd | Closure of Trading Window | 524.91 KB |
| 22 Dec 2026 | 540492 | Starlineps Enterprises Ltd | Closure of Trading Window | 368.58 KB |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/bse-corporate-announcements-preview.csv) · Display columns only.

1,000 filing rows cost $3

[Open on Apify](https://apify.com/data_daemon/bse-corporate-announcements)

A full $5 Apify credit covers up to 1,666 filing rows at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 10 Nov 2026

BSE carried **13,616 equity announcements for 2-9 Nov 2026** (1,733 to 3,114 on each trading day of 2-6 Nov) and 26,652 for October; one run returned all 3,114 announcements of 5 Nov in 80 seconds. The same day it listed 2,456 corporate actions with a 2026 ex-date, 1,745 forthcoming result dates and 318 bulk and block deals for 2-10 Nov. A `{}` run returns the 50 newest announcements in about 3 seconds.

## What is in a row

| Field | Example from a real record |
|---|---|
| `reportType` | announcements |
| `exchange` | BSE |
| `id` | 72b7099e-aceb-4bdf-a0e9-7ebd882429c7 |
| `segment` | equities |
| `scripCode` | 544336 |
| `symbol` | QUADFUTURE |
| `company` | Quadrant Future Tek Ltd |
| `isin` | INE0LRY01011 |
| `group` | B |
| `category` | Board Meeting |

### All 53 fields

`reportType`, `exchange`, `id`, `segment`, `scripCode`, `symbol`, `company`, `isin`, `group`, `category`, `subcategory`, `subject`, `summary`, `attachmentUrl`, `attachmentSize`, `attachmentSizeKb`, `isCritical`, `date`, `broadcastAt`, `submittedAt`, `disseminatedAt`, `companyUrl`, `changeType`, `source`, `scrapedAt`, `detailedSummary`, `audioVideoUrl`, `industry`, `meetingDate`, `purpose`, `daysToMeeting`, `dealType`, `clientName`, `side`, `quantity`, `price`, `valueInr`, `actionType`, `amountPerShare`, `exDate`, `recordDate`, `noDeliveryStart`, `noDeliveryEnd`, `daysToExDate`, `eventDate`, `daysToEvent`, `ratio`, `faceValueFrom`, `faceValueTo`, `bookClosureStart`, `bookClosureEnd`, `paymentDate`, `remarks`

[OpenAPI definition](https://apify.com/data_daemon/bse-corporate-announcements/api/openapi)

## Good to know

- **Rows, not pages.** BSE shows filings in browser tables, 50 to a page, and the whole market only one day at a time.
- **Symbol and ISIN on the row.** BSE's filing tables identify a company by scrip code.
- **A feed that delivers each filing once.** With `onlyNew` the Actor remembers what it delivered. Schedule it with `daysBack: 2`: a filing broadcast late at night is still picked up next morning, and nothing is delivered or charged twice.
- **Filter before you pay.** `symbols`, `categories` and `keywords` are applied before rows are saved, so a watchlist or a "dividends only" feed costs cents.

## Call it from your code or agent

**BSE has no free estimate mode.** An NSE quote pasted here can start a paid export. Choose a BSE report and a positive `maxItems` limit per report. Zero removes the row limit. Check the total charge limit before starting.

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~bse-corporate-announcements/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"reports": ["announcements"], "daysBack": 2, "maxItems": 50}'
```

### Claude Code

```
claude mcp add --transport http bse-corporate-announcements "https://mcp.apify.com/?tools=data_daemon/bse-corporate-announcements"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "bse-corporate-announcements": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/bse-corporate-announcements"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "bse-corporate-announcements": {
      "url": "https://mcp.apify.com/?tools=data_daemon/bse-corporate-announcements"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/bse-corporate-announcements`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/bse-corporate-announcements.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/bse-corporate-announcements.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/bse-corporate-announcements.json).

### All 13 input fields

| Field | What it does |
|---|---|
| `reports` | Which BSE filing feeds to read. Each row carries its `reportType`. `announcements` (default): every corporate announcement with category, subcategory, subject, summary text and PDF link (1,700-3,100 on a weekday in results season). `corporateActions`: dividends, bonus, splits, rights and buybacks by ex-date. `boardMeetings`: meeting date and purpose. `resultsCalendar`: forthcoming financial-result dates. `deals`: bulk and block deals with client, side, quantity and price. |
| `symbols` | Companies to keep: BSE scrip codes (`500325`), BSE symbols (`RELIANCE`, `TCS`, `HDFCBANK`) or ISINs (`INE002A01018`), mixed freely. Spellings from other tools are understood (`RELIANCE.BO`, `BSE:TCS`), and an entry that is not on BSE is named in the status message. Empty = the whole market. With up to 25 companies the announcements and corporate actions are read per company, so a year of history for a watchlist is a small run. |
| `categories` | Keep rows whose category contains one of these words (case-insensitive). For announcements this matches BSE's category and subcategory, for example `Result`, `Board Meeting`, `Corp. Action`, `Dividend`, `Credit Rating`, `Press Release`, `Investor Presentation`, `Acquisition`, `Award of Order`, `Insider Trading`, `AGM`. For corporate actions and board meetings it is the purpose (`Dividend`, `Bonus`, `Split`, `Quarterly Results`, `Preferential Issue`). |
| `keywords` | Keep rows whose company name, symbol, scrip code, category, subject or summary text contains one of these words (case-insensitive), for example `order`, `preferential`, `QIP`, `demerger`. |
| `daysBack` | For announcements and deals: how many days before today (India time) to read, today included. `0` = today only, `2` (default) = today and the two days before. Ignored when From date is set. |
| `daysAhead` | For corporate actions (ex-dates), board meetings and the results calendar: how many days after today to read, soonest first. Ignored when To date is set. |
| `fromDate` | First day (YYYY-MM-DD, India time) for every selected report. Use with To date for a backfill. BSE serves whole-market announcements one day at a time, 50 per request: a day of 3,114 rows took 80 seconds (checked 10 Nov 2026), so allow about half a minute per 1,000 rows. |
| `toDate` | Last day (YYYY-MM-DD, India time). Empty = today for announcements and deals, today + Days ahead for calendars. |
| `segments` | For the `announcements` report. `equities` (default) covers listed companies, including the BSE SME platform (those rows carry `group` M or MT) and InvITs/REITs. `debt` is filings by issuers of listed debt, `mf` is mutual funds and ETFs; both are large daily lists. |
| `dealTypes` | For the `deals` report: bulk deals and block deals (client, buy or sell, quantity, price). Default: both. |
| `maxItems` | Stop each report after this many rows (newest first for announcements and deals, soonest first for calendars). `0` = no limit. Each row costs $0.003, so the default 50 rows cost $0.15. |
| `onlyNew` | Remember what was delivered and return only rows that are new since the last run with the same state name. Rows already delivered are skipped and not charged again, so a scheduled run with Days back 2 never misses a late filing and never bills one twice. |
| `stateName` | Name of the only-new memory. Use a different name for each independent feed (for example one per watchlist). Letters, digits, dash and underscore. |

## Price

Rows left out by your filters or by only-new mode are free.

| Filing rows | List fees |
|---|---|
| 100 | $0.30 |
| 1,000 | $3 |
| 10,000 | $30 |
| 100,000 | $300 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Filing row | $0.003 | One row saved to the dataset: a BSE announcement, corporate action, board meeting, result date or bulk/block deal. Rows left out by filters, and rows already delivered in only-new mode, are never charged. |

## When something else fits better

This does not give you: credit ratings, shareholding or insider trading (the NSE Actor has them).

- **BSE website (corporate announcements pages).** Official tables of announcements, actions, board meetings and deals. Browser tables, 50 rows a page, the whole market one day at a time; no feed of only-new filings.
- **BSE licensed data products.** Official licensed market-data products. Commercial licence and contract.
- **Broker and market-data APIs.** Prices, holdings and some corporate actions. Filing text, PDF links and bulk deals are usually missing.

## Close by

- [Indian IPO tracker](https://datadmon.github.io/actors/india-ipo-tracker/)
- [NSE filings](https://datadmon.github.io/actors/nse-corporate-announcements/)
- [HKEX filings](https://datadmon.github.io/actors/hkex-news-filings/)
- [Indian stocks](https://datadmon.github.io/actors/tickertape-stocks-scraper/)
