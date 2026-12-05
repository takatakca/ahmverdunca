# AHM Verdun — decisions

Updated 2026-12-05. Retain original README/architecture documents. Do not overwrite approvals from external association owners.

## ADR-001: Release authority and runtime proof
Only GitHub `main` is release authority. Feature branches, legacy website-production branches and Lovable/editor previews are not deployed truth. Immutable release + Passenger restart + compiled SHA on /healthz are required evidence. No destructive force-push.

## ADR-002: Indexing is opt-in, not implicit
Documented release policy and `.env.example` require public indexing OFF until association/privacy/legal signoff. Automatic deploy previously defaulted to true, so this change uses false and requires two explicit production variables for true: `AHMV_PUBLIC_INDEXING=true`, `AHMV_PUBLIC_INDEXING_APPROVAL=PUBLIC-INDEXING-APPROVED`. Reject unauthorized indexing before upload. Manual deployment must also default to false, require its own explicit confirmation for true, pin the canonical `https://ahmverdun.ca` origin regardless of indexing mode, and fail before upload when the approved Passenger restart command is absent.

## ADR-003: Standalone AHM Verdun, TAKATAK as shared service
Site has its own AHMV identity and navigation. TAKATAK Auth handles cross-product identity; TAKATAK backend controls server-side subscription, entitlements and business data separation. Never mount TAKATAK operations dashboard in public AHMV.

## ADR-004: Real provenance and minors first
Schedules, public team exact IDs, TeamLinkt public widgets, social photos, source timestamps and results must be authorized and verifiable. No invented activities, rosters, scores, parents or private children images. Unapproved media remain hidden.

## ADR-005: Visual owner approval is a hard release gate
Louves visual failure #400 supersedes mere green CI. Draft #401 requires bilingual rendered screenshots at 320/390/768/1440 and explicit owner signoff. Draft schedule #403 likewise remains unmerged pending design/source review.

Historical status clarification, 2026-12-05: #401 and #403 were subsequently merged on November 14. PR #413 repairs the resulting build regression while retaining business content and rendered QA; it does not confer new association/provider/content approvals.

## ADR-006: Ship incrementally with quality gates
Continue coding independent features; commit/push to task branches, respect other agents, require CI critical security/build checks and actual production SHA proof before declaring any deployment finished. Never make external provider or billing changes without permissions/credentials.

## ADR-007: Manual release safeguards match automatic release

The manual workflow must default public indexing OFF and pin the exact canonical production origin even when indexing is disabled. An approved Passenger restart command is required **before** a release is uploaded. Search pages are required to be `noindex`; the runtime may legitimately choose `noindex, follow`, so the smoke test must not demand a mismatched follow directive.

## ADR-008: HTTP 403 WAF handling without false release success

The public deploy smoke uses verified TLS and preserves HTTP 4xx body content only so an identifiable WAF challenge can be detected. A recognized challenge may trigger the documented direct-origin diagnostic with the correct AHMV Host/SNI; arbitrary 4xx/5xx and transport errors must not be treated as success. This behavior is covered by a local fake-curl test and did not change youth data, SEO approval or external-provider gates.

## ADR-009: Patch vulnerable server runtimes before feature releases (2026-10-16)

New GitHub CI flagged critical XSS GHSA-qx66-fv34-fjm8 in TanStack Start. Never ignore or disable dependency audit to bypass this gate. Pin `@tanstack/react-start@1.168.60` and `@tanstack/start-server-core@1.169.39` with compatible `@tanstack/react-router@1.170.41` and `@tanstack/router-core@1.171.34`; regenerate `bun.lock` with approved Bun 1.4.2, test TypeScript, SSR build and full CI. The one-time branch-local write workflow was removed once its lockfile commit was made. Merge only a passing artifact and confirm live runtime SHA; done via PR #411, CI #38950476979 and production #38950582023.

Untrusted Family cookies must return no session rather than crash the request. TAKATAK remains the sole identity authority; failed/timed-out 5-second login exchange cannot mint a local session or leak provider data. External tenant/entitlement and billing gates are unchanged.

## ADR-010: Zod 4 and Coolify as the production deploy path (2026-11-06)

`bun audit --audit-level=high` blocked main CI on vite 8.1.5, follow-redirects, launch-editor and zod 3.25.76 (GHSA-mrhx-c7xc-m3w5). No patched zod 3.x exists, so zod moves to ^4.6.7; the three TAKATAK control-plane schemas use only APIs zod 4 keeps. The audit gate is never disabled to ship.

ahmverdun.ca was cut over to a Contabo VPS running Coolify. Production proof stays the same: `/healthz` must report the exact main SHA. Coolify builds report it from runtime `SOURCE_COMMIT`, accepted only as a 7–40 character hex SHA. The Coolify workflow uses its own concurrency group so it never cancels the MochaHost rollback path.

## ADR-011: One automatic publication target (2026-12-05)

Current DNS and `/healthz` corroborate the documented Coolify cutover. A successful main CI must not start both hosting writers. Repository variable `AHMV_PRODUCTION_TARGET` defaults to `coolify`; only `mochahost` explicitly enables the legacy automatic writer, and an unknown value enables neither. Keep the manual MochaHost rollback, CI/SHA checks, secret references and indexing policy intact. The validator evaluates both actual job conditions across successful/failed/cancelled CI, main/feature branches, target choices and manual Coolify dispatch. No platform setting is changed by the code patch.
