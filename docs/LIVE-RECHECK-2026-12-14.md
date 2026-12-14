# AHM Verdun — live and release-identity recheck — 14 December 2026

**Status: NO-GO for a new production release.** This report separates source changes, local tests, GitHub CI and public production evidence.

## Scope selection and non-duplication

The requested Havana succession was not modified. During takeover, Havana PR #55 (newsletter double opt-in) was updated at 2026-12-14T13:20:03Z, and the Promo Havana Phase-2 Google Drive checkpoint was modified at 2026-12-14T13:22:19Z. Those near-concurrent updates are a positive signal of active parallel work. To avoid duplication, this session switched to the independent repository `takatakca/ahmverdunca`. No Havana branch, PR, issue, production service or Drive note was changed.

## Repository and branch state

- Repository: [takatakca/ahmverdunca](https://github.com/takatakca/ahmverdunca), public; default branch `main`.
- Main observed via GitHub API: `537a2ad544e04a522841eaf84b68d7d12d7fe7b1` (merge PR #419).
- Existing PR #418 remains OPEN, ready for review, unmerged; head `f71f5421c2631ebeb64a0c858a67fac07729f572`; its previously recorded CI #1317 completed 43/43 steps successfully. PR #418 was not changed.
- New isolated branch: `fix/release-identity-coolify-health-20261214`.
- New PR: [#420 — Harden release identity and Coolify health verification](https://github.com/takatakca/ahmverdunca/pull/420), OPEN/DRAFT, base main; final head `f2e3e63867f74e900356c8cc7d5b678434dcc38c`.
- Code head [CI #49298881464](https://github.com/takatakca/ahmverdunca/actions/runs/49298881464) completed SUCCESS, quality job #151685531767 40/40. Documentation head `30e562bc50e191c59afbd992babfaf2596059c3b` also passed [CI #49299537119](https://github.com/takatakca/ahmverdunca/actions/runs/49299537119), quality job #151687873085 41/41. First CI #49298326820 failed at deployment-concurrency validation because its source-contract assertion expected the old release grep; the validator was updated to assert the new strict health contract, then code CI passed.
- CI details: Bun high-threshold audit had no findings at the configured threshold (2 lower-severity findings remain below it); npm production audit reported 0 vulnerabilities; ESLint 17 warnings/0 errors; production build succeeded; release artifact validated at 29.11 MiB.
- Main CI [#49016531529](https://github.com/takatakca/ahmverdunca/actions/runs/49016531529) passed on main `537a2ad544e04a522841eaf84b68d7d12d7fe7b1`. Main Coolify workflow [#49016611746](https://github.com/takatakca/ahmverdunca/actions/runs/49016611746) completed with overall success but skipped the deployment trigger, `/healthz` and route checks. Its job log says `COOLIFY_DEPLOY_WEBHOOK` and `COOLIFY_API_TOKEN` are not both set; no deployment was performed.
- Read-only Lovable check for Verdun Hockey Hub project `636d3640-c370-4c79-9fbc-4ecdc3f91e64`: `is_published=false`, visibility `workspace_edit`, latest commit `b9365d64ad5d37f7e9fcb92799104f1de7967bcc`, last edited 2026-09-19; only editor/preview URL, no published URL. This is not a production release.
- No merge, deployment, workflow dispatch, production secret access or provider activation.

## Changes on PR #420

1. New `src/lib/release-identity.ts`: accepts only a full 40-hex SHA. Absent values yield `unversioned`; supplied malformed, abbreviated, non-string or conflicting metadata also yields `unversioned`. Case is normalized to lowercase.
2. `src/server.ts`: uses the resolver for `/healthz`; health liveness, cache-control and noindex behavior are unchanged.
3. `scripts/validate-runtime-policy.ts`: adds 20 regression cases for absent, valid, uppercase, malformed, short, long and conflicting metadata.
4. `.github/workflows/deploy-coolify.yml`: health verification now requires a full expected SHA, HTTPS, successful curl, HTTP 200, a bounded UTF-8 JSON body containing exactly one object, top-level `ok: true`, service `ahmverdun-web`, and the exact 40-character release SHA. Response bodies are not logged and redirects are not followed. Deployment triggers, production guard, secrets and subsequent route checks are unchanged.
5. `scripts/validate-deployment-concurrency.ts`: replaces the obsolete literal-grep expectation with assertions for the strict HTTPS/JSON/full-SHA health contract.

## Local checks performed

- Node 22.16.0 isolated release-identity tests: **20/20 PASS**.
- Strict health-response parser cases: **10/10 PASS**, including `ok:false`, wrong service, nested/short/wrong SHA, concatenated JSON, non-object, oversized and invalid UTF-8 responses.
- Shell syntax check for the hardened health step: **PASS**.
- Full exact-head GitHub CI: **40/40 workflow steps PASS** on `f2e3e63867f74e900356c8cc7d5b678434dcc38c`.
- Full Bun install, typecheck, application checks, lint, production build and release artifact validation passed. ESLint retained 17 warnings and 0 errors. The Bun audit uses `--audit-level=high`: no findings at that threshold, with 2 lower-severity findings below it. npm production audit reported 0 vulnerabilities.

## Current public evidence

- Five direct HTTPS probes in this session (apex `/healthz`, homepage, `/horaires`, www `/healthz`, Voice `/healthz`) were repeated after final CI. All failed before HTTP because the execution environment could not resolve the `.ca` hostnames (curl exit 6, HTTP 000). Web retrieval also reported the `.ca` and Voice URLs inaccessible. No HTTP status, response body or current production SHA was obtained. This is an environment/DNS observation, not proof that the origin is down.
- The association's separate public weekly index [ahmverdun.com/pages/horaires-hebdomadaires](https://ahmverdun.com/pages/horaires-hebdomadaires) and its linked [week 15 PDF](https://ahmverdun.com/storage/pages/files/cGcDWJaxqQ3g5DG7W2xOhdcXzpSE2vLgh3VVYddr.pdf) were readable. They identify week 15, 14–20 December 2026, revised/published 6 December 2026. This verifies the official source document only, not rendering on `ahmverdun.ca`.

## Remaining gates

1. Obtain owner-provided, redacted read-only Coolify/Lovable configuration evidence: actual linked repository, monitored branch, domain, auto-deploy/PR-preview/auto-publish filters, and the `Include Source Commit in Build` setting. Do not request or record secret values.
2. Repeat the public HTTPS checks from an authorized environment with functioning DNS; require `/healthz` to report the exact current main SHA before and after route checks. Verify HTTPS, redirects, FR/EN behavior, current schedule rendering, robots/sitemap and noindex.
3. Keep public indexing disabled. Family, Voice, phone/SMS, Meta, team feeds, youth-media consent, association legal/privacy/contact approval, advertising inventory and provider acceptance remain separate owner/provider gates.
4. PR #420 remains DRAFT for review. No merge or deployment is claimed or performed.

No email, external message, purchase, payment, reset, logout, account change, DNS change, secret change or provider activation was performed.
