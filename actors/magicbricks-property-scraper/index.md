---
title: "Magicbricks listings API: Indian property prices | Daemon Data"
description: "Homes in India: price, price per sq ft, carpet area, locality, project, possession date. Read live at each run. 1,000 listings cost $1."
url: https://datadmon.github.io/actors/magicbricks-property-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# Magicbricks listings API

Homes in India: price, price per sq ft, carpet area, locality, project, possession date. Read live at each run. 1,000 listings cost $1.

The middle 2 BHK flat for sale in Mumbai asked **₹2.10 crore** on Magicbricks, over 689 homes read from 8 to 24 December 2026. 23% were offered by the owner.

Asking prices, 14 checks. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Homes for sale, Mumbai | 1 BHK | 2 BHK | 3 BHK | 4 BHK |
|---|---|---|---|---|
| Median price | ₹0.96 Cr | ₹2.10 Cr | ₹3.99 Cr | ₹8.49 Cr |
| Median per sq ft | ₹20,139 | ₹24,167 | ₹30,502 | ₹40,309 |
| Homes | 132 | 266 | 199 | 69 |

| Listing | Project | Locality | City | Carpet area | Price |
|---|---|---|---|---|---|
| 1 BHK apartment | Mauli Pride | Malad East | Mumbai | 392 sq ft | ₹89 Lac |
| 3 BHK apartment | Purva Clermont | Chembur | Mumbai | 1,018 sq ft | ₹4.85 Cr |
| 2 BHK apartment | Fortune Florence | Borivali East | Mumbai | 879 sq ft | ₹2.48 Cr |
| 4 BHK apartment | Piramal Mahalaxmi | Dr Elijah Moses Road | Mumbai | 1,800 sq ft | ₹13.45 Cr |
| 5 BHK apartment | Piramal Aranya | Byculla | Mumbai | 2,850 sq ft | ₹15.99 Cr |
| 3 BHK apartment | Lodha World Crest | Lower Parel | Mumbai | 1,500 sq ft | ₹12.75 Cr |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/magicbricks-property-scraper-preview.csv) · Display columns only.

1,000 listings cost $1

[Open on Apify](https://apify.com/data_daemon/magicbricks-property-scraper)

A full $5 Apify credit covers up to 4,999 listings with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 86766601 |
| `url` | https://www.magicbricks.com/propertyDetails/4-BHK-2328-Sq-ft-Multi... |
| `title` | 4BHK Multistorey Apartment for New Property in Kolte Patil 24K Alt... |
| `transaction` | sale |
| `priceInr` | 33500000 |
| `priceText` | 3.35 Cr |
| `pricePerSqftInr` | 14390 |
| `coveredAreaSqft` | 2328 |
| `carpetAreaSqft` | 1725 |
| `bedrooms` | 4 |

### All 28 fields

`id`, `url`, `title`, `transaction`, `priceInr`, `priceText`, `pricePerSqftInr`, `coveredAreaSqft`, `carpetAreaSqft`, `bedrooms`, `bathrooms`, `balconies`, `furnishing`, `propertyType`, `project`, `developer`, `locality`, `city`, `latitude`, `longitude`, `possession`, `postedAt`, `advertiserType`, `agencyName`, `imageUrl`, `imageCount`, `description`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/magicbricks-property-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~magicbricks-property-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cities": ["Pune"], "transactionType": "rent", "minBedrooms": 2, "maxResults": 40}'
```

### Claude Code

```
claude mcp add --transport http magicbricks "https://mcp.apify.com/?tools=data_daemon/magicbricks-property-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "magicbricks": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/magicbricks-property-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "magicbricks": {
      "url": "https://mcp.apify.com/?tools=data_daemon/magicbricks-property-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/magicbricks-property-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/magicbricks-property-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/magicbricks-property-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/magicbricks-property-scraper.json).

### All 12 input fields

| Field | What it does |
|---|---|
| `cities` | City names as Magicbricks spells them, e.g. `Mumbai`, `Pune`, `Bangalore` (Bengaluru works too), `Hyderabad`, `New Delhi`, `Gurgaon`, `Noida`, `Chennai`, `Kolkata`, `Ahmedabad`. Each city is its own search; an unknown name is reported, not replaced. |
| `transactionType` | `sale` or `rent` (monthly rent in `priceInr`). |
| `propertyTypes` | `apartment`, `builder floor`, `penthouse`, `studio`, `house`, `villa`. Empty = all residential types in one search; with types chosen, each type is its own search (more listings per city). |
| `minPrice` | Sale price or monthly rent; applied by Magicbricks' own budget filter. |
| `maxPrice` | Sale price or monthly rent; applied by Magicbricks' own budget filter. |
| `minBedrooms` | Keep listings with at least this many bedrooms. |
| `postedWithinDays` | Keep listings posted in the last N days (`postedAt`). 1 uses Magicbricks' own "posted in the last 24 hours" filter (fast). Magicbricks applies it with a lag: on 1 Nov 2026 it returned listings 34-43 hours old, so expect roughly the last two days; add only-new mode for a daily feed without repeats. Longer windows are checked on each listing, and a search stops after two pages of older listings. |
| `maxResultsPerSearch` | Cap per city (and property type). 0 = no cap; Magicbricks lists at most 1,500 listings per search. |
| `maxResults` | Stop after this many saved listings (default 50, about $0.05). |
| `onlyNewSinceLastRun` | Remember delivered listing ids in a key-value store named `magicbricks-state` and skip them next time (not charged). |
| `stateName` | By default it follows cities, sale/rent and property types. |
| `skipIds` | Magicbricks listing ids you already have. Not saved, not charged. |

## Price

Rows left out by your filters or by only-new mode are free.

| Listings | List fees with one start unit |
|---|---|
| 100 | $0.101 |
| 1,000 | $1.001 |
| 10,000 | $10.001 |
| 100,000 | $100.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Listing | $0.001 | One property listing saved to the dataset: price, price per sq ft, areas, rooms, locality, project, developer, posting date, coordinates. Listings skipped by only-new mode, skipIds or the filters are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## When something else fits better

This does not give you: owner or agent phone numbers; registered sale prices.

- **Magicbricks website and app.** Search and alerts for a person. No export or API.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
