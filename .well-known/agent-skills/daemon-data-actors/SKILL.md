---
name: daemon-data-actors
description: "Get rows from public sources with the data_daemon tools on Apify: Dubai and Abu Dhabi property registers, home listings in Spain, Italy, Portugal, Germany, France, Poland, Romania, Brazil and India, Indian and other job boards, company career sites, NSE, BSE and HKEX filings, Indian IPOs, company and insolvency registers, tenders, import records, podcast and Reels transcripts. For requests to export, count or watch one of these sources as JSON, CSV or Excel."
---

# Daemon Data tools on Apify

The publisher of this skill, Daemon Data, also publishes the tools it lists. They run on Apify in the user's own account, and Apify bills that account by the row. Prices were read from Apify on 1 January 2027.

## How a tool is called

- The page of each tool, linked in the tables below, has the fields, sample rows and an example input.
- MCP: `https://mcp.apify.com/?tools=data_daemon/<name>` (Streamable HTTP). The user signs in to Apify, or the client sends `Authorization: Bearer <APIFY_TOKEN>`.
- HTTP: `POST https://api.apify.com/v2/actors/data_daemon~<name>/run-sync-get-dataset-items` with the input as JSON and the same header. It waits up to 300 seconds; longer runs start with `POST /v2/actors/data_daemon~<name>/runs`.

## What a run costs

- Rows times the price in the table, plus a small start fee where the page lists one. The user's Apify account pays.
- `maxTotalChargeUsd` in the address of the call is the most a run may cost. The input has a row limit too: `maxItems`, `maxJobs` or `maxResults`, depending on the tool.
- Dubai transactions, Dubai rents, Abu Dhabi sales, US county auctions, NSE filings and Saudi Etimad tenders accept the exact boolean `"estimateOnly": true` for a quote. A typo can start a paid export. Use an asynchronous run and keep its ID. Expect an empty dataset. On success, read `GET /v2/key-value-stores/<defaultKeyValueStoreId>/records/ESTIMATE`. Use `ESTIMATE.json` for Abu Dhabi. In MCP call `get-key-value-store-record` with `runId` and `recordKey`, then read `value`. Check the date, scope, missing counts and any upper bound. A missing or incomplete quote leaves the total unknown. Check limits before using `readyInput` for a paid export. [Read a quote in Python or Node](https://github.com/datadmon/apify-data-actors-examples#read-a-quote-before-you-order).

## Which tool

### Property

| What the user wants | Tool | Price | Does not give |
|---|---|---|---|
| Leases registered in Ejari: yearly rent, size, area, new or renewed | [`data_daemon/dubai-rent-contracts`](https://datadmon.github.io/actors/dubai-rent-contracts/index.md) | 1,000 rent rows cost $2 | Tenant or landlord names; asking rents |
| Registered sales, mortgages and gifts with price, size, area and project | [`data_daemon/dubai-property-transactions`](https://datadmon.github.io/actors/dubai-property-transactions/index.md) | 1,000 transactions cost $2 | Listings or asking prices; rent contracts; other emirates |
| Homes for sale and rent in Brazil: price, condo fee, IPTU, size and coordinates | [`data_daemon/zap-imoveis-vivareal-scraper`](https://datadmon.github.io/actors/zap-imoveis-vivareal-scraper/index.md) | 1,000 listings cost $1 | Registered sale prices (listings carry asking prices) |
| Registered sales since 2019 with price, size, district and project | [`data_daemon/abu-dhabi-property-transactions`](https://datadmon.github.io/actors/abu-dhabi-property-transactions/index.md) | 1,000 sales cost $2 | Mortgages, gifts, leases or rents; buyer or seller names |
| Registered developments: developer, status, progress, units and dates | [`data_daemon/dubai-real-estate-projects`](https://datadmon.github.io/actors/dubai-real-estate-projects/index.md) | 1,000 projects cost $5 | Unit-level sales (use the DLD transactions Actor); projects outside the current-year register |
| Homes for sale and rent in Spain, Italy and Portugal: price, price cuts, size, floor and coordinates | [`data_daemon/idealista-scraper`](https://datadmon.github.io/actors/idealista-scraper/index.md) | 1,000 listings cost $0.50 | Phone numbers and names of private owners; sold prices; the address of a single listing |
| Homes, land and offices in Germany: price or cold rent, size, rooms, address and dates | [`data_daemon/immobilienscout24-property-scraper`](https://datadmon.github.io/actors/immobilienscout24-property-scraper/index.md) | 1,000 listings cost $1 | Austria and Switzerland; names of private advertisers and phone numbers; sold prices |
| Homes for sale and rent in Spain: price, price cuts, size, rooms and full description | [`data_daemon/fotocasa-property-scraper`](https://datadmon.github.io/actors/fotocasa-property-scraper/index.md) | 1,000 listings cost $1 | Phone numbers and names of private owners; sold prices; the address of a single listing |
| Homes for sale and rent in France: price, fees, size, energy class and coordinates | [`data_daemon/bienici-scraper`](https://datadmon.github.io/actors/bienici-scraper/index.md) | 1,000 listings cost $1.50 | Phone numbers and e-mail addresses; sold prices; the address of a single listing |
| Homes in Poland, Romania and Portugal: price, price per m², size and address | [`data_daemon/otodom-storia-imovirtual-scraper`](https://datadmon.github.io/actors/otodom-storia-imovirtual-scraper/index.md) | 1,000 listings cost $1 | Several portals in one run (one `portal` per run); names of private owners and phone numbers; sold prices |
| Homes in India: price, price per sq ft, carpet area, locality and project | [`data_daemon/magicbricks-property-scraper`](https://datadmon.github.io/actors/magicbricks-property-scraper/index.md) | 1,000 listings cost $1 | Owner or agent phone numbers; registered sale prices |
| Foreclosure, tax deed and Ohio sheriff sales from 183 county auction sites | [`data_daemon/realforeclose-realtaxdeed-auctions`](https://datadmon.github.io/actors/realforeclose-realtaxdeed-auctions/index.md) | 1,000 auction rows cost $5 | Counties outside those 183 sites; placing bids; title or lien research |

### Companies and tenders

| What the user wants | Tool | Price | Does not give |
|---|---|---|---|
| Fresh incorporations: CIN, type, state, activity, capital and address | [`data_daemon/india-new-company-registrations`](https://datadmon.github.io/actors/india-new-company-registrations/index.md) | 1,000 companies cost $3 | Director names (not collected); complete LLP coverage |
| Status, capital, address and directors for a CIN or a company name | [`data_daemon/india-company-data`](https://datadmon.github.io/actors/india-company-data/index.md) | 1,000 companies cost $3 | LLPs (not covered yet); directors' phone numbers or personal e-mail |
| Winding-up petitions, administrations and liquidations from The Gazette | [`data_daemon/uk-gazette-insolvency-notices`](https://datadmon.github.io/actors/uk-gazette-insolvency-notices/index.md) | 1,000 notices with details cost $5 | Companies House filings |
| Tenders on Etimad: agency, activity, region, deadlines and fees | [`data_daemon/saudi-etimad-tenders`](https://datadmon.github.io/actors/saudi-etimad-tenders/index.md) | 1,000 tenders cost $3 | Tenders outside the Etimad portal |
| Bills of lading by importer or supplier, read from ImportYeti | [`data_daemon/importyeti-scraper`](https://datadmon.github.io/actors/importyeti-scraper/index.md) | 1,000 shipments cost $2 | Air and land shipments; imports into other countries |
| Put in company names, get their official websites with a confidence score | [`data_daemon/company-domain-finder`](https://datadmon.github.io/actors/company-domain-finder/index.md) | 1,000 companies found cost $0.60 | People, e-mail addresses or phone numbers; small local businesses that appear in no public company index |

### Jobs

| What the user wants | Tool | Price | Does not give |
|---|---|---|---|
| Management, finance and consulting jobs in India with full descriptions | [`data_daemon/iimjobs-jobs-scraper`](https://datadmon.github.io/actors/iimjobs-jobs-scraper/index.md) | 1,000 jobs cost $5 | Tech roles (use Hirist) |
| Indian tech jobs with full descriptions, skills and applicant counts | [`data_daemon/hirist-jobs-scraper`](https://datadmon.github.io/actors/hirist-jobs-scraper/index.md) | 1,000 jobs cost $5 | Non-tech roles (use IIMJobs) |
| Every open job on an employer site that runs on Oracle Recruiting Cloud | [`data_daemon/oracle-hcm-jobs-scraper`](https://datadmon.github.io/actors/oracle-hcm-jobs-scraper/index.md) | 1,000 jobs cost $5 | Workday, Greenhouse, Lever, Ashby, SmartRecruiters (use Career Site Jobs API) |
| Remote and assistant jobs in the Philippines with wages split into numbers | [`data_daemon/onlinejobs-ph-scraper`](https://datadmon.github.io/actors/onlinejobs-ph-scraper/index.md) | 1,000 jobs cost $2 | Employer contact details (not on public pages) |
| Jobs from Workday, Greenhouse, Lever, Ashby and SmartRecruiters | [`data_daemon/career-site-jobs-scraper`](https://datadmon.github.io/actors/career-site-jobs-scraper/index.md) | 1,000 jobs cost $1 | Oracle Recruiting Cloud sites (use the Oracle Actor); employers not on the list unless their URL is given |
| Indian jobs with salary in LPA, experience, skills and applicants | [`data_daemon/naukri-jobs-scraper`](https://datadmon.github.io/actors/naukri-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | Recruiter names or contact details (not collected) |
| Indian jobs by keyword, city and experience, full descriptions included | [`data_daemon/foundit-jobs-scraper`](https://datadmon.github.io/actors/foundit-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | Senior management and MBA roles (IIMJobs goes deeper) |
| One search across ten Indian job boards, duplicates folded | [`data_daemon/india-jobs-feed`](https://datadmon.github.io/actors/india-jobs-feed/index.md) | No own fee: you pay each board's price and start fee | LinkedIn or Indeed (not included); a single board (call that board's Actor) |
| The same ten boards as a tool for Claude, Cursor and other agents | [`data_daemon/india-jobs-mcp`](https://datadmon.github.io/actors/india-jobs-mcp/index.md) | No own fee: you pay each board's price and start fee | Large exports (at most 100 jobs per board per call; use India Jobs Feed or the board Actor) |
| Tech jobs at Indian product companies by skill, city and company size | [`data_daemon/instahyre-jobs-scraper`](https://datadmon.github.io/actors/instahyre-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | Salary or applicant counts (the site does not publish them) |
| Indian jobs with salary range, experience, skills and industry | [`data_daemon/shine-jobs-scraper`](https://datadmon.github.io/actors/shine-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | A newest-first whole-board export (an empty search is not sorted by date); recruiter contact fields |
| Indian jobs with salary, locality, department and work mode | [`data_daemon/apna-jobs-scraper`](https://datadmon.github.io/actors/apna-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | Recruiter names, phone numbers or e-mail addresses |
| Indian jobs with monthly salary, city, locality and PIN code | [`data_daemon/workindia-jobs-scraper`](https://datadmon.github.io/actors/workindia-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | Experience filters; normalised gender or work-arrangement values (copied as the employer wrote them) |
| Indian startup jobs with salary range, skills and remote policy | [`data_daemon/cutshort-jobs-scraper`](https://datadmon.github.io/actors/cutshort-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | Names of recruiters or company team members |
| Internships, jobs, hackathons and competitions with prizes and deadlines | [`data_daemon/unstop-scraper`](https://datadmon.github.io/actors/unstop-scraper/index.md) | 1,000 entries cost $1.50 | Candidate or participant data |
| Remote jobs worldwide by skill, country, seniority and salary | [`data_daemon/jobgether-jobs-scraper`](https://datadmon.github.io/actors/jobgether-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | Hybrid or on-site jobs; recruiter contact details |
| Jobs from the France-focused board with company profiles | [`data_daemon/welcome-to-the-jungle-jobs-scraper`](https://datadmon.github.io/actors/welcome-to-the-jungle-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | The separate Otta/US/UK matching inventory; salary benchmarks (employer-entered units vary) |
| Latin American tech jobs with monthly salary in US dollars | [`data_daemon/getonbrd-jobs-scraper`](https://datadmon.github.io/actors/getonbrd-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | Candidate profiles; annual or local-currency salary |
| Brazilian jobs with city, state, workplace and contract type | [`data_daemon/gupy-jobs-scraper`](https://datadmon.github.io/actors/gupy-jobs-scraper/index.md) | 1,000 jobs cost $0.80 | Salaries (the portal does not show them) |

### Markets

| What the user wants | Tool | Price | Does not give |
|---|---|---|---|
| Subscription by investor group, calendar and listing results | [`data_daemon/india-ipo-tracker`](https://datadmon.github.io/actors/india-ipo-tracker/index.md) | 1,000 report rows cost $5 | Unavailable rupee premiums, non-Indian IPOs and secondary-market prices |
| Announcements, corporate actions, results, shareholding and insider trades | [`data_daemon/nse-corporate-announcements`](https://datadmon.github.io/actors/nse-corporate-announcements/index.md) | 1,000 filing rows cost $5 | Prices or a push stream (it is a polled feed); BSE-only filings |
| Announcements with PDF links, corporate actions, result dates and bulk deals | [`data_daemon/bse-corporate-announcements`](https://datadmon.github.io/actors/bse-corporate-announcements/index.md) | 1,000 filing rows cost $3 | Credit ratings, shareholding or insider trading (the NSE Actor has them) |
| Hong Kong announcements, director dealings and CCASS holdings | [`data_daemon/hkex-news-filings`](https://datadmon.github.io/actors/hkex-news-filings/index.md) | 1,000 announcements cost $3 | Prices and turnover; document text; CCASS history older than 12 months |
| Index members, a ratio screener and full company profiles from Tickertape | [`data_daemon/tickertape-stocks-scraper`](https://datadmon.github.io/actors/tickertape-stocks-scraper/index.md) | 1,000 full profiles cost $20 | Intraday tick data, derivatives, mutual fund NAVs |

### Social media

| What the user wants | Tool | Price | Does not give |
|---|---|---|---|
| Follower counts and up to six public posts per profile. Count shared posts once across a list | [`data_daemon/instagram-profile-scraper`](https://datadmon.github.io/actors/instagram-profile-scraper/index.md) | 1,000 profiles cost $0.29 | A full post archive, private profiles or a list of people who follow an account |
| Public search results, profile posts and changes in likes, replies, reposts and quotes | [`data_daemon/threads-scraper`](https://datadmon.github.io/actors/threads-scraper/index.md) | 1,000 posts cost $0.29 | Private posts, a complete history or the contents of every reply |
| Public videos, follower counts and a comparison of average and median plays. Profile rows have a separate price | [`data_daemon/tiktok-profile-scraper`](https://datadmon.github.io/actors/tiktok-profile-scraper/index.md) | 1,000 videos cost $0.20 | Private accounts, comment text or follower lists |
| Public Instagram, TikTok and Facebook videos as text and SRT | [`data_daemon/reels-transcript-api`](https://datadmon.github.io/actors/reels-transcript-api/index.md) | 1,000 audio minutes cost $4 | YouTube links, private posts and stories (returned with an error, not charged); text shown on screen |

### Text, search and events

| What the user wants | Tool | Price | Does not give |
|---|---|---|---|
| A show name or an audio link in, text with timestamps out | [`data_daemon/podcast-transcript-api`](https://datadmon.github.io/actors/podcast-transcript-api/index.md) | 1,000 audio minutes cost $2.50 | YouTube or web page links (returned with a note, not charged); Instagram, TikTok or Facebook videos (use Reels Transcript) |
| Text or whole datasets to MP3 with your own ElevenLabs key | [`data_daemon/elevenlabs-text-to-speech-api`](https://datadmon.github.io/actors/elevenlabs-text-to-speech-api/index.md) | 1 million characters cost $2 | Speech without an ElevenLabs key (only the voice search works without one); speech to text (use the transcript Actors) |
| Search keywords, clicks and Google Ads estimates for a list of domains | [`data_daemon/spyfu-seo-ppc-scraper`](https://datadmon.github.io/actors/spyfu-seo-ppc-scraper/index.md) | 1,000 domains cost $3 | Keyword research by keyword, backlinks, or more than five keywords or competitors per domain |
| Your Google Merchant or WooCommerce catalogue in OpenAI's format | [`data_daemon/chatgpt-product-feed-generator`](https://datadmon.github.io/actors/chatgpt-product-feed-generator/index.md) | 1,000 product rows cost $1 | Uploading the feed (the user uploads the file); Shopify storefront JSON (pass the store's Google Shopping feed or sitemap) |
| Public events by city, category or calendar: dates, venue and hosts | [`data_daemon/luma-events-scraper`](https://datadmon.github.io/actors/luma-events-scraper/index.md) | 1,000 events cost $1.50 | Attendee or guest lists (never collected) |
| Your own code on a dataset, in one API call | [`data_daemon/python-code-runner`](https://datadmon.github.io/actors/python-code-runner/index.md) | 1,000 runs cost $2 | Jobs over 15 minutes, GPU work, code that needs the run's Apify token (withheld on purpose) |
