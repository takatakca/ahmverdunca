# Functional certification checkpoint — 2026-12-11

- Baseline: production SHA fcda415b6fcd629995a5ab1a2852886498b9dd15; previously verified nine public routes.
- CI run 48661666923, job 149563900015: individual Family session/entitlement, Parent Premium, TAKATAK backend boundary/migrations, team feed/games, phone/SMS, monetization, mobile navigation, standalone Voice, build and release artifact checks succeeded. These are automated checks, not live provider acceptance.
- New public read-only extraction: /connexion, /?lang=en and /horaires?lang=en returned content without extraction errors; all reported French language and responsive viewport metadata. Query parameter alone did not demonstrate English rendering. Actual language switch and viewport interaction remain unverified; no credentials submitted.
- Coolify job 149564673538 emitted missing configuration notice; operator must configure protected authentication and then verify executed deployment steps. No secret values or infrastructure identifiers recorded.
- Next: actual browser language toggle and responsive checks, authorized test account sign-in and entitlement lifecycle, then provider acceptance with approved test fixtures. No email, reset, purchase, sign-out, external send or deletion.
