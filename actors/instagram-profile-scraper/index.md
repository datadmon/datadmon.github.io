---
title: "Instagram profile API for followers and shared posts | Daemon Data"
description: "Compare public Instagram followers and up to six posts per profile. Count collaborations once across a list. 1,000 profiles cost $0.29."
url: https://datadmon.github.io/actors/instagram-profile-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# Instagram profile API for followers and shared posts

Compare public Instagram followers and up to six posts per profile. Count collaborations once across a list. 1,000 profiles cost $0.29.

[Prepare a profile list](https://datadmon.github.io/tools/social-profile-list/) · [Check shared posts](https://datadmon.github.io/actors/instagram-profile-scraper/#collabs) · [API input](https://datadmon.github.io/actors/instagram-profile-scraper/#call)

On 29 December 2026, 12 film and TV profiles showed 72 appearances of **54 distinct Instagram posts**. Adding their likes and comments by profile would count 5,941,294 extra interactions.

A selected sample of public accounts. Shared posts appear on at least two profiles in the selection.

| Selection | Appearances | Posts | Shared |
|---|---|---|---|
| Film and TV | 72 | 54 | 17 |
| Motor racing | 72 | 70 | 2 |
| Basketball | 66 | 65 | 1 |
| All 36 profiles | 216 | 195 | 20 |

| Profile | Followers | Posts | In sample | Collabs |
|---|---|---|---|---|
| @f1 | 45,477,908 | 36,802 | 6 | 0 |
| @scuderiaferrari | 21,058,783 | 18,452 | 6 | 1 |
| @ferrari | 32,346,826 | 5,082 | 6 | 3 |
| @mercedesamgf1 | 17,483,743 | 22,081 | 6 | 2 |
| @mclarenf1 | 16,461,842 | 9,729 | 6 | 0 |
| @redbullracing | 16,083,395 | 18,183 | 6 | 0 |

Six real rows, read on 29 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/instagram-profile-scraper-preview.csv) · Display columns only.

1,000 profiles cost $0.29

[Open on Apify](https://apify.com/data_daemon/instagram-profile-scraper)

A full $5 Apify credit covers up to 17,241 profiles at this rate.

List price, checked 1 January 2027. The same row price on every Apify plan. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

[Clean a profile list, price it and copy the input](https://datadmon.github.io/tools/social-profile-list/)

[Compare two exports and download changes by ID](https://datadmon.github.io/tools/social-media-growth-tracker/#sample-instagram)

Try the free shared-post comparison

## What changes when you count a shared post once?

Try this sample from 29 December 2026. Each account shows up to six public posts. The same collaboration can appear on several profiles.

The sample is free and runs on your device. Totals include visible likes and comments on the selected posts. We use the most recent complete counts for a shared post. Missing counts stay blank. Each group was chosen to test overlap. A person can interact more than once.

## What is in a row

### All 19 fields

`username`, `id`, `url`, `fullName`, `verified`, `followersCount`, `postsCount`, `hasPublicStory`, `sampleStatus`, `samplePostCount`, `measuredPostCount`, `newestVisiblePostAt`, `collaborationPostCount`, `medianInteractions`, `soloPostCount`, `soloMedianInteractions`, `engagementRatePct`, `scrapedAt`, `latestPosts`

[OpenAPI definition](https://apify.com/data_daemon/instagram-profile-scraper/api/openapi)

## Call it from your code or agent

To run without code, [open the Apify form ↗](https://console.apify.com/actors/cKf55R5Yak0I0Knm9?addFromActorId=cKf55R5Yak0I0Knm9). Paste the input in the JSON tab and check the spending limit before starting. Opening the form is free. A run can incur charges.

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~instagram-profile-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"profiles": ["marvel", "marvelstudios", "nasa"]}'
```

### Claude Code

```
claude mcp add --transport http instagram-profile "https://mcp.apify.com/?tools=data_daemon/instagram-profile-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "instagram-profile": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/instagram-profile-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "instagram-profile": {
      "url": "https://mcp.apify.com/?tools=data_daemon/instagram-profile-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/instagram-profile-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/instagram-profile-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/instagram-profile-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/instagram-profile-scraper.json).

### All 2 input fields

| Field | What it does |
|---|---|
| `profiles` | One username, @handle or Instagram profile link per line, up to 1,000 unique names. Repeated names are read once. An empty JSON object runs the three sample profiles. An empty list is rejected. |
| `maxProfiles` | Optional cap on distinct valid names, in input order. Unavailable profiles use one place in this limit and cost nothing. The default checks all submitted names. $0.29 per 1,000 profiles delivered, no start fee. |

## Price

Rows left out by your filters are free.

| Profiles | List fees |
|---|---|
| 1 | $0.00029 |
| 10 | $0.0029 |
| 100 | $0.029 |
| 1,000 | $0.29 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Profile | $0.00029 | One public profile saved, including its available post sample and the combined report. Unavailable profiles and duplicate names are free. |

## When something else fits better

This does not give you: a full post archive, private profiles or a list of people who follow an account.

- **Public Instagram profiles.** View individual posts and captions. Matching the same post across several profiles takes a separate check.
- **Your Instagram account insights.** Metrics for accounts you manage. Access depends on your relationship to the account.

## Close by

- [Threads posts](https://datadmon.github.io/actors/threads-scraper/)
- [TikTok videos and profiles](https://datadmon.github.io/actors/tiktok-profile-scraper/)
- [Reels and TikTok transcripts](https://datadmon.github.io/actors/reels-transcript-api/)
