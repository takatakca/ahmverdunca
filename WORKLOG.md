- 2026-12-31 | Codex 57244799 | codex/ahmv-423-bilingual-schedule-57244799 → draft #425 | code complete, validation pending | #423 U12A and U12B search at 6cb7fcc | Taktak validation and owner release decision.

- 2026-12-31 | Codex 57244799 | codex/ahmv-423-bilingual-schedule-57244799 → draft | code complete, validation pending | #423 bilingual schedule search at 1a90e42 | Taktak checks the draft, owner controls release.

- 2026-12-31 | KLEAN (Claude) | claude/ahmv-deps-20261231 → PR | PR ouverte, non fusionnée | ws 8.23.4 et js-yaml 4.3.3 (verrous seulement) ; 443 + 5 tests réussis | Fusion seulement avec accord explicite (main déploie).

- 2026-12-25 | Claude KLEAN (Queue C) | klean/axios-advisory-20261225 → PR | active | Correctif audit axios (site + Voice, verrous seulement) puis mise en production de main et preuve /healthz. | Déployer via Coolify et vérifier la SHA exacte

- 2026-12-19 | Taktak Codex écran 12 | fix/release-identity-coolify-health-20261214 → PR #420 | draft | CI 50570580751 sur 832d19d4 arrêtée par l’audit de Vite. Version 8.1.7 et Rolldown 1.1.7 alignés dans le manifeste et le verrou. Seuil d’audit inchangé. | Confirmer installation figée, audit, tests et compilation avant revue.

- 2026-12-19 | Taktak Codex écran 12 | fix/release-identity-coolify-health-20261214 → PR #420 | draft | Conflits de relève et imports résolus avec main 9c0b1df0. Les 20 cas de version, 88 redirections et une route inconnue passent localement. | Vérifier la CI de la branche et attendre la revue avant publication.

- 2026-12-14 | ChatGPT | fix/release-identity-coolify-health-20261214 → PR #420 | DRAFT; code CI #49298881464 PASS; docs CI #49299537119 PASS 41/41 | Full-SHA identity and strict Coolify /healthz checks; main Coolify run #49016611746 skipped deploy/health/routes; Lovable project unpublished; .ca probes DNS-blocked | Owner-only redacted Coolify/Lovable configuration and authorized public verification required; no merge/deploy

- 2026-12-12 | Taktak | docs/live-certification-20261211 → [PR #418](https://github.com/takatakca/ahmverdunca/pull/418) | PR #418 | Exercise language links on the local PR release in Chromium. | Check the browser step before review and keep publication separate.

- 2026-12-12 | Taktak | docs/live-certification-20261211 → [PR #418](https://github.com/takatakca/ahmverdunca/pull/418) | PR #418 | Keep FR/EN on legacy redirects and after an explicit change followed by a reload. | Review the new CI and local results on the PR before a separately authorized release.

- 2026-12-12 | Taktak | docs/live-certification-20261211 → [PR #418](https://github.com/takatakca/ahmverdunca/pull/418) | PR #418 | Updated through #419. Preserve HTTPS on redirects and refresh the weekly bulletin at Montréal midnight alongside FR/EN hydration. | Check CI for the current commit and the release checklist in the PR before any authorized publication.

- 2026-12-10 | Taktak | [PR #417](https://github.com/takatakca/ahmverdunca/pull/417) | Public baseline verified, December bulletin update in review | Main f4b04799 confirmed via HTTPS. PDF weeks 14–17 checked against the association index, week 15 revised Dec 6. Local schedule suite 75/75. [CI on 43c88f73](https://github.com/takatakca/ahmverdunca/actions/runs/48660817362) passed. | Verify final PR CI and post-merge public SHA and week 14 link. Operator/provider and association acceptance remain open.

- 2026-12-05 | Taktak (continuation) | docs/ahmv-current-release-handoff-20261205 | active | Reconcile handoff with merged PR #415, latest main SHA and skipped Coolify deploy; keep launch gates fail-closed | Open documentation PR after updating handoff/worklog; no provider activation or external sends

# Work log

- 2026-12-12 | Taktak | fix/ahmv-weekly-preview-20261212 | ready for review | Suppress the expired notice for current bulletins, correct week 4 metadata. 169 local tests passed. | Track CI, post-merge SHA and production HTTP evidence in the associated PR.

- 2026-12-05 | Taktak Codex | fix/bornes-progression-accueil → PR #415 | merged as `3fe318b`; CI green; production deploy NOT verified | Bound the first-visit progress animation and linked the bilingual official weekly schedule before the archive; five official weekly PDFs were verified in PR #415. Coolify workflow #47590097041 completed with trigger and live verification skipped; do not claim the merged SHA is live. | Owner: configure `COOLIFY_DEPLOY_WEBHOOK` + `COOLIFY_API_TOKEN` in GitHub production secrets and enable Coolify Include Source Commit in Build; then verify exact `/healthz` SHA and core routes.

- 2026-12-05 | Taktak Codex | fix/ahmv-crest-overlap-20261205 → PR pending | ready for PR; 37 local gates pass | Remove the inherited negative crest margin that overlaps quick-access copy in the real 390px capture; add geometric regression assertion at all four QA widths | Same exact-head gates and visual review, then coordinated merge/publication proof; base main 64936e16

- 2026-12-05 | Taktak Codex | fix/ahmv-build-voice-audit-20261205 → PR #413 | PR #413; 37 local gates pass, initial GitHub CI/Voice/Guardian green | Repair Louves merge structure/anchors, patch dependencies, select one automatic hosting target; pin rendered QA to supported Ubuntu 24.04 after ubuntu-latest/Playwright 1.55 install failure | Require all four gates on final head, coordinated merge, then /healthz proof; live at 06:32 UTC remains f9e333d on Coolify

- 2026-11-07 | claude | fix/dependency-audit-zod4 → main | done in source; awaits owner Coolify secrets | ahmverdun.ca is on Contabo VPS 209.145.49.63 serving a pre-Nov-6 build; add deploy-coolify.yml (webhook + exact-SHA /healthz proof, skips without secrets), /healthz reads Coolify SOURCE_COMMIT (hex only), docs record hosting reality | Owner: Coolify Redeploy main, enable Include Source Commit, add COOLIFY_DEPLOY_WEBHOOK + COOLIFY_API_TOKEN

- 2026-11-06 | claude | fix/dependency-audit-zod4 → main 369da9d | done; main CI #42320332963 + Voice CI green; MochaHost deploy #42320393675 failed health (domain now on Contabo VPS) and rolled back | vite 8.1.6, zod ^4.6.7, in-range follow-redirects/launch-editor, Voice lock | Live only after Coolify redeploy (line above)

- 2026-11-06 | claude | content/horaires-semaines-9-11-louves → main 801b2f9 | done; main CI #42319271408 failed only at dependency audit (fixed in line above) | Weeks 9–11 (Nov 2–22) from official AHMV PDFs, per-week PDF provenance, SMS SEMAINE stops at Sunday; Louves A and Louves B as two teams with their own activities | Verify live /horaires, /equipes/feminin, /equipes/louves-m12b after deploy; #401/#403 still owner-gated

- 2026-10-16 | chatgpt | fix/family-auth-fail-closed-20261016 → PR #411 | done; branch CI #38950318005, main CI #38950476979, production #38950582023 success | Fix malformed/oversize Family cookies, time-bound TAKATAK exchange, upgrade XSS-vulnerable TanStack Start/Core and align Router; built release 039111a8c723ffbfbf85f8a364f3132a2be0d447 verified via /healthz/noindex | Next: owner visual reviews #401/#403 and authorized provider gates #120/#127

- 2026-10-14 | chatgpt | fix/production-smoke-waf-403-20261014 → PR #410 | done; CI #38623287164 and production #38623392436 success | Preserve HTTP 403 WAF challenge body, distinguish WAF from genuine curl errors, add synthetic origin fallback test; compiled de96f2e65d403b398209f5ba5042ee0ca7a61903, /healthz and noindex confirmed | Continue owner-gated #401/#403 only after approval; independent security tasks remain eligible

- 2026-10-14 | chatgpt | fix/manual-production-release-guard-20261014 → PR #409 | done; CI #38622825907 and production #38622947479 success | Manual deploy default noindex, exact canonical origin, Passenger restart preflight, /recherche real robots policy; compiled 08fcd8042e1de55f978deb49914bab70cdfa89bf certified | Superseded by successful PR #410 production

- 2026-10-14 | chatgpt | fix/ahmv-indexing-release-gate-20261014 → PR pending | done; PR #408, main CI #38613657967 and production #38614134421 green | Default-deny indexing and explicit approval guard; five handoff docs, tests and AGENTS rule; compiled release c614dc9be786ce04710d2e9463c9c576f85369ce with homepage noindex verified | Continue independent queue; Louves #401/#400 and schedule #403 require visual owner review; Supabase access denied

- 2026-10-14 | chatgpt | fix/assistant-nudge-mobile-overlap-20261014 → PR #406 | done; CI #38609477969 and production #38609816080 green | Prevent opt-in Assistant nudge from covering mobile page content now that Assistant has a sixth bottom dock action | CI; merge and verify exact production release


- 2026-10-14 | chatgpt | fix/mobile-assistant-dock-rebased-20261014 → PR #405 | done; CI #38608226675 and production #38608519994 green | Port original Assistant/mobile-nav fix from blocked PR #391 onto current main without conflicts; desktop-only floating launcher, sixth mobile destination, focus return, keyboard and viewport guards | CI / merge / deployment proof; close superseded #391 after success

- 2026-10-14 | chatgpt | fix/mobile-menu-keyboard-dialog-20261014 → PR #404 | done; CI #38607569927 and production #38607964690 green | Mobile menu accessibility: move focus into modal portal, trap Tab, visible close button, return focus on Escape/close; static regression gate | PR CI / controlled merge, production SHA verification (Louves visual issue #400 remains independent)
- 2026-10-14 | chatgpt | design/louves-team-app-and-official-widgets → PR #401 | conflict reconciled / visual approval pending | Refreshed Louves visual-review DRAFT against main while preserving current mobile, gallery, and security gates; screenshots and independent owner signoff still required | Recheck CI and visually review FR/EN at 320/390/768/1440 before any merge or deploy

- 2026-10-14 | chatgpt | fix/mobile-assistant-dock-rebased-20261014 → PR pending | active | Port original Assistant/mobile-nav fix from blocked PR #391 onto current main without conflicts; desktop-only floating launcher, sixth mobile destination, focus return, keyboard and viewport guards | CI / merge / deployment proof; close superseded #391 after success
- 2026-10-11 | chatgpt | feat/schedule-first-team-carousel → PR #403 | CI #1252 PASS, actual React Chromium QA #8 PASS + mobile/desktop screenshots reviewed | Photo-first categories on /horaires; swipe/48px arrows/10 existing categories, M7 filtering, feminine M12B distinct from historical M12A, active-image preloading, no overflow at 320/390/768/1440; saved favorites and published weekly data preserved | owner visual review before merge; MochaHost production /healthz SHA not verified, global Assistant overlap belongs to PR #391
- 2026-10-11 | chatgpt | design/louves-team-app-and-official-widgets → PR #401 | CI and rendered Chromium QA green before reconcile; approval pending | Louves M12B visual rebuild with public schedules/scores and guarded TeamLinkt iframe disabled pending owner/provider approval | Do not merge solely on CI; obtain visual approval and approved widgets




- 2026-10-11 | chatgpt | fix/gallery-always-visible-exit → PR #402 | CI #1242 and real gallery Chromium QA #10 green; 390/1440 and full viewport placement verified | Added 48px always-visible Retour à l’album, larger X, Escape, phone safe-area; fixed QA selector accidentally clicking welcome panel; tested photo open/exit/reopen/Escape | safe corrective merge/release gate, live MochaHost verification separately, screenshot uploads require future user consent and secure backend

- 2026-10-11 | chatgpt | feat/louves-secure-share-page → PR #399 | CI #1221 green + real Chromium QA #21 green; visual reviewed | Bilingual public-only native sharing with clipboard/manual fallback and SSR hydration guard; tests at 320/390/768/1440, no overflow, no private data, no general site edits | final PR CI, controlled merge, production SHA verification; PR #391 still owns global mobile assistant

- 2026-10-10 | chatgpt | feat/louves-parent-ice-checklist → PR #398 | CI #1215 + real Chromium QA #16 green; review complete | Added bilingual on-device parent gear checklist, optional six-item progress/reset and persistence, stable reset placement on mobile, privacy tests, screenshots 320/390/768/1440 | safe merge after gates; verify MochaHost deployment and /healthz SHA; monitor global Assistant overlap PR #391

- 2026-10-10 | chatgpt | feat/louves-rendered-browser-qa → PR #397 | CI #1202 green + real browser QA #4 green; screenshots reviewed | Repaired nested main landmark; tested actual React M12B at 320/390/768/1440 with HTTP 200, crest, 0 horizontal overflow, 7 private modules, expected links and capture artifacts | visual overlap from global Assistant referred to existing PR #391; monitor production deployment and revisit screenshots after #391

- 2026-10-10 | chatgpt | feat/louves-mobile-visual-polish → PR #396 | CI #1196 green, offline visual inspection only | Simplified M12B mobile first fold, prioritised 2 working public actions, grouped 7 future/private tools in accessible accordion, reduced repetitive hero content; no main site changes | CI, real compiled browser viewport review, then controlled release

- 2026-10-10 | chatgpt | feat/louves-m12b-premium-microsite → PR #395 | CI #1192 green, awaiting mobile visual review | Dedicated bilingual M12B pilot microsite, authentic supplied crest, nine public/private module states, responsive premium reusable layout, separate M12A ID and security tests; existing homepage untouched | screenshot/mobile review, then approve controlled merge and deployment

- 2026-10-10 | chatgpt | feat/ahmv-gmail-pdf-intake-readonly → PR #394 | CI #1186 green, awaiting review | Read-only Gmail mailbox-verified PDF transport, sender/attachment quarantine, SHA-256 verification, synthetic tests and premium team visual guardrails | owner OAuth + sender approval required for live intake; then private worker and review queue

- 2026-10-10 | chatgpt | feat/ahmv-mail-schedule-provider-integration-plan → PR #393 | CI #1177 green / PR review | AHMV PDF revision planner, all 38 week-6 slots as unapproved review data, TeamLinkt public-widget guard, integrated CI tests and Gmail/TeamLinkt access handoff (no UI changes) | inspect CI, correct failures, get AHMV review and provider access before publication

Newest first, one line per piece of work. Rule: `AGENTS.md` › Work log rule.
Format: `YYYY-MM-DD | agent | branch → PR | status | what | next step`

- 2026-10-10 | chatgpt | feat/home-ice-experience-20261010 → PR #392 | PR #392 | Accueil glace + sélecteur multiéquipes, installation PWA, splash hockey, nouvelles regroupées, cartes d’arénas et pointages | attendre CI, revue mobile et fusion contrôlée

- 2026-10-08 | codex | feat/visual-sponsors-20261008 → PR #390 | PR #390 | Audit visuel/OCR, annonces agrandissables et expérience commanditaires | contrôles du build, fusion et déploiement
- 2026-10-08 | codex/dependency_review | feat/visual-sponsors-20261008 → PR #390 | done | Rotation, focus du zoom et cadrage vérifiés ; aucun blocage | CI et déploiement par agent principal
- 2026-10-08 | codex/integration_inventory | feat/visual-sponsors-20261008 → PR #390 | done | 16 écrans publics revus ; 4 défauts visuels repérés et corrigés | contrôle du build corrigé puis production
- 2026-10-08 | codex/public_audit | feat/visual-sponsors-20261008 → PR #390 | done | 54 visuels revus, OCR et 6 captures production ; 3 bandes parasites mesurées | contrôle après déploiement par agent principal
- 2026-10-08 | codex/seo_growth | feat/visual-sponsors-20261008 → PR #390 | done | Partenaires visuels et 13 cartes conservées ; contrôles 360/390/768/1440 réussis | CI et déploiement par agent principal
- 2026-10-08 | codex/marketing_extensions | feat/visual-sponsors-20261008 → PR #390 | done | Formulaire mobile regroupé ; validations FR/EN et téléchargement réussis | CI et déploiement par agent principal
- 2026-10-08 | codex marketing_extensions | feat/seo-marketing-20261008 → PR #389 | done | Adaptateurs LinkedIn et Pinterest sans données personnelles ; 8 tests réussis | intégration CI et déploiement par agent principal
- 2026-10-08 | codex/seo_growth | feat/seo-marketing-20261008 → PR #389 | done | Métadonnées sociales, données structurées locales et URL canoniques; 7 tests réussis | intégrer et vérifier les balises rendues avant déploiement
- 2026-10-08 | codex marketing_adapters | feat/seo-marketing-20261008 → PR #389 | done | GA4, Meta, TikTok, Google Ads et UET avec consentement granulaire ; 12 tests réussis | intégrer CI, vérifier l’interface et activer seulement après ajout des identifiants publics

- 2026-10-08 | codex | feat/seo-marketing-20261008 → PR #389 | done | SEO local, 7 adaptateurs marketing consentis, kit partenaire et TODO développeur ; release 3b8c6e6 déployée et vérifiée | identifiants et validations d’activation du propriétaire
- 2026-10-08 | claude (owner setup) | default branch | done | Added the work log rule, this log and the stop reminder | every agent follows AGENTS.md › Work log rule
