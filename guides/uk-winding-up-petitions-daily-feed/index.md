---
title: "UK winding-up petitions as a daily JSON feed | Daemon Data"
description: "The Gazette published 138 winding-up petitions in one week of October 2026. Which notice codes to use, what a row holds, and how to read them daily."
url: https://datadmon.github.io/guides/uk-winding-up-petitions-daily-feed/
updated: 2026-12-24
publisher: Daemon Data
---

# UK winding-up petitions and insolvency notices as a daily JSON feed from The Gazette

Written 21 October 2026. Every number carries the date it was measured.

In the week of 11 to 17 October 2026 The Gazette published **138 petitions to wind up a company**. HMRC filed about half of them: 56% of the 620 in the 30 days to 17 October.

A petition has to be advertised there, usually before the court hearing and weeks before Companies House shows the change. That is why lenders, credit teams and insolvency firms read it every day.

| Published | Company | Company no. | Notice | Business |
|---|---|---|---|---|
| 22 Dec 2026 | Norscot Joinery Limited | SC090662 | Appointment of Administrators | Joinery installation |
| 22 Dec 2026 | St. David'S Care (Forfar) Limited | SC304274 | Appointment of Administrators | Residential Care Home |
| 22 Dec 2026 | Crimpit Group Ltd | 13450658 | Appointment of Administrators | Consumer products |
| 22 Dec 2026 | Chapel Windows Limited | 01782706 | Appointment of Administrators | Windows supply and installation |
| 22 Dec 2026 | Bilton & Johnson (Building) Co Ltd | 05174595 | Appointment of Administrators | Construction of other civil… |
| 22 Dec 2026 | Reflo Sports Ltd | 13131817 | Appointment of Administrators | Sports goods manufactutuer and… |

Six real rows, read on 22 December 2026.

## Which notice codes to watch

| Notice | Code | Week of 11 to 17 October 2026 |
|---|---|---|
| Petition to wind up a company | 2450 | 138 |
| Administrators appointed | 2410 | 43 |
| Liquidators appointed | 2432, 2443 | tens |
| Winding-up order | 2452 | tens |
| Meetings of and notices to creditors | 2442, 2433 | tens |

Petitions are the earliest signal. Appointments confirm an insolvency, and the order is the court’s decision. Also there: 2451 petitions against partnerships, 2441 resolutions to wind up, 2503 bankruptcy orders. `G205000000` stands for all corporate notices, `G206000000` for personal ones.

## What a record holds

The notice: title, type, date, court, case number, hearing, petitioner, practitioner firm, text and address. With `includeLinkedData` you also get the **company number**, to join with Companies House, the registered office, the postcode and the nature of the business.

## Run it every day

```bash
curl -X POST "https://api.apify.com/v2/acts/data_daemon~uk-gazette-insolvency-notices/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"service": "insolvency", "noticeTypes": ["2450", "2410"], "publishedWithinDays": 1, "onlyNewSinceLastRun": true, "includeLinkedData": true, "maxItems": 300}'
```

With `onlyNewSinceLastRun` each notice reaches you, and is charged, once. The tool remembers the ids for 180 days in your own Apify account. Add `"text": "Revenue and Customs"` for HMRC petitions only, or a town, a company or a practitioner firm.

## What it costs

1,000 notices with details cost $5 with the company record. A daily feed of petitions, about 140 a week, comes to about $3 a month. A year of petitions, about 7,000, costs $35.

## Questions and answers

### Why read The Gazette instead of Companies House?

It is earlier. The petition is advertised before the hearing. Companies House usually shows the change weeks later, after the order.

### Can I filter to one region or one petitioner?

Yes, with `text`: a town, a company, a firm or `Revenue and Customs`. For finer regions, filter the rows by postcode.

### Is the data free to reuse?

Notices are Crown copyright under the [Open Government Licence v3.0](https://www.thegazette.co.uk/terms-and-conditions), except where stated otherwise. Name the source. The licence [does not cover personal data](https://www.thegazette.co.uk/data), so notices about people need separate care.

## Get these rows

- [UK insolvency notices 1,000 notices with details cost $5](https://datadmon.github.io/actors/uk-gazette-insolvency-notices/)
