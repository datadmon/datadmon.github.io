---
title: "India jobs MCP server: ten boards for AI agents | Daemon Data"
description: "Ten Indian job boards as tools for Claude, Cursor and other agents. Searched live. No own fee: you pay each board's price and start fee."
url: https://datadmon.github.io/actors/india-jobs-mcp/
updated: 2026-12-24
publisher: Daemon Data
---

# India jobs MCP server

Ten Indian job boards as tools for Claude, Cursor and other agents. Searched live. No own fee: you pay each board's price and start fee.

One search for new Python vacancies took **6 seconds** at the median in our checks to 24 December 2026, from the start to the finished answer.

40 of our 40 checks from 8 November to 24 December 2026 returned rows.

| Board | Job | Company | City | Experience |
|---|---|---|---|---|
| Hirist | Senior Full Stack Developer - Python/React | EDGE Executive Search | Gurgaon/Gurugram | 10 to 14 years |
| Hirist | Backend Developer - Python/FastAPI | HiringBlaze | Hyderabad | 2 to 4 years |
| Hirist | AI Agent Developer - Python/LangChain | TRH Consultancy | Bangalore | 4 to 8 years |
| Hirist | Tiger Analytics - Senior Full Stack… | Tiger Analytics | Bangalore | 7 to 10 years |
| Hirist | API Developer - Java/Python | TechnoGen | Hyderabad | 5 to 9 years |
| Hirist | Python Developer - AI/ML | Vy Systems | Bangalore | 6 to 11 years |

Six real rows, read on 22 December 2026.

No fee of its own

The boards it searches charge their own price per job, plus a small start fee each, in your Apify account. Platform usage may apply.

[Open on Apify](https://apify.com/data_daemon/india-jobs-mcp)

Listing and fields checked 25 December 2026.

## The ten boards behind it

Salaries are turned into LPA so that boards can be compared, and the same job on two boards becomes one row. What a board publishes about pay and duties differs.

- [Naukri](https://datadmon.github.io/actors/naukri-jobs-scraper/)
- [IIMJobs](https://datadmon.github.io/actors/iimjobs-jobs-scraper/)
- [Hirist](https://datadmon.github.io/actors/hirist-jobs-scraper/)
- [foundit](https://datadmon.github.io/actors/foundit-jobs-scraper/)
- [Instahyre](https://datadmon.github.io/actors/instahyre-jobs-scraper/)
- [Shine](https://datadmon.github.io/actors/shine-jobs-scraper/)
- [Cutshort](https://datadmon.github.io/actors/cutshort-jobs-scraper/)
- [Apna](https://datadmon.github.io/actors/apna-jobs-scraper/)
- [WorkIndia](https://datadmon.github.io/actors/workindia-jobs-scraper/)
- [Unstop](https://datadmon.github.io/actors/unstop-scraper/)

## Connect your assistant

Add this address as a remote (Streamable HTTP) MCP server and send your Apify token in the header:

```
https://data-daemon--india-jobs-mcp.apify.actor/mcp
Authorization: Bearer YOUR_APIFY_TOKEN
```

Tools: `search_jobs`, `search_all_boards`, `new_jobs_since`, `get_results`, `list_boards`. Start with `list_boards` for coverage and live prices. A search can come back with run IDs that are still working; collect them with `get_results`.

## A first search with four jobs at most

Call `search_all_boards` with these arguments. Two starts and up to four listings cost at most **$0.022** in event fees on the Free plan, plus platform usage. Each board charges for its listing even when two listings share a job.

```
{
  "boards": [
    "iimjobs",
    "hirist"
  ],
  "keywords": "data analyst",
  "maxPerBoard": 2
}
```

## Read paid results again

Pass the run IDs from `boardRuns` to `get_results` as `runIds`. This reads each board again without a new search. Check the status and keep each listing once by `id`, since earlier results are included.

For new listings, call `new_jobs_since` with the same boards and keywords. Choose a `stateName`. Put the original `id` values and all `alsoListedIds` in `skipIds`. Keep that list and name on every repeat. Board start fees still apply when there are no matches.

## Settings for your agent

### Claude Code

```
claude mcp add --transport http india-jobs-mcp "https://data-daemon--india-jobs-mcp.apify.actor/mcp" --header "Authorization: Bearer $APIFY_TOKEN"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "india-jobs-mcp": {
      "type": "http",
      "url": "https://data-daemon--india-jobs-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "india-jobs-mcp": {
      "url": "https://data-daemon--india-jobs-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

MCP address for any other agent: `https://data-daemon--india-jobs-mcp.apify.actor/mcp`. It needs the Apify token in a header.

## Ready-made examples

- [India Jobs MCP: Data Analyst Jobs in Bangalore (3 Boards)](https://apify.com/data_daemon/india-jobs-mcp/examples/india-jobs-mcp-search-multiple-boards-bangalore)
