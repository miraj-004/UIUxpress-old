# AI review log · 21 December 2026

Use alongside [the build prompt log](https://github.com/miraj-004/uiuexpress/blob/a718557e0a0696fe6254dc020e7c498590695136/docs/AI_PROMPT_LOG.md). That file preserves earlier prompts and revisions. This addendum records the later instructional review without publishing student IDs.

## Request excerpts

> Prepare a structured walkthrough of your development pipeline detailing exactly how AI tools were utilized throughout the process. This explanation is the primary deliverable.

> Keep track of each contributor's specific codebase slice/feature set, as individual evaluation targets each person's assigned contribution.

The response to the ownership clarification was “Use the proposed split for planning only”.

## AI work during this review

ChatGPT and Codex inspected GitHub commit metadata, the existing prompt log and the relevant source files at a718557e. They compared the source with the local review copy, ran the Node tests and Vite build, wrote two additional rehearsal scripts and tested them separately. GitHub Actions run 50722719685 also succeeded. The PDF and this kit were prepared by AI. No new personal feature authorship or manual student verification is claimed.

- Input constraint. Frontend only. Distinguish illustrative maps, estimates and data from live operations.
- Evidence. The repository records eight commits under one author. Proposed module names come from docs/CONTRIBUTIONS.md. Names in the kit use the supplied roster. GitHub usernames for other contributors are unverified.
- Hypothesis. Changing the maximum nearby fee should break both the boundary test and the cart test, while the upgrade test should still pass.
- Observation. The helper runs in an isolated copy. A BDT 20 cap caused precisely those two failures. BDT 25 passed all three tests. No production setting changed.
- Additional demonstration. A fresh BDT 150 cash order leaves the simulated wallet untouched. Reaching full route progress still requires handoff confirmation. A repeated completion is refused.
- Evidence still needed. Each contributor must supply their actual personal decisions, commits, rejected or corrected AI output, tests and review responses. The repository was not changed during this review.

## Separate video edit

The user requested product motion graphics and later specified “only english voiceover”. The English video combines real frontend screen captures with a stylized phone frame, highlighted taps, a demonstration route and a synthetic English narrator. It replaces the earlier video direction for the standalone presentation. It does not add a film player to the frontend.
