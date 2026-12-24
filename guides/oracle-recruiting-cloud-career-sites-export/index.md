---
title: "Oracle Recruiting Cloud jobs export as JSON | Daemon Data"
description: "How to recognise an Oracle Recruiting Cloud career site and export its jobs. One bank listed 16,521 in October 2026. 1,000 jobs cost $5."
url: https://datadmon.github.io/guides/oracle-recruiting-cloud-career-sites-export/
updated: 2026-12-24
publisher: Daemon Data
---

# Oracle Recruiting Cloud career sites: how to export every job of an employer as JSON

Written 21 October 2026. Every number carries the date it was measured.

Many large employers run their careers page on **Oracle Recruiting Cloud**, also called Oracle HCM. On 18 October 2026 one bank’s site alone held **16,521 open jobs**. All these sites work the same way, so one tool can export any of them.

| Job | Employer | Place | Function | Posted |
|---|---|---|---|---|
| Lead Principal Network Engineer | Oracle | Santa Clara, CA, United States | Network Engineering | 12 Dec 2026 |
| Guest Service Associate - Food & Beverage Service | Marriott International | Kochi, Kerala, India | Food and Beverage Services | 13 Dec 2026 |
| Business Analyst 1-Ops | Oracle | BENGALURU, KARNATAKA, India | BUSPRAC-BUSPRAC | 12 Dec 2026 |
| HCM Cloud Payroll Functional Consultant… | Oracle | BENGALURU, KARNATAKA, India | CONS-IMPDEL | 12 Dec 2026 |
| Executive Sous Chef-Expat | Marriott International | Cairo, Egypt, Egypt | Culinary | 13 Dec 2026 |
| IT-Coordinator | Marriott International | Egypt, Egypt | Information Systems &… | 13 Dec 2026 |

Six real rows, read on 13 December 2026.

## How to recognise such a site

The address contains `oraclecloud.com/hcmUI/CandidateExperience`, for example:

```text
https://jpmc.fa.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001
```

The first part is the employer. The last part is the number of the career site; an employer can have several, by region for example.

## How many jobs are there

Counted on 18 October 2026.

| Employer | Address starts with | Site | Open jobs |
|---|---|---|---|
| Kotak Mahindra Bank | `hcbt.fa.em2` | `CX` | 16,521 |
| Marriott International | `ejwl.fa.us2` | `CX` | 13,286 |
| JPMorgan Chase | `jpmc.fa` | `CX_1001` | 7,262 |
| EXL Service | `fa-ewjt-saasfaprod1.fa.ocs` | `CX_2` | 2,841 |
| Oracle | `eeho.fa.us2` | `CX_45001` | 2,372 |
| DTCC | `ebxr.fa.us2` | `CX_1` | 452 |

## What a job record holds

A stable requisition id, title, date, locations, job family, workplace type where the employer sets it, and the link to apply. With details on, also the full description, qualifications, responsibilities, skills and the employer’s own fields. Oracle filters by date in two steps only: last 7 days and last 30 days.

## Export one

Paste any address from the site, even that of a single job. The tool finds the employer and the active site.

```bash
curl -X POST "https://api.apify.com/v2/acts/data_daemon~oracle-hcm-jobs-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"careerSiteUrls": ["https://jpmc.fa.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001"], "location": "India", "postedWithinDays": 7, "includeDetails": true, "maxJobsPerSite": 200}'
```

Several employers go in one list: a run on Oracle’s and Marriott’s sites found 80 jobs in 15 seconds on 21 October 2026. For a daily feed switch on `onlyNewSinceLastRun`. Later runs return, and charge, only new postings.

## What it costs

1,000 jobs cost $5, details included, plus a start fee of $0.001 per run. A site with 500 jobs comes to about $2.50.

## Questions and answers

### Is there a public API for Oracle Recruiting Cloud job postings?

In practice, yes: career sites load their jobs from open endpoints (`recruitingCEJobRequisitions`, `recruitingCEJobRequisitionDetails`, `recruitingCESites`). One trap: a wrong site number does not fail. On 29 October 2026 Ford’s address answered `CX_999` with the 915 jobs of its default site. Parameters and a Python script are in our article on the [Oracle Recruiting Cloud jobs API](https://dev.to/datadaemon/oracle-recruiting-cloud-jobs-api-the-public-json-endpoints-behind-every-oracle-hcm-career-site-5eal).

### Does this work for Taleo, Workday, Greenhouse or SuccessFactors sites?

No, only for Oracle Recruiting Cloud. Oracle Taleo is a different product.

### How do I find the right site number?

Paste any address from the careers page. Without a number the tool takes the active public site; if the number is retired, the log lists the ones that exist.

### Does it include the employer’s internal-only jobs?

No. You get what the public site shows to any visitor.

## Get these rows

- [Oracle career sites 1,000 jobs cost $5](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/)
