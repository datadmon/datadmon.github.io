---
title: "Fotocasa listings API: homes across Spain | Daemon Data"
description: "Homes in Spain from Fotocasa: price, price cuts, size, rooms, coordinates, full description. Read live at each run. 1,000 listings cost $1."
url: https://datadmon.github.io/actors/fotocasa-property-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# Fotocasa listings API

Homes in Spain from Fotocasa: price, price cuts, size, rooms, coordinates, full description. Read live at each run. 1,000 listings cost $1.

Fotocasa listed 44,090 homes for rent in Spain on 22 December 2026. The median asked was **€1,350 a month**, and 26% came from private owners.

Asking rents of flats and houses that state one.

| Rent asked | Madrid | Barcelona | Valencia | Málaga | Seville |
|---|---|---|---|---|---|
| A month | €1,850 | €2,300 | €1,575 | €1,500 | €1,100 |
| Homes | 8,720 | 3,144 | 2,655 | 800 | 808 |

| Home | City | Province | Size | Price | Price cut |
|---|---|---|---|---|---|
| Penthouse | Lorca | Murcia | 270 m² | € 850,000 |  |
| Penthouse | Oropesa del Mar / Orpesa | Castellón | 100 m² | € 170,000 |  |
| Flat | Manises | Valencia | 55 m² | € 88,000 |  |
| Flat | Manises | Valencia | 60 m² | € 115,100 |  |
| Detached house | Calera y Chozas | Toledo | 292 m² | € 38,400 |  |
| Flat | Murcia | Murcia | 116 m² | € 153,500 |  |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/fotocasa-property-scraper-preview.csv) · Display columns only.

1,000 listings cost $1

[Open on Apify](https://apify.com/data_daemon/fotocasa-property-scraper)

A full $5 Apify credit covers up to 4,999 listings with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 22 Dec 2026

Fotocasa listed **505,400 homes for sale**, 44,090 for rent and 46,800 rooms to share in Spain. One run returned all 44,090 homes for rent in under 3 minutes, each listing once.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 191713715 |
| `url` | https://www.fotocasa.es/es/comprar/vivienda/madrid-capital/aire-ac... |
| `transaction` | sale |
| `propertyType` | apartment |
| `propertySubtype` | ground floor |
| `price` | 415000 |
| `pricePerSqm` | 3990.38 |
| `priceReducedBy` | null |
| `areaSqm` | 104 |
| `rooms` | 3 |

### All 62 fields

`id`, `listingId`, `url`, `transaction`, `propertyType`, `propertySubtype`, `price`, `pricePeriod`, `pricePerSqm`, `priceReducedBy`, `previousPrice`, `areaSqm`, `rooms`, `bathrooms`, `floor`, `floorName`, `condition`, `hasElevator`, `hasTerrace`, `hasBalcony`, `hasGarden`, `hasPool`, `hasParking`, `hasStorageRoom`, `hasAirConditioning`, `hasHeating`, `isFurnished`, `petsAllowed`, `address`, `neighborhood`, `district`, `city`, `area`, `province`, `region`, `postalCode`, `latitude`, `longitude`, `description`, `advertiserType`, `advertiserName`, `advertiserId`, `advertiserUrl`, `developmentName`, `developmentUrl`, `hasVirtualTour`, `publishedAt`, `imageCount`, `imageUrls`, `detailsRead`, `scrapedAt`, `reference`, `plotAreaSqm`, `buildingAge`, `orientation`, `heatingType`, `hotWaterType`, `energyClass`, `energyKwhPerSqm`, `emissionsClass`, `emissionsKgPerSqm`, `equipment`

[OpenAPI definition](https://apify.com/data_daemon/fotocasa-property-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~fotocasa-property-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"transaction": "sale", "propertyTypes": ["apartment", "house"], "locations": ["Madrid"], "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http fotocasa "https://mcp.apify.com/?tools=data_daemon/fotocasa-property-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "fotocasa": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/fotocasa-property-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "fotocasa": {
      "url": "https://mcp.apify.com/?tools=data_daemon/fotocasa-property-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/fotocasa-property-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/fotocasa-property-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/fotocasa-property-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/fotocasa-property-scraper.json).

### All 23 input fields

| Field | What it does |
|---|---|
| `transaction` | Homes and other property for sale, for rent, rooms in shared flats, or rent with an option to buy. |
| `locations` | Empty = all of Spain. One per line: a city (`Madrid`), a district or quarter with its city (`Chamberí, Madrid`), a province (`Málaga provincia`), a region (`Andalucía`), an island (`Mallorca`), a postal code (`28001`), or the address of a results page copied from fotocasa.es with its filters. Accents are optional. The status message says when a place is unknown. |
| `maxResults` | Stop after this many saved listings (50 to start with, about $0.05). Up to 5,000 listings of one search come newest first; a larger search is read in parts, newest first within each part. |
| `propertyTypes` | One or more types. Apartments and houses together are all homes. |
| `includeDetails` | Adds the energy certificate, agency reference, age of the building, plot size, orientation, heating type and the full equipment list. One more request per listing; $0.002 per listing instead of $0.001. Description, coordinates and photos are always included. |
| `minPrice` | Asking price, or monthly rent. Listings without a price are left out when a price limit is set. |
| `maxPrice` | Asking price, or monthly rent. |
| `minArea` | Built area as the advertiser gives it. |
| `maxArea` | Built area as the advertiser gives it. |
| `minRooms` | Number of bedrooms. |
| `maxRooms` | Number of bedrooms. |
| `minBathrooms` | Number of bathrooms. |
| `features` | Only listings the site marks with every one of these features. |
| `condition` | Only listings in one of these conditions. Many advertisers leave the condition out. |
| `construction` | New homes (obra nueva), or everything else. |
| `priceReduced` | Only listings whose price has been lowered. `priceReducedBy` and `previousPrice` tell by how much. |
| `advertiser` | Only private owners, or only agencies. The others are left out and not charged. |
| `postedWithinDays` | Only listings published in the last N days. |
| `onlyNewSinceLastRun` | Remember delivered listing ids in a key-value store named `fotocasa-state` in your account and skip them next time (not charged). |
| `stateName` | Name of the only-new memory. By default it follows sale/rent, property types and places, so different feeds don't mix. |
| `skipIds` | Ids you already have (`191713715`). |
| `includeImages` | All photo URLs in `imageUrls`. |
| `maxResultsPerSearch` | Cap per place and property group. |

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
| Listing | $0.001 | One property listing saved, with description, coordinates and photos. |
| Listing with details | $0.002 | One property listing saved with the fields of its own page (energy certificate, agency reference, building age, equipment...). Charged instead of Listing. |
| Actor start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Fotocasa Barcelona: homes for sale with a price cut (JSON)](https://apify.com/data_daemon/fotocasa-property-scraper/examples/fotocasa-api-barcelona-homes-with-a-price-cut-json)
- [Fotocasa MCP and API | Valencia rentals in the last 7 days](https://apify.com/data_daemon/fotocasa-property-scraper/examples/fotocasa-mcp-api-valencia-flats-for-rent-last-7-days-json)

## When something else fits better

This does not give you: phone numbers and names of private owners; sold prices; the address of a single listing.

- **Fotocasa website and app.** Search and alerts for a person. No export; one listing page at a time.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
