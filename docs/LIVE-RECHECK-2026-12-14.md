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


## Independent successor audit — 2026-12-14 15:05 EST

### Three-pass reconciliation

**Pass 1 — inventory**
- Confirmed the independent public repository `takatakca/ahmverdunca`, default branch `main`, and the live GitHub project records.
- Read `AGENTS.md`, `WORKLOG.md`, `README.md`, `docs/PROJECT_STATUS.md`, `docs/AGENT_HANDOFF.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, and `docs/DECISIONS.md` individually.
- Read the existing Drive live-verification checkpoint and the existing GitHub `docs/LIVE-RECHECK-2026-12-14.md` individually.
- Searched repository issues and pull requests; reviewed PR #418 and #420 discussion checkpoints, recent commits, exact-head CI jobs, and the main Coolify job steps.
- Retrieved the official association week-15 index/PDF independently.

**Pass 2 — 20+ source-verified findings**
1. Repository is `takatakca/ahmverdunca`, public, default branch `main`; GitHub repository search returned this exact match.
2. Latest main commit returned by recent-commit search is merge #419, SHA `537a2ad544e04a522841eaf84b68d7d12d7fe7b1`, dated 2026-12-12 19:30:31Z.
3. Main CI run `49016531529` completed successfully; quality job `150767872859` completed all 38 substantive quality/build steps successfully.
4. PR #419 merged at 2026-12-12 19:30:32Z; its stated change hides the expired home notice when the current weekly bulletin applies and corrects week-4 PDF metadata.
5. PR #417 merged 2026-12-10; it linked official weekly bulletins for weeks 14–17 and recorded public baseline evidence for SHA `f4b04799`.
6. PR #418 remains open and unmerged; its current search result says its branch includes #419/main `537a2ad5`, and it changes HTTPS redirects, FR/EN selection, weekly schedule refresh, and browser checks.
7. PR #418's recorded exact-head CI #1317 / run `49061701673` passed 43/43 steps on head `f71f5421c2631ebeb64a0c858a67fac07729f572`; this is CI evidence, not production publication.
8. PR #420 remains open, DRAFT and unmerged; it is a separate release-identity/Coolify hardening candidate.
9. PR #420 final documentation head is `a6ea2df3969ae3a9aaa2eb81992b4fa77e17d4ba`; its exact-head CI run `49300226489`, job `151690281632`, passed 41/41 steps.
10. PR #420 code head `f2e3e63867f74e900356c8cc7d5b678434dcc38c` had CI `49298881464` pass 40/40; the final docs head added documentation without new source-code changes.
11. Compare from main `537a2ad5` to #420 head `a6ea2df` reports 21 commits ahead, zero behind, and 10 changed files. This is the PR branch comparison, not a main merge.
12. The #420 change adds `src/lib/release-identity.ts`; it accepts only a complete 40-hex SHA and returns `unversioned` for malformed, abbreviated, non-string or conflicting metadata.
13. `src/server.ts` uses that resolver for `/healthz`; the note says health liveness, cache policy and noindex behavior remain unchanged.
14. The hardened Coolify check requires HTTPS, successful curl, HTTP 200, one bounded JSON object, top-level `ok:true`, service `ahmverdun-web`, and exact full SHA; response body is not logged and redirects are not followed.
15. Main Coolify run `49016611746` reports overall job success but its three decisive steps — trigger deployment, verify live `/healthz`, and verify core routes/indexing — are SKIPPED. Job `150768124886` shows those skipped statuses directly.
16. The existing Drive and GitHub checkpoints report the Coolify configuration gate skips because `COOLIFY_DEPLOY_WEBHOOK` and `COOLIFY_API_TOKEN` are not both configured. Secret values were not accessed.
17. Direct public HTTPS probes to the .ca/Voice hosts failed at DNS before HTTP (HTTP 000); no current origin status or production SHA was obtained. This is not evidence that the origin itself is down.
18. Lovable project metadata in the existing checkpoint says Verdun Hockey Hub is unpublished, `workspace_edit`, has no published URL, and last edited 2026-09-19. This is not a release channel.
19. The official association's week-15 PDF identifies 14–20 December 2026 and publication/revision 6 December 2026; the public search result independently exposed the same dates. This verifies the association source, not the AHMV .ca rendering.
20. The association's week-15 schedule includes activities across the Denis Savard, Dollard-St-Laurent and St-Charles arenas; the source itself says schedules may change and directs readers to check the latest version.
21. The Drive checkpoint's 11 December public snapshot recorded 115 sitemap URLs, 61 news items and nine PDF links on /horaires at that time; these are historical observations, not a fresh December 14 public verification.
22. Public indexing remains explicitly opt-in in ADR-002 and deployment policy; association/privacy/legal approval is required before indexing is enabled.
23. Parent Premium / Family Experience is gated by TAKATAK Auth and live `ahmv_access` entitlement verification; the implementation is disabled by default and does not authorize a public launch.
24. Phone/SMS issue #127 remains an external activation checklist: Supabase migration/RLS, Twilio credentials/configuration, carrier checks and real FR/EN tests are not certified by contract tests.
25. Voice is a separate service under `services/ahmv-voice-ai`; the Twilio activation runbook requires HTTPS/WSS, signed webhook checks, press-1, staging calls and rollback snapshot before production-number cutover.
26. Meta/team-feed and Facebook album work has source/contract manifests, but live Facebook page access, provider IDs, permissions, consent and moderation remain required.
27. Youth media consent and association privacy/legal/contact approval remain explicit blockers; public CI does not establish rights to publish minors' media.
28. TAKATAK ADS serving/payments remain dependent on real authorized campaign inventory and backend acceptance; mocked/contract checks do not prove paid impressions or settlement.
29. Issue #400 records the owner's rejection of the earlier Louves M12B microsite design and requires owner visual signoff on real screenshots; its closed/not_planned state is not itself evidence of design approval.
30. README.md still begins with a 2026-10-01 status statement; WORKLOG.md's newest visible entry is dated 2026-12-10 and includes older active entries. These are stale relative to the Dec 12–14 PR/main state.
31. `docs/PROJECT_STATUS.md`, `docs/AGENT_HANDOFF.md`, `docs/TASK_QUEUE.md` and `docs/DEPLOYMENT.md` contain dated checkpoints (Dec 5/10/12) that do not consistently reflect the current Dec 14 PR #420 state. Use live GitHub state plus the latest Drive checkpoint as authority.
32. The existing Drive checkpoint was modified 2026-12-14 13:45Z and contains the 13:44Z final #420 CI checkpoint; the GitHub `LIVE-RECHECK` file content still describes an earlier #420 code/docs head. The two audit-note records were therefore not fully synchronized at audit start.

**Pass 3 — contradiction and status reconciliation**
- CI success ≠ merge; merge ≠ deployment; successful overall Coolify job ≠ executed deployment. The Coolify run's decisive steps are skipped.
- Main SHA `537a2ad5` is confirmed by GitHub, but its currently deployed production SHA is unknown because public DNS probes produced no HTTP response and Coolify skipped its live checks.
- #420's final head is `a6ea2df`, while its code head is `f2e3e638`; the existing GitHub live-recheck file still states an earlier head `f2e3e638` as final. Drive has the later `a6ea2df` checkpoint. This stale GitHub note is corrected by this append.
- #418 and #420 are separate open PRs. Neither is merged. Do not combine their CI evidence or infer that either is live.
- The official week-15 PDF is current for 14–20 December, but only the association .com source was verified; no current AHMV .ca rendering or exact production SHA was confirmed.
- The repository's old docs and work log are inconsistent with current live GitHub state. The live PR/commit/CI records and this dated audit supplement take precedence for this audit.

### Current disposition
**NO-GO for declaring 100% complete or claiming a new production release.** The code/CI work on PR #420 is green, but owner review/merge is pending, Coolify deployment and exact live SHA are unverified, and provider/association/legal/youth-consent acceptance remains open.

### Next actions, in order
1. Owner reviews PR #420 and explicitly decides whether to merge; separately review PR #418 and its current head/CI. No automatic merge.
2. Operator provides redacted read-only Coolify/Lovable settings confirming linked repository, monitored branch, production domain, auto-deploy/PR-preview/auto-publish filters and Include Source Commit in Build. Do not disclose or record secrets.
3. From an authorized DNS-capable environment, verify public HTTPS `/healthz` against the exact main SHA before and after routes; verify FR/EN, redirects, week-15 rendering, robots, sitemap and noindex.
4. Keep indexing disabled until written association/privacy/legal approval.
5. Complete separate authorized acceptance for TAKATAK Auth/Family entitlements, Supabase migration/RLS, Twilio phone/SMS/Voice, Meta/team feeds, youth media consent, ADS inventory and payment.
6. Refresh stale README, WORKLOG, PROJECT_STATUS, AGENT_HANDOFF, TASK_QUEUE and DEPLOYMENT summaries only after confirming the current authoritative state; preserve historical records and do not overwrite external approvals.

No merge, deployment, workflow dispatch, secret access, provider activation, DNS change, indexing change, email, external message, purchase, payment, reset, logout or account change was performed in this audit.
