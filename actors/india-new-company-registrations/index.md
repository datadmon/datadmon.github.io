---
title: "Newly registered companies in India API: MCA data | Daemon Data"
description: "New Indian companies: name, CIN, type, state, activity, capital, registered office. New names every working day. 1,000 companies cost $3."
url: https://datadmon.github.io/actors/india-new-company-registrations/
updated: 2027-01-01
publisher: Daemon Data
---

# Newly registered companies in India API

New Indian companies: name, CIN, type, state, activity, capital, registered office. New names every working day. 1,000 companies cost $3.

From 1 to 29 October 2026 the busiest day was the 5th, with **1,366 new companies**. 85% of all companies registered in those days are private limited.

Counted in all companies dated 1 to 29 October 2026, read on 30 October. 40 of our 41 checks from 4 November to 24 December 2026 returned rows. Last check without rows: 4 November 2026.

| Kind of company | Private limited | Non-profit (Section 8) | One-person | Foreign subsidiary | Public limited |
|---|---|---|---|---|---|
| Registered 1 to 29 October | 15,005 | 1,302 | 1,045 | 182 | 71 |

| Incorporated | Company | Activity | State | Paid-up capital |
|---|---|---|---|---|
| 21 Dec 2026 | 3 Am Intractive Private Limited | Computer programming, consultancy… | Delhi | ₹100,000 |
| 21 Dec 2026 | 3G Zappit Micro Business Platform… | Computer programming, consultancy… | Delhi | ₹100,000 |
| 21 Dec 2026 | 5Star Fashion Wala Private Limited | Retail trade, except of motor… | Uttar Pradesh | ₹100,000 |
| 21 Dec 2026 | 9Paisa Loan Advisory Private Limited | Activities auxiliary to financial… | Maharashtra | ₹100,000 |
| 21 Dec 2026 | Aadhiyogi Steel (Opc) Private Limited | Wholesale trade, except of motor… | Maharashtra | ₹100,000 |
| 21 Dec 2026 | Aaditva Engicorp Private Limited | Manufacture of fabricated metal… | Maharashtra | ₹100,000 |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/india-new-company-registrations-preview.csv) · Display columns only.

1,000 companies cost $3

[Open on Apify](https://apify.com/data_daemon/india-new-company-registrations)

A full $5 Apify credit covers up to 1,666 companies with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

[Check CINs from your export](https://datadmon.github.io/actors/india-company-data/#company-files)

## Look up companies from your export

Download the registrations as CSV, JSON or JSONL. Keep the `cin` field. The [company list checker](https://datadmon.github.io/actors/india-company-data/#company-files) combines files on your device, removes duplicate CINs and lets you exclude IDs you have already checked. Review the list and fee before you order.

Lookups are a separate paid run. They can add the current status, board and company website. Recent registrations may be missing from the lookup source or have incomplete records. Join the results to your original list by CIN and keep rows without a match for review.

## What is in a row

| Field | Example from a real record |
|---|---|
| `cin` | U47990HR2026PTC152212 |
| `name` | 9BARS COFFEE PRIVATE LIMITED |
| `url` | https://companies.dubleu.co/company/9bars-coffee-private-limited-U... |
| `registrationDate` | 2026-10-28 |
| `registrationNumber` | 152212 |
| `status` | active |
| `companyType` | Private Limited |
| `companyTypeCode` | PTC |
| `listed` | false |
| `roc` | RoC-Haryana |

### All 33 fields

`cin`, `name`, `url`, `registrationDate`, `registrationNumber`, `status`, `companyType`, `companyTypeCode`, `listed`, `roc`, `state`, `cinStateCode`, `category`, `subCategory`, `companyClass`, `activity`, `activityUrl`, `nicCode`, `listingStatus`, `authorizedCapitalInr`, `paidUpCapitalInr`, `registeredAddress`, `pincode`, `directorsCount`, `lastAgmDate`, `lastFinancialsDate`, `detailsIncluded`, `source`, `scrapedAt`, `isCached`, `dataStatus`, `collectedAt`, `servedAt`

[OpenAPI definition](https://apify.com/data_daemon/india-new-company-registrations/api/openapi)

## Good to know

- **Daily feed shape.** The register lists incorporations by date. Read the newest date (`recentDates: 1`) or the last three with only-new mode, and nothing is charged twice.
- **Filter before paying.** Company type, state (both from the CIN) and name keywords are checked before any company page is opened; activity keywords and RoC names are checked on the page. Rows outside your filters are never charged.
- **Business facts only.** The row is the company: CIN, type, RoC, state, activity, capital, registered office. No personal data of directors.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~india-new-company-registrations/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"recentDates": 3, "companyTypes": ["opc", "private"], "states": ["Karnataka"], "includeDetails": true, "maxResults": 50}'
```

### Claude Code

```
claude mcp add --transport http india-new-company-registrations "https://mcp.apify.com/?tools=data_daemon/india-new-company-registrations"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "india-new-company-registrations": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/india-new-company-registrations"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "india-new-company-registrations": {
      "url": "https://mcp.apify.com/?tools=data_daemon/india-new-company-registrations"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/india-new-company-registrations`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/india-new-company-registrations.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/india-new-company-registrations.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/india-new-company-registrations.json).

### All 13 input fields

| Field | What it does |
|---|---|
| `recentDates` | Take the N newest incorporation dates the register lists (1 = the latest day, usually 300-1,000 companies). Ignored when `dates` or `fromDate`/`toDate` are set. For a daily schedule use 2 or 3 with only-new mode, so late additions to earlier days are picked up once. During a source outage this selects the newest available real data; cached rows are explicitly dated and marked. |
| `dates` | Specific incorporation dates as YYYY-MM-DD, e.g. `2026-10-28`. Each date is read in full (all pages). |
| `fromDate` | Start of a date range (YYYY-MM-DD, inclusive). Every listed incorporation date from here to `toDate` (or the newest) is read. |
| `toDate` | End of the date range (YYYY-MM-DD, inclusive). |
| `companyTypes` | Only these types (read from the CIN before any page is opened; filtered-out companies are not charged). |
| `states` | Only companies whose state or RoC contains one of these words, e.g. `Maharashtra`, `Karnataka`, `Delhi`, `KA`, `RoC-Bangalore`. State names and codes are matched against the state code in the CIN before any company page is opened (fast); RoC names and LLPs are checked on the company page. Rows outside the filter are never charged. |
| `activityKeywords` | Only companies whose NIC activity description or 5-digit NIC code contains one of these, e.g. `software`, `real estate`, `62011`, `retail trade`. Checked on the company page. |
| `nameKeywords` | Only companies whose name contains one of these words, e.g. `foundation`, `technologies`, `hospitality`. Checked before any page is opened. |
| `includeDetails` | Read the company page for status, RoC, state, category, class, activity, capital, registered office and the number of directors. Off = listing fields only (name, CIN and what the CIN encodes: type, NIC code, state code, year), which is faster. Same price either way. Fallback sources may supply fewer details; absent fields stay null and detailsIncluded indicates whether a public detail profile was read. |
| `maxResults` | Stop after this many saved companies (default 25, about $0.076 including run start). 0 = no cap (the run maximum cost still applies). |
| `onlyNewSinceLastRun` | For schedules: remember delivered CINs (in a named key-value store in your account) and save only companies that earlier runs with the same filters did not deliver. Skipped companies are not charged. |
| `stateName` | Name of the only-new memory. Empty = derived from the filters (dates do not change it). |
| `skipIds` | CINs (or LLPINs) you already have. |

## Price

Rows left out by your filters or by only-new mode are free.

| Companies | List fees with one start unit |
|---|---|
| 100 | $0.301 |
| 1,000 | $3.001 |
| 10,000 | $30.001 |
| 100,000 | $300.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Company | $0.003 | One newly incorporated company saved to the dataset: name, CIN, incorporation date, type, RoC, state, category and class, NIC activity, authorised and paid-up capital, registered office with PIN code, number of directors. Companies skipped by only-new mode, skipIds or the filters are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [New companies registered in India on the latest day (MCA feed)](https://apify.com/data_daemon/india-new-company-registrations/examples/new-companies-india-latest-day)

## When something else fits better

This does not give you: director names (not collected); complete LLP coverage.

- **MCA portal (mca.gov.in) master data.** Official lookup of one company by CIN or name. One company at a time behind a captcha; no daily list or export.
- **Paid company-data platforms.** Financials, directors and filings. Subscriptions priced per seat or per report; overkill for a daily new-incorporations list.

## Close by

- [Indian company lookup](https://datadmon.github.io/actors/india-company-data/)
- [UK insolvency notices](https://datadmon.github.io/actors/uk-gazette-insolvency-notices/)
- [Saudi government tenders](https://datadmon.github.io/actors/saudi-etimad-tenders/)
- [US import records](https://datadmon.github.io/actors/importyeti-scraper/)
- [Company website finder](https://datadmon.github.io/actors/company-domain-finder/)
