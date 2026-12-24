---
title: "SpyFu data API: SEO and ad figures by domain | Daemon Data"
description: "Search keywords, clicks, estimated ad budget and competitors for a list of domains, latest month. Read live at each run. 1,000 domains cost $3."
url: https://datadmon.github.io/actors/spyfu-seo-ppc-scraper/
updated: 2026-12-24
publisher: Daemon Data
---

# SpyFu data API

Search keywords, clicks, estimated ad budget and competitors for a list of domains, latest month. Read live at each run. 1,000 domains cost $3.

The figures stand still inside a month: at all 14 checks from 8 to 24 December 2026 each of 3 test domains showed the same numbers, those of November 2026. **One run a month** is usually enough.

17 of our 17 checks from 5 December to 24 December 2026 returned rows.

| Domain | Organic keywords | Organic clicks a month | Ad budget a month | Closest rival |
|---|---|---|---|---|
| shopify.com | 828,800 | 1,462,000 | $10,470,000 | wix.com |
| hubspot.com | 669,200 | 909,700 | $1,784,000 | mailchimp.com |
| apify.com | 91,600 | 98,340 | $67,820 | soliddirectory.com |

Three real rows, read on 22 December 2026.

1,000 domains cost $3

[Open on Apify](https://apify.com/data_daemon/spyfu-seo-ppc-scraper)

The free $5 a month on Apify covers about 1,666 domains.

List price, checked 24 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Which domains need another look?

A domain with no figures gets a free row. If an answer still cannot be matched to the domain after a check of its own, the scraper skips it without a fee. Three mismatches in a row stop the run. Read `OUTPUT.unverifiedDomains` and `OUTPUT.notDeliveredItems` before you retry; the list shows up to 2,000 items. Retry only the missing ones. Each run has its own start fee.

## What is in a row

| Field | Example from a real record |
|---|---|
| `query` | hubspot.com |
| `domain` | hubspot.com |
| `countryCode` | US |
| `hasData` | true |
| `dataMonth` | 2026-11 |
| `domainStrength` | 71 |
| `organicKeywords` | 669200 |
| `monthlyOrganicClicks` | 909700 |
| `monthlyOrganicValueUsd` | 12790000 |
| `averageOrganicRank` | 39.0 |

### All 35 fields

`query`, `domain`, `countryCode`, `hasData`, `dataMonth`, `domainStrength`, `organicKeywords`, `monthlyOrganicClicks`, `monthlyOrganicValueUsd`, `averageOrganicRank`, `paidKeywords`, `monthlyPaidClicks`, `monthlyAdBudgetUsd`, `averageAdRank`, `runsPaidAds`, `organicCompetitors`, `paidCompetitors`, `topOrganicCompetitor`, `topPaidCompetitor`, `primaryCountry`, `countries`, `spyfuUrl`, `history`, `firstMonth`, `monthsOfData`, `adBudgetUsdYearAgo`, `organicClicksYearAgo`, `organicClicksChange`, `topOrganicKeywords`, `topPaidKeywords`, `missingSections`, `chargedAs`, `sameAs`, `note`, `checkedAt`

[OpenAPI definition](https://apify.com/data_daemon/spyfu-seo-ppc-scraper/api/openapi)

## Good to know

- **Qualify a lead list by ad spend**: `runsPaidAds` and `monthlyAdBudgetUsd` tell you which companies on a list buy search ads and roughly how much, in one flat row per domain.
- **Competitor and client audits for agencies**: organic keywords, clicks, value and strength for every client and competitor in one run, the same figures every month.
- **Who competes with whom**: up to five organic and five paid competitors of each domain, with the number of shared keywords.
- **Growth and decline**: the full report carries the monthly history and the same month a year earlier (`adBudgetUsdYearAgo`, `organicClicksYearAgo`), so "is their ad spend growing" is one comparison.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~spyfu-seo-ppc-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["shopify.com", "hubspot.com", "apify.com"], "mode": "overview", "countryCode": "US"}'
```

### Claude Code

```
claude mcp add --transport http spyfu-seo-ppc "https://mcp.apify.com/?tools=data_daemon/spyfu-seo-ppc-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "spyfu-seo-ppc": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/spyfu-seo-ppc-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "spyfu-seo-ppc": {
      "url": "https://mcp.apify.com/?tools=data_daemon/spyfu-seo-ppc-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/spyfu-seo-ppc-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/spyfu-seo-ppc-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/spyfu-seo-ppc-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/spyfu-seo-ppc-scraper.json).

### All 4 input fields

| Field | What it does |
|---|---|
| `domains` | One domain per line, up to 10,000 per run, for example shopify.com. Full URLs are accepted and cut down to the domain (https://www.shopify.com/pricing becomes shopify.com). SpyFu reports a subdomain under its main domain. Duplicates are looked up once. A domain SpyFu has no figures for comes back with hasData false and is not charged. Leave the list empty to run three sample domains. |
| `mode` | Overview is one flat row per domain for scoring a list: organic keywords, clicks and value, paid keywords, paid clicks and estimated monthly ad budget, domain strength, up to five organic and five paid competitors, countries. Full report adds the monthly history of those figures (see History months), the same month a year earlier, and up to five organic and five paid keywords, which is what SpyFu shows without a login. |
| `countryCode` | The country (search market) the figures are for. SpyFu reports 32 markets and writes UK for the United Kingdom. The countries field of each row shows where else the domain ranks. |
| `historyMonths` | How many months of history a full report carries, newest last. 24 is two years; 0 returns everything SpyFu has, back to 2006 for old domains (about 230 months). The price is the same. |

## Price

Rows left out by your filters are free.

| Domains | Cost with one start |
|---|---|
| 100 | $0.30 |
| 1,000 | $3 |
| 10,000 | $30 |
| 100,000 | $300 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Domain overview | $0.003 | One domain SpyFu has figures for, in overview mode: latest month, up to five organic and five paid competitors, countries. Also the price of a full report whose history SpyFu did not answer. A part SpyFu does not answer is named in the row. Domains without figures are not charged. |
| Domain report | $0.006 | One domain SpyFu has figures for, in full mode: the overview plus the monthly history and up to five organic and five paid keywords. Charged when the history is delivered; another part SpyFu does not answer (competitors, countries, a keyword list) is named in the row. Domains without figures are not charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [SpyFu Domain Overview: SEO Clicks & Google Ads Budget in Bulk](https://apify.com/data_daemon/spyfu-seo-ppc-scraper/examples/spyfu-domain-overview-seo-google-ads-budget-bulk)
- [SpyFu Report: Competitors, Top Keywords & Monthly History](https://apify.com/data_daemon/spyfu-seo-ppc-scraper/examples/spyfu-competitors-top-keywords-monthly-history-report)

## Questions

### Is there a SpyFu API?

SpyFu sells an official API with its subscription plans. This Actor reads the figures SpyFu's own domain overview page shows to a visitor who is not logged in, and returns them as rows. It needs no SpyFu account.

### How accurate are the numbers?

They are SpyFu's estimates, modelled from the search results it collects: not an advertiser's billing data and not a site owner's own search analytics. They are useful for comparing domains and for seeing direction over time; a single figure for a small site can be far off. The Actor does not change SpyFu's numbers except to round them: counts, clicks and dollar amounts to whole numbers, average positions to one decimal, cost per click to two.

### Why only five keywords and five competitors?

That is what SpyFu shows without a login, and the Actor returns at most five per list. The totals (`organicKeywords`, `paidKeywords`) are complete. The keyword lists are requested with SpyFu's adult-keyword filter on, which removes most such keywords, not all.

### Why does a domain have no data?

SpyFu covers domains that appear in the search results for the keywords it tracks in that market. New sites and very small sites are not covered. Try another `countryCode` if the company is not US-based.

### What happens when a run is interrupted?

Rows are saved and billed together, in the order of your list, in batches of up to 25 domains.

### Does it return people or contact details?

No. Company-level search figures only.

### Something is wrong or missing

Open an issue on the **Issues** tab with the run ID and the domain that went wrong. More data tools from the same maker: [Daemon Data on Apify](https://apify.com/data_daemon).

## When something else fits better

This does not give you: keyword research by keyword, backlinks, or more than five keywords or competitors per domain.

## Close by

- [Podcast transcripts](https://datadmon.github.io/actors/podcast-transcript-api/)
- [Reels and TikTok transcripts](https://datadmon.github.io/actors/reels-transcript-api/)
- [ElevenLabs text to speech](https://datadmon.github.io/actors/elevenlabs-text-to-speech-api/)
- [ChatGPT product feed](https://datadmon.github.io/actors/chatgpt-product-feed-generator/)
- [Luma events](https://datadmon.github.io/actors/luma-events-scraper/)
