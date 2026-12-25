---
title: "Reels transcript API: Instagram, TikTok, Facebook | Daemon Data"
description: "Public Reels, TikToks and Facebook videos as text with timestamps and SRT captions. Made when you ask. 1,000 audio minutes cost $4."
url: https://datadmon.github.io/actors/reels-transcript-api/
updated: 2026-12-24
publisher: Daemon Data
---

# Reels transcript API

Public Reels, TikToks and Facebook videos as text with timestamps and SRT captions. Made when you ask. 1,000 audio minutes cost $4.

Our test reel of 60 seconds becomes 168 words of text in **16 seconds** at the median, fetching the video included. Measured up to 24 December 2026.

22 of our 22 checks from 30 November to 24 December 2026 returned rows.

| Video | Opening line | Posted | Words |
|---|---|---|---|
| Instagram, @natgeo | By the time autumn blows in, the four and a half month old… | 28 Nov 2026 | 168 |

One real row, read on 22 December 2026.

1,000 audio minutes cost $4

[Open on Apify](https://apify.com/data_daemon/reels-transcript-api)

The free $5 a month on Apify covers about 1,250 audio minutes.

List price, checked 25 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `url` | https://www.tiktok.com/@hubspot/video/7711812480355405070 |
| `platform` | tiktok |
| `videoId` | 7711812480355405070 |
| `ownerHandle` | hubspot |
| `ownerName` | HubSpot |
| `caption` | If you've ever had five tools open just to launch one campaign, yo... |
| `uploadedAt` | 2026-11-24T18:51:25Z |
| `durationSeconds` | 61 |
| `status` | transcribed |
| `hasTranscript` | true |

### All 29 fields

`url`, `inputUrl`, `platform`, `videoId`, `ownerHandle`, `ownerName`, `caption`, `uploadedAt`, `durationSeconds`, `status`, `hasTranscript`, `transcript`, `hook`, `wordCount`, `language`, `languageProbability`, `segments`, `srt`, `model`, `chargedMinutes`, `transcribedSeconds`, `partial`, `sound`, `audioFrom`, `viaProxy`, `source`, `error`, `note`, `transcribedAt`

[OpenAPI definition](https://apify.com/data_daemon/reels-transcript-api/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~reels-transcript-api/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://www.instagram.com/reel/DKuRMDEsbYB/"]}'
```

### Claude Code

```
claude mcp add --transport http reels-transcript "https://mcp.apify.com/?tools=data_daemon/reels-transcript-api"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "reels-transcript": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/reels-transcript-api"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "reels-transcript": {
      "url": "https://mcp.apify.com/?tools=data_daemon/reels-transcript-api"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/reels-transcript-api`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/reels-transcript-api.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/reels-transcript-api.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/reels-transcript-api.json).

### All 13 input fields

| Field | What it does |
|---|---|
| `urls` | One link per line: Instagram Reels and posts (instagram.com/reel/..., /p/...), Facebook videos and Reels (facebook.com/reel/..., / /videos/..., /watch?v=..., fb.watch/...) and TikTok videos (tiktok.com/@user/video/..., vm.tiktok.com/...). Public posts only, no login. Profile pages and YouTube links are not read (they are returned with an error, not charged). |
| `datasetId` | Enter the default dataset ID of a scraper run your Apify account can read. Clear the sample entry in Video links for a dataset-only run. For Apify’s Instagram scrapers, use top-level post rows and leave the link field blank or set it to url. In an Actor integration, use {{resource.defaultDatasetId}}. |
| `urlField` | The dataset field that holds each post's link. Leave empty to try the usual ones in order: url (Apify's Instagram scrapers), webVideoUrl (TikTok scrapers), topLevelReelUrl (Facebook Reels scraper), shareable_url, postUrl, link. A dotted path such as videoMeta.url works too. |
| `model` | Fast: Whisper tiny, $0.004 per audio minute, good for clear speech, search, hooks and summaries. Accurate: Whisper base, $0.008 per audio minute, fewer mistakes on names, accents and noisy audio; takes about twice as long. |
| `language` | auto detects the spoken language. Or give a language code (en, es, de, fr, pt, hi, ja, ...; en-US is read as en) when you know it: safer for videos that start with music. |
| `maxItems` | At most this many videos per run (links and dataset rows together, after duplicates are removed). With onlyNew, videos delivered before do not count, and links that are not videos (profiles, YouTube) never count. |
| `maxVideoMinutes` | Transcribe at most the first N minutes of each video (Reels and TikToks are shorter; this matters for long Facebook videos). You pay for the minutes transcribed. |
| `transcribeMusicPosts` | A TikTok post that uses a song or library track as its sound usually has no speech of its own. Such posts are returned with status music, not transcribed and not charged. Turn on to transcribe their audio anyway (charged when speech is found). |
| `includeSegments` | Add the list of segments with start and end seconds to each row. |
| `includeSrt` | Add the transcript as SRT subtitle text to each row. |
| `onlyNew` | Remember the videos delivered and skip them on later runs: schedule the Actor after a scraper and each new Reel is transcribed once. Videos delivered before are not charged. |
| `stateName` | Optional name for the memory of delivered videos. Schedules with different names keep separate memories; without a name all runs of your account share one. |
| `maxProxyPercent` | A link that meets a login or rate wall is tried once more through a residential proxy, for at most this share of the links the run reads (rounded down, so a run of fewer than 20 links makes no proxied retry at the default; included in the price). 0 turns retries off. |

## Price

You pay for the minutes of audio it turns into text. The computing time is included.

| Audio minutes | Cost with one start |
|---|---|
| 100 | $0.40 |
| 1,000 | $4 |
| 10,000 | $40 |
| 100,000 | $400 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Audio minute (fast model) | $0.004 | One minute of a video's audio transcribed with the fast model (Whisper tiny), counted per video and rounded up. Failed links, videos without speech, music tracks and videos delivered before are not charged. |
| Audio minute (accurate model) | $0.008 | One minute of a video's audio transcribed with the accurate model (Whisper base), counted per video and rounded up. Charged instead of the fast-model minute when you choose the accurate model. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Instagram Reel Transcript with Timestamps and SRT](https://apify.com/data_daemon/reels-transcript-api/examples/instagram-reel-transcript)
- [TikTok Video to Text and SRT Subtitles](https://apify.com/data_daemon/reels-transcript-api/examples/tiktok-video-to-text-srt)

## Questions

### How accurate is it?

It uses OpenAI's open Whisper models (`tiny` and `base`; the English-only versions for English speech). On clear speech the text is easy to read and fine for search, hooks and summaries; expect occasional wrong names, more so with the fast model. Choose `accurate` for names, accents and noisy audio. It does not label speakers.

### What about Reels with only music?

They come back as `no_speech` and are not charged. When Whisper hears a song or crowd noise it sometimes writes a few words anyway; the Actor checks Whisper's own confidence and leaves such text out, also free. Speech over loud music may then be missed; set the `language` when you know it. TikToks whose sound is a song are returned as `music` without being read, unless you turn on `transcribeMusicPosts`.

### Does it read text shown on screen?

No. It transcribes what is said. A Reel with only on-screen text and music has no transcript.

### Which languages work?

About 100, the languages Whisper knows. Quality is best for English, Spanish, Portuguese, German, French and other widely spoken languages; prefer the accurate model outside English.

### Can it transcribe YouTube videos or private posts?

No. YouTube links are returned with an error, not charged. Only public posts that open without a login are read; private accounts, stories and posts behind a login come back with an error, not charged.

### Why did some links fail?

The post was removed or made private, or the platform asked for a login. Such a link is tried once more through a residential proxy (within `maxProxyPercent`), and when it still fails the row says why and is not charged. Work that gives no transcript is limited per run: a run stops after 15 links in a row fail, or once about ten minutes (plus 30 seconds per charged minute) went into links without a transcript, and says so. Check the list.

### Can I schedule it?

Turn on `onlyNew` and use one `stateName` per feed. Later runs with the same name skip the videos already recorded in that feed's memory, including videos marked `no_speech` or `music`. Let each run finish before starting the next for the same feed. The memory lives in a named key-value store in your account (`reels-transcript-only-new`). A run started with an API token whose permission mode is "Restricted access" may not open named storages; the run then stops before it reads anything and says so. If the memory cannot be read or written during a run, the run stops and is marked failed, so that no video is charged twice. In Apify Console, under Settings > API & Integrations, set the token's permission mode for running Actors to "Full access", or use a token without limited permissions.

### Is my data sent to a third party?

No. The audio is downloaded into the run, transcribed there and deleted when the video is done. The transcript is stored in your run's dataset.

## When something else fits better

This does not give you: YouTube links, private posts and stories (returned with an error, not charged); text shown on screen.

## Close by

- [Podcast transcripts](https://datadmon.github.io/actors/podcast-transcript-api/)
- [ElevenLabs text to speech](https://datadmon.github.io/actors/elevenlabs-text-to-speech-api/)
- [SpyFu domain figures](https://datadmon.github.io/actors/spyfu-seo-ppc-scraper/)
- [ChatGPT product feed](https://datadmon.github.io/actors/chatgpt-product-feed-generator/)
- [Luma events](https://datadmon.github.io/actors/luma-events-scraper/)
