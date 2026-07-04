# Social Scraper Toolkit — self-hosted Apify replacement

A Node.js toolkit that replicates the most common Apify actors (Instagram,
TikTok, Facebook, YouTube, Google Business, generic web) using free or
near-free official APIs and Puppeteer where official APIs don't exist.

**Apify monthly cost replaced: ~$1,000-1,800/mo → ~$0-50/mo running cost.**

## What's in the box

| Scraper | Replaces |
|---|---|
| `scrapers/ig-scraper.cjs` | Instagram profile, hashtag, recent posts |
| `scrapers/ig-competitor-tracker.cjs` | Multi-target competitor monitoring with diffing |
| `scrapers/tiktok-scraper.cjs` | TikTok profile, hashtag, trending |
| `scrapers/fb-scraper.cjs` | Facebook public pages + posts |
| `scrapers/yt-comments.cjs` | YouTube comments + channel videos (official API) |
| `scrapers/google-business-scraper.cjs` | Google Maps search + Place Details + reviews (official API) |
| `scrapers/web-content-scraper.cjs` | Generic web scraping + same-domain crawler + email/phone extraction |
| `clipper/yt-clipper.cjs` | YouTube video downloader + Whisper transcriber + auto-clipper + subtitle burner (one pipeline) |
| `clipper/yt-transcribe.cjs` | Standalone Whisper transcription (SRT + TXT + JSON) |

See `APIFY_REPLACEMENT_MAPPING.md` for the full 1:1 actor-to-script table.
See `clipper/README.md` for the auto-clipper pipeline (requires yt-dlp + ffmpeg + whisper).

## Install

```bash
# Requires Node.js 18+
npm install
cp .env.example .env
# Edit .env and fill in keys for the platforms you'll use (none are required)
```

That's it. Puppeteer auto-downloads a bundled Chrome (~170MB) on install.

## Quick start

### Instagram

```bash
# Profile snapshot
node scrapers/ig-scraper.cjs --profile some_handle

# Hashtag (top + recent posts)
node scrapers/ig-scraper.cjs --hashtag marketing --limit 30

# Last 10 posts from a creator
node scrapers/ig-scraper.cjs --recent some_handle --count 10

# Batch — file with one handle per line
node scrapers/ig-scraper.cjs --batch examples/competitors.txt
```

### Track competitors (hourly cron-friendly)

```bash
node scrapers/ig-competitor-tracker.cjs --watchlist examples/competitors.txt --fresh-window-min 60
```

Output: `data/ig-competitors/state.json` (persistent), and on any change:
`data/ig-competitors/new-posts-<ts>.json` listing brand-new posts (with
`fresh: true` for anything posted within the last 60 minutes) and engagement
deltas (likes_surge events on existing posts).

### TikTok

```bash
node scrapers/tiktok-scraper.cjs --profile some_handle
node scrapers/tiktok-scraper.cjs --hashtag aitools --limit 30
node scrapers/tiktok-scraper.cjs --trending
```

### Facebook

```bash
node scrapers/fb-scraper.cjs --page some-page-slug
node scrapers/fb-scraper.cjs --posts some-page-slug --count 20
```

### YouTube (free API quota: 10k units/day)

```bash
# Set YOUTUBE_API_KEY in .env first
node scrapers/yt-comments.cjs --video dQw4w9WgXcQ --max 200
node scrapers/yt-comments.cjs --channel UCxxx --video-limit 10
```

### Google Business (free credit: $200/mo from Google)

```bash
# Set GOOGLE_MAPS_API_KEY in .env first
node scrapers/google-business-scraper.cjs --query "dentists in Brooklyn"
node scrapers/google-business-scraper.cjs --place-id ChIJxxxxxxxxxxxx
```

### Generic web scraping

```bash
node scrapers/web-content-scraper.cjs --url https://example.com
node scrapers/web-content-scraper.cjs --crawl https://example.com --depth 2 --max-pages 20
```

## Data output

All scrapers write JSON to `data/<platform>/` and append a row to
`data/<platform>-history.jsonl` so you can replay or audit runs.

```
data/
├── ig/                      # Instagram results
├── ig-competitors/          # Competitor tracker state + new-posts reports
├── tiktok/
├── fb/
├── yt/
├── google-biz/
├── web/
└── cookies/                 # persisted login sessions per platform
```

## Anti-block strategy

Sites we scrape may show login walls or rate-limit aggressively. Two layers of defense:

1. **Persistent cookies.** Log in once via the embedded Chrome (just run a
   scraper, manually log in when prompted, kill the script — the cookie file
   in `data/cookies/<platform>.json` is now reused for future runs.

2. **Browserbase fallback (optional).** Set `USE_BROWSERBASE=1` plus
   `BROWSERBASE_API_KEY` in `.env` to route all browser traffic through
   Browserbase's residential IPs. Costs ~$0.10/page but cleanly bypasses
   most anti-bot. Free tier covers ~100 pages/month.

## Scheduling

For continuous monitoring (the typical Apify use case), schedule via:

**Linux/Mac cron:**
```
0 * * * * cd /path/to/this/package && node examples/monitor-competitors.cjs >> data/monitor.log 2>&1
```

**Windows Task Scheduler:**
- Action: `Start a program`
- Program: `node`
- Arguments: `examples\monitor-competitors.cjs`
- Start in: `C:\path\to\this\package`

## When platforms break us

Social platforms change their internal markup periodically (usually every
3-6 months). Watch for two signals:

1. Scraper returns `null` or empty arrays where you expect data
2. Page source no longer contains `window._sharedData` (IG) or
   `__UNIVERSAL_DATA_FOR_REHYDRATION__` (TikTok)

When this happens, the fix is usually 5-30 minutes of looking at the new
markup and updating the extractor function. Selector code lives in one
place per platform.

## License

MIT. See `LICENSE`.

## Support

This is delivered as a self-contained toolkit — no SaaS, no phone-home, no
recurring fees beyond the optional API keys you bring yourself. Run it on
your own server, your own laptop, or a $5/mo VPS.
