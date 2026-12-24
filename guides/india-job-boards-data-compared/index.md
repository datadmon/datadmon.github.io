---
title: "India job boards compared as data APIs | Daemon Data"
description: "IIMJobs, Hirist, foundit and Instahyre side by side: new jobs a day, how many show a salary, fields and price per 1,000 jobs. Measured in October 2026."
url: https://datadmon.github.io/guides/india-job-boards-data-compared/
updated: 2026-12-22
publisher: Daemon Data
---

# India job board data compared: IIMJobs, Hirist, Foundit and Instahyre as APIs

Written 21 October 2026, checked 22 October 2026. Every number carries the date it was measured.

**IIMJobs** is for managers, **Hirist** for software people, **foundit** for everything in volume, **Instahyre** for product companies and startups. Here is what each one gives you as data, measured in October 2026, and what adding boards costs.

## Which board for which question

| Board | What it lists | Size in October 2026 | Take it for |
|---|---|---|---|
| **IIMJobs** | Management, consulting, finance, sales, marketing, HR | 4,097 open jobs for `product manager`, 652 for `investment banking` | Senior hiring, applicant counts |
| **Hirist** | Software, data, DevOps, product | 3,420 for `data engineer`, 1,884 for `python developer` | Skills in demand: tags are split into mandatory and nice to have |
| **foundit** | Every level: IT, sales, nursing, accounting, freshers | about 223,000 open, 2,900 new a day | Volume, freshers, links to the employer’s own site |
| **Instahyre** | Engineering, data and design at product companies | 12,743 open, 6,764 of them in Bangalore | Startups, company size, remote jobs |

## What each board gives you

| Field | IIMJobs | Hirist | foundit | Instahyre |
|---|---|---|---|---|
| Full description | yes | yes | yes | yes |
| Salary | if disclosed | if disclosed | if disclosed | no |
| Applicants and views | yes | yes | yes | no |
| Experience | yes | yes | yes | yes |
| Skills | yes | yes | yes | yes |
| Company | AmbitionBox profile | AmbitionBox profile | name, logo, employer or agency | headcount, founding year, website |
| Date | exact time | exact time | exact time, reposts refresh it | day |
| Apply link | board | board | employer’s site if syndicated | board |

**Salary is rare.** Of one day’s new jobs, to 28 October 2026, IIMJobs showed a salary on 20%, Hirist on 6% and foundit on 2%. Apna, a board for frontline work, showed one on every job. [All five boards in one day](https://dev.to/daemondata/one-day-of-indian-job-postings-5600-new-jobs-on-five-boards-and-how-many-show-the-salary-10nk).

## Do more boards bring more jobs?

On 17 December 2026 we ran [India Jobs Feed](https://datadmon.github.io/actors/india-jobs-feed/) for `data analyst`: seven days, no city, 20 jobs per board. Then we merged smaller sets of the same listings.

| Boards | Rows saved | Titles with “data analyst” | Board fees |
|---|---|---|---|
| IIMJobs and Hirist | 39 | 11 | $0.2020 |
| Those two, foundit and Instahyre | 79 | 46 | $0.2360 |
| Naukri, foundit, Instahyre, Shine, Cutshort, Apna and WorkIndia | 105 | 59 | $0.0918 |
| All ten | 164 | 71 | $0.3248 |

Adding IIMJobs, Hirist and Unstop to the seven cost another $0.2330 and brought 12 more matching titles. These are Free-plan fees before platform usage. Boards charge before duplicates are merged: the ten billed 166 listings for 164 rows. Your search will give other counts.

## Check the budget before buying a search

Open [India Jobs Feed on Apify](https://apify.com/data_daemon/india-jobs-feed), use build 0.1.19 or later and make sure that **Preview board fees only** is in the form. Earlier builds can ignore `estimateOnly` and start paid searches. The preview reads prices, starts no boards and leaves your job history alone.

```json
{
  "estimateOnly": true,
  "boards": ["iimjobs", "hirist"],
  "keywords": ["data analyst"],
  "maxJobsPerBoard": 500,
  "maxCostPerBoardUsd": 1
}
```

Open **Board fees** in the output and choose your plan. At the Free rates of 17 December 2026, $1 per board buys 199 listings each, so 398 for $1.992. All 1,000 would need $2.501 per board, and enough matches.

## A daily feed with a cap

Give each saved search its own `stateName`. This one returns at most 50 jobs a run, all keywords together:

```json
{
  "queries": ["product manager"],
  "postedWithinDays": 3,
  "onlyNewSinceLastRun": true,
  "stateName": "product-manager-daily",
  "maxJobsPerQuery": 50,
  "maxJobs": 50
}
```

Three days leave room for a late or missed run. Jobs you already had are skipped and not charged. When we tested it on 22 October 2026 with a cap of 3, two runs in a row returned six different jobs. A quiet search can return nothing, and that is no error.

Ready to use: [Python and Node.js](https://github.com/datadmon/apify-data-actors-examples/tree/main/examples/only-new-jobs), or [n8n to Google Sheets and Slack](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/iimjobs-new-jobs-to-google-sheets-and-slack.json).

## Price per 1,000 jobs

| Board | 1,000 jobs | 50 jobs a day for 30 days |
|---|---|---|
| IIMJobs | $5 | $7.53 |
| Hirist | $5 | $7.53 |
| foundit | $0.80 | $1.23 |
| Instahyre | $0.80 | $1.23 |

Descriptions are included. The month counts a start fee of $0.001 per run.

## Questions and answers

### Is there an official API for IIMJobs, Hirist, foundit or Instahyre?

No, none of the four has a public one. Our tools read what the boards’ own websites load.

### Can I get the same fields from all four boards?

Mostly. All four return `id`, `title`, `company.name`, `locations`, `skills`, `postedAt`, `url` and `description`, and take `queries`, `locations`, `onlyNewSinceLastRun` and `skipJobIds`. Salary and applicants are missing on Instahyre.

### How fresh is the data?

Every run reads the live board. Check the run summary before you call a period complete: caps and unavailable pages can leave gaps.

### Why are recruiter names missing?

We leave out recruiters’ names and phone numbers, even where a board exposes them.

## Get these rows

- [IIMJobs 1,000 jobs cost $5](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist 1,000 jobs cost $5](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [foundit 1,000 jobs cost $0.80](https://datadmon.github.io/actors/foundit-jobs-scraper/)
- [Instahyre 1,000 jobs cost $0.80](https://datadmon.github.io/actors/instahyre-jobs-scraper/)
