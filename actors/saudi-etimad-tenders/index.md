---
title: "Etimad tenders API: Saudi government tenders | Daemon Data"
description: "Saudi public tenders: agency, type, activity, region, deadlines, document fee and status. Read live at each run. 1,000 tenders cost $3."
url: https://datadmon.github.io/actors/saudi-etimad-tenders/
updated: 2027-01-01
publisher: Daemon Data
---

# Etimad tenders API

Saudi public tenders: agency, type, activity, region, deadlines, document fee and status. Read live at each run. 1,000 tenders cost $3.

[Compare suppliers](https://datadmon.github.io/actors/saudi-etimad-tenders/#award-check) · [API input](https://datadmon.github.io/actors/saudi-etimad-tenders/#call)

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

Six real rows, read on 15 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/saudi-etimad-tenders-preview.csv) · Display columns only.

1,000 tenders cost $3

[Open on Apify](https://apify.com/data_daemon/saudi-etimad-tenders)

A full $5 Apify credit covers up to 1,666 tenders at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

Compare bidders and winning suppliers

## Which supplier won the tender?

In tender 260839000528, the lowest offer was **SAR 5,807.50**. The agency awarded **SAR 7,130**. The lowest bidder’s technical result was غير مطابق (noncompliant). Check the award record before using an offer as the contract amount.

Find past awards by agency and publication year or compare your own export below.

On 8 December 2026 we searched all publication dates for طائرات (aircraft). Of 72 detailed tenders, 69 included both bidders and winners. We counted 367 bidder entries. In **24 of those 69 tenders** the award total differed from the lowest offer. This was one keyword search.

Use `awardTotalSar` for the reported tender total. The lowest offer, `lowestOfferSar`, may cover different items. Each winner’s amount is in `awardedSuppliers`. The document fee is the price of the tender documents.

### Get five recent examples

The [five-tender export](https://apify.com/data_daemon/saudi-etimad-tenders/examples/saudi-etimad-awarded-tenders-suppliers-values-json) covers tenders published within 90 days and costs up to **$0.05** at list price, including details. The award can come later. Some detailed records have no winning supplier yet.

For a free quote, paste the following into the Actor’s JSON input. Check the estimate before buying. Set your maximum charge and switch `estimateOnly` to `false` for a paid run. Download JSON with all fields so the bidder and winner lists stay intact.

```
{
  "stage": "awarded",
  "publishedWithin": "90d",
  "includeDetails": true,
  "maxItems": 5,
  "estimateOnly": true
}
```

## Find past awards by agency

Compare winning bids for tenders published by the General Authority for Statistics and the Digital Government Authority. The year refers to the original publication date. An award can come later.

**2023 example.** On 28 December 2026 (Japan time) we checked the public portal and found 34 tenders from Statistics and 18 from Digital Government. All 52 showed a winner and an award amount. Together they had 324 priced bids. We replayed the responses locally with one watchlist and a limit of 50. The first batch returned 50 tenders, the second returned two and the third returned none. Coverage varies by agency and year.

### Free quote for both agencies in 2023

```
{
  "stage": "awarded",
  "publishedWithin": "any",
  "fromDate": "2023-01-01",
  "toDate": "2023-12-31",
  "agencies": [
    "016002000000",
    "162000000000"
  ],
  "includeDetails": true,
  "onlyNew": true,
  "stateName": "awards-2023-016002000000-162000000000",
  "maxItems": 50,
  "estimateOnly": true
}
```

Open the [Etimad Actor](https://apify.com/data_daemon/saudi-etimad-tenders), choose JSON under Input and paste the quote. Keep `estimateOnly` set to `true`. The estimate uses listing counts before local date filters and earlier deliveries. It can overstate what is available.

For a paid batch, check the estimate, set the maximum charge and change `estimateOnly` to `false`. Save the run ID. Check `RUN-SUMMARY` before another order. A timeout, missing page or unavailable detail can leave gaps.

Finish one run at a time with the same filters and `stateName`. This skips unchanged listings already delivered to that list. A new name can buy earlier rows again. If a row arrived without details, a repeat can skip it too. The feed needs permission to use a named key-value store. Download a saved dataset again from its original run.

## Measured on 9 Nov 2026

The Etimad portal listed **291,416 tenders**. The two-day check returned **183 listings** with agency, activity, region, type, deadlines and document fee. For awarded tenders, bidder and winner records depend on what Etimad publishes.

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

## Reading a tender record

Type, status, region and activity can include English labels. Agency and supplier names stay in the original language. The submission deadline can include both Gregorian and Hijri dates.

For a repeat feed, turn on `onlyNew` from the first paid batch. Keep the same watchlist name and finish one run before starting another. An existing export remains available in its dataset while retained.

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
| `stage` | Etimad groups the tenders by procurement stage. Use `awarded` with `includeDetails` for published suppliers, offers and awards when available. |
| `publishedWithin` | Publication window for the original tender. Choose `any` with fixed dates for an older period. An award may be announced much later. |
| `fromDate` | Optional exact publication date range start (included), `YYYY-MM-DD`. The listing is read newest first and stops once it reaches older tenders. Combine with **Published within** = any for a backfill. |
| `toDate` | Optional publication date range end (included), `YYYY-MM-DD`. |
| `keywords` | Search terms, Arabic or English, matched by Etimad's own search over tender name, number and agency, e.g. `صيانة`, `تكييف`, `software`, `CCTV`. One listing query per keyword; results are merged and de-duplicated. |
| `agencies` | Only tenders of these government agencies. Enter Arabic names as Etimad lists them, for example `وزارة الصحة`, or 12-digit Etimad agency codes. Several values: any of them. A name is looked up in the portal's agency list; with no match there, or with more than 8, it is searched in the agency and branch name of each tender instead. Each tender is checked before it is saved, so other agencies are not charged. Empty means all agencies. |
| `activities` | Tender activity: main activity id 1-19 or its English/Arabic name (`contracting`, `IT`, `healthcare`, `maintenance`, `security`, `consulting`, `transport`...), or an Etimad sub-activity id such as `601` (electricity, gas, water and HVAC supplies). One query per activity. An unknown name is skipped; if none is known, the run stops without a charge. |
| `tenderTypes` | `public` (منافسة عامة), `directPurchase` (شراء مباشر), `framework` (اتفاقية إطارية), `largeCompanies`, `reverseAuction`, `twoStage`, `postQualification`, `competition`, `revenueShare`. Empty = all types. An unknown value is skipped; if none is known, the run stops without a charge. |
| `regions` | Execution region: `Riyadh`, `Makkah`, `Madinah`, `Qassim`, `Eastern Province`, `Asir`, `Tabuk`, `Hail`, `Northern Borders`, `Jazan`, `Najran`, `Al Bahah`, `Al Jouf` (English, Arabic or id 1-13). Empty = all of Saudi Arabia. An unknown value is skipped; if none is known, the run stops without a charge. |
| `documentFee` | Filter on the advertised price of tender documents. The financial fee and the contract value are separate. The portal's filters combine fees, so the quote may include more rows than the export. |
| `includeDetails` | Request the public detail page, dates, bidder offers and award results. Fields vary. In an 8 December 2026 test the detail requests for 72 tenders took about 470 seconds. |
| `maxItems` | Maximum tenders to save, newest first (0 = everything that matches). Each saved tender is one charged event; the default of 50 keeps a first try at about $0.15 ($0.50 with details). |
| `estimateOnly` | Set to the boolean `true` for a free quote: the run counts how many tenders the job can save at most, prices them at your plan's rate and stops. Nothing is saved or charged. The figures are a ceiling; the real run often saves fewer. The quote is in the status message and in the `ESTIMATE` record of the key-value store. A misspelt field name is ignored and starts a normal, charged run; a value other than `true` or `false` stops the run without a charge. Default `false`. |
| `onlyNew` | Skip unchanged tenders previously delivered on the same watchlist. Changes to the name, status or deadlines can produce a new row. Turning on details later will still skip unchanged listings. |
| `stateName` | Choose a distinct feed name and reuse it for every batch. For this version use short names with letters A to Z, digits and hyphens. Finish one run before starting the next. |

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
