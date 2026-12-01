# Trend Lab

A local-first dashboard for researching creator Reels and emerging GitHub projects, then turning useful patterns into grounded Keolgen build ideas.

## Run locally

This first pass is a static frontend with no build step or installed dependencies:

```sh
python3 -m http.server 4173
```

Open <http://localhost:4173>. The dashboard can be used without credentials. Provider buttons are placeholders and do not make API calls.

## Current data

The default Reel records and aggregate figures come from Nate's supplied dashboard screenshots. Their displayed scrape date is **2026-07-03**. They are marked as an old reference capture, not fresh research. Screenshot excerpts are not full transcripts; the original Reel files were not supplied. The dashboard does not invent video previews, transcript text, Perplexity summaries, or GitHub results.

The visual direction uses a warm field-notes palette with ink and muted red accents. A click on a post opens its detail card with a preview slot, metrics, hook evidence, tool mentions, a Keolgen idea to validate, and data provenance. When original media becomes available, imported records can attach it with `videoUrl`.

## Local research import

Use **Data sources → Import local JSON** to replace the reference records with a collected dataset. The local import is saved in this browser's `localStorage`.

```json
{
  "source": "Apify run 123",
  "summary": {
    "captureDate": "2026-11-28",
    "reelCount": 12,
    "accounts": 3,
    "totalViews": 42000,
    "topAccount": "@example",
    "topAccountViews": 19000
  },
  "hooks": [
    { "id": "demo-first", "label": "Demo first", "count": 5, "note": "Shows the result before explaining." }
  ],
  "reels": [
    {
      "id": "platform-post-id",
      "account": "@example",
      "title": "What I built with this repo",
      "views": 12000,
      "likes": 500,
      "comments": 40,
      "score": 8,
      "hook": "demo-first",
      "hookText": "The opening words, if verified against transcript",
      "transcript": "Full transcript only if actually transcribed",
      "captureDate": "2026-11-28",
      "source": "Apify run 123 / source URL",
      "confidence": "Transcript aligned",
      "videoUrl": "",
      "toolMentions": [],
      "toolsSummary": null,
      "idea": "A real project-specific experiment to try"
    }
  ]
}
```

Every imported Reel needs `id`, `title`, `account`, `captureDate`, `source`, and numeric `views`. Unknown values should remain empty/null rather than be guessed. Avoid putting secrets in this JSON or browser storage.

## Planned cost-aware flow

1. Collect configured public creator accounts via Apify, retaining source URLs and collection time.
2. Deduplicate by platform ID before any media download or paid processing.
3. Calculate a metadata score locally. Compare posts to that creator's own baseline over a consistent age window; do not rank creators by raw views. Hold scoring until comparable data is available.
4. Transcribe only posts that pass the configurable gate (initial reference: 7/10); cache by post ID and transcript version.
5. Research only named tools from passed transcripts with Perplexity. Cache by tool/version and run on demand.
6. Discover public GitHub repositories separately. Rank by creation date, star growth over a known interval, activity, and fit with a Keolgen project. LLM summaries should run only on a selected repository.
7. Draft scripts/captions/edits from verified results; keep a human check on claims and actual build outcomes.

Claude or Codex can orchestrate future local runs, but no provider integration, scheduled job, account login, or paid API call is connected in this frontend yet. Scribe and Perplexity endpoints and pricing need to be confirmed before wiring them.

## Verification criteria for this implementation

- Dashboard aggregates, visible Reel metrics, hook counts, and labels match the supplied screenshots. Every screenshot-derived value is marked as reference data with the displayed 2026-07-03 date and source.
- Post detail cards show the screenshot excerpt and classification evidence. The system distinguishes visible facts from inferred hook labels and unavailable full transcripts/video. No invented tool research is presented as completed.
- Metrics remain raw counts. Cross-creator performance comparisons are explicitly withheld without account baselines and matched time windows. The pipeline describes the local baseline score and gate before paid steps.
- Search, hook filtering, sorting, navigation, modal open/close, repo empty state, unsupported connector actions, and malformed local import provide visible outcomes.
- Check rendered dashboard and detail flow at desktop and mobile widths; ensure data labels do not clip. Run a fresh read-only review against the criteria after visual inspection.

## Reference

The requested verification-loop approach is described in [The secret to letting Claude own entire jobs end to end](https://newsletter.mergelabs.co/p/verification-loops). This dashboard applies its make → inspect → compare → correct cycle, with a separate read-only review context.
