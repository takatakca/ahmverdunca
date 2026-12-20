# AHM Verdun — PROJECT STATUS

## 2026-12-14 — release identity and Coolify health hardening (NO-GO LIVE)

Draft [PR #420](https://github.com/takatakca/ahmverdunca/pull/420) adds strict full-SHA release identity and exact Coolify `/healthz` verification. Code head CI #49298881464 passed 40/40; the documentation head CI #49299537119 passed 41/41. Typecheck, tests, lint, production build and release artifact passed. ESLint: 17 warnings/0 errors. Bun high-threshold audit: no findings at threshold (2 below); production npm audit: 0 vulnerabilities.

Main SHA `537a2ad544e04a522841eaf84b68d7d12d7fe7b1` has green CI #49016531529, but Coolify workflow #49016611746 skipped deployment and live checks because the deploy webhook/API token are not both configured. Read-only Lovable check shows the project is unpublished (`is_published=false`), workspace-edit visibility and stale commit `b9365d64ad5d37f7e9fcb92799104f1de7967bcc`; only preview/editor URLs exist.

Five direct .ca/Voice probes failed at DNS before HTTP; public origin status and current runtime SHA remain unknown. This is not proof of an outage. The separate association .com index and week 15 PDF confirm 14–20 Dec 2026, revised/published 6 Dec, not the .ca rendering. Keep noindex and provider/association approvals gated. No merge/deployment. See [live recheck](LIVE-RECHECK-2026-12-14.md).

## 2026-12-10

The production domain reported the full SHA of main after PR #416. The core routes and noindex policy passed direct checks. The [HTTP verification record](DEPLOYMENT.md#public-release-observed-on-2026-12-10) lists the observations. The public phone endpoint reported disabled. The outstanding provider and association acceptance items are recorded in the [current handoff](AGENT_HANDOFF.md).

Updated 2026-12-05. Source authority: [takatakca/ahmverdunca](https://github.com/takatakca/ahmverdunca), branch `main`. This is an operational summary, not a claim of 100% feature completion. See `docs/AGENT_HANDOFF.md` and `WORKLOG.md` for the current corrective checkpoint; older releases below remain historical.

## Current checkpoint — 2026-12-05

- Main `54e20cfa` contains the November 14 #401/#403 integrations but its microsite merge regression breaks TypeScript. [PR #413](https://github.com/takatakca/ahmverdunca/pull/413), implementation `b1c1d003`, repairs the existing JSX/references and in-page navigation, patches current dependency advisories and prevents two automatic deployment writers.
- All 37 local CI/Voice commands pass, plus 28 publication-selection cases. Require the four GitHub workflows on the exact final head before merge. No security or visual gate was removed; site audit retains two findings below its high/critical gate.
- Observed live at 06:32:55 UTC: Contabo/Coolify address `209.145.49.63`, `/healthz` release `f9e333dbba1cd503803bf9ab29ddd92a9cdbee4d`, homepage 200/noindex. Source repair is not a deployed release. Verify the merged SHA and public routes after publication.
- Old references to unmerged #401/#403 or unversioned production below are historical. External association, content and provider approvals remain distinct from this corrective change.

## State on 2026-11-06 / 07

- `main` carries the weeks 9–11 schedule (Nov 2–22, official AHMV PDFs) and Louves A / Louves B as two teams (801b2f9), the dependency-audit fix (369da9d) and the Coolify deploy path. Main CI green.
- **Not live yet:** ahmverdun.ca is on the Contabo/Coolify VPS, which still serves a pre-Nov-6 build. A Coolify redeploy of `main` is required; see `docs/DEPLOYMENT.md` "Hosting reality".

## Previously certified production release (2026-10-16, MochaHost)

- PR [#411](https://github.com/takatakca/ahmverdunca/pull/411) merged into `main` at `039111a8c723ffbfbf85f8a364f3132a2be0d447`. Branch [CI #38950318005](https://github.com/takatakca/ahmverdunca/actions/runs/38950318005), main [CI #38950476979](https://github.com/takatakca/ahmverdunca/actions/runs/38950476979), and automatic [production #38950582023](https://github.com/takatakca/ahmverdunca/actions/runs/38950582023) all **succeeded**.
- Runner production `GET /healthz` returned `{"ok":true,"service":"ahmverdun-web","release":"039111a8c723ffbfbf85f8a364f3132a2be0d447"}`; homepage remained **noindex**, public routes, compiled CSS/JS, search noindex, robots and sitemap passed. This is production deployment proof, not approval of pending providers.
- Critical XSS advisory GHSA-qx66-fv34-fjm8 remediated by pinning audited `@tanstack/react-start@1.168.60`, `@tanstack/start-server-core@1.169.39` and compatible React Router/Router Core. Bun dependency audit reports **0 vulnerabilities**; protected CI and production artifact build succeeded. One-time lock refresh workflow was deleted after use.
- AHMV Family auth now rejects malformed/oversized cookie input without exceptions and limits TAKATAK login exchange to 5 seconds; provider failures return no-store/noindex 503 with **no session cookie**.
- **Open external gates unchanged**: Louves design issue #400/PR #401 and schedule PR #403 require owner acceptance; TAKATAK entitlements, official schedule sources, Twilio carrier, Supabase permissions and youth/social media still need verified approvals.

## Historical verified releases (2026-10-14)

- **Current certified production application:** `de96f2e65d403b398209f5ba5042ee0ca7a61903`, merged PR [#410](https://github.com/takatakca/ahmverdunca/pull/410). Main [CI #38623287164](https://github.com/takatakca/ahmverdunca/actions/runs/38623287164) and [production #38623392436](https://github.com/takatakca/ahmverdunca/actions/runs/38623392436) succeeded. Runner HTTP `/healthz` reported exact compiled SHA; homepage `noindex`, routes, CSS/JS and search `noindex` passed. Curl WAF 403 body handling corrected with controlled CI integration test.
- **Previous release:** `08fcd8042e1de55f978deb49914bab70cdfa89bf`, PR [#409](https://github.com/takatakca/ahmverdunca/pull/409); [main CI #38622825907](https://github.com/takatakca/ahmverdunca/actions/runs/38622825907) and [production #38622947479](https://github.com/takatakca/ahmverdunca/actions/runs/38622947479) succeeded. Manual deploy defaults public indexing off, pins `https://ahmverdun.ca`, verifies Passenger restart config before upload and checks the true `/recherche` noindex contract.
- Source-only documentation commits may advance `main` after these releases; do **not** mistake the latest Markdown SHA for the compiled runtime release.
- Owner-gated draft PRs #401 (Louves, issue #400) and #403 (schedule carousel) remain **unmerged**. No public youth/social/Telecom/TAKATAK entitlement integrations were activated by these releases.

## Historical verified checkpoints
- Main before this corrective branch: `0decde9cd304273669f992ea6923edda5caf7432` (docs-only last merge).
- Previous certified **compiled application** release before this work: `ed18150e284bc9ba67cd86dcf00dbc2e90c19097`. CI [#38609679980](https://github.com/takatakca/ahmverdunca/actions/runs/38609679980), production [#38609816080](https://github.com/takatakca/ahmverdunca/actions/runs/38609816080), both succeeded. Production workflow certified compiled /healthz identity, Passenger restart, homepage, routes, robots/sitemap. Independent web retrieval was unavailable.
- PRs #404 (menu accessibility), #405 (mobile Assistant dock), #406 (nudge overlap) have green production releases. Former conflicting #391 closed as superseded.
- Draft PRs #401 (Louves M12B) and #403 (schedule carousel) have CI/visual tests but are **not approved or deployed**; #400 explicitly requires Louves design signoff.

## October 14 production correction completed

- PR [#408](https://github.com/takatakca/ahmverdunca/pull/408) merged to `main`, compiled SHA `c614dc9be786ce04710d2e9463c9c576f85369ce`.
- Main CI [#38613657967](https://github.com/takatakca/ahmverdunca/actions/runs/38613657967) **success**; auto production [#38614134421](https://github.com/takatakca/ahmverdunca/actions/runs/38614134421) **success**.
- Production GitHub-runner HTTP evidence at 2026-10-14 18:22:56 UTC: `GET /healthz` returned `{"ok":true,"service":"ahmverdun-web","release":"c614dc9be786ce04710d2e9463c9c576f85369ce"}`; homepage check confirmed `Public indexing is disabled and homepage is correctly noindex.`
- This proves runtime / public indexing state, **not** external Phone/Voice/Parent Premium/social provider acceptance.

## Open completion gates
- Public SEO indexing remains disabled; association release/privacy/legal acceptance is still outstanding. Both automatic and manual release defaults are protected by explicit opt-in.
- Source-verified continuous schedule; association approval of youth media, contact and legal policy.
- TeamLinkt public widgets, OAuth/syndication/Meta permissions and moderators.
- TAKATAK Auth/billing/entitlement provider, live Parent Premium acceptance (#120).
- Twilio/NumberBarn ownership, migration/RLS, SMS/Voice credentials, real calls (#127).
- Live ADS inventory, separate backend staging migration-history certification.

AHMV is an independent product. Shared TAKATAK identity and entitlements operate server-side; no master dashboard embedded into association website. For the next actionable task, use `docs/TASK_QUEUE.md`.
