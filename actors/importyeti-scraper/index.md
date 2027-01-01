---
title: "ImportYeti data API: US import records | Daemon Data"
description: "US bills of lading: importer, supplier, country, weight, containers, cargo. The latest ones at each run. 1,000 shipments cost $2."
url: https://datadmon.github.io/actors/importyeti-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# ImportYeti data API

US bills of lading: importer, supplier, country, weight, containers, cargo. The latest ones at each run. 1,000 shipments cost $2.

Of 151 Walmart shipments read from 9 to 24 December 2026, **80% came from suppliers in China**. They arrived from 29 November 2026 on; the newest was dated 15 December 2026.

Our check reads one importer. 38 of our 41 checks from 4 November to 24 December 2026 returned rows. Last check without rows: 8 December 2026.

| Supplier in | China | Hong Kong | Taiwan |
|---|---|---|---|
| Shipments | 121 | 24 | 4 |

| Arrived | Importer | Supplier | From | Weight |
|---|---|---|---|---|
| 12 Dec 2026 | Wal Mart | Expeditors O/B Zuru Llc Room | Hong Kong | 10,082 kg |
| 12 Dec 2026 | Wal Mart | Expeditors O/B Wuxi Housetex | China | 13,231 kg |
| 12 Dec 2026 | Wal Mart | Expeditors O/B Seasonal Visions | China | 4,154 kg |
| 12 Dec 2026 | Wal Mart | Expeditors O/B Hangzhou | China | 4,031 kg |
| 12 Dec 2026 | Wal Mart | Expeditors O/B Hangzhou | China | 3,799 kg |
| 12 Dec 2026 | Wal Mart | Expeditors O/B Hangzhou | China | 4,309 kg |

Six real rows, read on 16 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/importyeti-scraper-preview.csv) · Display columns only.

1,000 shipments cost $2

[Open on Apify](https://apify.com/data_daemon/importyeti-scraper)

A full $5 Apify credit covers up to 2,499 shipments with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## How many bills will you get?

The limit is a ceiling. On 17 December 2026 the Walmart, Home Depot and IKEA Supply example returned one dated bill per company. It skipped 27 hidden entries without shipment fees. At today’s list prices the three bills and one start cost $0.007. Public coverage can change or drop to zero. Check `RUN-SUMMARY.limitedPages` for the count on each affected page.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | ONEYDELG34285600 |
| `importer` | Wal Mart |
| `date` | 2026-10-28 |
| `billOfLading` | ONEYDELG34285600 |
| `supplier` | Arjan Impex P Ltd |
| `supplierCountry` | India |
| `supplierAddress` | Industrial Estate Sonipat ... Hr 131001 In |
| `weightKg` | 598 |
| `quantity` | 314 |
| `quantityUnit` | CTN |

### All 43 fields

`id`, `importer`, `importerUrl`, `importerAddress`, `importerCountry`, `importerCountryCode`, `supplier`, `supplierUrl`, `supplierAddress`, `supplierCountry`, `supplierCountryCode`, `date`, `billOfLading`, `masterBillOfLading`, `houseBillOfLading`, `billType`, `weightKg`, `quantity`, `quantityUnit`, `containers`, `description`, `shippingRoute`, `estimatedShippingCostUsd`, `pageType`, `name`, `url`, `address`, `website`, `otherWebsites`, `mostRecentShipment`, `totalShipments`, `shipmentsLast12Months`, `avgTeuPerMonth`, `avgTeuPerShipment`, `estimatedTotalShippingCostUsd`, `topSuppliers`, `topImporters`, `hsCodes`, `topLanes`, `billTypes`, `monthlyShipments`, `databaseUpdated`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/importyeti-scraper/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~importyeti-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"companies": ["walmart"], "output": "shipments", "maxResults": 100}'
```

### Claude Code

```
claude mcp add --transport http importyeti "https://mcp.apify.com/?tools=data_daemon/importyeti-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "importyeti": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/importyeti-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "importyeti": {
      "url": "https://mcp.apify.com/?tools=data_daemon/importyeti-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/importyeti-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/importyeti-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/importyeti-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/importyeti-scraper.json).

### All 10 input fields

| Field | What it does |
|---|---|
| `companies` | Company names or ImportYeti URLs, e.g. `Walmart`, `ikea-supply`, `https://www.importyeti.com/company/wal-mart`. A name is turned into the page address (`Ikea Supply` becomes /company/ikea-supply); if it is not found, copy the exact URL from importyeti.com. |
| `suppliers` | Supplier names or ImportYeti supplier URLs, e.g. `https://www.importyeti.com/supplier/foxconn`. Shipments then list the US importers they ship to. |
| `output` | `shipments` returns dated bills with visible numbers. A public page can show just one bill or none. Hidden entries cost no shipment fee. See RUN-SUMMARY for limited pages. `profile` returns one row per company with available totals, trading partners, HS codes, port lanes and monthly shipments. |
| `shippedWithinDays` | Shipments mode: keep bills of lading dated within the last N days. |
| `maxShipmentsPerCompany` | Read up to this many visible bills per page before your date and exclusion filters. The maximum is 50. A page can expose fewer bills. |
| `topSuppliers` | Profile mode: how many suppliers (company pages) or US buyers (supplier pages) to include, up to 50, largest first. |
| `maxResults` | Stop after this many saved rows (default 100). |
| `onlyNewSinceLastRun` | Shipments: skip bills of lading delivered by earlier runs. Profiles: deliver a company again only after it has a newer shipment. Memory is kept in a key-value store named `importyeti-state` (skipped rows are not charged). |
| `stateName` | By default it follows the output and the company list. |
| `skipIds` | Bill of lading numbers (shipments) or `company/<slug>` ids (profiles) you already have. Not saved, not charged. |

## Price

Rows left out by your filters or by only-new mode are free.

| Shipments | List fees with one start unit |
|---|---|
| 100 | $0.201 |
| 1,000 | $2.001 |
| 10,000 | $20.001 |
| 100,000 | $200.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Shipment | $0.002 | One bill of lading saved to the dataset: date, supplier and country, weight, quantity, containers, cargo description, route, estimated freight cost. Rows skipped by only-new mode, skipIds or the date filter are never charged. |
| Company profile | $0.01 | One company profile saved to the dataset: totals, up to 50 suppliers with volumes and HS codes, HS-code breakdown, port lanes and the 24-month shipment trend. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Latest bills of lading: Walmart, Home Depot, IKEA (ImportYeti)](https://apify.com/data_daemon/importyeti-scraper/examples/importyeti-bill-of-lading-api-walmart-home-depot-ikea)

## When something else fits better

This does not give you: air and land shipments; imports into other countries.

- **ImportYeti website.** Free search of US customs bills of lading. One company page at a time; no export or alerts.
- **ImportYeti's official API (data.importyeti.com).** REST endpoints for company profiles, shipments and search. Needs an ImportYeti account, API key and prepaid data credits; this Actor bills per row on your Apify account instead.
- **Paid trade-data platforms.** Global customs data, contacts, analytics. Team subscriptions; more than a per-company shipment watch needs.

## Close by

- [New companies in India](https://datadmon.github.io/actors/india-new-company-registrations/)
- [Indian company lookup](https://datadmon.github.io/actors/india-company-data/)
- [UK insolvency notices](https://datadmon.github.io/actors/uk-gazette-insolvency-notices/)
- [Saudi government tenders](https://datadmon.github.io/actors/saudi-etimad-tenders/)
- [Company website finder](https://datadmon.github.io/actors/company-domain-finder/)
