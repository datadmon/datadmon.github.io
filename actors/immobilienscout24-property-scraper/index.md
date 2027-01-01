---
title: "ImmoScout24 listings API: homes in Germany | Daemon Data"
description: "Homes, land and offices in Germany: price or cold rent, size, rooms, address, dates. Read live at each run. 1,000 listings cost $1."
url: https://datadmon.github.io/actors/immobilienscout24-property-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# ImmoScout24 listings API

Homes, land and offices in Germany: price or cold rent, size, rooms, address, dates. Read live at each run. 1,000 listings cost $1.

Across 75,635 German flats for rent on ImmoScout24 on 22 December 2026, the median cold rent asked was **€11.46 per m²**. 23% were offered by private landlords.

Asking rents, not signed leases.

| Cold rent asked | Munich | Berlin | Hamburg | Cologne | Leipzig |
|---|---|---|---|---|---|
| Per m² | €26.05 | €19.04 | €18.42 | €16.29 | €12.18 |
| Flats | 1,674 | 4,505 | 1,120 | 1,007 | 1,851 |

| Listing | City | Rooms | Size | Price | Listed |
|---|---|---|---|---|---|
| Großzügige 4-Zimmer-Dachgeschosswohnung… | Berlin | 4 | 131 m² | € 2,424 a month | 22 Dec 2026 |
| "Wunderschöne Terrassenwohnung mit ca.… | Berlin-Zehlendorf | 2 | 66 m² | € 1,095 a month | 22 Dec 2026 |
| Bright 1-Room Apartment with Modern… | Friedrichshain | 1 | 40 m² | € 1,090 a month | 22 Dec 2026 |
| Voll ausgestattete 2-Zimmer-Whg in… | Berlin-Friedrichshagen | 2 | 52 m² | € 990 a month | 21 Dec 2026 |
| Helle 2-Zimmer-Wohnung mit Balkon und… | Berlin | 2 | 65 m² | € 1,000 a month | 22 Dec 2026 |
| Gemütliche 1 Zimmer Altbauwohnung im… | Berlin | 1 | 32 m² | € 315 a month | 22 Dec 2026 |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/immobilienscout24-property-scraper-preview.csv) · Display columns only.

1,000 listings cost $1

[Open on Apify](https://apify.com/data_daemon/immobilienscout24-property-scraper)

A full $5 Apify credit covers up to 4,999 listings with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 22 Dec 2026

ImmoScout24 listed **83,700 flats for rent** and **242,600 houses for sale** in Germany. One run read the 30,000 newest rental flats in under 3 minutes; another returned all 7,049 houses for rent, and the same feed started again found nothing new and charged for no listing.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | is24-400376321 |
| `url` | https://www.immobilienscout24.de/expose/400376321 |
| `title` | Zuhause mit 2 Zimmern in München Fürstenried |
| `transaction` | rent |
| `propertyType` | apartment |
| `price` | 1400 |
| `currency` | EUR |
| `priceUnit` | per month |
| `pricePerSqm` | 28.57 |
| `areaSqm` | 49 |

### All 92 fields

`id`, `listingId`, `portal`, `country`, `url`, `title`, `transaction`, `propertyType`, `price`, `currency`, `priceUnit`, `priceOnRequest`, `minimumBid`, `pricePerSqm`, `areaSqm`, `plotAreaSqm`, `totalAreaSqm`, `rentableFromSqm`, `rooms`, `address`, `street`, `postalCode`, `city`, `quarter`, `latitude`, `longitude`, `state`, `energyClass`, `advertiserType`, `isProject`, `onlyOnImmoScout24`, `earlyAccessUntil`, `publishedText`, `publishedAt`, `publishedPrecision`, `imageUrls`, `detailsRead`, `scrapedAt`, `district`, `description`, `equipmentText`, `locationText`, `otherText`, `propertySubtype`, `condition`, `interiorQuality`, `yearBuilt`, `lastRenovated`, `floor`, `buildingFloors`, `bedrooms`, `bathrooms`, `usableAreaSqm`, `totalRent`, `serviceCharges`, `heatingCosts`, `heatingIncluded`, `deposit`, `monthlyOwnerCharges`, `rentalIncomePerYear`, `rentMultiple`, `commission`, `isRented`, `availableFrom`, `originalPrice`, `priceRating`, `similarPriceFrom`, `similarPriceTo`, `similarPriceUnit`, `heatingType`, `energySource`, `energyCertificate`, `energyDemandKwh`, `hasBalcony`, `hasGarden`, `hasKitchen`, `hasLift`, `hasCellar`, `isStepFree`, `isFurnished`, `isNewBuild`, `parkingSpaces`, `parkingType`, `petsAllowed`, `internetSpeed`, `facts`, `advertiserReference`, `advertiserName`, `advertiserId`, `advertiserProfileUrl`, `advertiserWebsite`, `imageCount`

[OpenAPI definition](https://apify.com/data_daemon/immobilienscout24-property-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~immobilienscout24-property-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"transaction": "rent", "propertyTypes": ["apartment"], "locations": ["Berlin"], "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http immobilienscout24 "https://mcp.apify.com/?tools=data_daemon/immobilienscout24-property-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "immobilienscout24": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/immobilienscout24-property-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "immobilienscout24": {
      "url": "https://mcp.apify.com/?tools=data_daemon/immobilienscout24-property-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/immobilienscout24-property-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/immobilienscout24-property-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/immobilienscout24-property-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/immobilienscout24-property-scraper.json).

### All 25 input fields

| Field | What it does |
|---|---|
| `transaction` | Listings for rent or for sale. |
| `locations` | Empty = all of Germany. One per line: a city, quarter, district or state (`Berlin`, `Köln Ehrenfeld`, `München (Kreis)`, `Bayern`), a postal code (`10115`), or the address of a results page copied from immobilienscout24.de with its filters: a city, an area drawn on the map, a radius around an address, or a page such as `mehrfamilienhaus-kaufen`, `dachgeschosswohnung-mieten` or `3-zimmer-wohnung-mieten`. English names such as `Munich` work too. The address of a single listing (`/expose/...`) is not read. The status message says how a name was read and what was left out. |
| `maxResults` | Stop after this many saved listings (50 to start with, about $0.05). |
| `propertyTypes` | Each type is its own search. Rooms and furnished flats exist for rent only, investment property and foreclosures for sale only. |
| `includeDetails` | Adds the description, warm rent, service charges, deposit, year built, floor, condition, heating, energy data, features, agency and all photos. One more request per listing; $0.002 per listing instead of $0.001. |
| `minPrice` | Rent per month, or purchase price. With a limit set, listings that name no price are left out and not charged. Furnished flats priced per day or week are compared by what they cost for a month (30 days). |
| `maxPrice` | Rent per month, or purchase price. With a limit set, listings that name no price are left out and not charged. Furnished flats priced per day or week are compared by what they cost for a month (30 days). |
| `rentType` | For flats and houses for rent: whether the two price fields above mean the cold rent or the warm rent (with service charges). |
| `minArea` | Living area; plot for land; net floor space for commercial property. |
| `maxArea` | Living area; plot for land; net floor space for commercial property. |
| `minRooms` | As counted in Germany, half rooms allowed (2.5). Kitchen and bathroom are not counted. For flats, houses and furnished flats. Listings that state no number of rooms are left out and not charged. |
| `maxRooms` | As counted in Germany, half rooms allowed (2.5). For flats, houses and furnished flats. Listings that state no number of rooms are left out and not charged. |
| `minBuildYear` | Flats and houses. Listings that state no year are left out and not charged. The year itself (`yearBuilt`) stands on the listing's own page. |
| `maxBuildYear` | Flats and houses. Listings that state no year are left out and not charged. The year itself (`yearBuilt`) stands on the listing's own page. |
| `newBuildOnly` | Flats and houses marked as new build. |
| `features` | Only listings with all of these. The site cannot filter every type by every feature. Not possible: houses for sale by balcony, garden, kitchen or lift; houses for rent by balcony, garden or lift; furnished flats by balcony or garden; halls by balcony, garden, kitchen, cellar or guest toilet; shops, restaurants, hotels and other commercial property by balcony, garden or kitchen; rooms and offices by anything except step-free access. Such a type is then not searched, and the status message says so. |
| `keywords` | Only listings whose text contains this, e.g. `Altbau` or `Dachterrasse`. |
| `advertiser` | Only private advertisers, or only agents and companies. The others are left out and not charged. |
| `postedWithinDays` | Only listings first published in the last N days. 1 = the last 24 hours. |
| `includeEarlyAccess` | Some new rentals can be answered only by the site's paying members for the first days. Turn off to leave them out; they are then not charged. `earlyAccessUntil` says when that ends. |
| `onlyNewSinceLastRun` | Remember delivered listing ids in a key-value store named `immobilienscout24-state` in your account and skip them next time (not charged). |
| `stateName` | Name of the only-new memory. By default it follows rent/sale, property types and places, so different feeds don't mix. |
| `skipIds` | Ids you already have (`is24-171105815` or `171105815`). |
| `includeImages` | Photo URLs in `imageUrls`. |
| `maxResultsPerSearch` | Cap per place and property type. |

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
| Listing with details | $0.002 | One property listing saved with the fields of its own page (warm rent, costs, year built, energy data, description...). Charged instead of Listing. |
| Actor start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [ImmoScout24 Berlin: flats for rent of the last 24 hours (JSON)](https://apify.com/data_daemon/immobilienscout24-property-scraper/examples/immobilienscout24-api-berlin-flats-for-rent-last-24-hours-json)
- [Immobilien-Crawler: Eigentumswohnungen in Hamburg (CSV, JSON)](https://apify.com/data_daemon/immobilienscout24-property-scraper/examples/immobilien-crawler-eigentumswohnungen-hamburg-csv-json)
- [Wohnungssuche-Bot für neue Mietwohnungen in Köln | ImmoScout24](https://apify.com/data_daemon/immobilienscout24-property-scraper/examples/wohnungssuche-bot-koeln-neue-mietwohnungen-immoscout24)

## When something else fits better

This does not give you: Austria and Switzerland; names of private advertisers and phone numbers; sold prices.

- **ImmoScout24 website and app.** Search and alerts for a person. No export; one listing page at a time.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
