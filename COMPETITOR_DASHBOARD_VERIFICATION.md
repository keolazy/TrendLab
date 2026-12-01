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
