---
title: "ElevenLabs text to speech API: whole datasets | Daemon Data"
description: "Texts or whole datasets to MP3 with your own ElevenLabs key. Made when you ask; ElevenLabs bills separately. 1 million characters cost $2."
url: https://datadmon.github.io/actors/elevenlabs-text-to-speech-api/
updated: 2026-12-24
publisher: Daemon Data
---

# ElevenLabs text to speech API

Texts or whole datasets to MP3 with your own ElevenLabs key. Made when you ask; ElevenLabs bills separately. 1 million characters cost $2.

The voice list changes: the first 20 voices of the library came to **113 different ones** from 8 to 24 December 2026. 74% were male voices.

The free voice list, 14 checks. 15 of our 15 checks from 7 December to 24 December 2026 returned rows.

| Main language | English | Hindi | Indonesian | Portuguese | Spanish |
|---|---|---|---|---|---|
| Voices | 50 | 25 | 12 | 9 | 7 |

| Voice | Language | Style | Use |
|---|---|---|---|
| Bunty - Funny Best Friend | hi-IN | Upbeat | Characters animation |
| Mike - Animation, Explainers &… | en-US | Casual | Conversational |
| Zan - Conversational | id-ID | Husky | Conversational |
| Brian – Clear, Natural & Educational | pt-BR | Formal | Informative educational |
| William - Soothing and Calm | de-DE | Calm | Narrative story |
| Lottie - Young British Narrator | en-GB | Relaxed | Narrative story |

Six real rows, read on 22 December 2026.

1 million characters cost $2

[Open on Apify](https://apify.com/data_daemon/elevenlabs-text-to-speech-api)

The free $5 a month on Apify covers about 2,500,000 characters.

List price, checked 24 December 2026. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## What is in a row

| Field | Example from a real record |
|---|---|
| `type` | audio |
| `index` | 1 |
| `status` | ok |
| `audioUrl` | https://api.apify.com/v2/key-value-stores/<store-id>/records/audio... |
| `audioKey` | audio-0001.mp3 |
| `fileSizeBytes` | 131284 |
| `durationSeconds` | 8.2 |
| `characters` | 117 |
| `billedCharacters` | 117 |
| `submittedCharacters` | 117 |

### All 41 fields

`type`, `index`, `status`, `audioUrl`, `audioKey`, `fileSizeBytes`, `durationSeconds`, `characters`, `billedCharacters`, `submittedCharacters`, `textHash`, `pieces`, `voiceId`, `modelId`, `outputFormat`, `languageCode`, `keyMode`, `text`, `textTruncated`, `source`, `sourceRef`, `error`, `createdAt`, `name`, `category`, `gender`, `age`, `accent`, `language`, `locale`, `useCase`, `descriptive`, `description`, `previewUrl`, `languages`, `clonedByCount`, `usageCharacters1y`, `freeUsersAllowed`, `featured`, `voiceSource`, `libraryUrl`

[OpenAPI definition](https://apify.com/data_daemon/elevenlabs-text-to-speech-api/api/openapi)

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~elevenlabs-text-to-speech-api/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### Claude Code

```
claude mcp add --transport http elevenlabs-text-to-speech "https://mcp.apify.com/?tools=data_daemon/elevenlabs-text-to-speech-api"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "elevenlabs-text-to-speech": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/elevenlabs-text-to-speech-api"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "elevenlabs-text-to-speech": {
      "url": "https://mcp.apify.com/?tools=data_daemon/elevenlabs-text-to-speech-api"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/elevenlabs-text-to-speech-api`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/elevenlabs-text-to-speech-api.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/elevenlabs-text-to-speech-api.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/elevenlabs-text-to-speech-api.json).

### All 28 input fields

| Field | What it does |
|---|---|
| `text` | Text to read aloud. The default limit is 50,000 characters per text. Eligible runs can raise it to 100,000 in Limits. A completed text comes back as one MP3. |
| `texts` | Extra texts, one MP3 each, with the same voice and settings. In the API each entry can also be an object {"text": "...", "fileName": "intro"} to name its file. |
| `elevenLabsApiKey` | Required for speech. Create a key with Text to Speech permission under ElevenLabs → Developers → API Keys. Add Voices read permission to list your account's voices. Apify encrypts this field. ElevenLabs bills speech to your account. |
| `voiceId` | A voice ID your ElevenLabs account and model can use. The default is George (JBFqnCBsd6RMkjVDRZzb). To find public voice IDs, run the Voice Library search. |
| `modelId` | ElevenLabs model used for speech. The Apify character fee is the same across models. ElevenLabs applies its own model and voice rates. |
| `outputFormat` | MP3 sample rate and bitrate. 192 kbps needs a higher ElevenLabs plan. |
| `languageCode` | Optional ISO 639-1 language code for models that support it. The default Multilingual v2 model infers language from the text. |
| `stability` | 0 to 1. Lower is more expressive, higher is steadier. Empty: the voice's own setting. |
| `similarityBoost` | 0 to 1. How closely the speech follows the original voice. Empty: the voice's own setting. |
| `style` | 0 to 1. Exaggerates the voice's style (Multilingual v2). Empty: the voice's own setting. |
| `speed` | 0.7 to 1.2; 1 is normal. |
| `useSpeakerBoost` | Makes the voice closer to the original speaker. Empty: the voice's own setting. |
| `datasetId` | Apify dataset ID with text fields. Select a dataset this run can read. In an Actor integration, use {{resource.defaultDatasetId}}. A completed text produces one MP3. |
| `textField` | The dataset field that holds each text. Empty: the first of text, content, transcript, markdown, body, description, caption, summary, article, message. A dotted path such as data.text works too. |
| `maxTexts` | Maximum texts selected from direct input and the source dataset combined. On Apify Free, the Actor selects at most 20 texts and budgets up to 20,000 submitted speech characters. |
| `maxCharactersPerText` | Maximum normalized text characters per MP3. Lower bitrates and more memory can help long texts fit. The Actor also checks the final audio size. A skipped text incurs no Apify character fee. |
| `maxTotalCharacters` | Maximum normalized speech-text characters the Actor may submit, counting every attempt. ElevenLabs credit use depends on the voice, model and provider accounting. Set a credit quota on your ElevenLabs key to limit provider spend. |
| `charactersPerRequest` | Maximum characters in each request. Defaults to 9,000, or 4,500 for Eleven v3. Text is split at natural boundaries when possible and at the request limit otherwise. |
| `voiceSearch` | Words to search the ElevenLabs Voice Library for (name, style, description), such as narrator, British, calm or podcast. A run without text lists voices even when this is empty. |
| `voiceLanguage` | Language code such as en, es, de, hi or ja. |
| `voiceGender` | Gender label of the voice. |
| `voiceAge` | Age label of the voice. |
| `voiceAccent` | Accent label such as american, british, australian or indian. |
| `voiceCategory` | Voice Library category assigned by ElevenLabs. Professional also returns high-quality voices. Famous returned no voices when checked on 7 Dec 2026; a search with no match still costs the start fee. |
| `voiceUseCase` | What the voice was made for. |
| `voiceSort` | Order of public Voice Library results. Applies when the run searches the library. |
| `includeMyVoices` | Requires a key with Voices read permission. Show available voices from your account before public Voice Library results. |
| `maxVoices` | Voice results listed in one run ($0.0005 each). |

## Price

You pay for the text it speaks, in blocks of 1,000 characters. The computing time is included.

| Characters | Cost with one start |
|---|---|
| 100,000 | $0.20 |
| 1,000,000 | $2 |
| 10,000,000 | $20 |
| 100,000,000 | $200 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| 1,000 characters spoken | $0.002 | Charged per 1,000 characters spoken with your own ElevenLabs key, before the MP3 is saved; the run's total is rounded up once. A failed or skipped text is not charged, unless its charge was already confirmed when the run was interrupted or its storage failed, or could not be confirmed: that text is not delivered and may have been charged. ElevenLabs bills its credits to your account separately. |
| Voice listed | $0.0005 | One voice from the ElevenLabs Voice Library search (or your own voices) in the dataset, charged before the rows are saved. A preview link is included only when ElevenLabs provides one. The search uses no ElevenLabs credits. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [ElevenLabs Narrator Voices: Voice IDs and Previews as JSON](https://apify.com/data_daemon/elevenlabs-text-to-speech-api/examples/elevenlabs-narrator-voices-voice-library-preview-json)
- [ElevenLabs Voice ID List: 20 Trending Voice Library Voices](https://apify.com/data_daemon/elevenlabs-text-to-speech-api/examples/elevenlabs-trending-voices-voice-id-list-json)

## Questions

### Why my own key?

Your own key means the voices of your account, your plan's terms and rate limits, and the audio is made on your account. You pay ElevenLabs directly for speech, and this Actor for the run start and per 1,000 characters delivered.

### What if the key or quota fails?

If ElevenLabs rejects your key, quota, voice, model or format, the Actor reports the reason and stops speech generation when the remaining texts would get the same error. Completed results remain available. Apify character fees apply to completed texts. The start fee and any separately listed voices still apply. Repeated rate limits or an ElevenLabs outage also stop the run instead of waiting it out.

### Is `maxTotalCharacters` an ElevenLabs credit limit?

No. It is the maximum normalized speech-text characters the Actor may submit, counting every attempt. ElevenLabs credit use depends on the voice, model and provider accounting. Set a credit quota on your ElevenLabs key to limit provider spend.

### Can I use it from code or an AI agent?

Yes. Call it through the Apify API, the Python or JavaScript client, or the Apify MCP server. An agent can search voices first (no key), then speak with the chosen `voiceId`.

### How long are the files kept?

They live in the run's key-value store under your Apify data retention. Copy them elsewhere if you need them longer.

### Is this an official ElevenLabs product?

No. It is an independent Actor by Daemon Data that calls the public ElevenLabs API with your key.

### Something is wrong or missing

Open an issue on the Issues tab with the run ID.

## When something else fits better

This does not give you: speech without an ElevenLabs key (only the voice search works without one); speech to text (use the transcript Actors).

## Close by

- [Podcast transcripts](https://datadmon.github.io/actors/podcast-transcript-api/)
- [Reels and TikTok transcripts](https://datadmon.github.io/actors/reels-transcript-api/)
- [SpyFu domain figures](https://datadmon.github.io/actors/spyfu-seo-ppc-scraper/)
- [ChatGPT product feed](https://datadmon.github.io/actors/chatgpt-product-feed-generator/)
- [Luma events](https://datadmon.github.io/actors/luma-events-scraper/)
