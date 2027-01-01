---
title: "Company name to website API: domains, LinkedIn | Daemon Data"
description: "Company names in, official websites out, with a confidence score and social links. Checked live at each run. 1,000 companies found cost $0.60."
url: https://datadmon.github.io/actors/company-domain-finder/
updated: 2027-01-01
publisher: Daemon Data
---

# Company name to website API

Company names in, official websites out, with a confidence score and social links. Checked live at each run. 1,000 companies found cost $0.60.

5 of 5 test names led to the same website at all 14 checks from 8 to 24 December 2026. The run took **4 seconds** at the median, for 5 names together.

27 of our 27 checks from 23 November to 24 December 2026 returned rows.

| Name sent | Stripe | Siemens | Tata Consultancy Services | Hetzner | Brompton Bicycle |
|---|---|---|---|---|---|
| Website found | stripe.com | siemens.com | tcs.com | hetzner.com | brompton.com |

| You send | Domain | Site title | Confidence |
|---|---|---|---|
| Stripe | stripe.com | Stripe \| Financial Infrastructure to Grow… | 100% |
| Siemens | siemens.com | Siemens home \| Siemens | 100% |
| Hetzner | hetzner.com | Dedicated Servers, Cloud & Hosting from… | 100% |
| Brompton Bicycle | brompton.com | Brompton - The Foldable City Bike \| Brompton… | 100% |

Four real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/company-domain-finder-preview.csv) · Display columns only.

1,000 companies found cost $0.60

[Open on Apify](https://apify.com/data_daemon/company-domain-finder)

A full $5 Apify credit covers up to 8,331 companies found with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `query` | Emaar Properties |
| `found` | true |
| `companyName` | Emaar Properties |
| `domain` | emaar.com |
| `website` | https://www.emaar.com/en |
| `confidence` | 1.0 |
| `matchSource` | wikidata |
| `wikidataId` | Q1153463 |
| `alternatives` | [{"name": "Emaar Properties", "domain": "emaarpro.com", "confidence... |
| `websiteStatus` | 200 |

### All 21 fields

`query`, `found`, `companyName`, `domain`, `website`, `confidence`, `matchSource`, `wikidataId`, `alternatives`, `websiteStatus`, `websiteTitle`, `websiteError`, `linkedinUrl`, `twitterUrl`, `facebookUrl`, `instagramUrl`, `youtubeUrl`, `githubUrl`, `logoUrl`, `note`, `checkedAt`

[OpenAPI definition](https://apify.com/data_daemon/company-domain-finder/api/openapi)

## Good to know

- **Lead generation and CRM enrichment**: a lead list that has company names but no websites gets a domain per company, ready for an email finder or an enrichment tool that needs one.
- **Domain to LinkedIn company page**: a list of domains gets each company's LinkedIn URL and other social profiles, read from the company's own homepage.
- **Clean up a spreadsheet of accounts**: one canonical domain per company, with duplicates visible.
- **Join datasets**: job postings, tenders, filings or review data that carry a company name can be joined to anything keyed by domain.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~company-domain-finder/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"companyNames": ["Stripe", "Siemens", "Tata Consultancy Services", "Hetzner", "Brompton Bicycle"], "verifyWebsite": true}'
```

### Claude Code

```
claude mcp add --transport http company-domain-finder "https://mcp.apify.com/?tools=data_daemon/company-domain-finder"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "company-domain-finder": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/company-domain-finder"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "company-domain-finder": {
      "url": "https://mcp.apify.com/?tools=data_daemon/company-domain-finder"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/company-domain-finder`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/company-domain-finder.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/company-domain-finder.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/company-domain-finder.json).

### All 5 input fields

| Field | What it does |
|---|---|
| `companyNames` | One company per line, up to 10,000 per run, for example Stripe, Siemens AG or Tata Consultancy Services. Legal suffixes (Inc, Ltd, GmbH) are ignored when matching. Duplicates are looked up once. |
| `domains` | Domains or website addresses you already have, for example `stripe.com` or `https://www.emaar.com`. Each gives the same row: website status, site name, LinkedIn page and other social links, logo. Charged as one company found when the website returns a page; a blocked, missing or dead website is free. Can be combined with **Company names**, 10,000 items per run in total. With domains given, the sample names of this form are skipped. |
| `verifyWebsite` | For company names: open each found domain's homepage once (HTTP status, final URL after redirects, page title, logo and social links). Turn it off to get the domain only, which is faster. Items in Domains are always opened. |
| `extractCompanyLinkedIn` | Read the links to the company's own pages on LinkedIn, X, Facebook, Instagram, YouTube and GitHub from the link tags of its homepage. For company names this needs Open the website. LinkedIn itself is not visited. |
| `minConfidence` | For company names: how close the matched company's name must be to yours, from 0.3 (loose) to 1 (same name after removing legal suffixes). Below the threshold a row comes back with found false, the best candidate in note, and no charge. Through the API a number between 0.3 and 1 is accepted as well. |

## Price

Rows left out by your filters are free.

| Companies found | List fees with one start unit |
|---|---|
| 100 | $0.061 |
| 1,000 | $0.601 |
| 10,000 | $6.001 |
| 100,000 | $60.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Company found | $0.0006 | One company name resolved to a domain at or above your confidence threshold, with website check and social links when you ask for them. Names that are not found are returned and not charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Domain to LinkedIn Company Page & Social Links in Bulk](https://apify.com/data_daemon/company-domain-finder/examples/domain-to-linkedin-company-url-social-links-api)

## Questions

### How accurate is it?

On our test list of 30 names (22 November 2026: well-known and mid-size companies from ten countries, several written with legal suffixes), all 23 names with one known answer resolved to the expected domain. Of three made-up or ambiguous names, two were returned as not found and one ("Acme") matched "Acme Tools" at confidence 0.6. The list is small and leans towards known companies: small local businesses that appear in neither source are returned as not found.

### Where does the data come from?

A public company suggest index, Wikidata's "official website" statements, and each company's own homepage. LinkedIn and other networks are not visited; their links are read from the company's homepage.

### Can I get a company's LinkedIn URL from its domain?

Yes. Put the domains in `domains`. The LinkedIn company page and the other profiles are the ones the company links from its own homepage, so a company that links none returns none.

### Does it return people or email addresses?

No. It returns company-level data only.

### Something is wrong or missing

Open an issue on the **Issues** tab with the run ID and the name that went wrong. More data tools from the same maker: [Daemon Data on Apify](https://apify.com/data_daemon).

## When something else fits better

This does not give you: people, e-mail addresses or phone numbers; small local businesses that appear in no public company index.

## Close by

- [New companies in India](https://datadmon.github.io/actors/india-new-company-registrations/)
- [Indian company lookup](https://datadmon.github.io/actors/india-company-data/)
- [UK insolvency notices](https://datadmon.github.io/actors/uk-gazette-insolvency-notices/)
- [Saudi government tenders](https://datadmon.github.io/actors/saudi-etimad-tenders/)
- [US import records](https://datadmon.github.io/actors/importyeti-scraper/)
