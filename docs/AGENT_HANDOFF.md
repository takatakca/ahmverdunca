# AHM Verdun — active agent handoff

## Latest verified checkpoint — 2026-12-06 (Montréal)

- Repository `main` is `3fe318bfe0c72022c97300cdc29268e31d81a42c`; PR [#415](https://github.com/takatakca/ahmverdunca/pull/415) merged at this exact SHA.
- Main CI [#47589993271](https://github.com/takatakca/ahmverdunca/actions/runs/47589993271) completed successfully. Its single quality job passed all 38 substantive steps: dependency audit, type check, phone/SMS, TAKATAK backend/boundary/migrations, team feed/games, schedule normalization, assistant, monetization/Parent Premium, data/SEO/runtime/mobile/PWA/Supabase/media/canonical/external links, lint, deployment safeguards, Voice verification, build and release-artifact validation.
- Coolify workflow [#47590097041](https://github.com/takatakca/ahmverdunca/actions/runs/47590097041) has job conclusion `success`, but its configuration check led to **skipped** steps for deployment trigger, live `/healthz` verification and core-route/indexing verification. It is not a deployment.
- No direct live HTTP check verified `ahmverdun.ca` against SHA `3fe318bfe0c72022c97300cdc29268e31d81a42c`. The last separately recorded production observation (`f9e333dbba1cd503803bf9ab29ddd92a9cdbee4d` at 2026-12-05 06:32:55 UTC) predates #413/#414/#415 and is stale. Do not state the current main SHA is live.
- PR [#416](https://github.com/takatakca/ahmverdunca/pull/416) is the only open PR; GitHub returned no open issues in the latest scoped query. #416 is a documentation-only handoff and remains unmerged.
- Public indexing remains noindex. Provider activation, public sends, association publication, and production actions remain gated separately.

## Blockers and constraints recorded

- **Coolify publication:** owner must verify the existing GitHub production secrets `COOLIFY_DEPLOY_WEBHOOK` and `COOLIFY_API_TOKEN`, enable Coolify **Include Source Commit in Build**, then trigger deployment of exact main SHA. Accept only exact `/healthz` SHA plus core routes and noindex verification. Never read secret values into chat or commit them.
- **Google Drive:** connector discovery reports Google Drive as disabled by administration and unavailable to connect. Project Drive documents were not inspected; do not claim otherwise.
- **Database hosting:** repository currently includes Supabase/PostgreSQL-specific client/server integrations and migrations. Code search for MongoDB application usage returned no code hits; the lockfile contains only an optional peer-dependency mention. New owner constraint is PostgreSQL on Coolify only. Treat current Supabase persistence as a hosting/architecture mismatch requiring an approved migration inventory, target PostgreSQL access, backup/restore plan and acceptance tests. No database connection, migration, or destructive change was attempted.
- **Louves visual gate:** issue #400 remains a design/release blocker despite administrative closure and merged historical PRs. No new Louves work or release without Matt's explicit review of real FR/EN captures at 320/390/768/1440 px.
- **No external action:** no purchases, external messages, provider activation, public indexing, or data sends were performed.

## Next executable actions

1. Owner resolves the Coolify secret/configuration gate and triggers exact SHA `3fe318bfe0c72022c97300cdc29268e31d81a42c`; verify `/healthz`, homepage, `/horaires`, `/equipes`, `/nouvelles`, `/robots.txt`, `/sitemap.xml`, and noindex.
2. Obtain Drive access or provide the relevant project documents; then reconcile any decisions that materially alter the repository.
3. Prepare a PostgreSQL-on-Coolify migration plan only after target access and owner-approved downtime/backup/restore criteria; do not use MongoDB.
4. Keep #400 visual signoff and all provider/association approvals as hard gates.

**Updated 2026-12-06 (Montréal).** Read this file after `AGENTS.md`, then `docs/TASK_QUEUE.md`, top of `WORKLOG.md` and live GitHub state. Source, CI, deployment and provider activation are distinct states.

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
