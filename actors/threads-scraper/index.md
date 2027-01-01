---
title: "Threads search API and post engagement changes | Daemon Data"
description: "Search public Threads posts by phrase, username or URL. Compare likes, replies, quotes and reposts across two runs. 1,000 posts cost $0.29."
url: https://datadmon.github.io/actors/threads-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# Threads search API and post engagement changes

Search public Threads posts by phrase, username or URL. Compare likes, replies, quotes and reposts across two runs. 1,000 posts cost $0.29.

[Prepare a profile list](https://datadmon.github.io/tools/social-profile-list/) · [Check posts again](https://datadmon.github.io/actors/threads-scraper/#track-posts) · [API input](https://datadmon.github.io/actors/threads-scraper/#call)

On 29 December 2026, the first public results for 8 English and Japanese searches returned 157 appearances of **152 distinct Threads posts**. Each post was counted once, in 38.7 seconds.

Results are ranked and can include older posts. Repeats appeared earlier in this run.

| Query | Cards | Repeats |
|---|---|---|
| NASA | 20 | 0 |
| NASA Artemis | 20 | 1 |
| Artemis | 19 | 4 |
| OpenAI | 19 | 0 |
| ChatGPT | 20 | 0 |
| Nintendo Switch 2 | 19 | 0 |
| 任天堂 | 20 | 0 |
| 抹茶ラテ | 20 | 0 |

| Profile | Published | Likes | Replies | Reposts | Quotes |
|---|---|---|---|---|---|
| @nasa | 28 Dec 2026 | 4,891 | 83 | 299 | 27 |
| @nasa | 25 Dec 2026 | 7,679 | 220 | 359 | 49 |
| @nasa | 24 Dec 2026 | 4,097 | 95 | 260 | 35 |
| @nasa | 23 Dec 2026 | 5,700 | 131 | 353 | 45 |
| @netflix | 27 Dec 2026 | 7,674 | 146 | 174 | 16 |
| @netflix | 28 Dec 2026 | 276 | 6 | 2 | 0 |

Six real rows, read on 29 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/threads-scraper-preview.csv) · Display columns only.

1,000 posts cost $0.29

[Open on Apify](https://apify.com/data_daemon/threads-scraper)

A full $5 Apify credit covers up to 17,241 posts at this rate.

List price, checked 1 January 2027. The same row price on every Apify plan. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

[Clean a profile list, price it and copy the input](https://datadmon.github.io/tools/social-profile-list/)

[Compare two exports and download changes by ID](https://datadmon.github.io/tools/social-media-growth-tracker/#sample-threads)

Build a repeat check from your export

## Check the same Threads posts again

Posts can drop out of a search. Save their direct links and the counts you already bought. On 29 December 2026 we checked eight links from NASA and Netflix a second time. Four posts had changed, so the second check cost **$0.00116** at this rate. If none qualify, the check costs $0.

Choose posts from the sample or your own JSON export. Paste the new input into the Actor’s JSON editor and run it. Check the coverage report for unavailable pages. For later checks, use the latest `NEXT-INPUT` from Output. It carries the newest counts forward.

## What is in a row

### All 24 fields

`code`, `url`, `username`, `profileUrl`, `verified`, `followers`, `text`, `postedAt`, `observedAt`, `likesHidden`, `likes`, `replies`, `reposts`, `quotes`, `isReply`, `paidPartnership`, `sourceType`, `source`, `previousObservedAt`, `likesDelta`, `repliesDelta`, `repostsDelta`, `quotesDelta`, `change`

[OpenAPI definition](https://apify.com/data_daemon/threads-scraper/api/openapi)

## Call it from your code or agent

To run without code, [open the Apify form ↗](https://console.apify.com/actors/Tora6iB6130dsOau3?addFromActorId=Tora6iB6130dsOau3). Paste the input in the JSON tab and check the spending limit before starting. Opening the form is free. A run can incur charges.

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~threads-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"profiles": ["nasa", "netflix"], "maxPosts": 8}'
```

### Claude Code

```
claude mcp add --transport http threads "https://mcp.apify.com/?tools=data_daemon/threads-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "threads": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/threads-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "threads": {
      "url": "https://mcp.apify.com/?tools=data_daemon/threads-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/threads-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/threads-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/threads-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/threads-scraper.json).

### All 8 input fields

| Field | What it does |
|---|---|
| `queries` | One query per line, up to 120 characters each. Try Nintendo Switch or NASA Artemis. Up to 20 main posts from the first public page. Results can be months old. |
| `profiles` | One username, @handle or Threads profile URL per line. Returns up to four visible posts per profile, which may include older posts. For example, nasa. |
| `postUrls` | One full public Threads post link per line, with the handle and post code. Use these links to revisit a specific campaign. Links are checked first. |
| `maxPosts` | Total across all sources after filters. The default is 2,000. The run stops early when it reaches this number or the run's maximum charge. |
| `since` | Optional YYYY-MM-DD, for example 2026-12-01. Filters the public sample by posting date. Older results are skipped and the search is not extended. |
| `requireAllWords` | For search results only. Match each space-separated term as a case-insensitive substring, including punctuation. Off by default. |
| `comparison` | The default is changes. With no previous data, all three modes start with a first sample. Supply the previous run's NEXT-INPUT for comparisons. |
| `previous` | Optional. Copy the previous object from NEXT-INPUT, or use that entire file as your next run input. It contains up to 5,000 purchased post codes with times and four counts. |

## Price

Rows left out by your filters are free.

| Posts | List fees |
|---|---|
| 1 | $0.00029 |
| 8 | $0.00232 |
| 100 | $0.029 |
| 1,000 | $0.29 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Post | $0.00029 | One unique public post saved. Includes any changes from your supplied history. No charge for filtered posts or repeats within the run. |

## When something else fits better

This does not give you: private posts, a complete history or the contents of every reply.

- **Public Threads search.** Browse ranked posts by topic. To track changes over multiple visits you need to keep your own record of each count.

## Close by

- [Instagram profiles](https://datadmon.github.io/actors/instagram-profile-scraper/)
- [TikTok videos and profiles](https://datadmon.github.io/actors/tiktok-profile-scraper/)
- [Reels and TikTok transcripts](https://datadmon.github.io/actors/reels-transcript-api/)
