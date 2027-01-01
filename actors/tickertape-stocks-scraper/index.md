---
title: "Tickertape API: NSE and BSE stock fundamentals | Daemon Data"
description: "Indian stock profiles: ten years of financials, ratios, shareholding, peers. Read live at each run. 1,000 full profiles cost $20."
url: https://datadmon.github.io/actors/tickertape-stocks-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# Tickertape API

Indian stock profiles: ten years of financials, ratios, shareholding, peers. Read live at each run. 1,000 full profiles cost $20.

The P/E ratio follows the price later: over 14 checks of three large stocks from 8 to 24 December 2026 the price changed 33 times and **the P/E 21 times**.

Reliance, TCS and HDFC Bank; weekends included. For an intraday P/E, divide the price by `eps` yourself. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Ticker | Company | Sector | Price | P/E | Yield |
|---|---|---|---|---|---|
| TCS | Tata Consultancy Services Ltd | IT Services & Consulting | ₹2,505.5 | 17.6 | 4.4% |
| RELIANCE | Reliance Industries Limited | Oil & Gas - Refining &… | ₹1,227.7 | 20.4 | 0.5% |
| HDFCBANK | HDFC Bank Limited | Private Banks | ₹863.3 | 16.7 | 1.8% |

Three real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/tickertape-stocks-scraper-preview.csv) · Display columns only.

1,000 full profiles cost $20

[Open on Apify](https://apify.com/data_daemon/tickertape-stocks-scraper)

A full $5 Apify credit covers up to 250 full profiles at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 18 Oct 2026

Tickertape listed **77 indices**; a NIFTY 500 constituent run returns 500 rows for $1, and a full profile carries 10 years of statements plus the shareholding history. On 21 Oct 2026 five full profiles (Reliance, TCS, Infosys, HDFC Bank, ICICI Bank) took 17 seconds.

## What is in a row

| Field | Example from a real record |
|---|---|
| `ticker` | RELIANCE |
| `name` | Reliance Industries Ltd |
| `sector` | Oil & Gas - Refining & Marketing |
| `industry` | Oil & Gas Refining & Marketing |
| `isin` | INE002A01018 |
| `lastPrice` | 1211.2 |
| `quote` | {"price": 1211.2, "change": -3.8, "changePercent": -0.31, "volume":... |
| `marketCapCr` | 1639061.09 |
| `pe` | 20.29 |
| `pb` | 1.51 |

### All 77 fields

`sid`, `ticker`, `name`, `exchange`, `isin`, `sector`, `industry`, `gic`, `tags`, `description`, `url`, `lastPrice`, `quote`, `marketCapCr`, `marketCapLabel`, `marketCapRank`, `pe`, `ttmPe`, `pb`, `eps`, `bookValuePerShare`, `dividendYield`, `roe`, `beta`, `risk`, `week52High`, `week52Low`, `change4wPct`, `change52wPct`, `avgVolume3m`, `shareholdersCount`, `industryPe`, `industryPb`, `industryDividendYield`, `ratiosRaw`, `keyRatios`, `scorecard`, `analystForecast`, `shareholding`, `shareholdingInsights`, `financialSummary`, `incomeStatementAnnual`, `incomeStatementQuarterly`, `balanceSheetAnnual`, `cashFlowAnnual`, `dividends`, `corporateActions`, `announcements`, `legalEvents`, `upcomingEvents`, `peers`, `mutualFundHoldings`, `investmentChecklist`, `investorPresentations`, `annualReports`, `aiSummary`, `scrapedAt`, `subindustry`, `26wpct`, `4wpct`, `52wHigh`, `52wLow`, `52wpct`, `pr1w`, `domInstHldng`, `forInstHldng`, `promShrPled`, `mrktCapf`, `dbtEqt`, `apef`, `divYield`, `pbr`, `roce`, `indexSid`, `index`, `change1dPct`, `freeFloatPct`

[OpenAPI definition](https://apify.com/data_daemon/tickertape-stocks-scraper/api/openapi)

## Good to know

- **The whole stock page in one record.** Statement lines come with readable names (Total Revenue, Net Income, EPS, Free Cash Flow), not just codes.
- **Shareholding as a trend.** Six quarters of promoter, pledged, FII, DII, MF, insurance and retail percentages: compare quarters to spot FII exits or rising promoter pledges.
- **Screener plus enrichment.** Filter on market cap, P/E, P/B, dividend yield, ROE, ROCE, debt/equity, 1-week to 1-year returns, beta, promoter pledge and FII/DII holding, then pull the full profile for every match in the same run.
- **Never a failed run on a typo.** An unknown index name, a stock that does not exist or a screener with no matches finishes successfully with 0 rows and a status message that says why, so schedules and webhooks keep working.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~tickertape-stocks-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"mode": "index", "indexSid": "NIFTY 50"}'
```

### Claude Code

```
claude mcp add --transport http tickertape-stocks "https://mcp.apify.com/?tools=data_daemon/tickertape-stocks-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "tickertape-stocks": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/tickertape-stocks-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "tickertape-stocks": {
      "url": "https://mcp.apify.com/?tools=data_daemon/tickertape-stocks-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/tickertape-stocks-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/tickertape-stocks-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/tickertape-stocks-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/tickertape-stocks-scraper.json).

### All 9 input fields

| Field | What it does |
|---|---|
| `mode` | `stocks` (default): full profiles for the tickers in `stocks`. `index`: all constituents of the index in `indexSid`. `screener`: rows matching `screenerMatch`. Set mode explicitly when you use indexSid or screenerMatch; when it is empty, the mode follows whichever of `stocks`, `screenerMatch` or `indexSid` you filled in. |
| `stocks` | NSE tickers, company names or Tickertape URLs, e.g. `RELIANCE`, `TCS`, `Infosys`, `https://www.tickertape.in/stocks/hdfc-bank-HDBK`. Each full profile costs $0.02. Leave empty when you use `index` or `screener` mode. |
| `indexSid` | For `index` mode: name or Tickertape id of an index, for example `NIFTY 50`, `NIFTY NEXT 50`, `NIFTY 500`, `NIFTY BANK`, `NIFTY IT`, `NIFTY PHARMA`, `NIFTY MIDCAP 150`, `NIFTY SMALLCAP 250`, `SENSEX`, `BSE 500`, `.NSEI` or `.NN50`. 77 indices were listed in October 2026. Default NIFTY 50. One row per stock of the index, $0.002 each, or $0.02 with `fullProfile`. |
| `screenerMatch` | For `screener` mode: a JSON object with one entry per filter, `g` = greater than, `l` = less than. Example: `{"mrktCapf": {"g": 5000}, "apef": {"l": 20}, "roe": {"g": 15}}`. Codes: `mrktCapf` market cap in ₹ crore, `apef` P/E, `pbr` P/B, `divYield`, `roe`, `roce`, `dbtEqt`, `beta`, `52wpct` 1-year return in %, `promShrPled`; more in the README. `sector` and `subindustry` take a list of names: `{"sector": ["Energy"]}`. Each row costs $0.002. |
| `screenerSortBy` | Field code to sort screener results by (default `mrktCapf`). The sort field is always included in the output rows. |
| `screenerSortDesc` | Sort screener results descending (default) or ascending. |
| `screenerFields` | Additional Tickertape ratio codes to return per screener row. Every row already carries: subindustry, mrktCapf, lastPrice, apef, pbr, divYield, roe, roce, dbtEqt, pr1w, 4wpct, 26wpct, 52wpct, 52wHigh, 52wLow, beta, promShrPled, forInstHldng, domInstHldng. |
| `fullProfile` | Fetch the complete profile for every stock ($0.02 each): quote, key ratios, scorecard, 10-year income statement, balance sheet, cash flow, quarterly results, shareholding history, dividends, corporate actions, announcements, analyst forecasts, mutual-fund holders, peers and checklist. Off = lightweight rows ($0.002 each) with price, market cap, P/E, P/B and dividend yield. Defaults to on in `stocks` mode and off in `index` / `screener` mode. |
| `maxItems` | Stop after this many records (0 = no limit). Useful to cap the cost of a NIFTY 500 or screener run. |

## Price

Rows left out by your filters are free.

| Full profiles | List fees |
|---|---|
| 100 | $2 |
| 1,000 | $20 |
| 10,000 | $200 |
| 100,000 | $2,000 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Stock profile | $0.02 | One complete stock profile: quote, ratios, scorecard, 10-year financials, quarterly results, shareholding history, dividends, corporate actions, forecasts, MF holders, peers, checklist. |
| Quote / screener row | $0.002 | One lightweight index constituent or screener row. |

## Ready-made examples

- [NSE large-cap fundamentals as JSON (Tickertape, 5 stocks)](https://apify.com/data_daemon/tickertape-stocks-scraper/examples/nse-stock-fundamentals-json-api)

## Questions

### How much does it cost to get Indian stock fundamentals?

$0.02 per full stock profile (10 years of statements, quarterly results, shareholding history, dividends, forecasts, peers) and $0.002 per lightweight index or screener row. All of NIFTY 50 with full profiles costs $1.

### Which indices are supported?

Any of the 77 indices Tickertape publishes, by name, Tickertape id or index URL: NIFTY 50, NIFTY NEXT 50, NIFTY 100, NIFTY 200, NIFTY 500, NIFTY BANK, NIFTY IT, NIFTY AUTO, NIFTY FMCG, NIFTY PHARMA, NIFTY METAL, NIFTY REALTY, NIFTY PSU BANK, NIFTY FIN SERVICE, NIFTY MIDCAP 100 / 150, NIFTY SMALLCAP 100 / 250, SENSEX, BSE 500 and the other NSE and BSE sector and strategy indices.

### What do index rows contain?

Ticker, company name, sector, last price, 1-day change, market cap (₹ crore), P/E, P/B, dividend yield, ROE, 52-week high and low, and free float. Switch on `fullProfile` for statements, shareholding and forecasts.

### Can I run a screener?

Yes. Pass any Tickertape filter object such as `{"mrktCapf": {"g": 5000}, "apef": {"l": 20}}`. A filter with no matches finishes successfully with 0 rows and a status message.

### Does Tickertape have a public API for NSE stock fundamentals?

Tickertape does not publish a documented public API. This Actor reads the data that Tickertape's public stock pages load, without a login, and returns it as JSON: quotes, key ratios, scorecard and 10 years of financial statements for NSE and BSE stocks, plus index member lists. Call it through the Apify API, from Python or Node.js, or from an AI agent, like any Indian stock market API.

## When something else fits better

This does not give you: intraday tick data, derivatives, mutual fund NAVs.

- **Exchange data feeds (NSE, BSE).** Official, real time. Licence fees and bot protection; no ratios or scorecards.
- **Tickertape website and Pro.** The same pages for a person. No bulk export or API.
- **Python libraries that read exchange sites.** Free. Break when the exchange changes; fundamentals and shareholding history are thin.

## Close by

- [Indian IPO tracker](https://datadmon.github.io/actors/india-ipo-tracker/)
- [NSE filings](https://datadmon.github.io/actors/nse-corporate-announcements/)
- [BSE filings](https://datadmon.github.io/actors/bse-corporate-announcements/)
- [HKEX filings](https://datadmon.github.io/actors/hkex-news-filings/)
