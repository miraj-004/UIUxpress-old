# UIU Express · Frontend review kit

Prepared with ChatGPT and Codex on 21 December 2026 against [a718557e](https://github.com/miraj-004/uiuexpress/tree/a718557e0a0696fe6254dc020e7c498590695136). Planning and rehearsal material only. This ZIP contains supplemental files for the [existing repository](https://github.com/miraj-004/uiuexpress). No app code or commit history is replaced. Keep student IDs in the instructor copy.

## Rehearse in a clean local clone

Use Node 24 and npm. Extract this kit outside your clone. Copy the two .mjs files from tools into a tools directory in the clone for rehearsal. None of the scripts push changes. The second script runs a deliberately altered pricing rule in a disposable temporary directory.

```sh
git clone https://github.com/miraj-004/uiuexpress.git
cd uiuexpress
npm ci
npm test
npm run build
node tools/defend-order.mjs
node tools/check-cap.mjs
npm run dev
```

Expect 19 baseline tests to pass at the reviewed revision. The first helper verifies a BDT 150 cash order, 222 seconds of estimated travel, a required handoff and one runner payment. The second checks three pricing tests, changes the fee cap in a temporary copy, detects two expected failures and restores the original rule in that copy. Both helpers are new AI-generated review aids, separate from the repository’s baseline tests. Inspect them before relying on them.

## Keep each contribution attributable

1. Review docs/REVIEW-LOG.md, docs/ORAL-DEFENSE.md, the [recorded prompts](https://github.com/miraj-004/uiuexpress/blob/a718557e0a0696fe6254dc020e7c498590695136/docs/AI_PROMPT_LOG.md) and docs/WORKFLOW-REVIEW.md. Agree on responsibilities and access before coding. The five proposed modules are planning only.
2. Each member uses their own GitHub login, verified commit email and branch from current main. Use a fork and pull request if write access is unavailable. Check identity with `git config --get user.name` and `git config --get user.email`.
3. Choose one observable change. Keep the small test, implementation and explanation tied to that work. Commit real increments when they happen. Do not split or backdate an old upload to simulate authorship.
4. Edit only your own notes file. Include exact prompts, what you rejected or corrected, a check, and a reason. If no AI was used for a step, say so. Never include keys or private student data.
5. Review `git diff` and `git diff --cached`. Stage only intended files. Push your branch, ask a teammate to review it, and link the PR and commit URLs to your record. If a file is shared, stage your own hunks with `git add -p`.
6. Keep PR links and original commits available for assessment. Retain the branch while grading is pending. Prefer merge commits if allowed. Ensure tests pass before merging.
7. Check the instructor’s final written guidance before submission. Confirm the exact file types, deadline, naming rules, repository visibility, permitted merge method and individual evidence format.

Use the optional pull request template only after reviewing any existing team template. Avoid publishing this entire pack as a personal feature commit. The author of each future change should explain their own reasoning and evidence.

## Example branch routine

These commands illustrate one possible future inventory change. Use only your own agreed branch and paths. Run the initial commands from a clean clone. Inspect the diff before every commit. Replace the example commit summary with an accurate description of the change you actually made.

```sh
git switch main
git pull --ff-only
git switch -c feature/shop-dashboard
git status --short
```

After implementing and checking one real improvement, an example sequence is

```sh
git diff -- src/Manage.jsx
git add -p -- src/Manage.jsx
git diff --cached
npm test
npm run build
git commit -m "Show a low-stock warning in shop inventory"
git push -u origin feature/shop-dashboard
```

Record the actual SHA and open a pull request from your account. Repeat for subsequent changes as they happen. A single shared upload should not be relabeled as separate student work. To show original evidence locally, run

```sh
git log --all --date=short --format="%h  %ad  %an  %s"
git log --oneline -- src/Manage.jsx
git show --stat HEAD
```
