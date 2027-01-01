---
title: "MCA company data API: CIN lookup and directors | Daemon Data"
description: "Look up Indian companies by CIN or name: status, capital, registered office, e-mail, directors. Read when you ask. 1,000 companies cost $3."
url: https://datadmon.github.io/actors/india-company-data/
updated: 2027-01-01
publisher: Daemon Data
---

# MCA company data API

Look up Indian companies by CIN or name: status, capital, registered office, e-mail, directors. Read when you ask. 1,000 companies cost $3.

[Check a list of CINs](https://datadmon.github.io/actors/india-company-data/#company-list) · [API input](https://datadmon.github.io/actors/india-company-data/#call)

Three companies by CIN took **7 seconds** at the median in our checks to 24 December 2026, for all three together.

36 of our 36 checks from 12 November to 24 December 2026 returned rows. Long lists can run much more slowly. Check the time and saved rows on a small first run.

| Company | CIN | Status | State | Incorporated | Paid-up capital |
|---|---|---|---|---|---|
| Tata Consultancy Services Limited | L22210MH1995PLC084781 | Active | Maharashtra | 19 Jan 1995 | ₹361.8 crore |
| Infosys Limited | L85110KA1981PLC013115 | Active | Karnataka | 2 Jul 1981 | ₹2,029.1 crore |
| Reliance Industries Limited | L17110MH1973PLC019786 | Active | Maharashtra | 8 May 1973 | ₹13,532.5 crore |

Three real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/india-company-data-preview.csv) · Display columns only.

1,000 companies cost $3

[Open on Apify](https://apify.com/data_daemon/india-company-data)

A full $5 Apify credit covers up to 1,666 companies with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

Check a list before you run

## Check a company list before you run it

When reusing a saved input, remove old entries before pasting a new list. For names only, clear **CINs** first. The Actor reads CINs before names under a row limit. With no entries it runs a paid three-company sample.

Have a [new company registrations](https://datadmon.github.io/actors/india-new-company-registrations/) export? Use its `cin` column for an exact lookup. This is a separate paid run. Recent companies can have missing fields or no match.

### How long can a bulk lookup take?

Large runs can fall below 25 companies per minute and can exceed the default one-hour timeout. Output updates in groups of up to 50 saved companies. The count can stay flat between saves.

### Resume a list of CINs after a run stops

Wait for a final run status. Export all saved rows and exclude their `cin` values from your original list before ordering again. Results can arrive out of order, so skipping the first rows of your input can cause duplicate charges.

In Apify, replace the **entire JSON input** with your list. If you use **Bulk edit**, press **Set** after pasting. Check both lists and the maximum charge before starting. For a long run, save the run ID so you can retrieve the dataset without ordering it twice.

## Measured on 11 Nov 2026

A run looked up **204 Indian companies in 8 minutes** with no failed lookup: 80% carried a company email, 86% a current board (3.6 directors on average), 98% a register status. A second run over a four-company watchlist returned nothing and charged nothing, because no record had changed.

## What is in a row

| Field | Example from a real record |
|---|---|
| `cin` | L22210MH1995PLC084781 |
| `name` | TATA CONSULTANCY SERVICES LIMITED |
| `url` | https://www.instafinancials.com/company/tata-consultancy-services-... |
| `status` | Active |
| `registrationDate` | 1995-01-19 |
| `registrationNumber` | 84781 |
| `companyType` | Public Limited |
| `companyTypeCode` | PLC |
| `listed` | true |
| `roc` | RoC Mumbai I |

### All 40 fields

`cin`, `name`, `url`, `status`, `registrationDate`, `registrationNumber`, `companyType`, `companyTypeCode`, `listed`, `roc`, `state`, `cinStateCode`, `category`, `subCategory`, `companyClass`, `activity`, `nicCode`, `authorizedCapitalInr`, `paidUpCapitalInr`, `email`, `website`, `registeredAddress`, `pincode`, `lastAgmDate`, `lastFinancialsDate`, `activeCompliance`, `cirpStatus`, `filingStatus`, `sourceUpdatedAt`, `directorsCount`, `directors`, `signatories`, `relatedCompanies`, `query`, `queryType`, `matchType`, `changeType`, `changedFields`, `source`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/india-company-data/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~india-company-data/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cins": ["L17110MH1973PLC019786", "L85110KA1981PLC013115"], "companyNames": ["Tata Consultancy Services Limited"]}'
```

### Claude Code

```
claude mcp add --transport http india-company-data "https://mcp.apify.com/?tools=data_daemon/india-company-data"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "india-company-data": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/india-company-data"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "india-company-data": {
      "url": "https://mcp.apify.com/?tools=data_daemon/india-company-data"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/india-company-data`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/india-company-data.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/india-company-data.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/india-company-data.json).

### All 8 input fields

| Field | What it does |
|---|---|
| `cins` | Corporate Identification Numbers to look up, for example `L17110MH1973PLC019786`. Enter one CIN per line. Pasted lines and URLs that contain a CIN work too. In **Bulk edit**, press **Set** after pasting. Clear any previous CINs for a names-only search. CINs take priority over names under a row cap. Leaving both lists empty runs a paid three-company example. |
| `companyNames` | Registered company names to resolve to a CIN, for example `Tata Consultancy Services Limited`. Clear **CINs** to look up names alone. In **Bulk edit**, press **Set** and confirm the list before you start. The register is searched from the start of the name. The first words are enough, and Pvt, Ltd, M/s, & and `and` may be written either way. Each row says how it matched: `exact`, `name` (same name, legal form or spelling aside) or `partial` (starts with your text; check it). |
| `matchesPerName` | How many companies to return for each name (1 = the best match only). Use 3-6 when you search a group name such as `Zomato` and want its companies. |
| `includeDirectors` | Adds the current board (name, DIN, designation, appointment date, number of directorships, disqualification flags) and the signatories (company secretary, CFO and other signing officers). Public-record governance data only: no phone numbers, no personal email. One extra page per company at no extra charge. |
| `includeRelatedCompanies` | Adds `relatedCompanies`: other companies with at least one common director (name, status, state, number of common directors). Useful for due diligence; makes rows of large groups long. |
| `onlyChanged` | For scheduled runs over the same list. The first run returns every company; later runs return (and charge) only companies whose status, capital, address, email, filing dates, compliance flags or board changed, with `changeType` and `changedFields`. Unchanged companies cost nothing. |
| `stateName` | Name of the memory used by watchlist mode. Use a different name for each separate list. |
| `maxItems` | Stop after this many companies (0 = the whole list). |

## Price

Rows left out by your filters are free.

| Companies | List fees with one start unit |
|---|---|
| 100 | $0.301 |
| 1,000 | $3.001 |
| 10,000 | $30.001 |
| 100,000 | $300.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Company | $0.003 | One company record saved to the dataset: status, incorporation date, type, RoC, capital, registered office, company email and website, compliance flags, and the board of directors with DIN when requested. CINs and names that are not found, and unchanged companies in watchlist mode, are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [India company data by CIN: MCA status, directors, email (API)](https://apify.com/data_daemon/india-company-data/examples/india-company-data-api-mca-cin-lookup-directors-email)
- [Indian Company Name to CIN, Directors & MCA Details (JSON)](https://apify.com/data_daemon/india-company-data/examples/india-company-name-to-cin-directors-mca-json)

## Questions

### Where does the data come from? From the Ministry of Corporate Affairs (MCA) company register as shown on the public company pages of InstaFinancials, a company-information site that compiles MCA filings. `sourceUpdatedAt` shows how recent each record is. It is a copy of the register, not the MCA portal itself: for a legally binding extract use MCA's own certified copies.

### Is there an API for MCA company master data?

This Actor works as one: `GET /company/{cin}` on its server returns the master data and board of one company as JSON ([Company lookup API](https://apify.com/data_daemon/india-company-data#company-lookup-api-one-http-request-no-run-to-start)), and a run does the same for a list of CINs or names. It does not call an MCA API; it reads a public copy of the register (see above). For certified extracts use MCA's own services.

### Does it return directors' phone numbers or personal emails? No. Directors are returned with name, DIN, designation and appointment date, which are public-record governance data. The only contact fields are the company's own email and website.

### Why should I keep the proxy on?

The source serves a limited number of pages per IP address. The Actor spreads a list over many addresses through Apify Proxy (datacenter addresses are enough, and they are included in the price). With the proxy off, a run reads only a handful of companies and then stops with a message.

### How fresh is a record? `sourceUpdatedAt` is the date the source last refreshed that company. Large and active companies are refreshed within days or weeks; dormant ones less often.

### Can I look up an LLP or a director by DIN?

Not yet. Companies with a CIN only.

### Is there an API? Yes, two. For one company at a time, send a GET request to `https://data-daemon--india-company-data.apify.actor/company/{cin}` and read the JSON response ([Company lookup API](https://apify.com/data_daemon/india-company-data#company-lookup-api-one-http-request-no-run-to-start)); an HTTP request step in n8n, Make or Zapier does the same. For a list, start a run with the [Apify API](https://docs.apify.com/api/v2) or the Python / Node.js clients and read the dataset. AI agents can call it through `https://mcp.apify.com/?tools=data_daemon/india-company-data`.

### Is it legal to use this data?

Company master data and the names of directors are public records under the Companies Act. The Actor reads public pages without logging in and returns no personal contact details. Use the data in line with the laws that apply to you, including India's DPDP Act when you process information about individuals.

## When something else fits better

This does not give you: LLPs (not covered yet); directors' phone numbers or personal e-mail.

- **MCA portal.** The official register, one company at a time. Sign-in and manual look-ups; no list input.
- **Company-information subscriptions.** Dashboards with financials and reports. Priced per report or per seat.
- **Our India New Company Registrations Actor.** Companies by incorporation date. A date feed, not a lookup; no emails or directors.

## Close by

- [New companies in India](https://datadmon.github.io/actors/india-new-company-registrations/)
- [UK insolvency notices](https://datadmon.github.io/actors/uk-gazette-insolvency-notices/)
- [Saudi government tenders](https://datadmon.github.io/actors/saudi-etimad-tenders/)
- [US import records](https://datadmon.github.io/actors/importyeti-scraper/)
- [Company website finder](https://datadmon.github.io/actors/company-domain-finder/)
