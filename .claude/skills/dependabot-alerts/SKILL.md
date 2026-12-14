---
name: dependabot-alerts
description: Triage every open Dependabot alert and Dependabot PR in this repo and open one verified fix PR. Used by the weekly scheduled security run and for manual runs.
---

# Dependabot alerts

Read `CLAUDE.md` first. This procedure only touches dependencies: `package.json` and `package-lock.json`. It never touches `data/`.

The repo is `adamwestland/ai-water-transparency`. Use `gh api` (REST) for everything on GitHub.

## 1. Take stock

```bash
gh api 'repos/adamwestland/ai-water-transparency/dependabot/alerts?state=open&per_page=100' \
  --jq '.[] | [.number, .security_advisory.severity, .dependency.package.name, .dependency.relationship, .security_vulnerability.vulnerable_version_range, (.security_vulnerability.first_patched_version.identifier // "none"), .security_advisory.ghsa_id, .security_advisory.summary] | @tsv'
gh api 'repos/adamwestland/ai-water-transparency/pulls?state=open&per_page=100' \
  --jq '.[] | [.number, .user.login, .head.ref, .title] | @tsv'
```

For each open PR that touches dependencies (Dependabot's `dependabot/*` branches, earlier `security/*` or `claude/*` fix PRs), note which alerts it fixes and whether its checks pass (`gh api repos/.../commits/<head sha>/check-runs`).

If there are no open alerts, do step 2 for any open Dependabot PRs, then stop: no PR. Report "no open alerts" and list any dependency PRs that are still open and waiting on a merge.

## 2. Merge green Dependabot patch and minor PRs

Adam approved this on 2026-12-14, once the Playwright `smoke` check existed. It covers only PRs authored by `dependabot[bot]`. Fix PRs from this skill (`claude/*` branches) are still left for Adam.

Merge a Dependabot PR only if all of these hold:

- Every dependency it changes is a patch or minor bump: same major version, and for `0.x` versions the same minor (`0.4.1` → `0.4.3` qualifies, `0.4.x` → `0.5.0` does not). Read the versions from the title (`Bump <pkg> from <a> to <b>`) and, for grouped PRs, from every "Updates `<pkg>` from <a> to <b>" line in the body. If you can't parse a version, treat it as major.
- It changes only `package.json` and/or `package-lock.json`.
- `validate` and `smoke` concluded `success` on its head SHA, and no other check run on it is failing or still running. The Claude `review` job is skipped on Dependabot PRs (secrets aren't available to them), so a `skipped` or missing `review` is expected. If `review` did run, it must be `success` with no unresolved finding marked Important. Either way, read the PR diff yourself before merging: it should contain only the version changes the title and body describe.
- Every new version was published to npm at least 3 days ago (`npm view <pkg>@<version> time --json`, or `npm view <pkg> time --json` and read that version's entry). A compromised release is usually caught and pulled within that window.
- The `package-lock.json` diff adds no `"hasInstallScript": true` (no package gains an install/postinstall script) and adds no new packages, only version changes to existing ones.
- It has no merge conflict, and no one asked for changes or wrote "hold", "wait" or "don't merge" on it.

`smoke` proves the built site still renders; it can't tell whether a release is malicious. The release-age and install-script conditions are the guard for that, so never relax them.

If it is behind `main` (`validate` is strict), first call `gh api -X PUT repos/adamwestland/ai-water-transparency/pulls/<n>/update-branch`. That re-runs CI on a new head, so subscribe to the PR's activity and merge only once every check on the new head is green.

To merge, use a merge commit (squash and rebase are disabled) pinned to the head you checked:

```bash
gh api -X PUT repos/adamwestland/ai-water-transparency/pulls/<n>/merge -f merge_method=merge -f sha=<head sha>
```

The required approval is bypassed by Adam's admin rights; that is expected. Anything that fails a condition above stays open and goes in the report under "Needs Adam", with the reason. The deploy workflow then ships `main`, so after merging, check that the Deploy run for the merge commit succeeded and report it if not.

## 3. Decide what needs a new PR

- An alert fixed by a Dependabot PR you merged in step 2 needs nothing new.
- An alert already fixed by an open PR whose checks pass, and which is up to date with `main`, needs nothing new. Report it as "waiting on merge" with the PR link.
- Everything else gets fixed in this run's PR. If an open PR fixes only part of the set, or is stale, your PR supersedes it: cover its alerts too and write "Supersedes #N" in the body.
- Do not push to branches you did not create (Dependabot's or earlier sessions'), and do not close or comment on them. Adam closes superseded PRs; Dependabot closes its own once the alert is resolved on `main`.

## 4. Fix

Branch from the latest `main`. Run `npm ci` first. Write `package-lock.json` with npm 11 (`npx -y npm@11 install ...`), the version that wrote the current lockfile: npm 10 strips its `"libc"` fields. The lockfile diff should touch only the packages you fixed. For each alert, find the path with `npm ls <package>` and apply the smallest fix that reaches the first patched version:

1. **Direct dependency:** bump it in `package.json` to the patched version (this repo pins `astro`, `vite` and `@astrojs/mdx` exactly; keep them pinned).
2. **Transitive, parent's range already allows the patch:** `npm update <package>` and confirm the lockfile moved.
3. **Transitive, parent's range doesn't allow it:** first check whether a newer parent release allows it and bump the parent. Otherwise add or bump an entry in `package.json` `overrides`, scoped to the parent when only one parent needs it (see the existing `ajv-cli` → `glob` entry). Pin overrides to an exact version.

Rules:

- Never run `npm audit fix --force`, and never take a major version bump of a direct dependency or an override that crosses a major version of the parent's declared range without saying so in the PR's "For review" list, with what you checked.
- If an alert has no patched version, don't work around it. List it under "No fix available" with the advisory link.
- Never dismiss an alert. Dismissing is Adam's call.
- Leave existing overrides alone unless one is the fix. If you notice an override that is no longer needed, mention it under "For review" instead of removing it. Known one: `overrides.svgo` (css-select 7, css-what 8.1.0) can go once svgo itself depends on css-what 8.1.0 or later.

## 5. Verify

All of these must pass before you push:

```bash
npm ci
npm ls <each fixed package>   # resolved version is at or above first_patched_version
npm audit                     # note anything left, with severity
npm run validate
npm run check-data -- origin/main
npm run build
```

Open `dist/index.html` and one other page and check they are non-empty.

`npm audit` can list advisories Dependabot hasn't raised yet. Report them under "Also seen in npm audit", and fix them in the same PR only when the fix is a patch or minor bump; otherwise leave them for review.

## 6. Open the PR

Push to your `claude/` branch and open a PR using `.github/PULL_REQUEST_TEMPLATE.md` ("Type of change": Other, dependency security fixes).

- Title: `fix(deps): Dependabot alerts YYYY-MM-DD (<packages>)`
- Body: a table of every open alert (number, package, severity, GHSA, before → after version, how it was fixed or which PR fixes it), then "Supersedes", "For review", "No fix available" and "Also seen in npm audit" sections (omit empty ones), then the verification commands and their results.
- Assign `adamwestland` and request their review.

Watch the PR. Fix CI failures and answer review comments. Leave the merge to Adam.

## Report

Whether or not you opened a PR, end with a short report: open alerts by severity, Dependabot PRs merged in step 2 (links), what this run fixed (PR link), what is waiting on merge (PR links), and anything that needs Adam's decision.

## Never

- Merge any PR except a Dependabot PR that meets every condition in step 2. Never merge this skill's own fix PRs.
- Push to `main`, dismiss an alert, or change repo, branch protection or Dependabot settings.
- Edit `data/`, `.github/workflows/`, `scripts/` or this skill as part of a run. Propose those in a separate PR.
