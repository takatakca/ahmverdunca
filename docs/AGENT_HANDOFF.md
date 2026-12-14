# AHM Verdun — active agent handoff

## 2026-12-14 — successor: release identity and live verification (NO-GO)

- This session deliberately did not modify Havana: Havana PR #55 and the Promo Havana Phase-2 Drive checkpoint both changed while taking over, indicating concurrent work. The independent project selected and recorded here is `takatakca/ahmverdunca`.
- Main observed: `537a2ad544e04a522841eaf84b68d7d12d7fe7b1`. Main CI [#49016531529](https://github.com/takatakca/ahmverdunca/actions/runs/49016531529) passed. Existing PR #418 remains open/unmerged at `f71f5421c2631ebeb64a0c858a67fac07729f572`; recorded CI #1317 passed 43/43 steps. No changes to #418.
- Main Coolify workflow [#49016611746](https://github.com/takatakca/ahmverdunca/actions/runs/49016611746) completed overall success but skipped Trigger Coolify deployment, Verify live release and Verify core routes. Its log says `COOLIFY_DEPLOY_WEBHOOK` and `COOLIFY_API_TOKEN` are not both set. This is not a deployment or live proof.
- Read-only Lovable project check: Verdun Hockey Hub project `636d3640-c370-4c79-9fbc-4ecdc3f91e64` is `is_published=false`, visibility `workspace_edit`, latest Lovable commit `b9365d64ad5d37f7e9fcb92799104f1de7967bcc`, last edited 2026-09-19. Only an editor/preview URL is present; no published URL. It is not a current production release.
- New branch `fix/release-identity-coolify-health-20261214`; draft [PR #420](https://github.com/takatakca/ahmverdunca/pull/420). Code head `f2e3e63867f74e900356c8cc7d5b678434dcc38c) passed exact-head [CI #49298881464](https://github.com/takatakca/ahmverdunca/actions/runs/49298881464), 40/40 steps. Documentation head `30e562bc50e191c59afbd992babfaf2596059c3b` passed [CI #49299537119](https://github.com/takatakca/ahmverdunca/actions/runs/49299537119), 41/41 steps. First CI #49298326820 failed only because an existing deployment-concurrency validator asserted the removed legacy grep; the assertion was updated to enforce the strict JSON/full-SHA contract, then CI passed.
- PR #420 hardens full 40-hex build/runtime SHA identity and Coolify `/healthz` validation (HTTPS, successful curl, HTTP 200, bounded single JSON object, `ok=true`, exact service and exact SHA). Local isolated checks 20/20 identity, 10/10 response parser, shell syntax PASS. Full Bun CI, typecheck, app tests, lint, build and release artifact passed. ESLint retained 17 warnings/0 errors; Bun high-threshold audit had no findings at threshold (2 below); npm production audit 0 vulnerabilities.
- Five direct .ca/Voice probes repeated after CI failed before HTTP with DNS errors (curl exit 6, HTTP 000). No current public HTTP status or runtime SHA obtained. This is not proof of origin outage. The separate official .com week 15 index/PDF confirms 14–20 Dec 2026 and publication/revision 6 Dec, but not .ca rendering.
- Next: obtain redacted read-only Coolify/Lovable repo/branch/domain/filter/source-commit settings from the owner; repeat direct HTTPS checks from an authorized environment with working DNS; verify exact current main SHA before/after routes, bulletin, FR/EN, robots/sitemap and noindex. Keep public indexing and provider/association gates closed.
- PR #420 remains DRAFT. No merge, deployment, workflow dispatch, secret access, DNS change, email/external send, purchase, reset, logout, account change or provider activation.
- Detailed evidence: [docs/LIVE-RECHECK-2026-12-14.md](LIVE-RECHECK-2026-12-14.md).

## 2026-12-12 — weekly schedule follow-up

Before release, production and main both reported `fcda415b6fcd629995a5ab1a2852886498b9dd15` ([main CI](https://github.com/takatakca/ahmverdunca/actions/runs/48661666923)). The home page showed both the correct week 14 PDF and the expired archive notice. The week 4 source confirms September 29 and 132,667 bytes. Run `bun test scripts/weekly-preview-render.test.tsx` separately to isolate its module mocks.

See the release evidence on the PR for `fix/ahmv-weekly-preview-20261212`. Verify the public SHA, the week 14 link during December 7–13, the absence of the expired notice and the sitemap. Check actual deployment steps because [the previous Coolify job](https://github.com/takatakca/ahmverdunca/actions/runs/48661887723) skipped the trigger and both checks.

## 2026-12-10 — public site and December schedules

Read the [public HTTP evidence](DEPLOYMENT.md#public-release-observed-on-2026-12-10) for baseline `f4b04799`. The public SHA matches PR #416. [Voice Guardian](https://github.com/takatakca/ahmverdunca/actions/runs/48633002262) passed on that SHA. The scheduled [Voice monitor](https://github.com/takatakca/ahmverdunca/actions/runs/48514250380) skipped. Provider acceptance and rollback remain open.

The verification branch adds the four official December PDF links, including the revised week 15 bulletin. It selects the current week, then the nearest published future week, by Montréal date. The historical 119 transcribed events still cite their own sources. Verify the merged SHA and actual public bulletin link after release.

Outstanding decisions and evidence include carrier ownership, Voice preproduction and real calls, Family live entitlement lifecycle, authorized team games/feed, Meta syndication, real ad inventory, recurring schedules, youth media and association signoff on privacy, public contact and indexing. Protected database reconciliation belongs to the backend operator. See [task queue](TASK_QUEUE.md) and [release checklist](GO_LIVE_CHECKLIST.md).

## Latest verified checkpoint — 2026-12-05 (Montréal)

- Repository `main` is now `3fe318bfe0c72022c97300cdc29268e31d81a42c`; PR [#415](https://github.com/takatakca/ahmverdunca/pull/415) merged at this SHA. The latest main CI [#47589993271](https://github.com/takatakca/ahmverdunca/actions/runs/47589993271) succeeded.
- PR #415 bounds the first-visit progress animation and links the bilingual official weekly schedule ahead of the archive. Its recorded checks verified the five official weekly PDFs (weeks 13–17) and the Spordle registration link.
- No open PRs or issues were returned by the current GitHub API check before this documentation branch.
- The latest Coolify workflow [#47590097041](https://github.com/takatakca/ahmverdunca/actions/runs/47590097041) completed with job success, but the actual deployment trigger, `/healthz` SHA verification and core-route verification were all **skipped**. The run was not a deployment.
- The workflow's configuration gate skips when either `COOLIFY_DEPLOY_WEBHOOK` or `COOLIFY_API_TOKEN` is absent. Since the workflow release SHA matched current `main`, the skip is consistent with missing deployment configuration. Current secret presence was not read or exposed.
- Independent direct HTTP verification from this session was unavailable; do not claim `ahmverdun.ca` serves `3fe318bfe0c72022c97300cdc29268e31d81a42c`. The last independently recorded production observation in the earlier handoff is stale relative to this merge.
- Public indexing remains noindex. Provider activation, phone/Voice, Family/Parent Premium, social/Meta, youth-media consent, schedule automation and association launch acceptance remain separate gates.

### Next executable action

Owner must configure the two existing GitHub production secrets `COOLIFY_DEPLOY_WEBHOOK` and `COOLIFY_API_TOKEN`, and enable **Include Source Commit in Build** in the Coolify application. Then run the Coolify deploy for exact `main` SHA `3fe318bfe0c72022c97300cdc29268e31d81a42c`; accept release only when `/healthz` returns that exact SHA and homepage, `/horaires`, `/equipes`, `/nouvelles`, `/robots.txt`, `/sitemap.xml` and noindex policy pass. Do not enable public indexing or provider integrations as part of this deployment.

**Updated 2026-12-05 (UTC).** Read this file after `AGENTS.md`, then `docs/TASK_QUEUE.md`, top of `WORKLOG.md` and live GitHub state. Do not assume that the last source/doc SHA equals the deployed compiled SHA.

## Vérification du 5 décembre 2026 (Montréal) — Taktak Codex

Le 5 décembre au soir, le domaine public et `main` renvoyaient tous deux `9882bf5c4a4fcae43f234ca097ec7cd740b97ffc` après les fusions #413 et #414. [CI de main](https://github.com/takatakca/ahmverdunca/actions/runs/47491524909). Le [workflow Coolify](https://github.com/takatakca/ahmverdunca/actions/runs/47491585921) a sauté ses étapes de déclenchement et de vérification. Le constat de publication vient de [la réponse du domaine](https://ahmverdun.ca/healthz).

PR #415 corrige la progression négative à la première visite et relie l’horaire M11 et les autres catégories au [bulletin hebdomadaire de l’association](https://ahmverdun.com/pages/horaires-hebdomadaires). L’association y publie les semaines 13 à 17. Les données structurées locales couvrent les semaines 9 à 11. Le test mobile a suivi l’accueil, le lien « Voir mon horaire » et la sélection M11 jusqu’à `?team=m11#horaire-publie`. La preuve finale de la PR se trouve dans son historique et ses vérifications.

## Current corrective handoff — PR #413

- Follow-up from merged main `64936e16d08740e8cff4693731c9939cfba4b3c3`: branch `fix/ahmv-crest-overlap-20261205` removes only the negative crest margin that covers quick-access copy in the real 390px CI capture. The rendered QA now checks the crest starts below that introduction at all four widths. Require exact-head CI/Voice/Guardian/visual QA and review before merge. This does not constitute acceptance of a redesigned page; production remains a separately verified step.

- Source: [implementation b1c1d003](https://github.com/takatakca/ahmverdunca/commit/b1c1d0037acb63bb4cdc12b9bda351d2d7a6b4f0), based on main `54e20cfa`; [PR #413](https://github.com/takatakca/ahmverdunca/pull/413). Restores the broken microsite JSX/references, unique anchors/title/share, patched audited dependencies, and one automatic deployment target. Business content and provider access are unchanged.
- Local proof: Bun 1.4.2 / Node 22.23.5, all 35 CI shell steps plus Voice verify/release report pass. The new deployment selector passes 28 cases and lint. Voice audit has zero findings; site high/critical audit passes with two lower-severity minimatch findings remaining. GitHub exact-head website CI, Voice CI, Guardian and Louves rendered QA are required before merge; local Docker is unavailable and local Chromium's text rendering is defective even on a minimal page.
- Actual production read at **2026-12-05 06:32:55 UTC**: DNS A `209.145.49.63`; `/healthz` 200 reports `f9e333dbba1cd503803bf9ab29ddd92a9cdbee4d`; homepage 200/noindex. This supersedes the old unversioned-production observation below. The corrective branch has not been deployed by this handoff.
- Publication: repository variable `AHMV_PRODUCTION_TARGET` defaults to `coolify`; `mochahost` explicitly selects the legacy automatic writer; an unknown value selects neither. Manual MochaHost rollback and exact-SHA/provider/indexing gates remain. No platform variable or secret was changed; current secret presence was not verified.
- Next: inspect the four workflows on the latest PR head, coordinate merge, then verify the merged SHA through Coolify and `/healthz`, core routes and noindex. Provider activation remains separate. PRs #401/#403 were merged on November 14; their older draft status below is historical.

## Historical checkpoint — 2026-11-07

The remaining sections retain the November 7 checkpoint. Use the current handoff above for execution.

- `ahmverdun.ca` / `www` resolve to **209.145.49.63** (`vmi3681142.contaboserver.net`, Let's Encrypt cert from 2026-10-26). MochaHost (209.42.24.127) no longer serves the domain. The cutover was done outside this repo; no Coolify config, webhook or deploy key exists in GitHub.
- The VPS runs a **pre-2026-11-06 build**: `/horaires` shows "mise à jour du 2 octobre 2026" (weeks 4–5), and `/healthz` returns `{"ok":true,"service":"ahmverdun-web","release":"unversioned"}`.
- `deploy-production-auto.yml` (MochaHost) keeps running. Run [42320393675](https://github.com/takatakca/ahmverdunca/actions/runs/42320393675) activated 369da9d on MochaHost, failed "Verify health" (the public URL reaches the VPS) and rolled MochaHost back to `039111a`. That red run does not touch the live site.

## Work completed in this session (all on `main`, main CI green)

1. **801b2f9**: weeks 9–11 (2026-11-02 → 11-22, 119 activities) from the official AHMV PDFs; each activity cites its own week's PDF; validator enforces contiguous integrated weeks; SMS "SEMAINE" stops at Sunday. Louves A and Louves B shown as two teams (`/equipes/feminin` card for Louves B, `#horaire-equipe` on `/equipes/louves-m12b`). No invented directory ID for Louves B.
2. **369da9d**: high audit findings cleared — vite 8.1.6, zod ^4.6.7 (no patched 3.x), in-range follow-redirects/launch-editor, Voice `package-lock.json` follow-redirects. Main CI [42320332963](https://github.com/takatakca/ahmverdunca/actions/runs/42320332963) and Voice CI success.
3. **Coolify deploy path** (commit after 369da9d; query `main`): `.github/workflows/deploy-coolify.yml` + `/healthz` runtime fallback to Coolify `SOURCE_COMMIT` (hex only, verified locally on the built server) + validator assertions. Skips with a notice until secrets exist.

## Owner actions that unblock production (cannot be done by an agent)

1. In Coolify, open the ahmverdun application and **Redeploy** branch `main`.
2. In the app's Advanced settings, enable **Include Source Commit in Build**, so `/healthz` reports the commit.
3. Add GitHub secrets `COOLIFY_DEPLOY_WEBHOOK` (the app's Deploy Webhook URL) and `COOLIFY_API_TOKEN`. After that, every green `main` deploys automatically with SHA proof.
4. Decide when to disable the MochaHost auto-deploy (kept for now as rollback).

## Still owner-gated (unchanged)

- Issue #400 / draft PR #401 (Louves M12B app rebuild) and draft PR #403 (Horaires photo selector) need owner visual approval; green CI is not authorization. PR #412 is a draft with no live publish.
- TAKATAK Auth/Parent Premium entitlements #120, Phone/SMS/Voice #127, Supabase access, youth photo consent and provider OAuth remain external gates.

## Exact next action

1. Query `main`, Actions runs and `https://ahmverdun.ca/healthz`. If it reports the `main` SHA, verify `/horaires` (weeks 9–11, five PDF buttons), `/equipes/feminin` (Louves B card) and `/equipes/louves-m12b#horaire-equipe`, then record the proof in `docs/DEPLOYMENT.md`.
2. If still `unversioned`/old, the owner actions above are pending; continue independent product work (it ships on the next Coolify deploy).
3. Never disable `bun audit --audit-level=high`; never put Coolify/VPS secrets in git.

**Status:** source complete and green for the schedule, Louves A/B and audit fix; **not yet live** pending a Coolify redeploy.
