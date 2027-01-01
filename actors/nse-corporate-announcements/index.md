---
title: "NSE announcements API: filings, results, deals | Daemon Data"
description: "NSE filings as rows: announcements, corporate actions, results, shareholding, insider trades. Read live. 1,000 filing rows cost $5."
url: https://datadmon.github.io/actors/nse-corporate-announcements/
updated: 2027-01-01
publisher: Daemon Data
---

# NSE announcements API

NSE filings as rows: announcements, corporate actions, results, shareholding, insider trades. Read live. 1,000 filing rows cost $5.

[Check a watchlist](https://datadmon.github.io/actors/nse-corporate-announcements/#watchlist) · [API input](https://datadmon.github.io/actors/nse-corporate-announcements/#call)

The 700 NSE announcements read from 8 to 24 December 2026 came from **495 companies**. The middle PDF weighs 532 KB.

The newest 50 at each of 14 checks. 37 of our 37 checks from 11 November to 24 December 2026 returned rows.

| Category | General Updates | Updates | Trading Window | Analysts/Institutional Investor Meet/Con. Call Updates | Copy of Newspaper Publication |
|---|---|---|---|---|---|
| Announcements | 15% | 12% | 9% | 8% | 7% |

| Date | Symbol | Company | Category | PDF |
|---|---|---|---|---|
| 22 Dec 2026 | NEUEON | Neueon Corporation Limited | Agreements | 846.78 KB |
| 22 Dec 2026 | INDIGO | InterGlobe Aviation Limited | Action(s) taken or orders passed | 194.78 KB |
| 22 Dec 2026 | SHALPAINTS | Shalimar Paints Limited | Rumour Verification… | 229.43 KB |
| 22 Dec 2026 | MODIS | Modis Navnirman Limited | Trading Window | 297.15 KB |
| 22 Dec 2026 | STUDDS | Studds Accessories Limited | General Updates | 6.74 MB |
| 22 Dec 2026 | TALBROAUTO | Talbros Automotive Components… | Outcome of Board Meeting | 1.71 MB |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/nse-corporate-announcements-preview.csv) · Display columns only.

1,000 filing rows cost $5

[Open on Apify](https://apify.com/data_daemon/nse-corporate-announcements)

A full $5 Apify credit covers up to 1,000 filing rows at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

Price your NSE watchlist

## What would my NSE watchlist cost?

For **TCS, RELIANCE and INFY**, we counted **528 equity announcements** from 1 January through 25 December 2026. That export would cost **$2.64** at list price. Checking the count is free.

Checked 27 December 2026 against the [NSE list](https://www.nseindia.com/companies-listing/corporate-filings-announcements). Covers 2,507 symbols with announcements. December stops on the 25th. For 15 tickers that can match a different company, you can see historical counts but cannot copy an order. Check any symbol changes before ordering.

To check a list with no symbol warnings, [open the NSE Actor](https://apify.com/data_daemon/nse-corporate-announcements) and replace the whole JSON input. Set `reports` to `["announcements"]`, `segments` to `["equities"]` and `symbols` to your tickers. Keep `estimateOnly` on and `maxItems` at 0 for an uncapped count. An empty symbol list selects the whole market.

Read `ESTIMATE` before ordering. Only turn off `estimateOnly` after checking the dates, symbols, row count and maximum charge. See the whole market by month.

## Quarterly results from the original XBRL

Keep the reporting basis when you join filings. On 14 December 2026, IL&FSENGG filed two results for the quarter ending 30 September. Both show ₹399,700,000 in revenue, but the profit figures differ. Open either source to check the numbers.

| Basis and filing | Net profit (₹) | Basic EPS (₹) |
|---|---|---|
| [Consolidated](https://nsearchives.nseindia.in/corporate/xbrl/INTEGRATED_FILING_INDAS_1765246_14122026031156_WEB.xml) | -72,685,000 | -0.55 |
| [Standalone](https://nsearchives.nseindia.in/corporate/xbrl/INTEGRATED_FILING_INDAS_1765244_14122026031048_WEB.xml) | -72,897,000 | -0.56 |

Amounts are in rupees. Use `symbol`, `periodEnd` and `basis` to compare results. Keep `id` to distinguish revisions.

[Try the SQLite example offline](https://github.com/datadmon/apify-data-actors-examples/tree/main/examples/nse-filings) with four real rows. Check an estimate or import files again while keeping distinct versions. No token needed.

[Open the NSE Actor](https://apify.com/data_daemon/nse-corporate-announcements) to count recent filings for free. Dates refer to filing dates. With `estimateOnly` off, ten results cost at most $0.05 at list price.

**Use this input only on NSE.** Pasting it into BSE can buy announcements instead of counting financial results.

```
{
  "reports": [
    "financialResults"
  ],
  "daysBack": 5,
  "maxItems": 10,
  "estimateOnly": true
}
```

For updates, set `onlyNew` to true from the first delivery and keep the same `stateName` and filters. If you hit the ten-row limit, finish the window before moving on.

## How much would a historical export cost?

We counted **181,786 distinct equity announcements** on the [NSE list](https://www.nseindia.com/companies-listing/corporate-filings-announcements) from 1 January through 25 December 2026. This snapshot, checked on 26 December, excludes the final six days of 2026. It covers announcements only.

At the displayed rates, allow **$772.60 on Scale** or $636.26 on Business for that count, rounded up to the cent. Subscription fees are separate. Check your remaining [monthly allowance](https://apify.com/pricing) before ordering. Splitting dates does not reset it.

Count your dates with `estimateOnly` first. It saves no rows and costs nothing. Use the row count and your plan price in the `ESTIMATE` record. Round the fee up to a cent when setting a limit. The exchange can revise its list.

**This free count works only on NSE.** BSE has no free estimate mode. A `maxItems` value of 0 there can start a paid export with no row limit.

```
{
  "reports": [
    "announcements"
  ],
  "segments": [
    "equities"
  ],
  "fromDate": "2026-01-01",
  "toDate": "2026-12-25",
  "maxItems": 0,
  "estimateOnly": true
}
```

Prefer smaller downloads? The [Python date range client](https://github.com/datadmon/apify-data-actors-examples/tree/main/examples/nse-filings#order-a-date-range-with-a-total-limit) checks the total limit before buying and resumes interrupted downloads. You can preview the dates offline. For this sample, 14 separate limits rounded up to cents add up to $772.66 on Scale or $636.32 on Business. Only the `buy` command starts paid runs.

### See 14 shorter windows and their spending limits

These are separate estimates for each window at list price. May and August each exceeded 20,000 rows, so we split them in two. Check the dates you need again before ordering.

| Dates in 2026 | Rows | Limit at list price |
|---|---|---|
| 1–31 Jan | 12,731 | $63.66 |
| 1–28 Feb | 16,398 | $81.99 |
| 1–31 Mar | 11,065 | $55.33 |
| 1–30 Apr | 12,545 | $62.73 |
| 1–15 May | 8,647 | $43.24 |
| 16–31 May | 12,114 | $60.57 |
| 1–30 Jun | 14,595 | $72.98 |
| 1–31 Jul | 16,985 | $84.93 |
| 1–15 Aug | 13,587 | $67.94 |
| 16–31 Aug | 7,472 | $37.36 |
| 1–30 Sep | 17,172 | $85.86 |
| 1–31 Oct | 14,059 | $70.30 |
| 1–30 Nov | 15,706 | $78.53 |
| 1–25 Dec | 8,710 | $43.55 |

## What is in a row

| Field | Example from a real record |
|---|---|
| `reportType` | announcements |
| `id` | 106854171 |
| `segment` | equities |
| `symbol` | SUNDROP |
| `company` | Sundrop Brands Limited |
| `isin` | INE209A01019 |
| `category` | Analysts/Institutional Investor Meet/Con. Call Updates |
| `summary` | Sundrop Brands Limited has informed the Exchange about Transcript ... |
| `attachmentUrl` | https://nsearchives.nseindia.com/corporate/Kavita_Sundrop_10112026... |
| `attachmentSize` | 716.18 KB |

### All 206 fields

`reportType`, `exchange`, `id`, `segment`, `symbol`, `company`, `isin`, `category`, `summary`, `detailedSummary`, `attachmentUrl`, `attachmentSize`, `attachmentSizeKb`, `hasXbrl`, `audioSummaryUrl`, `date`, `broadcastAt`, `disseminatedAt`, `companyUrl`, `source`, `scrapedAt`, `industry`, `series`, `purpose`, `actionType`, `ratio`, `rightsPremium`, `faceValue`, `exDate`, `recordDate`, `daysToExDate`, `amountPerShare`, `faceValueFrom`, `faceValueTo`, `meetingDate`, `description`, `ixbrlUrl`, `daysToMeeting`, `eventDate`, `daysToEvent`, `dealType`, `clientName`, `side`, `quantity`, `price`, `valueInr`, `filingId`, `agency`, `rating`, `ratingAction`, `outlook`, `ratingDate`, `earlierAgency`, `earlierRating`, `earlierOutlook`, `earlierRatingAction`, `earlierRatingDate`, `ratingChanged`, `verificationStatus`, `xbrlUrl`, `asOnDate`, `promoterPercent`, `publicPercent`, `employeeTrustPercent`, `revised`, `submissionDate`, `xbrlSize`, `changeType`, `stage`, `draftProspectusDate`, `draftProspectusStatus`, `draftProspectusUrl`, `draftProspectusSize`, `latestDocumentDate`, `finalProspectusDate`, `finalProspectusUrl`, `advertisementDate`, `advertisementUrl`, `redHerringProspectusDate`, `redHerringProspectusUrl`, `bookClosureStart`, `bookClosureEnd`, `noDeliveryStart`, `noDeliveryEnd`, `remarks`, `issueOpenDate`, `issueCloseDate`, `line`, `regulation`, `personName`, `personCategory`, `personId`, `securityType`, `transactionType`, `mode`, `averagePriceInr`, `holdingBefore`, `holdingBeforePercent`, `holdingAfter`, `holdingAfterPercent`, `tradeFromDate`, `tradeToDate`, `intimationDate`, `tradeExchange`, `revisesFilingId`, `revisionRemark`, `acquirerName`, `acquirerIsPromoter`, `sharesAcquired`, `sharesSold`, `sharesAfter`, `percentAcquired`, `percentSold`, `percentAfter`, `percentAcquiredDiluted`, `percentSoldDiluted`, `percentAfterDiluted`, `transactionFromDate`, `transactionToDate`, `bseScripCode`, `basis`, `audited`, `periodType`, `quarter`, `periodStart`, `periodEnd`, `financialYearStart`, `financialYearEnd`, `companyType`, `businessSegment`, `currency`, `reportedIn`, `revenue`, `otherIncome`, `totalIncome`, `totalExpenses`, `employeeCost`, `financeCost`, `depreciation`, `profitBeforeTax`, `taxExpense`, `netProfit`, `netProfitToOwners`, `netProfitMarginPercent`, `epsBasic`, `epsDiluted`, `paidUpEquityCapital`, `yearToDateStart`, `yearToDateRevenue`, `yearToDateNetProfit`, `yearToDateEpsBasic`, `cashFromOperations`, `cashFromInvesting`, `cashFromFinancing`, `balanceSheetDate`, `totalAssets`, `totalEquity`, `totalLiabilities`, `borrowings`, `cashAndEquivalents`, `boardMeetingDate`, `periodFigures`, `yearToDateFigures`, `balanceSheetFigures`, `taxonomy`, `filedAt`, `deposits`, `rowType`, `quarterEnd`, `namedHolders`, `totalShareholders`, `totalShares`, `promoterPledgedShares`, `promoterPledgedPercentOfHolding`, `mutualFundsPercent`, `insurancePercent`, `domesticInstitutionsPercent`, `foreignPortfolioInvestorsPercent`, `foreignInstitutionsPercent`, `governmentPercent`, `retailPercent`, `retailShareholders`, `largeIndividualsPercent`, `nonResidentIndiansPercent`, `bodiesCorporatePercent`, `nonInstitutionsPercent`, `categories`, `format`, `holderName`, `holderGroup`, `holderCategory`, `holderSubCategory`, `categoryCode`, `shares`, `percent`, `votingRightsPercent`, `dilutedPercent`, `pledgedShares`, `pledgedPercentOfHolding`, `encumberedShares`, `encumberedPercentOfHolding`, `lockedInShares`, `lockedInPercentOfHolding`, `dematShares`, `shareholdersInLine`, `listedWithoutShares`

[OpenAPI definition](https://apify.com/data_daemon/nse-corporate-announcements/api/openapi)

## Good to know

- **Rows, not pages.** NSE shows filings in browser tables and offers no free developer API for them. This Actor returns the same public data as clean JSON with ISO dates in India time, numbers as numbers and stable field names.
- **A feed that delivers each filing once.** With `onlyNew` the Actor remembers what it delivered. Schedule it with `daysBack: 2`: a filing broadcast late at night is still picked up next morning, and nothing is delivered or charged twice.
- **Filter before you pay.** `symbols`, `categories` and `keywords` are applied before rows are saved, so a watchlist or a "dividends only" feed costs cents.
- **One call for the whole filing desk.** Announcements, ex-dates, board meetings, deals, ratings, shareholding and offer documents share one input and one output format; no separate scraper per NSE page.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~nse-corporate-announcements/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"reports": ["announcements"], "daysBack": 2, "maxItems": 50}'
```

### Claude Code

```
claude mcp add --transport http nse-corporate-announcements "https://mcp.apify.com/?tools=data_daemon/nse-corporate-announcements"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "nse-corporate-announcements": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/nse-corporate-announcements"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "nse-corporate-announcements": {
      "url": "https://mcp.apify.com/?tools=data_daemon/nse-corporate-announcements"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/nse-corporate-announcements`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/nse-corporate-announcements.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/nse-corporate-announcements.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/nse-corporate-announcements.json).

### All 14 input fields

| Field | What it does |
|---|---|
| `reports` | Which NSE feeds to read, one or more. `announcements` (default) gives 900-1,500 rows on a weekday. `corporateActions` goes by ex-date. `deals`: bulk, block and short selling. `offerDocuments`: IPO papers. `insiderTrading`: from May 2026. `financialResults`: figures of each results filing, from the quarter to March 2025. `shareholders`: a summary row per company and a row per named holder. Every row costs the same; `reportType` names its feed. The README describes each report. |
| `symbols` | Companies to keep. NSE symbols (`RELIANCE`, `TCS`, `HDFCBANK`), ISINs (`INE002A01018`) and full company names (`Infosys`, `State Bank of India`) all work, and so do the spellings other tools use (`RELIANCE.NS`, `NSE:TCS`, `INFY-EQ`). Empty = the whole market. An entry that is not listed on NSE is named in the run's status message. With up to 25 symbols the announcements are read per company, so a year of history for a watchlist is a small run. |
| `categories` | Keep rows whose category contains one of these words, upper or lower case. Announcements: NSE's subject, such as `Dividend`, `Outcome of Board Meeting`, `Press Release`, `Acquisition`. Corporate actions, board meetings, event calendar: the purpose. Insider trading: `Buy`, `Sell`, `Pledge`, `Promoter`. Financial results: `Consolidated`, `Audited`, `bank`. Shareholders: `summary`, `holder`, `promoter`, `public`. The README lists more words per report. |
| `keywords` | Keep rows whose company name, category or summary text contains one of these words (case-insensitive), for example `order`, `preferential`, `QIP`, `demerger`. For shareholders it also matches the holder's name (for example `Life Insurance Corporation`). |
| `daysBack` | For announcements, deals, credit ratings, shareholding patterns, insider trading, takeover disclosures, financial results and shareholders: how many days before today (India time) to read, today included. `0` = today only, `2` (default) = today and the two days before. Ignored when From date is set. |
| `daysAhead` | For corporate actions (ex-dates), board meetings and the event calendar: how many days after today to read, soonest first. Ignored when To date is set. |
| `fromDate` | First day (YYYY-MM-DD, India time) for every selected report. Use with To date for a backfill; a month of whole-market announcements is about 12,000-20,000 rows. |
| `toDate` | Last day (YYYY-MM-DD, India time). Empty = today for filings, today + Days ahead for calendars. |
| `segments` | NSE segments, one or more. `equities` (default) is the main board, `sme` is NSE Emerge. `debt`, `mf` (mutual funds and ETFs) and `invitsreits` apply to announcements only. The event calendar, deals and credit ratings cover the whole market and ignore this field. A filing that NSE lists under both equities and sme is one row. |
| `dealTypes` | For the `deals` report: bulk deals (client, buy or sell, quantity, price), block deals, and daily short-selling quantities. Default: all three. |
| `maxItems` | Stop each report after this many rows (newest first for filings, soonest first for calendars). The limit applies to each selected report separately, so 6 reports with the default 50 return up to 300 rows. `0` = no limit. Each row costs $0.005, so the default 50 rows of one report cost $0.25. With `0` on a long backfill, set a maximum cost per run in the run options: without one a run stops only when it has every row or when your Apify account reaches its monthly usage limit. |
| `onlyNew` | Remember what was delivered and return only rows that are new since the last run with the same state name. Rows already delivered are skipped and not charged again, so a scheduled run with Days back 2 never misses a late filing and never bills one twice. An offer document whose stage changes (draft to red herring to final) is delivered again with `changeType: "updated"`. |
| `stateName` | Name of the only-new memory. Use a different name for each independent feed (for example one per watchlist). Letters, digits, dash and underscore. |
| `estimateOnly` | Count the rows this input would deliver with no row limit and price them at your plan, without delivering or charging anything. The count and a ready input are in the run's status message, the ESTIMATE record and the Daily feed and next steps tab. List reports are counted exactly with your filters; financial results, insider trading and shareholders are counted in filings (no file is read) and turned into rows with measured ratios. |

## Price

Rows left out by your filters or by only-new mode are free.

| Filing rows | List fees |
|---|---|
| 100 | $0.50 |
| 1,000 | $5 |
| 10,000 | $50 |
| 100,000 | $500 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Filing row | $0.005 | One row saved to the dataset: an NSE announcement, corporate action, board meeting, calendar event, deal, credit rating, shareholding pattern or offer document. Rows left out by filters, and rows already delivered in only-new mode, are never charged. |

## Ready-made examples

- [NSE corporate announcements, up to 200 recent filings](https://apify.com/data_daemon/nse-corporate-announcements/examples/nse-corporate-announcements-api-latest-filings-json)
- [NSE bulk and block deals over 8 calendar dates](https://apify.com/data_daemon/nse-corporate-announcements/examples/nse-bulk-deals-block-deals-api-last-7-days-json)
- [NSE insider trading disclosures over 8 calendar dates](https://apify.com/data_daemon/nse-corporate-announcements/examples/nse-insider-trading-api-promoter-buys-sells-last-7-days-json)
- [NSE quarterly results, up to 100 recent filings in JSON](https://apify.com/data_daemon/nse-corporate-announcements/examples/nse-quarterly-results-api-latest-financial-results-json)
- [NSE open-market purchases by insiders over 15 dates](https://apify.com/data_daemon/nse-corporate-announcements/examples/nse-promoter-buying-open-market-purchases-last-14-days-json)
- [NSE orders and contracts announced over 8 calendar dates](https://apify.com/data_daemon/nse-corporate-announcements/examples/nse-order-wins-announcements-last-7-days-json)
- [NSE shareholding filings for five companies over 93 dates](https://apify.com/data_daemon/nse-corporate-announcements/examples/nse-shareholding-pattern-api-fii-mutual-fund-holdings-json)

## When something else fits better

This does not give you: prices or a push stream (it is a polled feed); BSE-only filings.

- **NSE website (corporate filings pages).** Official tables of announcements, actions, board meetings and deals. Browser tables and per-page CSV downloads; no feed of only-new filings.
- **NSE Data & Analytics licensed feeds.** Official licensed market-data products. Commercial licence and contract.
- **Broker and market-data APIs.** Prices, holdings and some corporate actions. Filings text, PDF links, bulk deals and ratings are usually missing.

## Close by

- [Indian IPO tracker](https://datadmon.github.io/actors/india-ipo-tracker/)
- [BSE filings](https://datadmon.github.io/actors/bse-corporate-announcements/)
- [HKEX filings](https://datadmon.github.io/actors/hkex-news-filings/)
- [Indian stocks](https://datadmon.github.io/actors/tickertape-stocks-scraper/)
