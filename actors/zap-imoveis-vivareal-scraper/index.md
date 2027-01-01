---
title: "ZAP Imóveis and VivaReal API: Brazil listings | Daemon Data"
description: "Export homes for sale or rent in Brazil by city and bairro. Compare price, condo fee, IPTU and area in CSV or JSON. 1,000 listings cost $1."
url: https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# ZAP Imóveis and VivaReal API

Export homes for sale or rent in Brazil by city and bairro. Compare price, condo fee, IPTU and area in CSV or JSON. 1,000 listings cost $1.

[Montar busca em português](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/#imoveis) · [API input](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/#call)

New flats for sale on ZAP in the last days of October 2026 asked **R$ 11,209 per m²** in São Paulo and **R$ 6,475** in Rio de Janeiro at the median.

Listings created from 28 to 31 October 2026, asking prices. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| City | New flats read | Median per m² | Median condo fee | State a condo fee |
|---|---|---|---|---|
| São Paulo | 2,663 | R$ 11,209 | R$ 963 | 91% |
| Rio de Janeiro | 2,796 | R$ 6,475 | R$ 900 | 91% |

| Listing | Neighbourhood | City | Size | Condo fee | Price |
|---|---|---|---|---|---|
| Apartamento com 3 Quartos à venda, 133m² | Cidade Monções | São Paulo | 133 m² | R$ 2,000 | R$ 2,300,000 |
| Apartamento com 2 Quartos à venda, 96m² | Higienópolis | São Paulo | 96 m² | R$ 1,371 | R$ 1,500,000 |
| Apartamento com 2 Quartos à venda, 44m² | Brás | São Paulo | 44 m² | R$ 400 | R$ 399,999 |
| Apartamento com 3 Quartos à venda, 198m² | Santa Cecília | São Paulo | 198 m² | R$ 3,061 | R$ 2,200,000 |
| Apartamento com 2 Quartos à venda, 105m² | Pinheiros | São Paulo | 105 m² | R$ 2,000 | R$ 2,000,000 |
| Apartamento com 3 Quartos à venda, 126m² | Perdizes | São Paulo | 126 m² | R$ 2,030 | R$ 1,600,000 |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/zap-imoveis-vivareal-scraper-preview.csv) · Display columns only.

1,000 listings cost $1

[Open on Apify](https://apify.com/data_daemon/zap-imoveis-vivareal-scraper)

A full $5 Apify credit covers up to 4,999 listings with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Como exportar anúncios do ZAP Imóveis e do VivaReal

Monte uma busca por cidade ou bairro e leve os anúncios para Excel, CSV ou JSON. Compare preço anunciado, área útil, condomínio e IPTU quando disponíveis. O valor anunciado pode mudar até o fechamento do negócio.

Estimativa para uma execução com até 1 GB de memória, sem a assinatura da Apify. Confira o saldo e o limite de gastos da sua conta. A busca pode retornar menos anúncios.

```
{
  "locations": [
    "São Paulo, SP"
  ],
  "business": "sale",
  "portals": [
    "zap"
  ],
  "maxResults": 50
}
```

Copie o JSON e substitua toda a entrada no modo JSON. Confira os filtros e o custo máximo. Abrir o formulário é grátis. Iniciar a busca gera cobrança.

[Abrir formulário na Apify ↗](https://console.apify.com/actors/RBeudBKQMko3wcD0p?addFromActorId=RBeudBKQMko3wcD0p)

### Preciso consultar os dois portais?

Em quatro bairros, 1.610 dos 1.612 códigos de anúncio da nossa amostra de outubro de 2026 apareceram em ambos. Ao escolher os dois portais, cada código sai uma vez por execução. Imóveis anunciados sob códigos diferentes ainda podem se repetir.

Para comparar aluguel por bairro, filtre por tipo de imóvel e use `priceBrl` e `usableAreaSqm` apenas quando a área for positiva. O condomínio mensal fica em `monthlyCondoFeeBrl` e o IPTU anual em `yearlyIptuBrl`. Um campo vazio indica uma informação ausente.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | 2920089342 |
| `portal` | Zap Imóveis |
| `url` | https://www.zapimoveis.com.br/imovel/venda-apartamento-4-quartos-c... |
| `title` | Apartamento com 4 Quartos à venda, 153m² |
| `business` | sale |
| `priceBrl` | 1300000 |
| `monthlyCondoFeeBrl` | 2395 |
| `yearlyIptuBrl` | 5000 |
| `pricePerSqmBrl` | 8496.73 |
| `usableAreaSqm` | 153 |

### All 44 fields

`id`, `portal`, `url`, `title`, `business`, `listingType`, `priceBrl`, `rentalPeriod`, `monthlyCondoFeeBrl`, `yearlyIptuBrl`, `pricePerSqmBrl`, `usableAreaSqm`, `totalAreaSqm`, `bedrooms`, `bathrooms`, `suites`, `parkingSpaces`, `unitTypes`, `unitSubTypes`, `usageTypes`, `unitFloor`, `floors`, `constructionStatus`, `condominiumName`, `amenities`, `street`, `streetNumber`, `neighborhood`, `zone`, `city`, `state`, `stateCode`, `zipCode`, `latitude`, `longitude`, `createdAt`, `updatedAt`, `publicationType`, `advertiserName`, `advertiserCreci`, `advertiserId`, `imageCount`, `imageUrls`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/zap-imoveis-vivareal-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~zap-imoveis-vivareal-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"locations": ["São Paulo, SP"], "business": "sale", "portals": ["zap"], "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http zap-imoveis-vivareal "https://mcp.apify.com/?tools=data_daemon/zap-imoveis-vivareal-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "zap-imoveis-vivareal": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/zap-imoveis-vivareal-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "zap-imoveis-vivareal": {
      "url": "https://mcp.apify.com/?tools=data_daemon/zap-imoveis-vivareal-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/zap-imoveis-vivareal-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/zap-imoveis-vivareal-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/zap-imoveis-vivareal-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/zap-imoveis-vivareal-scraper.json).

### All 19 input fields

| Field | What it does |
|---|---|
| `locations` | One per line: "City, UF" (e.g. `São Paulo, SP`, `Curitiba, PR`, `Belo Horizonte, MG`) or a state code alone (`SC`) for the whole state. Also accepted: `Neighborhood, City, UF` (`Moema, São Paulo, SP`), a city without the state, and a search link copied from zapimoveis.com.br or vivareal.com.br (its city, neighborhood and sale or rent are used). Each location is its own search. Names are checked against the portals' own location search, so accents are optional (`Sao Jose do Rio Preto, SP`); the run's status message says when a name is unknown. |
| `business` | Listings for sale (`sale`) or for rent (`rent`; `priceBrl` is the rent per `rentalPeriod`, monthly by default). |
| `includeShortStays` | Rentals only: also return listings priced per day (temporada / short stays). Off by default, so every rent is monthly. |
| `portals` | `zap` (zapimoveis.com.br), `vivareal` (vivareal.com.br) or both. Both portals belong to OLX Brasil and read one listing database (1,610 of 1,612 listings were on both in a 31 Oct 2026 test), so one portal is enough; with both selected a listing id is delivered once. |
| `listingType` | `used`: properties listed by owners and agencies (resale and rentals). `development`: new launches (lançamentos) from developers. `both`: run both. |
| `neighborhoods` | Bairro names as the portals spell them, e.g. `Pinheiros`, `Moema`, `Copacabana`. Each neighborhood is searched in every location. |
| `propertyTypes` | Keep only these types: `apartment`, `house`, `condominium` (casa de condomínio), `penthouse`, `flat`, `studio`, `land`, `commercial`, `office`, `warehouse`, `farm`, `parking`, or a raw code such as `APARTMENT`. Checked on each listing; others are not charged. |
| `minPrice` | Sale price, or monthly rent for rentals. Leave empty for no limit. |
| `maxPrice` | Sale price, or monthly rent for rentals. Leave empty for no limit. |
| `minBedrooms` | Keep listings with at least this many bedrooms. |
| `minArea` | Keep listings with at least this usable area. |
| `postedWithinDays` | Only listings created in the last N days (by the portal's `createdAt`). With the default newest-first order the run stops reading a search once it reaches older listings. |
| `sortBy` | `newest` (created date, newest first) or `relevance` (the portal's default order). |
| `includeImages` | Up to 10 photo URLs per listing in `imageUrls`. |
| `maxResultsPerSearch` | Cap per location (and neighborhood). Searches with more than ~1,000 listings are split into price bands automatically. |
| `maxResults` | Stop after this many saved listings (default 50, about $0.05). 0 = no cap (the run's maximum cost still applies). |
| `onlyNewSinceLastRun` | Remember delivered listing ids in a key-value store named `zap-vivareal-state` in your account and skip them next time (not charged). |
| `stateName` | Name of the only-new memory. By default it follows portals, sale/rent, locations and neighborhoods, so different feeds don't mix. |
| `skipIds` | Listing ids you already have. |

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
| Listing | $0.001 | One property listing saved to the dataset: price, condo fee, IPTU, areas, rooms, address with coordinates, created date, agency and CRECI, photos. Listings skipped by only-new mode, skipIds or the filters are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [São Paulo apartments for rent listed this week (Zap + VivaReal)](https://apify.com/data_daemon/zap-imoveis-vivareal-scraper/examples/zap-imoveis-vivareal-api-sao-paulo-apartments-for-rent)

## When something else fits better

This does not give you: registered sale prices (listings carry asking prices).

- **Zap Imóveis and VivaReal websites.** Search and alerts for a person. No export; listing pages one at a time.

## Close by

- [Dubai rent contracts](https://datadmon.github.io/actors/dubai-rent-contracts/)
- [Dubai property sales](https://datadmon.github.io/actors/dubai-property-transactions/)
- [Abu Dhabi property sales](https://datadmon.github.io/actors/abu-dhabi-property-transactions/)
- [Dubai building projects](https://datadmon.github.io/actors/dubai-real-estate-projects/)
- [Idealista listings](https://datadmon.github.io/actors/idealista-scraper/)
