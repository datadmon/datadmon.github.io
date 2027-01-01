---
title: "Otodom, Storia and Imovirtual API: home listings | Daemon Data"
description: "Homes in Poland, Romania and Portugal: price, price per m², size, rooms and address. Read live at each run. 1,000 listings cost $1."
url: https://datadmon.github.io/actors/otodom-storia-imovirtual-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# Otodom, Storia and Imovirtual API

Homes in Poland, Romania and Portugal: price, price per m², size, rooms and address. Read live at each run. 1,000 listings cost $1.

On 22 December 2026 the middle flat for rent in Warsaw asked **PLN 3,950 a month** on Otodom, and in Lisbon **€1,771** on Imovirtual.

From 24,260 flats in Poland and 11,303 in Portugal, asking rents without extra charges.

| Flats for rent | Warsaw | Kraków | Wrocław | Lisbon | Porto |
|---|---|---|---|---|---|
| Median a month | PLN 3,950 | PLN 2,895 | PLN 2,800 | €1,771 | €1,200 |
| Flats | 7,095 | 2,934 | 2,325 | 3,268 | 1,975 |

| Listing | City | Size | Per m² | Price | Listed |
|---|---|---|---|---|---|
| 2 pokoje z OGRÓDKIEM I GARAŻEM - 10 min… | Kraków | 38 m² | PLN 14,902 | PLN 567,022 | 22 Dec 2026 |
| 3 pokoje \| Balkon \| Centrum | Sosnowiec | 52 m² | PLN 7,691 | PLN 399,000 | 22 Dec 2026 |
| 3 pokoje \| STOLARKA na wymiar \| BALKON… | Białystok | 48 m² | PLN 11,229 | PLN 539,000 | 22 Dec 2026 |
| Ustawne mieszkanie 3 pokojowe + Hala… | Wrocław | 53 m² | PLN 13,636 | PLN 719,413 | 22 Dec 2026 |
| Kawalerka 35,36 m2 w Nałęczowie woj.… | Nałęczów | 35 m² | PLN 8,201 | PLN 290,000 | 22 Dec 2026 |
| Mieszkanie 55 m2 I piętro Radom ul… | Radom | 55 m² | PLN 7,545 | PLN 415,000 | 22 Dec 2026 |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/otodom-storia-imovirtual-scraper-preview.csv) · Display columns only.

1,000 listings cost $1

[Open on Apify](https://apify.com/data_daemon/otodom-storia-imovirtual-scraper)

A full $5 Apify credit covers up to 4,999 listings with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 22 Dec 2026

Otodom listed **24,400 flats for rent** in Poland and Imovirtual **11,300** in Portugal. One run per country returned them, each listing once: 11,316 for Portugal, 24,280 for Poland.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | otodom-68754107 |
| `portal` | Otodom |
| `country` | Poland |
| `url` | https://www.otodom.pl/pl/oferta/zamieszkaj-2-pokoje-po-generalnym-... |
| `title` | Zamieszkaj: 2 pokoje po generalnym remoncie przy metrze Racławicka |
| `transaction` | sale |
| `propertyType` | apartment |
| `price` | 775000 |
| `currency` | PLN |
| `pricePerSqm` | 22787.42 |

### All 70 fields

`id`, `listingId`, `portal`, `country`, `url`, `title`, `transaction`, `propertyType`, `price`, `currency`, `priceHidden`, `pricePerSqm`, `monthlyCharges`, `areaSqm`, `plotAreaSqm`, `rooms`, `roomsText`, `typology`, `floor`, `floorText`, `street`, `neighborhood`, `district`, `city`, `county`, `region`, `locationName`, `locationId`, `advertiserType`, `advertiserName`, `advertiserId`, `isExclusive`, `isPromoted`, `developmentId`, `developmentName`, `developmentUrl`, `developmentUnits`, `developmentAreaFromSqm`, `developmentAreaToSqm`, `developmentPricePerSqmFrom`, `developmentState`, `createdAt`, `firstListedAt`, `imageCount`, `imageUrls`, `detailsRead`, `scrapedAt`, `description`, `latitude`, `longitude`, `coordinatesRadiusM`, `market`, `yearBuilt`, `buildingFloors`, `bathrooms`, `buildingType`, `buildingMaterial`, `ownership`, `condition`, `heating`, `windows`, `energyClass`, `availableFrom`, `extras`, `equipment`, `security`, `utilities`, `agencyReference`, `updatedAt`, `status`

[OpenAPI definition](https://apify.com/data_daemon/otodom-storia-imovirtual-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~otodom-storia-imovirtual-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"portal": "otodom", "transaction": "sale", "propertyTypes": ["apartment"], "locations": ["Warszawa"], "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http otodom-storia-imovirtual "https://mcp.apify.com/?tools=data_daemon/otodom-storia-imovirtual-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "otodom-storia-imovirtual": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/otodom-storia-imovirtual-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "otodom-storia-imovirtual": {
      "url": "https://mcp.apify.com/?tools=data_daemon/otodom-storia-imovirtual-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/otodom-storia-imovirtual-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/otodom-storia-imovirtual-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/otodom-storia-imovirtual-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/otodom-storia-imovirtual-scraper.json).

### All 22 input fields

| Field | What it does |
|---|---|
| `portal` | The country's portal: Otodom (Poland), Storia (Romania) or Imovirtual (Portugal). A pasted results link brings its own portal. |
| `locations` | Empty = the whole country. One per line: a place name (`Warszawa`, `Mokotów, Warszawa`, `Cluj-Napoca`, `Lisboa`), or the address of a results page copied from otodom.pl, storia.ro or imovirtual.com with its filters. Accents are optional. Names are checked with the portal's own location search, and the status message says when one is unknown. |
| `maxResults` | Stop after this many saved listings (50 to start with, about $0.05). |
| `transaction` | Listings for sale or for rent. |
| `propertyTypes` | Each type is its own search. `development` returns whole projects by developers (units, areas, price per m² from) instead of single homes; with a price, area or rooms filter, the projects the portal finds for it. |
| `includeDetails` | Adds the full description, coordinates, year built, bathrooms, building type and material, heating, energy class, condition, extras and more. One more request per listing; $0.002 per listing instead of $0.001. |
| `minPrice` | In the portal's currency: PLN on Otodom, EUR on Storia and Imovirtual. Rent per month for rentals. Listings that hide their price are left out. |
| `maxPrice` | In the portal's currency: PLN on Otodom, EUR on Storia and Imovirtual. Rent per month for rentals. Listings that hide their price are left out. |
| `minArea` | Living area; for land, the plot. |
| `maxArea` | Living area; for land, the plot. |
| `rooms` | Number of rooms as the portal counts them (living room included). On Imovirtual a T2 has 3 rooms. For apartments, houses and developer projects; the portals have no rooms filter for single rooms, land, commercial property, warehouses and garages. |
| `minBuildYear` | Year built, from. |
| `maxBuildYear` | Year built, to. |
| `market` | New homes from developers (`primary`), resale (`secondary`) or both. For sale only: the portals have no such filter for rentals and land, so with a market chosen these are not searched. |
| `advertiser` | Only listings by private owners, agencies or developers. On rentals, land and single rooms the portals ignore this choice: the run then reads the whole search and saves only the listings that match. The others are not charged. |
| `postedWithinDays` | Only listings the portal dates to the last N days. |
| `includeDevelopments` | Homes in a developer's project are always listed one by one. Switched on, the project itself also gets a row (units, areas, no single price), unless you filter by price, area or rooms. Switched off, there are no project rows. |
| `onlyNewSinceLastRun` | Remember delivered listing ids in a key-value store named `otodom-storia-imovirtual-state` in your account and skip them next time (not charged). |
| `stateName` | Name of the only-new memory. By default it follows portal, sale/rent, property types and locations, so different feeds don't mix. |
| `skipIds` | Ids you already have (`otodom-68754324` or `68754324`). |
| `includeImages` | The photo URLs shown on the results page, in `imageUrls`. |
| `maxResultsPerSearch` | Cap per location and property type. |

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
| Listing | $0.001 | One property listing saved, with the fields of the results page. |
| Listing with details | $0.002 | One property listing saved with the fields of its own page (description, coordinates, year built...). Charged instead of Listing. |
| Actor start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Storia.ro API: Bucharest flats for sale, price per m² (JSON)](https://apify.com/data_daemon/otodom-storia-imovirtual-scraper/examples/storia-ro-api-bucharest-flats-for-sale-price-per-m2-json)

## When something else fits better

This does not give you: several portals in one run (one `portal` per run); names of private owners and phone numbers; sold prices.

- **Otodom, Storia and Imovirtual websites.** Search and alerts for a person. No export; one listing page at a time.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
