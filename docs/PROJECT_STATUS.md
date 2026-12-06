# AHM Verdun — PROJECT STATUS

Updated 2026-12-06 (Montréal). Source authority: [takatakca/ahmverdunca](https://github.com/takatakca/ahmverdunca), branch `main`. This is an operational summary, not a claim of 100% feature completion. See `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md` and `WORKLOG.md`; historical releases below remain historical.

## Current verified checkpoint — 2026-12-06 (Montréal)

- `main` is `3fe318bfe0c72022c97300cdc29268e31d81a42c`; PR [#415](https://github.com/takatakca/ahmverdunca/pull/415) merged at this exact SHA.
- Main CI [#47589993271](https://github.com/takatakca/ahmverdunca/actions/runs/47589993271) completed successfully. Its single quality job completed all 38 substantive checks, including dependency audit, type check, phone/SMS and TAKATAK boundary tests, schedule normalization, SEO/runtime/mobile/media checks, lint, Voice verification, build and release-artifact validation.
- Coolify workflow [#47590097041](https://github.com/takatakca/ahmverdunca/actions/runs/47590097041) completed with job conclusion `success`, but `Trigger Coolify deployment`, `Verify live release on /healthz` and `Verify core public routes and indexing policy` were all **skipped**. This is not a deployment.
- No direct live HTTP verification of `ahmverdun.ca` was obtained for SHA `3fe318bfe0c72022c97300cdc29268e31d81a42c`. Do not claim that this SHA is live. The last separately recorded production observation (`f9e333dbba1cd503803bf9ab29ddd92a9cdbee4d` at 2026-12-06 06:32:55 UTC) predates PR #413/#414/#415 and is stale.
- PR [#416](https://github.com/takatakca/ahmverdunca/pull/416) is the current open documentation handoff branch. At the checkpoint before its creation, GitHub returned no open issues; #416 is the only open PR now.
- Public indexing remains disabled/noindex. Do not activate providers, send messages, change DNS, deploy manually, or enable paid services as part of this documentation follow-up.

## Current owner / access blockers

- **Coolify publication:** owner must verify the existing GitHub production secrets `COOLIFY_DEPLOY_WEBHOOK` and `COOLIFY_API_TOKEN`, enable Coolify **Include Source Commit in Build**, then trigger a deployment of the exact main SHA. Accept only exact `/healthz` SHA plus core routes and noindex verification. Secret values must never be read into chat or committed.
- **Google Drive:** the Google Drive connector is disabled by administration and cannot be connected in this session. Project Drive documents were therefore not inspected; no claim is made that they were reviewed.
- **Database policy:** the repository currently contains Supabase client/server integrations, migrations and Supabase-specific runtime configuration. No MongoDB application usage was found in the code search (the lockfile has an optional peer-dependency mention only). The new operating constraint is PostgreSQL hosted on Coolify only. This is an architecture/hosting mismatch with existing Supabase integrations; do not silently migrate, drop, or redirect live data. A reviewed migration inventory, target PostgreSQL access, backup/restore plan and acceptance test are required before changing persistence. No DB migration or external connection was attempted.
- **Louves visual gate:** issue #400 remains a release/design blocker despite its closed administrative state and despite merged #401/#414 history. Do not add minor Louves features or merge/deploy a replacement UI without Matt's explicit visual signoff on real FR/EN captures at 320/390/768/1440 px.

## Current implementation and release distinctions

- PR #415 fixed first-render progress bounds and made the bilingual official weekly schedule accessible before the archive. Its PR notes verify the five official weekly PDFs (weeks 13–17) and the AHMV Spordle registration destination.
- Source merged, CI green, deployment triggered, live SHA verified and provider activated are separate states. Current main is source-complete for the #415 change and CI-green; its Coolify deployment is **not verified live**.
- PR #416 is documentation-only and must remain unmerged until its contents and exact-head checks are reviewed. No production action is part of it.

## Historical checkpoint — 2026-11-06 / 07

- `main` carries the weeks 9–11 schedule (Nov 2–22, official AHMV PDFs) and Louves A / Louves B as two teams (801b2f9), the dependency-audit fix (369da9d) and the Coolify deploy path.
- At that time ahmverdun.ca was on the Contabo/Coolify VPS, with a redeploy required; see `docs/DEPLOYMENT.md`.

## Previously certified production release (2026-10-16, MochaHost)

- PR [#411](https://github.com/takatakca/ahmverdunca/pull/411) merged into `main` at `039111a8c723ffbfbf85f8a364f3132a2be0d447`. Branch [CI #38950318005](https://github.com/takatakca/ahmverdunca/actions/runs/38950318005), main [CI #38950476979](https://github.com/takatakca/ahmverdunca/actions/runs/38950476979), and automatic [production #38950582023](https://github.com/takatakca/ahmverdunca/actions/runs/38950582023) all succeeded.
- Runner production `GET /healthz` returned the exact release SHA; homepage remained noindex and public routes, compiled assets, search noindex, robots and sitemap passed.
- Critical XSS advisory GHSA-qx66-fv34-fjm8 was remediated; Bun dependency audit reported zero vulnerabilities on that release.
- This historical proof is not proof of the current Coolify release.

## Historical verified releases (2026-10-14)

- PR [#410](https://github.com/takatakca/ahmverdunca/pull/410), compiled SHA `de96f2e65d403b398209f5ba5042ee0ca7a61903`; main CI [#38623287164](https://github.com/takatakca/ahmverdunca/actions/runs/38623287164) and production [#38623392436](https://github.com/takatakca/ahmverdunca/actions/runs/38623392436) succeeded.
- PR [#409](https://github.com/takatakca/ahmverdunca/pull/409), SHA `08fcd8042e1de55f978deb49914bab70cdfa89bf); main CI [#38622825907](https://github.com/takatakca/ahmverdunca/actions/runs/38622825907) and production [#38622947479](https://github.com/takatakca/ahmverdunca/actions/runs/38622947479) succeeded.
- PR [#408](https://github.com/takatakca/ahmverdunca/pull/408), SHA `c614dc9be786ce04710d2e9463c9c576f85369ce); main CI [#38613657967](https://github.com/takatakca/ahmverdunca/actions/runs/38613657967) and production [#38614134421](https://github.com/takatakca/ahmverdunca/actions/runs/38614134421) succeeded.

## Open completion gates

- Public SEO indexing remains disabled until association release/privacy/legal acceptance.
- Source-verified continuous schedule and association approval of youth media, contact and legal policy.
- TeamLinkt public widgets, OAuth/syndication/Meta permissions and moderators.
- TAKATAK Auth/billing/entitlement provider and live Parent Premium acceptance (historical issue #120).
- Twilio/NumberBarn ownership, database migration/RLS, SMS/Voice credentials and real calls (historical issue #127).
- PostgreSQL-on-Coolify migration planning for the existing Supabase persistence (no migration attempted).
- Live ADS inventory and separate backend staging migration-history certification.

AHMV is an independent product. Shared TAKATAK identity and entitlements operate server-side; no master dashboard is embedded in the association website. Never conflate source, CI, production and provider states.

**Signé : Taktak — continuation du projet, 2026-12-06 (Montréal).**
