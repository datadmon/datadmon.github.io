---
title: "Idealista listings API: Spain, Italy and Portugal | Daemon Data"
description: "Idealista homes for sale and rent: price, price cuts, size, floor, coordinates. Whole cities, read live at each run. 1,000 listings cost $0.50."
url: https://datadmon.github.io/actors/idealista-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# Idealista listings API

Idealista homes for sale and rent: price, price cuts, size, floor, coordinates. Whole cities, read live at each run. 1,000 listings cost $0.50.

Of 30,234 homes for sale on Idealista in Madrid, Valencia and Seville on 22 December 2026, **13% showed a price cut**, by 4% at the median.

Every home our runs found in the three cities that evening.

| City | Homes for sale | Median per m² | With a price cut | Median cut |
|---|---|---|---|---|
| Madrid | 20,148 | €6,053 | 13% | 4% |
| Valencia | 6,066 | €3,461 | 13% | 4% |
| Seville | 4,020 | €3,099 | 11% | 4% |

| Home | Neighbourhood | City | Size | Per m² | Price |
|---|---|---|---|---|---|
| Flat | Corso Genova | Milano | 130 m² | € 20 | € 2,600 a month |
| Flat | Bocconi | Milano | 52 m² | € 27 | € 1,400 a month |
| Flat | Tibaldi - Pezzotti | Milano | 65 m² | € 23 | € 1,470 a month |
| Flat | Cenisio | Milano | 50 m² | € 21 | € 1,050 a month |
| Flat | Ariosto - Magenta | Milano | 200 m² | € 42 | € 8,500 a month |
| Studio | Navigli - Porta Genova | Milano | 35 m² | € 23 | € 800 a month |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/idealista-scraper-preview.csv) · Display columns only.

1,000 listings cost $0.50

[Open on Apify](https://apify.com/data_daemon/idealista-scraper)

A full $5 Apify credit covers up to 9,998 listings with one start unit at this rate.

List price, checked 1 January 2027. The same row price on every Apify plan. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 22 Dec 2026

Idealista listed **20,152 homes for sale in Madrid**, 21,753 in Rome and 10,865 in Lisbon. One run returned all 6,066 homes for sale in the city of Valencia in 86 seconds and all 20,148 in Madrid in 264, each listing once; the site itself shows at most 1,800 results per search.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | es-sale-112947957 |
| `url` | https://www.idealista.com/inmueble/112947957/ |
| `country` | es |
| `transaction` | sale |
| `propertyType` | home |
| `propertySubtype` | flat |
| `title` | Piso en Calle Medina Sidonia, La Paz - Segunda Aguada - Loreto, Cá... |
| `price` | 294900 |
| `currency` | EUR |
| `pricePerSqm` | 2978.79 |

### All 68 fields

`id`, `listingId`, `url`, `country`, `transaction`, `propertyType`, `propertySubtype`, `typeText`, `title`, `price`, `currency`, `pricePeriod`, `priceIsFrom`, `pricePerSqm`, `previousPrice`, `priceDropPercent`, `publishedWithin`, `postedText`, `postedAt`, `areaSqm`, `plotAreaSqm`, `rooms`, `bathrooms`, `floor`, `floorText`, `isExterior`, `hasElevator`, `parking`, `maxTenants`, `address`, `street`, `neighborhood`, `city`, `latitude`, `longitude`, `isExactLocation`, `description`, `tags`, `details`, `isAuction`, `advertiserType`, `advertiserName`, `advertiserUrl`, `imageCount`, `imageUrls`, `hasVideo`, `hasFloorPlan`, `hasVirtualTour`, `search`, `scrapedAt`, `condition`, `occupancy`, `energyRating`, `floorPosition`, `rentalTerm`, `hasParking`, `hasTerrace`, `hasBalcony`, `hasPool`, `hasGarden`, `hasAirConditioning`, `hasStorageRoom`, `hasFittedWardrobes`, `isAccessible`, `isLuxury`, `hasSeaViews`, `petsAllowed`, `isBankOwned`

[OpenAPI definition](https://apify.com/data_daemon/idealista-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~idealista-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"country": "es", "transaction": "sale", "propertyTypes": ["home"], "locations": ["Madrid"], "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http idealista "https://mcp.apify.com/?tools=data_daemon/idealista-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "idealista": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/idealista-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "idealista": {
      "url": "https://mcp.apify.com/?tools=data_daemon/idealista-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/idealista-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/idealista-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/idealista-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/idealista-scraper.json).

### All 24 input fields

| Field | What it does |
|---|---|
| `country` | Which Idealista site to read. A pasted results address brings its own country. |
| `locations` | One per line: a city (`Madrid`), a district or quarter with its city (`Chamberí, Madrid`), a province (`Málaga provincia`), an island (`Mallorca`), a postal code (`28010`), or the address of a results page copied from Idealista with its filters, also one of an area drawn on the map. Choose the country first: names are looked up there, unless another country is written behind the name (`Porto, Portugal`). The status message says when a place is unknown. |
| `maxResults` | Stop after this many saved listings (50 to start with, about $0.03). The newest come first. |
| `transaction` | Property for sale or for rent. |
| `propertyTypes` | One or more types. Rooms exist for rent only, new developments for sale only. |
| `includeFeatures` | For homes: bathrooms, condition, occupancy (available, rented, bare ownership), energy rating, parking, terrace, balcony, pool, garden, air conditioning, storage room, wardrobes, accessibility, top or ground floor, and more. $0.001 per listing instead of $0.0005. In only-new mode a search with fewer than 5 new listings gets them without it, at $0.0005. |
| `minPrice` | Asking price, or monthly rent. |
| `maxPrice` | Asking price, or monthly rent. |
| `minArea` | Built area, or the plot for land. Idealista has no size filter for rooms, garages and new developments; there, listings that state another size are left out. |
| `maxArea` | Built area, or the plot for land. |
| `minRooms` | Bedrooms in Spain and Portugal; in Italy all rooms (locali). Homes only. |
| `maxRooms` | Bedrooms in Spain and Portugal; in Italy all rooms (locali). Homes only. |
| `minBathrooms` | 1, 2 or 3. Homes only. |
| `homeTypes` | Empty = all kinds. Homes only. |
| `features` | Only homes with every one of these features. |
| `condition` | Only homes in one of these conditions. |
| `publishedWithin` | Only listings published in this period. |
| `advertiser` | Only private owners, or only agencies. The others are left out and not charged. |
| `onlyNewSinceLastRun` | Remember delivered listing ids in a key-value store named `idealista-state` in your account and skip them next time (not charged). Use with a schedule for a feed of new listings. One memory keeps the last 200,000 ids, each until no run has seen it for 180 days. |
| `stateName` | Name of the only-new memory. By default it follows country, sale or rent, property types and places, so different feeds don't mix. |
| `skipIds` | Ids you already have (`113363593`). |
| `language` | Titles, details and descriptions as published, or in the site's English version. |
| `includeImages` | The first photos of each listing (up to three) in large size. |
| `maxResultsPerSearch` | Cap per place and property type. |

## Price

Rows left out by your filters or by only-new mode are free.

| Listings | List fees with one start unit |
|---|---|
| 100 | $0.051 |
| 1,000 | $0.501 |
| 10,000 | $5.001 |
| 100,000 | $50.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Listing | $0.0005 | One property listing saved, with price, size, rooms, address, description, advertiser and main photo. |
| Listing with features | $0.001 | One property listing saved with the features the site can filter by (bathrooms, condition, terrace, pool, parking, energy class...). Charged instead of Listing. |
| Actor start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Idealista Madrid: flats for sale published this week (JSON)](https://apify.com/data_daemon/idealista-scraper/examples/idealista-api-madrid-flats-for-sale-new-this-week-json)
- [Idealista.it Milan: rentals of the last 48 hours with features](https://apify.com/data_daemon/idealista-scraper/examples/idealista-it-milan-apartments-for-rent-last-48-hours-json)
- [Idealista Portugal API: Lisbon homes for sale, new this week](https://apify.com/data_daemon/idealista-scraper/examples/idealista-portugal-api-lisbon-homes-for-sale-this-week-json)
- [Idealista MCP and API: Valencia flats for rent, for AI agents](https://apify.com/data_daemon/idealista-scraper/examples/idealista-mcp-api-valencia-flats-for-rent-ai-agents-json)
- [Descargar datos de Idealista: alquiler en Sevilla (Excel, CSV)](https://apify.com/data_daemon/idealista-scraper/examples/descargar-datos-idealista-alquiler-sevilla-excel-csv)
- [Idealista dataset: Barcelona homes, price and condition (CSV)](https://apify.com/data_daemon/idealista-scraper/examples/idealista-dataset-barcelona-homes-price-condition-csv)
- [Idealista RSS alternative: new Málaga flats since last run](https://apify.com/data_daemon/idealista-scraper/examples/idealista-rss-alternative-malaga-new-flats-since-last-run)

## When something else fits better

This does not give you: phone numbers and names of private owners; sold prices; the address of a single listing.

- **Idealista website and app.** Search and alerts for a person. No export; at most 1,800 results per search.
- **Idealista's own API.** Companies Idealista gives access to. Access has to be requested; a run here needs no key from Idealista.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
