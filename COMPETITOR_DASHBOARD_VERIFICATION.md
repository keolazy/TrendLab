# Competitor dashboard: verification loop

Use this brief when building or changing the competitor dashboard in this project. The goal is to make each change check its own work against clear criteria before calling it complete.

## The loop

1. **Define what correct means.** Turn requirements and repeated feedback into concrete checks.
2. **Inspect the real result.** Run the dashboard and examine its rendered UI and behavior, not only the code or a description of the change.
3. **Review independently.** Ask a fresh reviewer context to check the result against the criteria. The reviewer reports issues and does not edit the implementation.
4. **Revise and repeat.** Fix reported issues and rerun the checks. Limit this to three review rounds; if issues remain, stop and report them for human direction.
5. **Present the passing result.** Summarize what changed and any remaining limitations. The user remains the final decision maker for product or business judgments.

Do not treat a missing check, unavailable data source, or inconclusive result as a pass. Do not reuse a prior review verdict after changing the dashboard; review the latest version.

## Dashboard checks

Adapt this list to the features touched by each change. Make checks specific and observable.

- **Competitor records:** names, URLs, categories, and other displayed facts match their configured source; missing values are labeled as unavailable rather than guessed.
- **Freshness and provenance:** show when each observation was collected and where it came from. Distinguish stale, incomplete, and current data.
- **Comparisons:** compare like with like, use consistent units and time windows, and make the comparison basis visible. Do not imply a trend or causal conclusion unsupported by the underlying data.
- **Dashboard behavior:** filters, sorting, search, navigation, empty states, loading states, and error states behave as specified for affected features.
- **Visual review:** inspect the actual rendered dashboard at the relevant desktop and mobile sizes. Check legibility, clipping, labels, and that charts or tables communicate the intended comparison.
- **Regression scope:** check the existing dashboard flows affected by the change, including representative competitor records and relevant edge cases.

## MVP feature checks

- **Public GitHub search:** Press Search GitHub with a known query. Confirm result names, descriptions, star/fork totals, created/pushed dates, and repository links come from the returned GitHub API records. Confirm the exact query and local collection time are shown. A repeat within 30 minutes uses the browser cache and makes no new request. Empty results, network failure, timeout, and rate limiting have visible messages; no automatic retries occur.
- **Repository comparisons:** Do not imply momentum from current star totals. Show an observed star difference only when the same normalized query has a previous browser snapshot at least 24 hours old, and label the comparison dates. It is a local observation, not a quality or causal score.
- **Creator watchlist:** Save one public handle, reload the page, and confirm platform, handle, and added date persist. Its metrics remain “Not collected”; adding a handle must not claim a scrape or signal a creator.
- **Build notes:** Save a plan with no result, reload, and confirm it is labeled “Plan to try.” Save a note with a stated result and confirm it is labeled “Observed result.” Text remains local to that browser.
- **Post import and transcript alignment:** Valid data requires IDs, real dates, a source, and non-negative metrics. Rows with the same canonical Instagram URL/shortcode collapse to one post; identical captions on different URLs remain distinct. Summary totals are recalculated after deduplication. A malformed import must not replace the current dataset. A transcript string by itself does not prove that the hook is aligned; verified alignment requires valid start/end timing.
- **Responsive result review:** Inspect repository cards, local forms, creator list, and build notes at desktop and mobile widths. Confirm actions remain visible, content wraps, and the provenance/freshness text remains legible.
- **Apify pilot:** With no token, the UI must say the local token is missing and make no run. With a token, only explicitly selected Instagram handles can be sent (max 3), each is capped at 3 or 5 Reels, and the actor run uses 15 max items plus a US$0.10 total charge ceiling. A second active run is rejected. Repeating the same sorted accounts, result count, and recency window within 30 minutes reuses the browser-stored result and makes no API call; changing a filter or waiting past the cache window allows a new manual run.
- **Apify provenance and state:** The result view must show run ID, collection time, source account, original post link, and observed raw metrics. Records outside the selected age window, or without a valid post date, are excluded; an all-stale result must not overwrite the previous dataset. The same Reel found in another run updates its metrics and latest collection date without adding a second card or clearing saved transcript/hook/tool analysis. Identical request parameters reuse a matching run from the last 24 runs within 30 minutes; a new paid pull may still occur after expiry. Missing counts stay null; captions are labeled as captions, not transcripts; hook labels and scores remain unassigned. The deduplicated library persists locally and the screenshot fixture remains recoverable.
- **Apify failure states:** Token missing, local server unavailable, invalid input, Apify HTTP error, actor failure/timeout, empty results, and dataset-fetch error must not overwrite the previous successful collection. No automatic retries or downstream transcription/research calls.
- **Private connector boundary:** The token is loaded only by `server.js`; the server binds to loopback and rejects non-local requests. The hosted static Vercel app must not expose an Apify run endpoint.
- **Local transcription:** Only a post scored 7+ with an Apify media URL can be transcribed from its detail card. Confirm loading, success, error, retry, and already-transcribed states; returned text/language/duration/timestamped segments persist after reload. Hook alignment stays unverified. The worker uses the pinned small/CPU/int8 model, reuses one loaded model, processes one job at a time, enforces 50 MB/180-second/240-second limits, and removes temporary files. No transcription API key or Perplexity call is used.
- **Import consistency:** Unknown Reel metrics remain null; imported summary counts/totals reconcile with the post rows; verified transcript timing accepts numeric times only. Rejected files leave the active dataset unchanged.
- **Local performance score and transcription filter:** Scoring uses no API calls or model tokens. Posts are ranked only against dated, view-counted posts from the same creator in the current pull; show the score method, sample size, and scored time. Require at least two comparable posts; label small samples as directional, not viral predictions. Keep source-provided ratings separate. Only scores of 7+ unlock transcription; the feed filter must show passed posts and transcribed-and-passed posts accurately. Missing metrics or too-small samples leave a clear unscored reason.

For a new feature, first write down where a user finds it, how to exercise it, and what a correct outcome looks like. Keep this feature map short and update it as dashboard functionality changes.

## Independent review format

The reviewer should receive the current requirements, the relevant feature-map entries, and access to the current running dashboard or screenshots/data needed to inspect it. It should not rely on the implementer's claim that the change works.

Return exactly one of these outcomes:

- `PASS` — every applicable check was observed to pass.
- `FAIL` — list each issue with the feature, steps or record inspected, observed result, expected result, and severity.
- `BLOCKED` — identify the missing access, data, or environment needed to make a reliable judgment.

The reviewer is read-only. The implementation owner handles fixes, then requests a fresh review of the updated result.

## How Codex should apply this

- Before implementing a dashboard change, identify the applicable checks above and add any feature-specific acceptance criteria to the task plan.
- Use the project's existing scripts, data sources, and UI tooling. Do not invent tests or verification infrastructure that the repository does not support.
- After implementation, run the relevant existing checks and inspect the running UI for the changed flows. Use an independent review pass when available; otherwise perform a clearly separate review pass against the checklist and state that it was self-reviewed.
- Allow at most three fix-and-review rounds. If a check cannot be run or the reviewer returns `BLOCKED`, state that plainly instead of claiming a pass.
- Keep human review focused on the final passing dashboard and product decisions that require business judgment.
