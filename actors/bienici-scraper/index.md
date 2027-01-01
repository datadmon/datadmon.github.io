---
title: "Bien'ici listings API: homes in France | Daemon Data"
description: "Homes in France from Bien'ici: price, agency fees, size, rooms, energy class, coordinates. Read live at each run. 1,000 listings cost $1.50."
url: https://datadmon.github.io/actors/bienici-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# Bien'ici listings API

Homes in France from Bien'ici: price, agency fees, size, rooms, energy class, coordinates. Read live at each run. 1,000 listings cost $1.50.

Of 43,270 French flats for rent read from Bien'ici on 22 December 2026, 96% stated an energy class. **5% of those were F or G**. The median rent asked was €672 a month.

One run that ended at its cost limit, so not every flat in France.

| Energy class | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| Flats | 1,242 | 2,089 | 12,628 | 15,139 | 8,633 | 1,933 | 2 |

| Home | City | Rooms | Size | Energy class | Price |
|---|---|---|---|---|---|
| Apartment | Besançon | 5 | 93 m² | D | € 120,231 |
| House | Ambert | 9 | 146 m² | F | € 197,000 |
| House | Cotignac | 5 | 130 m² | C | € 598,000 |
| Apartment | Fréjus | 3 | 61 m² | C | € 189,000 |
| House | Orléans | 10 | 160 m² | D | € 321,000 |
| House | Condrieu | 7 | 116 m² | G | € 325,500 |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/bienici-scraper-preview.csv) · Display columns only.

1,000 listings cost $1.50

[Open on Apify](https://apify.com/data_daemon/bienici-scraper)

A full $5 Apify credit covers up to 3,332 listings with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 22 Dec 2026

Bien'ici listed about **61,300 flats and houses for rent** in France. The site shows at most 2,500 listings per search; the Actor splits larger searches, and one run read 48,799 rentals before it reached its cost limit, each listing once.

## How do fees affect the price per m²?

Bien’ici supplies `pricePerSqm`. In four sample exports on 23–26 December 2026, 15 of 172 sale rows with a rate differed by more than 3% when we divided `price` by `areaSqm`. For all 15, using `priceWithoutFees` instead put the calculation within 3% of the listed rate. A listing can appear in more than one sample.

For a consistent comparison, choose one price basis and divide it by the area. Leave the result blank when that price or a positive area is missing. Compare single homes separately from developments with price or size ranges.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | citya-1-868-TAPP868-970992 |
| `url` | https://www.bienici.com/annonce/citya-1-868-TAPP868-970992 |
| `title` | Appartement |
| `description` | Rue Pietra Scritta, à proximité immédiate de la gare routière... |
| `transaction` | sale |
| `propertyType` | apartment |
| `price` | 285000 |
| `pricePerSqm` | 5399.77 |
| `priceHasDecreased` | false |
| `feesPaidBy` | seller |

### All 71 fields

`id`, `url`, `title`, `description`, `transaction`, `propertyType`, `isNewBuild`, `price`, `priceTo`, `pricePerSqm`, `priceHasDecreased`, `priceWithoutFees`, `agencyFeePercent`, `feesPaidBy`, `rentWithoutCharges`, `rentCharges`, `deposit`, `tenantFees`, `furnished`, `availableFrom`, `areaSqm`, `areaToSqm`, `landAreaSqm`, `rooms`, `roomsTo`, `bedrooms`, `bathrooms`, `showerRooms`, `toilets`, `floor`, `buildingFloors`, `yearBuilt`, `heating`, `exposure`, `energyClass`, `energyKwhPerSqm`, `emissionsClass`, `emissionsKgPerSqm`, `yearlyEnergyCostMin`, `yearlyEnergyCostMax`, `parkingPlaces`, `hasElevator`, `hasBalcony`, `hasTerrace`, `hasGarden`, `hasPool`, `hasCellar`, `needsWork`, `inCondominium`, `condominiumLots`, `condominiumFeesPerYear`, `city`, `postalCode`, `departmentCode`, `district`, `inseeCode`, `latitude`, `longitude`, `coordinatesPrecision`, `coordinatesRadiusM`, `advertiserType`, `advertiserName`, `reference`, `isExclusiveMandate`, `has3dTour`, `publishedAt`, `modifiedAt`, `imageCount`, `imageUrls`, `scrapedAt`, `adType`

[OpenAPI definition](https://apify.com/data_daemon/bienici-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~bienici-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"transaction": "sale", "propertyTypes": ["apartment", "house"], "locations": ["Paris 11"], "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http bienici "https://mcp.apify.com/?tools=data_daemon/bienici-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "bienici": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/bienici-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "bienici": {
      "url": "https://mcp.apify.com/?tools=data_daemon/bienici-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/bienici-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/bienici-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/bienici-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/bienici-scraper.json).

### All 19 input fields

| Field | What it does |
|---|---|
| `transaction` | Listings for sale (achat) or for rent (location). |
| `locations` | Empty = all of France. One per line: a city (`Paris`, `Lyon`), an arrondissement (`Paris 11`), a postal code (`75011`), a department (`Haute-Savoie`), a region (`Bretagne`, `Île-de-France`), or the address of a search page copied from bienici.com with its filters. Accents are optional. Names are checked with the site's own location search, and the status message says when one is unknown. |
| `maxResults` | Stop after this many saved listings (50 to start with, about $0.08). Up to 2,500 listings of one search come newest first; a larger search is read in parts, newest first within each part. |
| `propertyTypes` | One or more types. All of them are read in one search per location. |
| `minPrice` | Sale price, or monthly rent. |
| `maxPrice` | Sale price, or monthly rent. |
| `minArea` | Living area; for land, the plot. |
| `maxArea` | Living area; for land, the plot. |
| `minRooms` | Rooms without kitchen and bathroom, as French listings count them. |
| `maxRooms` | Rooms without kitchen and bathroom, as French listings count them. |
| `minBedrooms` | Number of bedrooms. |
| `furnished` | For rentals: only furnished or only unfurnished homes. |
| `postedWithinDays` | Only listings the site dates to the last N days (1 = the last 24 hours). Listings without a date are left out. |
| `includeDevelopments` | Also return developers' programmes (price and size ranges instead of one home). Left out by default, and then not charged. New homes sold one by one are always included. |
| `onlyNewSinceLastRun` | Remember delivered listing ids in a key-value store named `bienici-state` in your account and skip them next time (not charged). |
| `stateName` | Name of the only-new memory. By default it follows sale/rent, property types and locations, so different feeds don't mix. |
| `skipIds` | Ids you already have. |
| `includeImages` | All photo URLs in `imageUrls`. |
| `maxResultsPerSearch` | Cap per location. |

## Price

Rows left out by your filters or by only-new mode are free.

| Listings | List fees with one start unit |
|---|---|
| 100 | $0.151 |
| 1,000 | $1.501 |
| 10,000 | $15.001 |
| 100,000 | $150.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Listing | $0.0015 | One Bien'ici listing saved, with description, energy report, coordinates and photos. |
| Actor start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [API annonces immobilières | Maisons à vendre à Nantes et DPE](https://apify.com/data_daemon/bienici-scraper/examples/api-annonces-immobilieres-maisons-a-vendre-nantes-dpe-json)

## When something else fits better

This does not give you: phone numbers and e-mail addresses; sold prices; the address of a single listing.

- **Bien'ici website and app.** Search and alerts for a person. No export; one listing page at a time.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [ZAP and VivaReal listings](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
