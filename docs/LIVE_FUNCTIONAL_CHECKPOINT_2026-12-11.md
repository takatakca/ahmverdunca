# Functional certification checkpoint — 2026-12-11

- Baseline: production SHA fcda415b6fcd629995a5ab1a2852886498b9dd15; previously verified nine public routes.
- CI run 48661666923, job 149563900015: individual Family session/entitlement, Parent Premium, TAKATAK backend boundary/migrations, team feed/games, phone/SMS, monetization, mobile navigation, standalone Voice, build and release artifact checks succeeded. These are automated checks, not live provider acceptance.
- New public read-only extraction: /connexion, /?lang=en and /horaires?lang=en returned content without extraction errors; all reported French language and responsive viewport metadata. Query parameter alone did not demonstrate English rendering. Actual language switch and viewport interaction remain unverified; no credentials submitted.
- Coolify job 149564673538 emitted missing configuration notice; operator must configure protected authentication and then verify executed deployment steps. No secret values or infrastructure identifiers recorded.
- Next: actual browser language toggle and responsive checks, authorized test account sign-in and entitlement lifecycle, then provider acceptance with approved test fixtures. No email, reset, purchase, sign-out, external send or deletion.

## Locale regression and integration review
- Locale query precedence implemented and six assertions added; CI workflow includes the test. Branch push has no CI run because push trigger is main-only. Full CI remains pending.
- Read-only contract review: Family signed host-only secure session, fail-closed entitlement introspection, TAKATAK billing authority, disabled-by-default premium flags, HTTPS payment URLs; team feed exact team validation, HTTPS and reduced public fields; Voice private bridge and privacy tests; SMS carrier attestation and activation gates. Prior CI passed these suites; actual provider acceptance not proven. No credentials or accounts used.
- Next: review branch diff for sensitive data before opening a PR, run PR CI, obtain merge approval, verify deployed SHA and browser interactions. No external send or deployment configuration changes.

## PR review checkpoint
- Compared main fcda415 against branch e4c6a95: eight commits ahead, zero behind, six files, 46 additions and two removals. Reviewed added content; no sensitive values, personal data, physical addresses or IP addresses identified in the changes.
- Draft PR #418 opened for locale fix and regression CI: https://github.com/takatakca/ahmverdunca/pull/418. Initial PR workflow lookup returned no runs; CI not yet certified. No merge or deployment authorized.
- Next: inspect PR CI on its latest head, resolve failures if any, then await explicit merge approval. Existing production remains unchanged; Coolify operator gate and interactive/provider acceptance remain open.
