---
title: "Podcast transcript API: episodes to text and SRT | Daemon Data"
description: "A show name, RSS feed or audio link in, text with timestamps and SRT out. Made when you ask, no API key. 1,000 audio minutes cost $2.50."
url: https://datadmon.github.io/actors/podcast-transcript-api/
updated: 2027-01-01
publisher: Daemon Data
---

# Podcast transcript API

A show name, RSS feed or audio link in, text with timestamps and SRT out. Made when you ask, no API key. 1,000 audio minutes cost $2.50.

Three minutes of the news podcast Up First gave **478 words** at the median, from 443 to 509, in 14 transcripts from 8 to 24 December 2026. The whole run took 19 seconds.

One new episode a day. 24 of our 24 checks from 26 November to 24 December 2026 returned rows.

| Episode | Podcast | Published | Transcribed | Words |
|---|---|---|---|---|
| Trump Lame-Duck President, Senate Wraps Up The… | Up First from NPR | 21 Dec 2026 | 3 minutes | 478 |

One real row, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/podcast-transcript-api-preview.csv) · Display columns only.

1,000 audio minutes cost $2.50

[Open on Apify](https://apify.com/data_daemon/podcast-transcript-api)

A full $5 Apify credit covers up to 1,999 audio minutes with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `input` | https://podcasts.apple.com/us/podcast/up-first-from-npr/id1222114325 |
| `podcastTitle` | Up First from NPR |
| `podcastAuthor` | NPR |
| `feedUrl` | https://feeds.npr.org/510318/podcast.xml |
| `episodeTitle` | Army Explosives Detonation In Iowa, Abrego Garcia Leaves The US, C... |
| `episodeId` | 02ca882f-26a6-48b4-b5cb-36c93a193ee8 |
| `publishedAt` | 2026-11-25T11:03:03Z |
| `audioUrl` | https://.../default.mp3 |
| `durationSeconds` | 741 |
| `hasTranscript` | true |

### All 27 fields

`input`, `podcastTitle`, `podcastAuthor`, `feedUrl`, `episodeTitle`, `episodeId`, `publishedAt`, `episodeUrl`, `audioUrl`, `episodeNumber`, `season`, `durationSeconds`, `description`, `hasTranscript`, `transcript`, `transcriptSource`, `model`, `language`, `languageProbability`, `wordCount`, `transcribedSeconds`, `chargedMinutes`, `partial`, `segments`, `srt`, `note`, `transcribedAt`

[OpenAPI definition](https://apify.com/data_daemon/podcast-transcript-api/api/openapi)

## Good to know

- **Search and quote podcasts**: full text of every episode of a show, with timestamps to jump to the passage.
- **Summaries, show notes and newsletters**: feed the transcript to an LLM instead of listening to two hours of audio.
- **Monitor what is said about a brand, a person or a topic**: follow a list of shows on a schedule and get each new episode once.
- **RAG and AI agents**: clean text with episode facts attached, ready to be chunked and indexed.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~podcast-transcript-api/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"podcasts": ["https://podcasts.apple.com/us/podcast/up-first-from-npr/id1222114325"], "episodesPerPodcast": 1, "maxMinutesPerEpisode": 5, "model": "fast"}'
```

### Claude Code

```
claude mcp add --transport http podcast-transcript "https://mcp.apify.com/?tools=data_daemon/podcast-transcript-api"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "podcast-transcript": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/podcast-transcript-api"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "podcast-transcript": {
      "url": "https://mcp.apify.com/?tools=data_daemon/podcast-transcript-api"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/podcast-transcript-api`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/podcast-transcript-api.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/podcast-transcript-api.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/podcast-transcript-api.json).

### All 15 input fields

| Field | What it does |
|---|---|
| `podcasts` | One per line: a podcast name (for example Lex Fridman Podcast), an Apple Podcasts link (show or episode), a Spotify link (show or episode) or an RSS feed URL. A show gives its newest episodes; a link to one episode gives that episode. Spotify links work for shows that also have a public feed (most do; Spotify-only shows do not). |
| `audioUrls` | Direct links to files: MP3, M4A, WAV, FLAC, OGG, MP4, MOV, WEBM, MKV and similar, up to 1.5 GB each. The link must open without a login. Page links (YouTube, a website) are not files and are returned with a note, not charged. |
| `episodesPerPodcast` | How many of each show's newest episodes to transcribe (after the date and title filters). One run reads at most 500 episodes and files in all. |
| `maxMinutesPerEpisode` | Transcribe only the first N minutes of each episode or file. 0 = the whole episode (up to 6 hours). The form starts at 5 so that a first try is short; an API call or a task that leaves this field out gets 0. You pay for the minutes transcribed. |
| `model` | Fast: Whisper tiny, $0.0025 per audio minute, good for clear speech, search and summaries. Accurate: Whisper base, $0.005 per audio minute, fewer mistakes on names, accents and noisy audio; takes about twice as long. |
| `language` | auto detects the spoken language from the start of the audio. Or give a language code (en, es, de, fr, pt, hi, ja, ...; en-US is read as en) when you know it: this is safer for audio that starts with music. |
| `usePublisherTranscript` | Some shows publish a transcript with each episode (Podcasting 2.0). It is usually better than any automatic one and costs a flat $0.005 per episode instead of the per-minute price. Turn off to always transcribe the audio. |
| `publishedAfter` | Only episodes published on or after this date: YYYY-MM-DD, or a number of days such as 7 days. |
| `publishedBefore` | Only episodes published on or before this date (YYYY-MM-DD). With Published on or after it selects a range, for example one month of a show's back catalogue. |
| `titleContains` | Only episodes whose title contains these words, in this order and as whole words, for example a guest's name. AI finds AI and Work, not Brain. |
| `includeSegments` | Add the list of segments with start and end seconds to each row. Turn off for a smaller row with only the text. |
| `includeSrt` | Add the transcript as an SRT subtitle text to each row. |
| `onlyNewSinceLastRun` | Remember the episodes delivered and skip them on the next run with the same podcasts: schedule the Actor daily and each new episode is transcribed once. Episodes delivered before are not charged. |
| `stateName` | Optional name for the memory of delivered episodes. Use different names for schedules that should not share it. Without a name the list of podcasts and files identifies it. |
| `country` | Two-letter country of Apple's podcast directory used to look up a podcast by name (US, GB, DE, IN, BR, ...). Default US. Links and feeds do not need it. |

## Price

You pay for the minutes of audio it turns into text. The computing time is included.

| Audio minutes | List fees with one start unit |
|---|---|
| 100 | $0.251 |
| 1,000 | $2.501 |
| 10,000 | $25.001 |
| 100,000 | $250.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Audio minute (fast model) | $0.0025 | One minute of audio transcribed with the fast model (Whisper tiny), counted per episode and rounded up. Links that do not open, files without speech and episodes delivered before are not charged. |
| Audio minute (accurate model) | $0.005 | One minute of audio transcribed with the accurate model (Whisper base), counted per episode and rounded up. Charged instead of the fast-model minute when you choose the accurate model. |
| Publisher transcript | $0.005 | One episode delivered from the transcript the show itself publishes in its feed. Flat price per episode, charged instead of audio minutes. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Apple Podcasts Episode Transcript with Timestamps](https://apify.com/data_daemon/podcast-transcript-api/examples/apple-podcast-episode-transcript)
- [Spotify Podcast Transcript from a Show Link](https://apify.com/data_daemon/podcast-transcript-api/examples/spotify-podcast-transcript)

## Questions

### How accurate is it?

It uses OpenAI's open Whisper models (`tiny` and `base`, the English-only versions for English audio), which are the small, fast members of the family. On clear speech the text is easy to read and reliable for search and summaries; you will see occasional wrong names and homophones, more so with the fast model. It does not label speakers, and a file with no speech in 20 minutes is left at that point. If the show publishes its own transcript, you get that one, which is normally better than any automatic transcript.

### Which languages work?

About 100, the languages Whisper knows. Quality is best for English, Spanish, German, French, Portuguese, Italian, Dutch, Japanese and other widely spoken languages, and weaker for small ones; prefer the accurate model outside English.

### Can it transcribe YouTube videos?

No. It reads podcast feeds and direct file links. A YouTube or web page link is returned with a note and not charged.

### Is my audio sent to a third party?

No. The file is downloaded into the run, transcribed there and deleted when the episode is done. The transcript is stored in your run's dataset.

### Can I schedule it?

Yes. Turn on `onlyNewSinceLastRun`, create a schedule, and each run delivers only episodes that were not delivered before. Use `stateName` when two schedules should keep separate memories.

### Can I call it from code or from an AI agent?

Yes: the Apify API, the Python and JavaScript clients, and Apify's MCP server all run it like any other Actor and read the dataset.

### Something is wrong or missing

Open an issue on the Actor's **Issues** tab with the run ID or the link that failed.

### Why does an only-new run fail with "insufficient permissions"?

Only-new mode remembers what it has delivered in a named key-value store in your account (`podcast-transcript-state`). A run started with an API token whose permission mode is "Restricted access" may not open named storages, so the run stops before it transcribes or saves anything and its status message says so. In Apify Console, under Settings > API & Integrations, edit the token and set the permission mode for running Actors to "Full access" (the default for a token with limited permissions), or use a token without limited permissions, or switch `onlyNewSinceLastRun` off. Checked on 29 November 2026: a restricted token was refused even with every Storages permission; the same token in "Full access" mode ran the feed.

## When something else fits better

This does not give you: YouTube or web page links (returned with a note, not charged); Instagram, TikTok or Facebook videos (use Reels Transcript).

## Close by

- [ElevenLabs text to speech](https://datadmon.github.io/actors/elevenlabs-text-to-speech-api/)
- [SpyFu domain figures](https://datadmon.github.io/actors/spyfu-seo-ppc-scraper/)
- [ChatGPT product feed](https://datadmon.github.io/actors/chatgpt-product-feed-generator/)
- [Luma events](https://datadmon.github.io/actors/luma-events-scraper/)
- [Python and SQL runner](https://datadmon.github.io/actors/python-code-runner/)
