---
title: "Etimad tenders API: Saudi government tenders | Daemon Data"
description: "Saudi public tenders: agency, type, activity, region, deadlines, document fee and status. Read live at each run. 1,000 tenders cost $3."
url: https://datadmon.github.io/actors/saudi-etimad-tenders/
updated: 2026-12-27
publisher: Daemon Data
---

# Etimad tenders API

Saudi public tenders: agency, type, activity, region, deadlines, document fee and status. Read live at each run. 1,000 tenders cost $3.

From publication to deadline a public tender on Etimad gave bidders **15 days** at the median and a direct purchase 7, over 611 tenders read from 8 to 24 December 2026.

14 checks of 50 tenders. 38 of our 38 checks from 10 November to 24 December 2026 returned rows.

| Kind | Tenders | Days to bid, median | Documents free |
|---|---|---|---|
| Public tender | 315 | 15 | 22% |
| Direct purchase | 277 | 7 | 100% |

| Tender | Type | Published | Deadline | Document fee |
|---|---|---|---|---|
| إقامة معرض واحات في مكة المكرمة والمدينة… | Public tender | 14 Dec 2026 | 29 Dec 2026 | SAR 200 |
| pressure switch | Direct purchase | 14 Dec 2026 | 24 Dec 2026 | Free |
| برنامج سلومنا | Revenue sharing | 14 Dec 2026 | 29 Dec 2026 | SAR 1,000 |
| استلام وتهيئة ملحقات المساجد | Framework agreement tender | 14 Dec 2026 | 13 Jan 2027 | SAR 2,500 |
| تأمين الأضرار الشاملة لمقر الهيئة في مركز… | Public tender | 14 Dec 2026 | 29 Dec 2026 | Free |
| تحديث وتطوير نظام الناقل الهوائي الطبي لعينات… | Public tender | 14 Dec 2026 | 4 Jan 2027 | SAR 500 |

Six real rows, read on 15 December 2026.

1,000 tenders cost $3

[Open on Apify](https://apify.com/data_daemon/saudi-etimad-tenders)

A full $5 Apify credit covers up to 1,666 tenders at this rate.

List price, checked 27 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 9 Nov 2026

The Etimad portal listed **291,416 tenders** in total. On 9 Nov 2026 the last-two-days example returned **183 new tenders** (about 90 a day) with agency, activity, region, type, deadlines and document fee; a `{}` run returns the 50 newest in about 10 seconds. Awarded tenders add bidders, the awarded supplier and the award value.

## What is in a row

| Field | Example from a real record |
|---|---|
| `tenderId` | 1118251 |
| `referenceNumber` | 261139001461 |
| `name` | تأمين أحتياج الأيام العالمية لزوم مستشفى الأمير سلمان بن محمد بالد... |
| `agency` | تجمع الرياض الصحي الأول |
| `branch` | مستشفى الأمير سلمان بن محمد بالدلم |
| `tenderType` | شراء مباشر |
| `tenderTypeEn` | Direct purchase |
| `tenderTypeId` | 2 |
| `activity` | خدمات النشر والطباعة والدعاية والاعلان والإنتاج الفني |
| `activityId` | 801 |

### All 70 fields

`tenderId`, `referenceNumber`, `tenderNumber`, `name`, `agency`, `branch`, `tenderType`, `tenderTypeEn`, `tenderTypeId`, `activity`, `activityId`, `status`, `statusEn`, `statusId`, `publishedAt`, `publishedDate`, `lastEnquiryDate`, `submissionDeadline`, `submissionDeadlineDate`, `lastEnquiryDateHijri`, `submissionDeadlineHijri`, `daysRemaining`, `documentFeeSar`, `documentsFree`, `financialFeesSar`, `invitationCostSar`, `buyingCostSar`, `isUnifiedProcurement`, `url`, `tenderIdString`, `source`, `scrapedAt`, `offersOpeningDate`, `offersOpeningDateHijri`, `changeType`, `agencyCode`, `insideKsa`, `purpose`, `contractDuration`, `contractDurationDays`, `insuranceRequired`, `submissionMethod`, `initialGuarantee`, `contractorClassification`, `executionLocation`, `executionRegions`, `region`, `regionEn`, `city`, `includesSupplyItems`, `activities`, `offersExaminationDate`, `expectedAwardDate`, `workStartDate`, `enquiriesStartDate`, `maxEnquiryResponseDays`, `awardType`, `bidders`, `biddersCount`, `lowestOfferSar`, `awardAnnounced`, `awardedSuppliers`, `awardedSupplier`, `awardTotalSar`, `hasDetails`, `awardNumber`, `constructionWorks`, `maintenanceWorks`, `offersOpeningPlace`, `previouslyDeliveredOn`

[OpenAPI definition](https://apify.com/data_daemon/saudi-etimad-tenders/api/openapi)

## Good to know

- **A feed, not a search form.** The portal shows 24 tenders a page in Arabic and has no RSS or export; its official tender API needs an Etimad account and charges 2.50 or 4.50 per tender.
- **Searchable in English.** Tender type, status, region and the main activity groups come with English translations next to the Arabic originals (`tenderTypeEn`, `statusEn`, `regionEn`), and filters accept English names (`regions: ["Riyadh"]`, `activities: ["IT"]`, `tenderTypes: ["public"]`). Tender names, agencies and purposes stay exactly as the agency published them (Arabic, sometimes English).
- **Award results with prices.** With `includeDetails`, awarded tenders carry every bidder's financial offer and technical result, the awarded supplier and the award value: the data a competitor analysis needs.
- **Both calendars.** Deadlines come as Gregorian timestamps (`submissionDeadline`) and Hijri dates (`submissionDeadlineHijri`), plus `daysRemaining`.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~saudi-etimad-tenders/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"publishedWithin": "2d", "maxItems": 50}'
```

### Claude Code

```
claude mcp add --transport http saudi-etimad-tenders "https://mcp.apify.com/?tools=data_daemon/saudi-etimad-tenders"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "saudi-etimad-tenders": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/saudi-etimad-tenders"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "saudi-etimad-tenders": {
      "url": "https://mcp.apify.com/?tools=data_daemon/saudi-etimad-tenders"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/saudi-etimad-tenders`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/saudi-etimad-tenders.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/saudi-etimad-tenders.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/saudi-etimad-tenders.json).

### All 15 input fields

| Field | What it does |
|---|---|
| `stage` | Which tenders to list, as the Etimad visitor portal groups them. `all` (default) returns every published tender newest first (291,000 on 9 Nov 2026); `open` the ones still accepting offers (about 1,300); `awarded` the ones whose award results are published (combine with **Published within** 90 days and **Include details** for an awards feed with supplier names and amounts). |
| `publishedWithin` | The portal's own publication-date window. On 9 Nov 2026: 182 tenders in the last 2 days, 707 in the last week, 2,800 in the last month, 7,200 in the last 3 months. Use `2d` for a daily feed. With `any` and a row limit, the run asks the portal for the last 7 days first and widens only when that holds fewer tenders than the limit: the same newest-first rows, without the portal's slow all-time query. |
| `fromDate` | Optional exact publication date range start (included), `YYYY-MM-DD`. The listing is read newest first and stops once it reaches older tenders. Combine with **Published within** = any for a backfill. |
| `toDate` | Optional publication date range end (included), `YYYY-MM-DD`. |
| `keywords` | Search terms, Arabic or English, matched by Etimad's own search over tender name, number and agency, e.g. `صيانة`, `تكييف`, `software`, `CCTV`. One listing query per keyword; results are merged and de-duplicated. |
| `agencies` | Only tenders of these government agencies. Enter Arabic names as Etimad lists them, for example `وزارة الصحة`, or 12-digit Etimad agency codes. Several values: any of them. A name is looked up in the portal's agency list; with no match there, or with more than 8, it is searched in the agency and branch name of each tender instead. Each tender is checked before it is saved, so other agencies are not charged. Empty means all agencies. |
| `activities` | Tender activity: main activity id 1-19 or its English/Arabic name (`contracting`, `IT`, `healthcare`, `maintenance`, `security`, `consulting`, `transport`...), or an Etimad sub-activity id such as `601` (electricity, gas, water and HVAC supplies). One query per activity. An unknown name is skipped; if none is known, the run stops without a charge. |
| `tenderTypes` | `public` (منافسة عامة), `directPurchase` (شراء مباشر), `framework` (اتفاقية إطارية), `largeCompanies`, `reverseAuction`, `twoStage`, `postQualification`, `competition`, `revenueShare`. Empty = all types. An unknown value is skipped; if none is known, the run stops without a charge. |
| `regions` | Execution region: `Riyadh`, `Makkah`, `Madinah`, `Qassim`, `Eastern Province`, `Asir`, `Tabuk`, `Hail`, `Northern Borders`, `Jazan`, `Najran`, `Al Bahah`, `Al Jouf` (English, Arabic or id 1-13). Empty = all of Saudi Arabia. An unknown value is skipped; if none is known, the run stops without a charge. |
| `documentFee` | Price of the tender documents (booklet) alone, as in `documentFeeSar`, a proxy for contract size. The portal's own price filter also counts its financial fee (SAR 200 or 500), so the run reads two of the portal's price bands and saves only the tenders whose document price is in your range; the others are not charged, and the free quote counts both bands. The portal can answer this filter slowly (10-30 s per page). |
| `includeDetails` | Also read each tender's public detail page: purpose, contract duration, insurance and guarantee requirements, submission method, contractor classification, execution region and city, activities, expected award and work-start dates, and the published award results (bidders with offer amounts, awarded supplier and award value). Adds one `tender-details` event per tender (4 requests each, about 1-2 s per tender). |
| `maxItems` | Maximum tenders to save, newest first (0 = everything that matches). Each saved tender is one charged event; the default of 50 keeps a first try at about $0.15 ($0.50 with details). |
| `estimateOnly` | Set to the boolean `true` for a free quote: the run counts how many tenders the job can save at most, prices them at your plan's rate and stops. Nothing is saved or charged. The figures are a ceiling; the real run often saves fewer. The quote is in the status message and in the `ESTIMATE` record of the key-value store. A misspelt field name is ignored and starts a normal, charged run; a value other than `true` or `false` stops the run without a charge. Default `false`. |
| `onlyNew` | For scheduled runs: deliver (and charge) a tender only when it is new to this **State name** or when its status, submission deadline, enquiry deadline, opening date or name changed since the last delivery. Each row then carries `changeType` (`new` or `updated`). Memory lasts 400 days. |
| `stateName` | Name of the only-new memory. Use a different name for each independent feed. |

## Price

Rows left out by your filters or by only-new mode are free.

| Tenders | List fees |
|---|---|
| 100 | $0.30 |
| 1,000 | $3 |
| 10,000 | $30 |
| 100,000 | $300 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Tender record | $0.003 | One Saudi government tender saved to the dataset (agency, type, activity, deadlines, document fee, status, link). Tenders left out by filters or unchanged in only-new mode are never charged. |
| Tender details and award results | $0.007 | Charged once per saved tender whose public detail page was read (includeDetails): purpose, contract duration, guarantees, execution city, dates, bidders and award results. Not charged when the detail page is unavailable. |

## Ready-made examples

- [New Saudi government tenders, last 2 days (Etimad JSON feed)](https://apify.com/data_daemon/saudi-etimad-tenders/examples/saudi-government-tenders-last-2-days-etimad-json)
- [Saudi Etimad Awarded Tenders: Winning Suppliers & Bid Values](https://apify.com/data_daemon/saudi-etimad-tenders/examples/saudi-etimad-awarded-tenders-suppliers-values-json)

## When something else fits better

This does not give you: tenders outside the Etimad portal.

- **Etimad portal (tenders.etimad.sa).** Official tender search and tender pages. One search at a time in the browser; no export or daily feed of new tenders.
- **Etimad Contracts Plus / paid tender alerts.** Official and commercial alert services. Per-query or subscription pricing.
- **Tender aggregator subscriptions.** Multi-country tender databases with support. Subscriptions; the Etimad listings themselves are public.

## Close by

- [New companies in India](https://datadmon.github.io/actors/india-new-company-registrations/)
- [Indian company lookup](https://datadmon.github.io/actors/india-company-data/)
- [UK insolvency notices](https://datadmon.github.io/actors/uk-gazette-insolvency-notices/)
- [US import records](https://datadmon.github.io/actors/importyeti-scraper/)
- [Company website finder](https://datadmon.github.io/actors/company-domain-finder/)
