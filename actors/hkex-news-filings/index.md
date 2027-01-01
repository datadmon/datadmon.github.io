---
title: "HKEX news API: announcements, dealings, CCASS | Daemon Data"
description: "Hong Kong filings as rows: announcements, director dealings, CCASS holdings by participant. Read live. 1,000 announcements cost $3."
url: https://datadmon.github.io/actors/hkex-news-filings/
updated: 2027-01-01
publisher: Daemon Data
---

# HKEX news API

Hong Kong filings as rows: announcements, director dealings, CCASS holdings by participant. Read live. 1,000 announcements cost $3.

Of 650 HKEX documents read from 8 to 24 December 2026, **only 27% were announcements and notices**; 38% were trading files of exchange traded funds. `headlineCategories` keeps them apart.

The newest 50 at each of 14 checks. 31 of our 31 checks from 17 November to 24 December 2026 returned rows.

| Headline category | ETF trading information | Announcements and Notices | Next Day Disclosure Returns | Circulars |
|---|---|---|---|---|
| Documents | 38% | 27% | 11% | 8% |

| Date | Code | Stock | Announcement | File |
|---|---|---|---|---|
| 22 Dec 2026 | 01717 | Ausnutria | Next Day Disclosure Return | PDF, 96 KB |
| 22 Dec 2026 | 03097 | F Gx Oil | 3097 News | XLSX, 8 KB |
| 22 Dec 2026 | 00821 | Vc Holdings | Next Day Disclosure Returns | PDF, 84 KB |
| 22 Dec 2026 | 00358 | Jiangxi Copper | Next Day Disclosure Return | PDF, 349 KB |
| 22 Dec 2026 | 03533 | Xa Gx Gold Cc | Summary Information | XLSX, 24 KB |
| 22 Dec 2026 | 02806 | Gx Cn Consume | Summary Information | XLSX, 23 KB |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/hkex-news-filings-preview.csv) · Display columns only.

1,000 announcements cost $3

[Open on Apify](https://apify.com/data_daemon/hkex-news-filings)

A full $5 Apify credit covers up to 1,666 announcements at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 16 Nov 2026

HKEXnews listed **3,283 entries for the trading week 9-13 Nov 2026** (687 on Friday the 13th, 302 of them in the category Announcements and Notices). The disclosure-of-interests search held **626 notices for the event days 9-13 Nov** (48 for 13 Nov when read on 16 Nov). CCASS listed 416 participants for Tencent (00700) on 13 Nov. A whole day of announcements came back complete (687 of 687) in 5 seconds; two stocks' top 50 CCASS holders (102 rows) in 48 seconds.

## What is in a row

| Field | Example from a real record |
|---|---|
| `reportType` | announcements |
| `id` | 12412800 |
| `stockCode` | 01897 |
| `stockName` | MILLIONHOPE IND |
| `stockCodes` | ["01897"] |
| `stockNames` | ["MILLIONHOPE IND"] |
| `title` | Announcement of Interim Results for the Six Months Ended 30 Septem... |
| `headlineCategory` | Announcements and Notices |
| `subcategories` | ["Interim Results", "Dividend or Distribution", "Closure of Books o... |
| `category` | Announcements and Notices - [Interim Results / Dividend or Distrib... |

### All 91 fields

`reportType`, `exchange`, `id`, `stockCode`, `stockName`, `stockCodes`, `stockNames`, `title`, `headlineCategory`, `subcategories`, `category`, `status`, `language`, `board`, `fileType`, `fileSize`, `fileSizeKb`, `documentUrl`, `dealingDisclosuresUrl`, `date`, `publishedAt`, `formSerial`, `form`, `noticeType`, `role`, `company`, `holderName`, `eventDate`, `filingDate`, `position`, `reasonCode`, `reasonText`, `transactionType`, `sharesInvolved`, `averagePrice`, `currency`, `sharesAfter`, `percentAfter`, `shortSharesAfter`, `shortPercentAfter`, `lendingPoolSharesAfter`, `lendingPoolPercentAfter`, `events`, `subject`, `detailUrl`, `classOfShares`, `issuedSharesInClass`, `awareDate`, `sharesBefore`, `percentBefore`, `shortSharesBefore`, `shortPercentBefore`, `lendingPoolSharesBefore`, `lendingPoolPercentBefore`, `sharesChange`, `percentChange`, `capacityCode`, `capacity`, `transactionCurrency`, `highestPrice`, `averageConsideration`, `tradeVenue`, `rowType`, `holdingDate`, `rank`, `participantId`, `participantName`, `shares`, `percentOfIssued`, `previousHoldingDate`, `previousShares`, `percentOfIssuedChange`, `issuedShares`, `sharesInCcass`, `percentInCcass`, `participantCount`, `intermediaryShares`, `intermediaryPercent`, `intermediaryCount`, `consentingInvestorShares`, `consentingInvestorPercent`, `consentingInvestorCount`, `nonConsentingInvestorShares`, `nonConsentingInvestorPercent`, `nonConsentingInvestorCount`, `participantsListed`, `previousSharesInCcass`, `sharesInCcassChange`, `sourceUrl`, `source`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/hkex-news-filings/api/openapi)

## Good to know

- **Rows, not pages.** The three sources are a search form, a set of paged tables and a form that posts back. This Actor returns them as JSON with ISO dates in Hong Kong time, numbers as numbers, stock codes with leading zeros and stable field names.
- **A feed that delivers each row once.** With `onlyNew` the Actor remembers what it delivered. Schedule it with `daysBack: 7`: a notice filed days after its event is still picked up, and nothing is delivered or charged twice.
- **Filter before you pay.** `stockCodes`, `headlineCategories` and `keywords` are applied before rows are saved. Exact category names are filtered at the source, so a year of one category is a small run.
- **A whole day, complete.** A busy day is read in one request and the row count is checked against the total HKEXnews reports (687 of 687 on 13 November 2026).

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~hkex-news-filings/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"reports": ["announcements"], "daysBack": 7, "maxItems": 50}'
```

### Claude Code

```
claude mcp add --transport http hkex-news-filings "https://mcp.apify.com/?tools=data_daemon/hkex-news-filings"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "hkex-news-filings": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/hkex-news-filings"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "hkex-news-filings": {
      "url": "https://mcp.apify.com/?tools=data_daemon/hkex-news-filings"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/hkex-news-filings`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/hkex-news-filings.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/hkex-news-filings.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/hkex-news-filings.json).

### All 16 input fields

| Field | What it does |
|---|---|
| `reports` | Which HKEX feeds to read, one or more; `reportType` on each row names the feed. `announcements` (default): every document in the HKEXnews title search, such as results and circulars, with category and link (687 on Friday 13 November 2026). `directorDealings`: notices of directors, chief executives and substantial shareholders (626 for that week). `ccassHoldings`: which broker or custodian holds how much of each stock in `stockCodes` on one day (416 participants for Tencent). |
| `stockCodes` | HKEX stock codes to keep, with or without leading zeros: `00700`, `700`, `5`, `09988`. The spellings other tools use (`0700.HK`, `HKEX:700`) and HKEXnews short names (`TENCENT`) work too. Empty = the whole market for announcements and dealings. **Required for `ccassHoldings`**, which is searched one stock at a time. With stock codes, announcements and dealings are read per company, so a year of history for a watchlist is a small run. |
| `headlineCategories` | Announcements only: keep these HKEX headline categories. Empty = everything, fund and structured-product notices included. Exact names are filtered by HKEXnews itself, so long periods stay fast: a main category such as `Announcements and Notices`, `Circulars`, `Monthly Returns`, or a subcategory such as `Final Results`, `Profit Warning`, `Inside Information`, `Share Buyback`. Any other text is matched as words in the category of each row. |
| `keywords` | Keep rows that contain one of these words (case-insensitive). Announcements: title, stock name and category (`placing`, `privatisation`, `profit warning`). Dealings: company, holder name and reason (`BlackRock`, `purchased`). CCASS: participant name or ID (`HSBC`, `C00019`). |
| `daysBack` | For announcements and dealings: how many days before today (Hong Kong time) to read, today included. `0` = today only, `7` (default) = today and the seven days before. Ignored when From date is set. Dealings are searched by the date of the event, and a notice can be filed some days after it: read at least 5 days back in a daily feed. |
| `fromDate` | First day (YYYY-MM-DD, Hong Kong time) for announcements and dealings. Use with To date for a backfill; the week of 9-13 November 2026 had 3,283 entries. |
| `toDate` | Last day (YYYY-MM-DD, Hong Kong time). Empty = today. |
| `language` | HKEXnews files the English and the Chinese version of a document as separate entries with their own ids. `en` (default) reads the English entries, `zh` the Chinese ones (titles and categories in Chinese), `both` reads both and marks each row with its `language`. |
| `includeDetails` | For `directorDealings`: open the notice page of every delivered row and add the stock code, the share class, the number of issued shares, the holding and percent before the event, the change, the capacity and the highest price. One more request per notice (about three seconds each), so it is off by default. Not needed for the stock code when `stockCodes` is set: those rows carry it already. |
| `holdingDate` | For `ccassHoldings`: the day whose holdings to read (YYYY-MM-DD). Empty = the latest day CCASS serves (the day before today). CCASS serves the past 12 months; for a Sunday or public holiday it answers with the day before, and the rows say which day they are. |
| `topParticipants` | For `ccassHoldings`: keep the largest N participants of each stock, by shares held. `0` = every participant (416 rows for Tencent on 13 November 2026). Each stock also returns one summary row with the totals. |
| `minPercent` | For `ccassHoldings`: keep participants that hold at least this percent of the issued shares, for example `1` or `0.5`. Empty or `0` = no minimum. |
| `compareDays` | For `ccassHoldings`: also read the holdings N days before the holding date and add `previousShares`, `sharesChange` and `percentOfIssuedChange` to every row (who added, who reduced). One more request per stock. `0` (default) = no comparison. |
| `maxItems` | Stop announcements and dealings after this many rows each, newest first. `0` = no limit. Each of these rows costs $0.003, so the default 50 rows cost $0.15. CCASS rows are limited by Participants per stock instead. |
| `onlyNew` | Remember what was delivered and return only rows that are new since the last run with the same state name. Rows already delivered are skipped and not charged again, so a scheduled run with Days back 7 never misses a late notice and never bills one twice. For CCASS a day's holdings of a stock are delivered once. |
| `stateName` | Name of the only-new memory. Use a different name for each independent feed (for example one per watchlist). Letters, digits, dash and underscore. |

## Price

Rows left out by your filters or by only-new mode are free.

| Announcements | List fees |
|---|---|
| 100 | $0.30 |
| 1,000 | $3 |
| 10,000 | $30 |
| 100,000 | $300 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Announcement or dealing row | $0.003 | One row saved to the dataset: a HKEXnews announcement or a disclosure-of-interests notice (director or substantial-shareholder dealing). Rows left out by filters, and rows already delivered in only-new mode, are never charged. |
| CCASS holding row | $0.001 | One row saved to the dataset by the ccassHoldings report: a CCASS participant's holding of a stock on a day, or the stock's summary row for that day. Rows already delivered in only-new mode are never charged. |

## When something else fits better

This does not give you: prices and turnover; document text; CCASS history older than 12 months.

- **HKEXnews and the disclosure-of-interests search.** The official pages: title search, notices by date or company, CCASS search by stock and day. Browser tables, one stock and one day at a time for CCASS; no rows to load into a database.
- **Market-data terminals and vendor feeds.** Filings next to prices, news and analytics. Annual contracts; far more than a filings feed needs.
- **Stock-information websites.** Announcement lists and top CCASS holders per stock. Pages for reading, not an API; no whole-market feed and no change history you control.

## Close by

- [Indian IPO tracker](https://datadmon.github.io/actors/india-ipo-tracker/)
- [NSE filings](https://datadmon.github.io/actors/nse-corporate-announcements/)
- [BSE filings](https://datadmon.github.io/actors/bse-corporate-announcements/)
- [Indian stocks](https://datadmon.github.io/actors/tickertape-stocks-scraper/)
