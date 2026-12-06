# AHM Verdun — deployment

## Latest release attempt — 2026-12-06 (Montréal)

- Intended source: `main` SHA `3fe318bfe0c72022c97300cdc29268e31d81a42c` (PR #415).
- Main CI [#47589993271](https://github.com/takatakca/ahmverdunca/actions/runs/47589993271) passed its complete quality job.
- Coolify workflow [#47590097041](https://github.com/takatakca/ahmverdunca/actions/runs/47590097041) completed with job success, but its deployment trigger, exact-SHA `/healthz` verification and route/indexing smoke steps were **skipped** after the configuration gate. No deployment is certified by this run.
- There is no fresh direct HTTP observation proving the current SHA is live. Last recorded independent live response is older and must not be reused as current release proof.
- Owner action: verify `COOLIFY_DEPLOY_WEBHOOK` and `COOLIFY_API_TOKEN` exist in the protected GitHub production environment (never disclose their values), enable Coolify **Include Source Commit in Build**, trigger deployment for the exact SHA above, then require `/healthz` to return that SHA and verify homepage, `/horaires`, `/equipes`, `/nouvelles`, `/robots.txt`, `/sitemap.xml` and noindex. Do not enable indexing or provider features.

## Current hosting proof and single-target selection — 2026-12-05

At **06:32:55 UTC**, DNS A for `ahmverdun.ca` returned `209.145.49.63`; `GET /healthz` returned 200 with release `f9e333dbba1cd503803bf9ab29ddd92a9cdbee4d`; the homepage returned 200 with `X-Robots-Tag: noindex, nofollow`. This corroborates the documented Contabo/Coolify cutover and supersedes the old unversioned observation. PR #413 is a source repair, not proof of a new live release.

Both automatic workflows now use the **repository variable** `AHMV_PRODUCTION_TARGET` before accessing deployment credentials:

| Value | Automatic writer after successful main CI |
| --- | --- |
| Unset / empty | Coolify only |
| `coolify` | Coolify only |
| `mochahost` | Legacy MochaHost only |
| Any other target | Neither |

The Coolify manual dispatch obeys the same selector. The explicit MochaHost manual rollback workflow remains available with its existing SHA, origin, restart and indexing safeguards. This change does not set platform variables/secrets. Coolify still requires `COOLIFY_DEPLOY_WEBHOOK`, `COOLIFY_API_TOKEN` and an exact `/healthz` source commit; their current platform configuration was not inspected. Reconcile the selected target before publication, then verify the intended merged SHA, core routes and noindex. A skipped workflow is not deployment proof.

## Historical hosting checkpoint (2026-11-07 00:53 UTC)

- `ahmverdun.ca` and `www` resolve to **209.145.49.63** = Contabo VPS `vmi3681142.contaboserver.net` (Coolify, Let's Encrypt cert issued 2026-10-26). **Not** MochaHost (209.42.24.127) and **not** the planned `31.220.96.134`.
- The VPS serves a build older than 2026-11-06: `/horaires` says "mise à jour du 2 octobre 2026" (weeks 4–5) and `/healthz` reports `release: unversioned` because Coolify builds lack `VITE_AHMV_BUILD_SHA`.
- `deploy-production-auto.yml` (MochaHost) still runs after every green main CI. Run 42320393675 uploaded, activated and restarted 369da9d on MochaHost, then failed "Verify health" because the public URL now reaches the VPS, and rolled MochaHost back to 039111a. **MochaHost serves no ahmverdun.ca traffic**; it is only a rollback copy.
- New `deploy-coolify.yml`: after green main CI it calls the Coolify deploy webhook and proves `/healthz` = the main SHA, core routes 200 and homepage noindex. It skips with a notice until the owner sets secrets `COOLIFY_DEPLOY_WEBHOOK` and `COOLIFY_API_TOKEN` and enables Coolify "Include Source Commit in Build" (`src/server.ts` then reports the runtime `SOURCE_COMMIT`, hex only).
- Owner decision pending: disable the MochaHost auto-deploy once Coolify deploys are proven; until then each main push shows a red MochaHost deploy run that does not affect the live site.

## Previous environment (MochaHost, superseded by the Coolify cutover)
- Production: https://ahmverdun.ca — MochaHost cPanel / Passenger, immutable releases. Source GitHub `main`; build in GitHub Actions (Bun 1.4.2), not on constrained shared host.
- Website CI: `.github/workflows/ci.yml`. Automatic production: `.github/workflows/deploy-production-auto.yml` on successful green main CI only; docs-only commits skip CI/deploy by path policy.
- Manual production: `.github/workflows/deploy-production.yml`, explicit indexing launch confirmation. Voice service is separate, Node >=22, guarded preproduction attestation, no implicit Twilio switch.
- Secrets: protected GitHub environment, SSH host/port/user/known_hosts/key/app root, authorized Passenger restart. Do not expose secret contents or hardcode credential paths.

## Release contract
1. Checkout exact green main SHA, refuse stale current-main drift.
2. Run dependency, TypeScript, server/privacy/data tests, ESLint, build and compiled artifact checks.
3. Validate exact production HTTPS origin, indexing policy, SSH transport and server restart ability.
4. Create immutable release, upload/extract, activate symlink, restart Passenger with approved command.
5. Confirm production `GET /healthz` **compiled** release equals intended SHA, homepage and public routes respond, appropriate `X-Robots-Tag`, search noindex, robots.txt and sitemap.xml. Roll back on failed activation/smoke.

## Indexing release approval
Automatic production **defaults to false** when `AHMV_PUBLIC_INDEXING` is unset/false. To switch on, require both protected variables `AHMV_PUBLIC_INDEXING=true` and `AHMV_PUBLIC_INDEXING_APPROVAL=PUBLIC-INDEXING-APPROVED` after association legal/privacy/release acceptance. Unapproved true or invalid values fail before release upload. Verify the resulting homepage header, not just environment/source. The manual release defaults `public_indexing=false` and retains separate `launch_confirmation` for true. Both paths pin `https://ahmverdun.ca` and validate the approved Passenger restart command before uploading.

## Current certified deployed release (2026-10-16)

- Current deployed compiled SHA **`039111a8c723ffbfbf85f8a364f3132a2be0d447`**, PR #411. Green branch [CI #38950318005](https://github.com/takatakca/ahmverdunca/actions/runs/38950318005), green [main CI #38950476979](https://github.com/takatakca/ahmverdunca/actions/runs/38950476979), and [production #38950582023](https://github.com/takatakca/ahmverdunca/actions/runs/38950582023) **success** on MochaHost Passenger.
- Production GitHub Actions runner observed `{"ok":true,"service":"ahmverdun-web","release":"039111a8c723ffbfbf85f8a364f3132a2be0d447"}` at 2026-10-16 18:52:52 UTC. Homepage noindex, compiled CSS/JS, main routes, /recherche noindex, robots and sitemap passed; restart and active release checks passed. The prior release was `de96f2e65d403b398209f5ba5042ee0ca7a61903`.
- `bun audit --audit-level=high` returned **no vulnerabilities** on patched lockfile. `@tanstack/react-start@1.168.60`, `@tanstack/start-server-core@1.169.39`, aligned `@tanstack/react-router@1.170.41` and Router Core `1.171.34` were built, tested and deployed. One-time lockfile update workflow was removed. Do not confuse docs-only main commits with a new compiled release.
- External association approvals, TAKATAK live entitlement acceptance, youth content and Phone/Voice provider activations remain blocked pending their respective gates.

## Previous certified deployed release (2026-10-14)

- **Current compiled SHA:** `de96f2e65d403b398209f5ba5042ee0ca7a61903` (PR #410), main [CI #38623287164](https://github.com/takatakca/ahmverdunca/actions/runs/38623287164) **success**, [auto production #38623392436](https://github.com/takatakca/ahmverdunca/actions/runs/38623392436) **success**. Runner `GET /healthz` reported the exact compiled SHA and `ok: true, service: ahmverdun-web`; homepage **noindex**, main routes, release CSS/JS, `/recherche` noindex, robots/sitemap verified.
- Earlier PR #409 source SHA `08fcd8042e1de55f978deb49914bab70cdfa89bf`: [main CI #38622825907](https://github.com/takatakca/ahmverdunca/actions/runs/38622825907), [auto production #38622947479](https://github.com/takatakca/ahmverdunca/actions/runs/38622947479), both **success** and exact-SHA/noindex certified.
- Manual workflow `public_indexing` **defaults false**, requires separate explicit confirmation to enable public search, pins exact `https://ahmverdun.ca` and refuses upload without restart configuration. The manual `/recherche` check enforces noindex regardless of follow/nofollow detail, matching runtime policy.
- Auto deploy WAF handling uses `--fail-with-body` on public HTTPS, detects approved WAF markers even for HTTP 403 and uses its existing restricted origin diagnostic fallback. The public TLS probe is never run with `--insecure`. Curl non-WAF errors remain failures; CI exercises a synthetic HTTP 403 challenge.
- Docs-only commits after these green runtime builds do not imply new deployed application SHAs.

## Earlier verified deployed release (2026-10-14)

- PR #408 merge SHA: `c614dc9be786ce04710d2e9463c9c576f85369ce`.
- Main CI [#38613657967](https://github.com/takatakca/ahmverdunca/actions/runs/38613657967): **success**.
- Production [#38614134421](https://github.com/takatakca/ahmverdunca/actions/runs/38614134421): **success**, compiled `/healthz` returned `c614dc9be786ce04710d2e9463c9c576f85369ce`, homepage is **noindex**, routes, CSS/JS, Passenger restart, robots and sitemap passed.
- A docs-only commit after this verified runtime may advance `main`; it does not silently redeploy the server.

## Last successfully certified compiled release before indexing correction
`ed18150e284bc9ba67cd86dcf00dbc2e90c19097`: [CI #38609679980](https://github.com/takatakca/ahmverdunca/actions/runs/38609679980) and [production #38609816080](https://github.com/takatakca/ahmverdunca/actions/runs/38609816080) green. That workflow reported homepage indexability, inconsistent with the unapproved-indexing hold in documentation. Do not claim remediation is deployed until its own green production run.

Rollback and operational detail: `docs/PRODUCTION_RUNBOOK.md`, `docs/MOCHAHOST_PRODUCTION.md`.
