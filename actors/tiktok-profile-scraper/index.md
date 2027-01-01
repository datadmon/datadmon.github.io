---
title: "TikTok profile API: videos, views and followers | Daemon Data"
description: "Get current TikTok videos, plays and follower counts. Compare average and median plays using a free 12-brand sample. 1,000 videos cost $0.20."
url: https://datadmon.github.io/actors/tiktok-profile-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# TikTok profile API

Get current TikTok videos, plays and follower counts. Compare average and median plays using a free 12-brand sample. 1,000 videos cost $0.20.

[Prepare a profile list](https://datadmon.github.io/tools/social-profile-list/) · [Compare 10 videos](https://datadmon.github.io/tools/tiktok-average-views/) · [API input](https://datadmon.github.io/actors/tiktok-profile-scraper/#call)

Of 5,035 public videos on six large TikTok accounts read on 29 December 2026, **23% carry TikTok's ad mark**. At @samsung it is 63%, at @nasa 0%.

Every video TikTok listed for the account that day.

| Account | Public videos | Marked as ads | Median plays |
|---|---|---|---|
| @natgeo | 1,659 | 3% | 66,400 |
| @duolingo | 1,145 | 40% | 1,000,000 |
| @samsung | 951 | 63% | 69,900 |
| @therock | 614 | under 1% | 2,200,000 |
| @zachking | 587 | 4% | 14,100,000 |
| @nasa | 79 | 0% | 658,500 |

| Profile | Video | Published | Plays | Likes |
|---|---|---|---|---|
| @zachking | a message to all AI | 24 Jun 2026 | 68,900,000 | 14,000,000 |
| @nasa | You’re listening to one of the sounds the Artemis… | 23 Jul 2026 | 34,800,000 | 2,500,000 |
| @duolingo | can you speak @MrBeast rizz | 22 Jul 2026 | 29,600,000 | 4,100,000 |
| @zachking | Which one is cake? 🍰 | 12 Jul 2026 | 68,100,000 | 3,800,000 |
| @nasa | Not a sunrise. Not a sunset. An Earthset… | 22 Jul 2026 | 21,800,000 | 2,800,000 |
| @duolingo | are my abs distracting you from your lesson today… | 13 Aug 2026 | 18,500,000 | 2,800,000 |

Six real rows, read on 29 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/tiktok-profile-scraper-preview.csv) · Display columns only.

1,000 videos cost $0.20

[Open on Apify](https://apify.com/data_daemon/tiktok-profile-scraper)

A full $5 Apify credit covers up to 25,000 videos at this rate.

List price, checked 1 January 2027. The same row price on every Apify plan. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

[Clean a profile list, price it and copy the input](https://datadmon.github.io/tools/social-profile-list/)

[Compare two exports and download changes by ID](https://datadmon.github.io/tools/social-media-growth-tracker/#sample-tiktok)

Compare recent plays · [Calculate the last 10 posts](https://datadmon.github.io/tools/tiktok-average-views/)

## Which TikTok accounts get the most views?

Among these 12 brands, @adidas had the most followers and @gymshark had the highest average plays. By median plays, **@thenorthface came first with 243,400**. The median is the middle of the distribution, so a single hit has less influence.

Snapshot from 29 December 2026. Each account contributed 13 to 15 recent posts. Pinned posts are excluded. Paid and organic views can both count. Plays can include repeat views.

[Download the original 12-brand CSV](https://datadmon.github.io/data/tiktok/brand-plays-2026-12-29.csv) or [run the same list on Apify](https://apify.com/data_daemon/tiktok-profile-scraper/examples/tiktok-follower-count-average-views-list-of-profiles-json-csv).

Profile mode costs $0.50 per 1,000 returned profiles. Running the same list again costs $0.006 if all 12 profiles are returned. Video rows have a separate rate.

## What is in a row

| Field | Example from a real record |
|---|---|
| `type` | video |
| `id` | 7665725247332601118 |
| `url` | https://www.tiktok.com/@nasa/video/7665725247332601118 |
| `username` | nasa |
| `description` | You're listening to one of the sounds the Artemis II crew heard on... |
| `publishedAt` | 2026-07-23T14:09:41Z |
| `plays` | 34800000 |
| `likes` | 2500000 |
| `comments` | 18600 |
| `shares` | 51800 |

### All 54 fields

`type`, `username`, `id`, `url`, `description`, `publishedAt`, `plays`, `likes`, `comments`, `shares`, `saves`, `reposts`, `engagementRate`, `durationSecs`, `hashtags`, `mentions`, `isPinned`, `isAd`, `aiGeneratedLabel`, `locationName`, `photoCount`, `language`, `musicTitle`, `musicAuthor`, `musicId`, `originalSound`, `coverUrl`, `authorNickname`, `authorVerified`, `authorFollowers`, `authorTotalLikes`, `authorVideoCount`, `profileUrl`, `profileId`, `nickname`, `bio`, `bioLink`, `verified`, `privateAccount`, `followers`, `following`, `totalLikes`, `videoCount`, `accountCreatedAt`, `category`, `sellsOnTikTokShop`, `avatarUrl`, `recentVideosRead`, `recentAveragePlays`, `recentMedianPlays`, `recentEngagementRate`, `lastVideoAt`, `videosLast30Days`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/tiktok-profile-scraper/api/openapi)

## Call it from your code or agent

To run without code, [open the Apify form ↗](https://console.apify.com/actors/8dwkdjAHdWoBHPCTm?addFromActorId=8dwkdjAHdWoBHPCTm). Paste the input in the JSON tab and check the spending limit before starting. Opening the form is free. A run can incur charges.

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~tiktok-profile-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"profiles": ["nasa"], "maxVideosPerProfile": 10, "sortBy": "newest", "output": "videos"}'
```

### Claude Code

```
claude mcp add --transport http tiktok-profile "https://mcp.apify.com/?tools=data_daemon/tiktok-profile-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "tiktok-profile": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/tiktok-profile-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "tiktok-profile": {
      "url": "https://mcp.apify.com/?tools=data_daemon/tiktok-profile-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/tiktok-profile-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/tiktok-profile-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/tiktok-profile-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/tiktok-profile-scraper.json).

### All 6 input fields

| Field | What it does |
|---|---|
| `profiles` | One profile per line, up to 5,000 per run: a name (nasa), a handle (@nasa) or a profile link (https://www.tiktok.com/@nasa). A link to one of its videos works too and stands for the profile. Duplicates are read once. Profiles that do not exist or are private are listed in the run summary and cost nothing. |
| `maxVideosPerProfile` | How many videos to return for each profile. 0 returns every public video in the chosen dates. |
| `sortBy` | Most viewed and most liked compare every public video in the chosen dates, not only the recent ones, and return the top of that list. You pay only for the videos returned. |
| `output` | A video row already carries the creator's name, followers, total likes and video count. A profile row adds the bio, link, account age, average and median plays of recent videos and the date of the last video. |
| `publishedAfter` | Only videos from this day on (UTC): a date such as 2026-12-01, or an age such as 7 days, 2 weeks, 3 months. |
| `publishedBefore` | Only videos up to and including this day (UTC): a date such as 2026-12-31, or an age such as 30 days. |

## Price

Rows left out by your filters are free.

| Videos | List fees |
|---|---|
| 100 | $0.02 |
| 1,000 | $0.20 |
| 10,000 | $2 |
| 100,000 | $20 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Video | $0.0002 | One TikTok video or photo post saved to the dataset, with its counts and its creator's followers. Videos that were only compared for the most viewed list are not charged. |
| Profile | $0.0005 | One profile row: followers, likes, bio, link, account age and averages of recent videos. Only when you ask for profile rows. Missing and private profiles are not charged. |

## Ready-made examples

- [Most viewed TikTok videos by profile since January 2026](https://apify.com/data_daemon/tiktok-profile-scraper/examples/most-viewed-tiktok-videos-of-a-profile-2026-json-csv)
- [TikTok follower count and average views for a list of profiles](https://apify.com/data_daemon/tiktok-profile-scraper/examples/tiktok-follower-count-average-views-list-of-profiles-json-csv)

## When something else fits better

This does not give you: private accounts, comment text or follower lists.

- **TikTok website and app.** Reading one profile by hand. No export to a table, one profile at a time.
- **TikTok's own Research and Display APIs.** Approved researchers, and users who log in and agree. Access has to be requested; a run here reads public profiles without a login.

## Close by

- [Instagram profiles](https://datadmon.github.io/actors/instagram-profile-scraper/)
- [Threads posts](https://datadmon.github.io/actors/threads-scraper/)
- [Reels and TikTok transcripts](https://datadmon.github.io/actors/reels-transcript-api/)
