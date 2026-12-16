# TrendLab

A local-first dashboard for researching creator Reels and emerging GitHub projects, then turning useful patterns into grounded Keolgen build ideas.

## Run locally

This first pass uses plain HTML/CSS/JavaScript and Node's built-in server, with no build step or installed dependencies:

```sh
node server.js
```

Open <http://localhost:4173>. Public GitHub search works without a key. The local server provides the private Apify connector, local faster-whisper worker, and optional Perplexity research connector.

## Current data

The default Reel records and aggregate figures come from Nate's supplied dashboard screenshots. Their displayed scrape date is **2026-07-03**. They are marked as an old reference capture, not fresh research. Screenshot excerpts are not full transcripts; the original Reel files were not supplied. The dashboard does not invent video previews, transcript text, Perplexity summaries, or GitHub results.

The visual direction uses a warm field-notes palette with ink and muted red accents. A click on a post opens its detail card with a preview slot, metrics, hook evidence, tool mentions, a Keolgen idea to validate, and data provenance. When original media becomes available, imported records can attach it with `videoUrl`.

## MVP workflows

- Search public GitHub repositories, sort by update, stars, or relevance, and open the source repository.
- Search results show current star/fork totals, creation and update times, the exact query, and the collection time. This does not claim star growth until the same query has been observed at least a day apart in this browser; the displayed change is a difference between saved snapshots, not a performance or quality score.
- Successful search results are cached in this browser for 30 minutes. Search runs only after someone presses the button. GitHub public search has a separate unauthenticated rate limit; if GitHub returns a limit error, the dashboard shows it and does not retry automatically.
- Save public creator handles to the local watchlist. This records a source to configure later; it does not scrape that account.
- Save build ideas and experiment notes locally. They remain in the current browser and do not sync across devices or users.
- Import collected Reel data from JSON. The importer checks provenance, dates, metrics, hook data, and transcript timing. Repeated records with the same Instagram Reel URL/shortcode collapse into one card; separate Reels with identical captions stay separate.
- Run a capped Apify pilot from **Pipeline**: choose up to 6 Instagram accounts, up to 5 recent Reels per account, and a 7- or 30-day window. The default is 3 Reels per account from the last 7 days. The browser also checks post timestamps and excludes items outside the selected window, including stale pinned posts that a scraper might return. Cindie Zhu and Bennett Spooner are included as user-added sources with no reference metrics yet; Bennett is highlighted for faceless animated slideshow research.
- The Apify run has a 20-result maximum and a US$0.10 maximum total charge. Results are stored in this browser only. Matching requests are cached for 30 minutes across the latest 24 runs; matching Reels from later runs refresh their metrics in one local library while keeping saved transcripts and analysis. The API pull itself still runs (and may cost money) after the cache expires. No transcription or model calls follow automatically.
- Each eligible pull gets a local performance screen at no API/token cost. Posts are compared only with other recent posts from the same creator: views per day (70%) and interactions per view (30%); if engagement metrics are incomplete, views per day is used alone. At least two dated posts with view counts are needed. The result is a small-sample priority signal, not a viral prediction or cross-creator ranking. A 7+ score plus a media URL unlocks the manual transcription action.
- A post can be transcribed from its detail card only when its local performance screen is 7/10 or higher and it has an Apify media URL. faster-whisper runs locally with the multilingual `small` model on CPU/int8. The worker loads the model once and reuses it for later requests. Transcript text and timed segments are saved in this browser and are not sent to Perplexity automatically.
- Apify Reel media is fetched from Instagram's public CDN into a temporary directory (up to 50 MB and 3 minutes), then deleted after processing. The worker handles one transcription at a time and stops a job after 4 minutes. No browser cookies, Instagram login, external speech API, or video-downloader package is used.
- Perplexity research is a separate, explicit action on a post with a score of 7+ and a saved transcript. It uses the Agent API with fast effort and at most one web search, returns a topic summary, a transcript-grounded hook draft, named-tool explanations/use cases, source links, and the API-reported cost. It caches the same transcript/version in local server memory (up to 100 results); it does not run during scraping or transcription.
- Captions are kept separate from transcripts. Missing public metrics remain null and display as “Not collected.” Source-provided scores stay separate from the local performance screen. Hook labels remain unassigned until transcript/source review. The Creator posts filter can show posts that passed the 7+ screen or only passed posts with saved transcripts.
- Switch between screenshot reference data and the accumulated, deduplicated Apify library in **Creator posts**. A scrape does not overwrite the screenshot data. Cards show post dates so repeated captions from different Reels can be distinguished.

All watchlist entries, notes, search caches, and collected/imported data are stored in browser `localStorage`. On the hosted site, each visitor has a separate browser store. The hosted site does not expose the Apify connector. The local server binds to `127.0.0.1`, checks local requests, and reads the Apify token from ignored `.env.local`. Never put API secrets in the page or browser storage. Search terms are sent to GitHub when you explicitly run a search.

### Enable local Apify collection

Add this line to `.env.local` in the project root, using your own Apify API token, then restart `node server.js`:

```sh
APIFY_API_TOKEN=your_token_here
```

The server never prints or returns the token. It calls Apify's maintained `apify/instagram-scraper` Actor with `resultsType: "reels"`. It applies Apify's `maxItems` and `maxTotalChargeUsd` limits in addition to the small per-account result cap. Collection requires a valid token and public Instagram access. A successful run does not guarantee Instagram exposes every requested Reel.

### Enable Perplexity research

Add this line to the same ignored `.env.local` file, then restart `node server.js`:

```sh
PERPLEXITY_API_KEY=your_key_here
```

The key stays on the local server and is never returned to the browser. Research is manual and gated by score and transcript. Requests are capped at 16,000 transcript characters, 900 output tokens, one web search, one concurrent request, and 90 seconds. The local cache clears when the server restarts. The provider's returned cost is displayed when available; no fixed per-request price is assumed.

## Local research import

Use **Data sources → Import local JSON** to replace the reference records with a collected dataset. The local import is saved in this browser's `localStorage`.

```json
{
  "source": "Apify run 123",
  "summary": {
    "captureDate": "2026-11-28",
    "reelCount": 1,
    "accounts": 1,
    "totalViews": 12000,
    "topAccount": "@example",
    "topAccountViews": 19000
  },
  "hooks": [],
  "reels": [
    {
      "id": "platform-post-id",
      "account": "@example",
      "title": "What I built with this repo",
      "views": 12000,
      "likes": 500,
      "comments": 40,
      "score": null,
      "hook": null,
      "hookText": "",
      "transcript": "",
      "captureDate": "2026-11-28",
      "source": "Apify run 123",
      "sourceUrl": "https://www.instagram.com/reel/example/",
      "confidence": "Not classified · no transcript",
      "videoUrl": "",
      "toolMentions": [],
      "toolsSummary": null,
      "idea": "A real project-specific experiment to try"
    }
  ]
}
```

Every imported Reel needs a unique `id`, `title`, `account`, valid `captureDate`, and `source`. Views, likes, and comments may be null when unknown. Summary counts and view totals must reconcile with the rows. `transcriptAlignment` is optional; set `verified: true` only with numeric `startMs`/`endMs` values that support the opening hook match. Unknown values should remain empty/null rather than be guessed. Avoid putting secrets in this JSON or browser storage.

## Planned cost-aware flow

1. Collect configured public creator accounts via Apify, retaining source URLs and collection time.
2. Deduplicate by platform ID before any media download or paid processing.
3. Calculate a local sample-relative score within each creator's pull using age-adjusted views and available engagement. This is a preliminary screening signal, not a historical baseline or cross-creator score.
4. Transcribe only posts that pass the configurable gate (initial reference: 7/10) with local faster-whisper; cache by post ID and model version in the browser.
5. Research only named tools from passed transcripts with Perplexity. Cache by transcript and prompt version in local server memory and run on demand.
6. Discover public GitHub repositories separately. Rank by creation date, star growth over a known interval, activity, and fit with a Keolgen project. LLM summaries should run only on a selected repository.
7. Draft scripts/captions/edits from verified results; keep a human check on claims and actual build outcomes.

Claude or Codex can orchestrate future local runs, but there is no scheduled job, account login, or automatic transcription queue. GitHub search is public and Apify is a manually triggered local connector; faster-whisper and Perplexity run only after explicit actions on eligible posts.

### Prepare and run local transcription

Requirements: `uv` and Python 3.12. Dependencies are pinned in `worker/requirements.txt`; the model cache stays outside this repository. No API key is needed.

Optional: download/cache the `small` model before opening the dashboard. The first transcription otherwise downloads it automatically:

```sh
uv run --python python3.12 --with-requirements worker/requirements.txt python worker/transcriber.py --warm
```

Start the dashboard and worker host:

```sh
node server.js
```

In **Creator posts**, open a post scored at least 7/10 that has an Apify media URL, then press **Transcribe this Reel locally**. The first run may take longer while the model loads. The persistent worker reuses the loaded model for later posts. It returns transcript text, detected language, duration, and timestamped segments. Hook alignment still needs review; transcription does not tag hooks or summarize tools.

To transcribe a local audio or video file directly for a one-off check:

```sh
uv run --python python3.12 --with-requirements worker/requirements.txt python worker/transcriber.py --file /absolute/path/to/media.mp4
```

The app uses PyAV to inspect the audio stream and faster-whisper to decode supported audio/video containers. There is no yt-dlp dependency; direct media download is limited to Instagram CDN URLs supplied by Apify.

## Verification criteria for this implementation

- Dashboard aggregates, visible Reel metrics, hook counts, and labels match the supplied screenshots. Every screenshot-derived value is marked as reference data with the displayed 2026-07-03 date and source.
- Post detail cards show the screenshot excerpt and classification evidence. The system distinguishes visible facts from inferred hook labels and unavailable full transcripts/video. No invented tool research is presented as completed.
- Metrics remain raw counts. The local 7+ screen is computed without API calls, compared only within a creator's pull, and labeled as a small-sample signal. Cross-creator performance comparisons remain withheld without account baselines and matched time windows.
- Search, hook filtering, sorting, navigation, modal open/close, repo empty state, unsupported connector actions, and malformed local import provide visible outcomes.
- Check rendered dashboard and detail flow at desktop and mobile widths; ensure data labels do not clip. Run a fresh read-only review against the criteria after visual inspection.

## Reference

The requested verification-loop approach is described in [The secret to letting Claude own entire jobs end to end](https://newsletter.mergelabs.co/p/verification-loops). This dashboard applies its make → inspect → compare → correct cycle, with a separate read-only review context.
