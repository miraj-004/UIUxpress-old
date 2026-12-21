# UIU Express · AI-assisted development walkthrough

**Scope**  Presentation 01 covers a React and Vite frontend. Data, role switching, order events, prices, wallet balances and delivery positions are simulated. Use the [application](https://miraj-004.github.io/uiuexpress/), [source](https://github.com/miraj-004/uiuexpress/tree/a718557e0a0696fe6254dc020e7c498590695136/src) and [prompt log](https://github.com/miraj-004/uiuexpress/blob/a718557e0a0696fe6254dc020e7c498590695136/docs/AI_PROMPT_LOG.md) side by side. The log combines direct excerpts with summaries. It is not a transcript of every planning session.

## What the evidence shows

- **Requirements.** The student described five roles and requested a working frontend. The prompt log identifies ChatGPT and Codex as the baseline implementation tools, including generated source and tests. An earlier Claude-oriented brief supplied input. References to products and prompts intended for a tool do not establish execution of that tool.
- **Design.** The user replaced pink with UIU orange, requested light and dark modes and then changed the community section to a static group image. Inspect src/Experience.jsx and src/experience.css. The prompt log attributes the visual generation to ChatGPT. Food listings and photos are illustrative.
- **Tracking.** A mobile review found navigation covering the runner card. The revised layout limits map height and visually puts the contact ahead of the stop details in src/delivery.css. Check 320 and 390 CSS pixels. Google Maps receives approximate coordinates. The stage depends on order history and a timer.
- **Revision.** The user corrected the canteen fee and requested distance pricing. The baseline code now uses feeFor for estimates and placement. Pickup and campus canteens cost BDT 0, student kitchens cost BDT 15, and outside delivery costs BDT 5 per started km up to BDT 25. These values are prototype decisions. A runner can still receive 15 credits for a completed delivery.
- **Verification.** Source-level tests cover orders, pricing, route geometry and tracking. The local review passed 19 tests and a production build. [Workflow run 2](https://github.com/miraj-004/uiuexpress/actions/runs/50722719685) succeeded. A test or automated deployment alone does not establish an individual contribution.
- **Presentation media.** The current request moved the film outside the app. The separate English edit uses application captures, motion graphics and a single synthetic voiceover. Its simulated route and ordering sequence are illustrative.

## Order trace for oral defense

Open app.html, then src/main.jsx. The top nav begins at line 284. The mobile navigation starts at 436. go sets the active page, and the conditional render selects Market or Checkout. The generated root index contains bundled styles. Vite reads app.html before building.

Search Chicken Biryani at Khan’s Kitchen, select one portion, choose Main Entrance and ASAP, leave the discount unchecked, and pay cash. The demo total is BDT 150. The order snapshot retains its original price. A changed menu price fails checkout. change loads a fresh object, calls the operation and writes only if it succeeds. This does not provide cross-device synchronization or an atomic database transaction.

The owner moves the order to Ready. A runner accepts the delivery and proceeds through Picked Up and On the Way. An elapsed route alone produces Awaiting handoff. A valid Delivered transition pays the runner once. A pickup goes from Ready to Collected. Open Manage.jsx to explain why only finished orders affect sales.

## Existing repository history

The eight reviewed commits through a718557e all have the GitHub author miraj-004. The history establishes an uploaded baseline and deployment changes. The following modules are planned. No individual feature ownership or completed work is inferred. Use the original authors’ future PRs as evidence.

### Md Mehedi Hasan Anik · Shared UI and PDF reports

Proposed branch `feature/shared-components`. Review ui.jsx 13–30 · Manage.jsx 336–413. Improve PDF readability and accessible form feedback. Check a multi-page export and an invalid field. [Individual record](contributor-notes/Anik.md).

### Md Irtesum Imon · Shop inventory and queue

Proposed branch `feature/shop-dashboard`. Review Manage.jsx 25–72, 279–317 · Tracking.jsx 136–164. Add a low-stock warning for 1 to 3 portions. Test values 0, 1, 3 and 4 before showing it to the team. [Individual record](contributor-notes/Imon.md).

### Faysal Khondoker · Runner tasks and tracking

Proposed branch `feature/runner-dashboard`. Review Tracking.jsx 21–53 · orders.js 71–103 · delivery.js 74–121. Improve equal-score route ordering. Test alternate destinations, an offline runner and a pickup. [Individual record](contributor-notes/Faysal.md).

### Md. Mirajul Islam · Student marketplace and checkout

Proposed branch `feature/student-marketplace`. Review Market.jsx 270–310 · main.jsx 178–198 · Checkout.jsx 43–78. Add a saved campus destination and refine filters. Check reload, switching shops and pickup. [Individual record](contributor-notes/Mirajul.md).

### Kamini Afsin · Admin approvals and tickets

Proposed branch `feature/admin-dashboard`. Review Manage.jsx 224–277 · Tracking.jsx 421–476. Add status and shop filters for complaints. Check blank results and clearing both filters. [Individual record](contributor-notes/Kamini.md).
