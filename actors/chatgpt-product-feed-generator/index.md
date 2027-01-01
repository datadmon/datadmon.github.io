---
title: "ChatGPT product feed API: Google Merchant to CSV | Daemon Data"
description: "Your Google Merchant or WooCommerce catalogue as the file OpenAI asks for, every row checked. Made on demand. 1,000 product rows cost $1."
url: https://datadmon.github.io/actors/chatgpt-product-feed-generator/
updated: 2027-01-01
publisher: Daemon Data
---

# ChatGPT product feed API

Your Google Merchant or WooCommerce catalogue as the file OpenAI asks for, every row checked. Made on demand. 1,000 product rows cost $1.

We keep a free test catalogue of 24 products with mistakes put in on purpose. On 24 December 2026 **18 passed**, 2 passed with a warning and 4 were refused. The check takes 3 seconds.

36 of our 36 checks from 12 November to 24 December 2026 returned rows.

| Item | Title | Price | Stock | Check |
|---|---|---|---|---|
| JR-MUG-350-BLU | Enamel camp mug, 350 ml, blue | 18.00 USD | in stock | Valid |
| JR-MUG-350-GRN | Enamel camp mug, 350 ml, forest green | 18.00 USD | in stock | Valid |
| JR-MUG-350-RED | Enamel camp mug, 350 ml, brick red | 18.00 USD | out of stock | Valid |
| JR-BOOT-TRAIL-9 | Ridgeline waterproof trail boot, size 9 | 189.00 USD | in stock | Valid |
| JR-BOOT-TRAIL-10 | Ridgeline waterproof trail boot, size 10 | 189.00 USD | in stock | Valid |
| JR-BOOT-TRAIL-11 | Ridgeline waterproof trail boot, size 11 | 189.00 USD | backorder | Valid |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/chatgpt-product-feed-generator-preview.csv) · Display columns only.

1,000 product rows cost $1

[Open on Apify](https://apify.com/data_daemon/chatgpt-product-feed-generator)

A full $5 Apify credit covers up to 5,000 product rows at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 11 Nov 2026

A run converted a 100-product WooCommerce store with 354 variations into a **400-row OpenAI product feed in 30 seconds**: 3 rows were rejected for a zero price and 72 were flagged for a missing description. A `{}` run converts a 24-row sample Google Merchant feed in about 3 seconds: 20 rows written, 4 rejected for the mistakes planted in the sample.

## What is in a row

| Field | Example from a real record |
|---|---|
| `item_id` | JR-MUG-350-GRN |
| `title` | Enamel camp mug, 350 ml, forest green |
| `description` | Steel camp mug with a speckled enamel coating. Holds 350 ml. Safe ... |
| `url` | https://www.example.com/products/enamel-camp-mug?color=green |
| `brand` | Juniper Ridge |
| `seller_name` | Juniper Ridge Outfitters |
| `image_url` | https://www.example.com/images/enamel-camp-mug-green.jpg |
| `price` | 18.00 USD |
| `sale_price` | 14.40 USD |
| `availability` | in_stock |

### All 41 fields

`item_id`, `title`, `description`, `url`, `brand`, `seller_name`, `image_url`, `additional_image_urls`, `price`, `sale_price`, `availability`, `group_id`, `listing_has_variations`, `variant_dict`, `gtin`, `mpn`, `condition`, `product_category`, `material`, `color`, `size`, `gender`, `age_group`, `length`, `width`, `height`, `dimensions_unit`, `weight`, `item_weight_unit`, `shipping_price`, `seller_url`, `accepts_returns`, `return_deadline_in_days`, `return_policy`, `review_count`, `star_rating`, `feed_status`, `feed_issues`, `source_type`, `source_url`, `generated_at`

[OpenAPI definition](https://apify.com/data_daemon/chatgpt-product-feed-generator/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~chatgpt-product-feed-generator/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"merchantFeedUrls": ["https://datadmon.github.io/data/samples/google-merchant-sample-feed.xml"], "sellerName": "Juniper Ridge Outfitters"}'
```

### Claude Code

```
claude mcp add --transport http chatgpt-product-feed-generator "https://mcp.apify.com/?tools=data_daemon/chatgpt-product-feed-generator"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "chatgpt-product-feed-generator": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/chatgpt-product-feed-generator"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "chatgpt-product-feed-generator": {
      "url": "https://mcp.apify.com/?tools=data_daemon/chatgpt-product-feed-generator"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/chatgpt-product-feed-generator`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/chatgpt-product-feed-generator.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/chatgpt-product-feed-generator.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/chatgpt-product-feed-generator.json).

### All 15 input fields

| Field | What it does |
|---|---|
| `merchantFeedUrls` | Links to product feed files in Google Merchant Center format: XML (RSS or Atom with `g:` fields), TSV or CSV, plain or gzipped. Most shop platforms and feed plugins can give you this link (WooCommerce feed plugins, BigCommerce, Magento, Wix, Squarespace, Shopify feed apps). This is the most complete source because the file already has brand, GTIN, variants and sale prices. Leave every source empty to convert a sample feed and see the output. |
| `wooCommerceStoreUrls` | Home page of a WooCommerce store, for example `https://shop.example.com`. The Actor reads the store's public product API (`/wp-json/wc/store/v1/products`): every published product with price, stock, images, categories, ratings and variations. No plugin and no login. If the store has switched that API off, use its feed URL or sitemap instead. |
| `sitemapUrls` | Sitemap or sitemap index of a shop, for example `https://shop.example.com/sitemap.xml`. Product pages found in it are opened and their schema.org `Product` markup (JSON-LD) is read. Works on any platform that prints that markup, which most do for Google. |
| `productPageUrls` | Individual product pages to read (schema.org `Product` / `ProductGroup` JSON-LD). Use it for a small catalogue or to test a few pages. |
| `productUrlPattern` | Regular expression that tells product pages apart from other pages in a sitemap. Default `/(products?\|p\|item\|shop\|dp)/`. |
| `sellerName` | Your store's name as customers should see it. OpenAI requires `seller_name` on every row. When empty, the name is read from the feed title, the WooCommerce site name or the page's site name. |
| `brandFallback` | OpenAI requires `brand` on every row. Products that have a brand in the source keep it. For the rest this value is used; when it is empty the seller name is used and the row gets a warning. |
| `sellerUrl` | Optional `seller_url`: your storefront's home page. |
| `returnPolicyUrl` | Optional `return_policy`: public page with your return terms. |
| `returnDeadlineDays` | Optional. When set, every row gets `accepts_returns: true` and `return_deadline_in_days`. Leave 0 to leave returns unspecified. |
| `currency` | Three-letter ISO code, for example `USD`. Only used when a price has no currency code (a bare `19.99` or `$19.99`). |
| `urlSuffix` | Optional query string added to every product `url`, for example `utm_source=chatgpt.com&utm_medium=feed`. Parameters already on the link are kept. |
| `expandVariants` | OpenAI wants one row per purchasable variant, linked by `group_id` with the options in `variant_dict`. Turn off to write one row per product. |
| `includeOutOfStock` | Out-of-stock products stay in the feed with `availability: out_of_stock` (recommended: OpenAI treats each upload as the full catalogue). Turn off to leave them out; they are then not charged. |
| `maxItems` | Stop after this many product rows (for a test run). 0 = the whole catalogue. A capped file is not a full snapshot, so do not upload it as your live feed. |

## Price

Rows left out by your filters are free.

| Product rows | List fees |
|---|---|
| 100 | $0.10 |
| 1,000 | $1 |
| 10,000 | $10 |
| 100,000 | $100 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Product row | $0.001 | One product or variant row written to the dataset, checked against OpenAI's product feed spec, with its status and the list of issues. Rows left out by maxItems or by the out-of-stock option are never charged. |

## Ready-made examples

- [ChatGPT Business Hub product feed from a Google Merchant feed](https://apify.com/data_daemon/chatgpt-product-feed-generator/examples/chatgpt-business-hub-product-feed-from-google-merchant-feed)

## Questions

### What is Businesses in ChatGPT (Business Hub)? OpenAI opened it in beta on 10 November 2026. A business claims its profile at `chatgpt.com/business-hub`, verifies it, and can then edit its details, see how often ChatGPT mentions and links to it, and add a product catalogue. Shopify stores connect an app; other stores upload a product file in OpenAI's format, which is what this Actor produces.

### Does this upload the feed to ChatGPT for me?

No. The Actor never signs in to your ChatGPT account, and claiming a profile needs your own verification. You download the file from the run and upload it yourself.

### Does a product feed make ChatGPT recommend my products? OpenAI says claiming a profile does not guarantee placement. The feed gives ChatGPT accurate names, prices, stock and links for your products; whether it shows them is OpenAI's decision.

### Can it read a Shopify store?

Shopify stores can use OpenAI's Shopify connection, so this Actor does not read Shopify's storefront JSON. If you want a file anyway, pass the Google Shopping feed URL from your Shopify feed app, or your sitemap.

### My WooCommerce store returns an error. Why? Some stores switch off the public Store API or sit behind a bot check. Pass the store's Google Merchant feed URL instead (any WooCommerce feed plugin gives you one), or its sitemap, or turn on Apify Proxy in the input.

### Is there an API for this?

Yes. Start a run with the [Apify API](https://docs.apify.com/api/v2), wait for it to finish and download `chatgpt-product-feed.jsonl` from the run's key-value store. Python and Node.js clients, n8n, Make and Zapier work the same way, and AI agents can call it through `https://mcp.apify.com/?tools=data_daemon/chatgpt-product-feed-generator`.

## When something else fits better

This does not give you: uploading the feed (the user uploads the file); Shopify storefront JSON (pass the store's Google Shopping feed or sitemap).

- **OpenAI Shopify connection.** Syncs a Shopify catalogue to ChatGPT. Shopify stores only.
- **Feed management platforms.** Hosted multi-channel product feed tools. Monthly subscription; set-up per channel.

## Close by

- [Podcast transcripts](https://datadmon.github.io/actors/podcast-transcript-api/)
- [ElevenLabs text to speech](https://datadmon.github.io/actors/elevenlabs-text-to-speech-api/)
- [SpyFu domain figures](https://datadmon.github.io/actors/spyfu-seo-ppc-scraper/)
- [Luma events](https://datadmon.github.io/actors/luma-events-scraper/)
- [Python and SQL runner](https://datadmon.github.io/actors/python-code-runner/)
