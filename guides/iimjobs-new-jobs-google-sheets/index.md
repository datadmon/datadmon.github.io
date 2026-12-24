---
title: "New IIMJobs jobs in Google Sheets daily | Daemon Data"
description: "Send IIMJobs listings to Google Sheets and Slack with n8n. Keep your trial exclusions, avoid overlapping schedules and check each run for missing jobs."
url: https://datadmon.github.io/guides/iimjobs-new-jobs-google-sheets/
updated: 2026-12-24
publisher: Daemon Data
---

# How to get new IIMJobs postings in Google Sheets every morning

Written 23 October 2026, checked 17 December 2026. Every number carries the date it was measured.

Each morning at 8, new IIMJobs postings land in your Google Sheet and a summary goes to Slack. You set it up once in n8n with our ready workflow.

| Job | Company | City | Experience | Applicants | Posted |
|---|---|---|---|---|---|
| Thermax - Data Analyst - Finance Analytics | Thermax Limited | Pune | 5 to 10 years | 63 | 17 Dec 2026 |
| SMC Squared - Senior Data Analyst… | SMC Squared | Hyderabad | 5 to 8 years | 134 | 17 Dec 2026 |
| Lead - Data Analyst | Youth4 Talent Solutions | Bangalore | 4 to 8 years | 173 | 15 Dec 2026 |
| Principal Data Scientist | DEUTSCHE TELEKOM DIGITAL LABS… | Gurgaon/Gurugram | 9 to 12 years | 5 | 22 Dec 2026 |
| Credit Analyst - Credit Risk & Trade Credit… | Stellaspire | Bangalore | 10 to 15 years | 7 | 22 Dec 2026 |
| Manager - SAP Finance & Data Analytics | ARIN CONSULTANCY | Mumbai | 7 to 10 years | 10 | 21 Dec 2026 |

Six real rows, read on 22 December 2026.

## Step 1. Choose your search

Open the [IIMJobs tool](https://apify.com/data_daemon/iimjobs-jobs-scraper), or change the keywords in the workflow. This is the input it sends:

```json
{
  "queries": [
    "product manager",
    "investment banking"
  ],
  "locations": [],
  "onlyNewSinceLastRun": true,
  "stateName": "n8n-iimjobs-daily",
  "includeDescription": false,
  "maxJobsPerQuery": 50,
  "maxJobs": 100
}
```

The first run brings jobs of the last three days. Later runs with the same `stateName` skip what you had, free of the job fee. In October 2026 `product manager` matched 4,097 open jobs and `investment banking` 652, so 50 per keyword can leave some behind. `jobLimits` in the run summary tells you.

**Already tried the tool?** Copy `nextRun.input` from **Output, Run summary** instead. It leaves out the jobs you paid for. To finish a larger export first, use `continueImport.input`.

## Step 2. Import the workflow

Download the [n8n workflow](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/iimjobs-new-jobs-to-google-sheets-and-slack.json) and import it.

1. Create a Header Auth credential named `Authorization` with the value `Bearer YOUR_APIFY_TOKEN`. The token is in the Apify Console under API & Integrations.
2. Connect Google Sheets and paste the address of your sheet. Add a tab `Jobs` with the header row `id, title, company, locations, experience, salaryLpa, skills, applicants, postedAt, url`.
3. Connect Slack and choose a channel.
4. Check that the request holds your search and feed name, then activate the workflow.

The sheet uses `id` as its key, so a job never appears twice. The request carries `maxTotalChargeUsd=0.6`, which caps every run at $0.60.

## Step 3. One clock only

The workflow starts at 08:00, so check its time zone and leave the Apify schedule off. Two schedules would compete for the same memory. Jobs from a manual test do not come again; copy them into the sheet yourself.

## Good to know

- **One name per search**, for example `pm-mumbai` and `ib-all-india`. New keywords under an old name mix the two.
- **Hirist works too**, for tech jobs: point the workflow at `data_daemon~hirist-jobs-scraper`. Input and columns are the same.
- **Held-back jobs:** if `deferredDetails` is above zero, some pages did not load. Run the same feed again while the jobs are open.
- **Prefer code?** The [same feed in Python](https://github.com/datadmon/apify-data-actors-examples/tree/main/examples/only-new-jobs).

## Questions and answers

### Is there an official IIMJobs API?

No public one. The tool reads the job data the website itself loads and needs no login.

### Does it collect recruiter contact details?

No. Names and phone numbers are left out.

### Can I get the summary in Teams or by e-mail?

Yes. Replace the Slack step with Teams or Gmail. Make and Zapier can call the same tool.

## Get these rows

- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
