---
title: "TikTok, Instagram and Threads growth tracker | Daemon Data"
description: "Compare two CSV or JSON exports by post or profile ID. See changes in views, likes and followers, and download a spreadsheet. Your files stay in your browser."
url: https://datadmon.github.io/tools/social-media-growth-tracker/
updated: 2027-01-01
publisher: Daemon Data
---

# Compare two social media reports

This free tracker compares TikTok views, Instagram followers or Threads engagement for the same posts or profiles.

## What counts as growth?

For each metric, subtract the earlier count from the later count for each matched ID. Add those changes. If a count is hidden or missing, leave that pair out. A visible zero still counts.

A post can leave a profile’s recent results while it stays public. The earlier-only and later-only rows stay in the download so you can check them separately.

### Which export fields do I need?

Keep the original ID and timestamp. TikTok uses `type`, `scrapedAt` and either `id` for videos or `profileId` for profiles. Instagram uses `id` and `scrapedAt`. Threads uses `code` and `observedAt`.

Use an original JSON export if a spreadsheet has rounded a long ID. Include the timezone in each observation. The two files must have a later second reading for each matched ID.

## What the sample shows

We checked 20 public TikTok videos twice on December 29, 2026. The reported total rose by 2,000 plays while comments fell by 19. Eleven videos showed fewer comments. The counts alone cannot explain why.

We also checked 36 Instagram profiles and eight Threads posts. Follower totals held steady, and the Threads posts gained 19 likes. These short checks measure changes in public counters. People can follow several profiles.

[Get the six sample files and Python code](https://github.com/datadmon/apify-data-actors-examples/tree/main/examples/social-metrics). We replaced the IDs and removed account names, links and post text.

## Get two reports to compare

Already have exports? Compare them for free. To collect fresh data, [prepare a list of public profiles](https://datadmon.github.io/tools/social-profile-list/) or review the inputs below. We publish these paid tools on Apify. Each run can incur charges.

### [TikTok exports](https://datadmon.github.io/actors/tiktok-profile-scraper/)

Use the same profiles and date range for both runs. A video that drops out of the newest ten can still be public.

$0.20 per 1,000 videos · $0.50 per 1,000 profile rows

[Review TikTok input ↗](https://console.apify.com/actors/8dwkdjAHdWoBHPCTm?addFromActorId=8dwkdjAHdWoBHPCTm)

### [Instagram exports](https://datadmon.github.io/actors/instagram-profile-scraper/)

Compare the same account IDs. Each profile can show up to six recent posts. Use the follower count on the profile row.

$0.29 per 1,000 profiles

[Review Instagram input ↗](https://console.apify.com/actors/cKf55R5Yak0I0Knm9?addFromActorId=cKf55R5Yak0I0Knm9)

### [Threads exports](https://datadmon.github.io/actors/threads-scraper/)

Keep the same post links. Use two full exports to include posts whose counts stayed the same. A changes-only report omits them.

$0.29 per 1,000 posts

[Review Threads input ↗](https://console.apify.com/actors/Tora6iB6130dsOau3?addFromActorId=Tora6iB6130dsOau3)
