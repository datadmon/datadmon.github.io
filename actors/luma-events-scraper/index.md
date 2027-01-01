---
title: "Luma events API: lu.ma events, hosts, tickets | Daemon Data"
description: "Public Luma events: dates, venue, coordinates, ticket price, guest count, hosts. Read live at each run. 1,000 events cost $1.50."
url: https://datadmon.github.io/actors/luma-events-scraper/
updated: 2027-01-01
publisher: Daemon Data
---

# Luma events API

Public Luma events: dates, venue, coordinates, ticket price, guest count, hosts. Read live at each run. 1,000 events cost $1.50.

Of 135 San Francisco events on Luma read from 8 to 24 December 2026, **86% were free**, 57% needed the host's approval and 26% were sold out.

14 checks of one city; an event can have several categories. 41 of our 41 checks from 4 November to 24 December 2026 returned rows.

| Category | AI | Arts & Culture | Tech | Fitness |
|---|---|---|---|---|
| Events | 62 | 34 | 26 | 9 |

| Event | Starts | City | Tickets | Going |
|---|---|---|---|---|
| 乐队Intritone:音乐会 | 23 Dec 2026 | San Jose | Free | 50 |
| tinker nights ⟡ hardware hacking & playful… | 3 Jan 2027 | Oakland | Free | 55 |
| Retro Gaming with Voice AI: Build your own… | 6 Jan 2027 | San Francisco | Free | 211 |
| DIY Bracelet & Stress Ball Night for Women in AI | 7 Jan 2027 | San Francisco | Free | 72 |
| In the Mix | 8 Jan 2027 | San Francisco | Free | 82 |
| Mission Control Hackathon | 9 Jan 2027 | San Francisco | Free | 61 |

Six real rows, read on 22 December 2026. [Download this preview as CSV](https://datadmon.github.io/data/samples/luma-events-scraper-preview.csv) · Display columns only.

1,000 events cost $1.50

[Open on Apify](https://apify.com/data_daemon/luma-events-scraper)

A full $5 Apify credit covers up to 3,332 events with one start unit at this rate.

List price, checked 1 January 2027. [What is charged](https://datadmon.github.io/docs/#what-you-pay-for)

## Measured on 19 Oct 2026, on the Apify platform

San Francisco listed **105** upcoming events; three cities (San Francisco, New York, London) gave **100 events with full details in 36 seconds** for $0.15 plus the $0.001 start fee. The default run (the 25 soonest San Francisco events with details) takes about 10 seconds and costs **$0.04**.

## What is in a row

| Field | Example from a real record |
|---|---|
| `id` | evt-Dgnnl0IoUmK5Se1 |
| `dedupKey` | luma:evt-Dgnnl0IoUmK5Se1 |
| `url` | https://lu.ma/qjw9i5a9 |
| `name` | PlanetScale Movie Night: You Can See Everything |
| `startAt` | 2026-10-18T00:30:00.000Z |
| `endAt` | 2026-10-18T05:30:00.000Z |
| `timezone` | America/Los_Angeles |
| `startAtLocal` | 2026-10-17T17:30:00-07:00 |
| `endAtLocal` | 2026-10-17T22:30:00-07:00 |
| `format` | in-person |

### All 44 fields

`id`, `dedupKey`, `url`, `name`, `startAt`, `endAt`, `timezone`, `startAtLocal`, `endAtLocal`, `format`, `venue`, `address`, `city`, `region`, `country`, `countryCode`, `lat`, `lng`, `addressHidden`, `isFree`, `price`, `maxPrice`, `currency`, `soldOut`, `spotsRemaining`, `nearCapacity`, `requireApproval`, `registration`, `waitlist`, `guestCount`, `eventType`, `seriesId`, `visibility`, `discoverCity`, `calendar`, `hosts`, `hostNames`, `categories`, `coverUrl`, `description`, `descriptionHtml`, `ticketTypes`, `source`, `scrapedAt`

[OpenAPI definition](https://apify.com/data_daemon/luma-events-scraper/api/openapi)

## What people use it for

- **Sponsorship, developer-relations and field-marketing teams.** Every upcoming AI, crypto or tech event in your target cities with guest counts, hosts and organiser calendars, so you know which meetups to sponsor, speak at or send a team to.
- **B2B sales and lead generation.** Hosts and organiser calendars are companies and community leaders with their website and LinkedIn / X / Instagram handles on the event page: a weekly list of who is running events in your market.
- **Event aggregators, newsletters and city guides.** A JSON feed of Luma events by city or category with stable ids (`dedupKey`), local times, venues with coordinates, prices and cover images, de-duplicated across cities and runs.
- **Founders, investors and community managers.** Track what the ecosystem is doing this week: founder dinners, demo days, hackathons, workshops; follow specific calendars (`lu.ma/<organiser>`) and get new events the morning they are published.

## Call it from your code or agent

### curl

```
curl -X POST "https://api.apify.com/v2/actors/data_daemon~luma-events-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cities": ["London"], "categories": ["ai"], "daysAhead": 30, "includeDetails": true, "maxEvents": 50}'
```

### Claude Code

```
claude mcp add --transport http luma-events "https://mcp.apify.com/?tools=data_daemon/luma-events-scraper"
```

### VS Code

In `.mcp.json`, which Claude Code reads as well.

```
{
  "mcpServers": {
    "luma-events": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=data_daemon/luma-events-scraper"
    }
  }
}
```

### Cursor

In `.cursor/mcp.json`.

```
{
  "mcpServers": {
    "luma-events": {
      "url": "https://mcp.apify.com/?tools=data_daemon/luma-events-scraper"
    }
  }
}
```

MCP address for any other agent: `https://mcp.apify.com/?tools=data_daemon/luma-events-scraper`. Your client opens Apify to sign in; a token in a header works too.

[Token, limits and long runs](https://datadmon.github.io/docs/#one-http-call-synchronous). As a file: [Python](https://github.com/datadmon/apify-data-actors-examples/blob/main/python/luma-events-scraper.py), [Node.js](https://github.com/datadmon/apify-data-actors-examples/blob/main/node/luma-events-scraper.mjs), [n8n](https://github.com/datadmon/apify-data-actors-examples/blob/main/n8n/luma-events-scraper.json).

### All 15 input fields

| Field | What it does |
|---|---|
| `cities` | Luma discover cities, e.g. `San Francisco`, `New York`, `London`, `Berlin`, `Bengaluru`, `Tokyo`, `Singapore` (87 cities; a `lu.ma/<city>` URL or a `discplace-...` id works too). One upcoming-events feed per city, newest start date last. An event found in two feeds is saved and charged once. Leave one city for a quick first run; set the list empty to search worldwide with a keyword. |
| `categories` | Optional. Luma categories: `ai`, `tech`, `arts`, `climate`, `crypto`, `fitness`, `wellness`, `running`, `books`, `games`, `family`, `fooddrink`. Each category is scraped around each city above (Luma lists category events by location). Several categories = any of them. |
| `query` | Optional keyword searched by Luma in event names and descriptions, e.g. `hackathon`, `founders`, `yoga`, `web3`. Applied inside each city, category and calendar feed (Luma returns the 50 best matches per feed). Together with a category, events more than 100 km from the city or without a stated place are left out. With `cities` set to an empty list and no other source, it searches worldwide. |
| `startUrls` | Optional. Any public lu.ma / luma.com link: an organiser calendar (`https://lu.ma/planetscale`), a single event (`https://lu.ma/qjw9i5a9`), a city (`https://lu.ma/sf`) or a category (`https://lu.ma/ai`); `cal-...`, `evt-...`, `discplace-...` ids too. Calendars return their upcoming events. When only URLs are given, the default city is not scraped. |
| `daysAhead` | Only events starting within the next N days (1-365), e.g. `7` for this week's events. Leave empty for all upcoming events (feeds are ordered by start date, so `maxEvents` takes the soonest ones). |
| `startDateFrom` | Optional earliest start date. `YYYY-MM-DD`, e.g. `2026-11-01`, means that day where the event takes place; a date with a time, e.g. `2026-11-01T18:00:00Z`, means that moment. Applied by Luma's own date cursor, so later pages are not fetched for nothing. |
| `startDateTo` | Optional latest start date: `YYYY-MM-DD` (inclusive, the day where the event takes place) or a date with a time. Each feed stops soon after this date. |
| `priceType` | `any` (default), `free` (ticket price 0 / no ticket) or `paid` (at least one paid ticket type). Checked on every event before it is saved or charged. |
| `eventFormat` | `any` (default), `in-person` (events with a physical venue) or `online` (no venue or a meeting link as the venue, incl. events whose location is not announced). |
| `includeDetails` | On (default): one extra request per new event adds the full description (plain text and HTML), every public ticket type with its price, the event's Luma categories and the sold-out flag. The price per event is the same either way. Off: feed fields only (name, dates, venue, GPS, price range, hosts, calendar, guest count), roughly twice as fast. |
| `maxEvents` | Stop after this many saved events (default 25). Cost: $0.0015 per event with details, so 25 events = $0.04. A big city has about 30-150 upcoming events; raise this for full exports. |
| `maxEventsPerSource` | Optional cap per feed so one busy city does not use up `maxEvents` (0 = no cap). |
| `onlyNewSinceLastRun` | On: deliver only events that an earlier run with the same `stateName` has not already delivered, and skip the rest without charging. Off (default): return every matching event. |
| `stateName` | Optional name for this search's memory when `onlyNewSinceLastRun` is on, e.g. `sf-ai-daily`. Leave empty to derive it from the cities, categories, keyword and URLs. |
| `skipEventIds` | Event ids you already have (the `id` field from earlier runs, e.g. `evt-Dgnnl0IoUmK5Se1`; `lu.ma/<slug>` URLs are accepted too). Skipped before any detail fetch and never charged. |

## Price

Rows left out by your filters or by only-new mode are free.

| Events | List fees with one start unit |
|---|---|
| 100 | $0.151 |
| 1,000 | $1.501 |
| 10,000 | $15.001 |
| 100,000 | $150.001 |

### What is charged, and when

| Event | Price | Charged when |
|---|---|---|
| Event | $0.0015 | One Luma event saved to the dataset: id, URL, name, start/end (UTC + local + timezone), in-person/online, venue, address, city, region, country, GPS, free/paid, price range and currency, sold-out, spots remaining, approval, guest count, organiser calendar (name, URL, website, socials), hosts (name, bio, profile URL, website, LinkedIn/X/Instagram handles), categories, cover image, full description (text + HTML) and ticket types. Details included in the price; skipped or filtered events are never charged. |
| Actor Start | $0.001 | Each run, per GB of memory |

## Ready-made examples

- [Tech events in San Francisco this week (Luma)](https://apify.com/data_daemon/luma-events-scraper/examples/tech-events-san-francisco-this-week)

## Questions

### How much does it cost to scrape Luma?

$0.0015 per event with its full details plus $0.001 per run, so 100 events cost about $0.15 and a daily feed of 20 new events about $1 a month.

### Is there an official Luma API?

Luma has a paid API for calendar owners (their own events). This Actor reads the public JSON that the lu.ma website itself loads for discover, category, calendar and event pages, and exposes it as a REST API with schedules, webhooks and only-new runs. No login or API key is needed.

### Does it collect attendees or guest lists?

No. The Actor never requests or outputs guest lists, guest names, e-mails or phone numbers, including the "N going" avatars shown on event pages. It outputs the hosts' and organiser calendar's public profile information exactly as the event page shows it (name, bio, profile URL, website and social handles).

### Why is the address missing on some events?

Hosts can show the exact address only to registered guests. Luma then shows the city and neighbourhood, and so does the Actor: `address` and `venue` are `null`, `addressHidden` is `true`, and the coordinates are rounded to about 1 km. City, region and country are still filled in.

### Why does an online-only run of a city return nothing?

Luma's city and category pages list events with a physical location near that city. Online events are found through organiser calendars (`startUrls`) and keyword searches with `cities: []`, and are marked `format: "online"`.

### Which cities and categories exist?

The 87 cities on lu.ma/discover (any `lu.ma/<city>` page; the Actor also resolves new cities live) and the 12 categories `ai`, `tech`, `arts`, `climate`, `crypto`, `fitness`, `wellness`, `running`, `books`, `games`, `family`, `fooddrink`. A city or category Luma does not know ends the run with `Saved 0 events` and the known examples in the status message.

### Can I scrape past events?

Not in this version: Luma's public feeds list upcoming events. Open an issue if you need an organiser's past events.

### Does it work for luma.com links?

Yes. lu.ma and luma.com are the same site; paste either form in `startUrls`.

## When something else fits better

This does not give you: attendee or guest lists (never collected).

- **Luma website and iCal feeds.** Browse; subscribe to one calendar. No cross-city export, no host profiles in bulk.
- **Eventbrite or Meetup Actors.** Other event platforms. Different events; this API reads Luma only.

## Close by

- [Podcast transcripts](https://datadmon.github.io/actors/podcast-transcript-api/)
- [ElevenLabs text to speech](https://datadmon.github.io/actors/elevenlabs-text-to-speech-api/)
- [SpyFu domain figures](https://datadmon.github.io/actors/spyfu-seo-ppc-scraper/)
- [ChatGPT product feed](https://datadmon.github.io/actors/chatgpt-product-feed-generator/)
- [Python and SQL runner](https://datadmon.github.io/actors/python-code-runner/)
