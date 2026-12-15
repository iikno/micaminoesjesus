# Graph Report - micaminoesjesus  (2026-12-15)

## Corpus Check
- 177 files · ~1,084,550 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .css 4, .example 1)

## Summary
- 1406 nodes · 3302 edges · 76 communities (59 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 42 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `42c3261b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- retreats.js
- hourly.js
- PanelApp.jsx
- build-equipo.mjs
- CONSTITUCIÓN DE ARQUITECTURA — MI CAMINO ES JESÚS (MCJ)
- environment
- useData
- build-pptx.cjs
- admin.js
- environment
- ui.jsx
- .oxlintrc.json
- env
- regpublic.js
- Despliegue en Dokploy (producción)
- React + Vite
- regrules.js
- Inscripciones.jsx
- CLAUDE.md
- .claude/CLAUDE.md
- buildFichaTecnica
- react
- Media.jsx
- schemas.js
- Plan técnico v3: backend, panel y gestión de contenido (MCJ)
- scripts
- Translation.jsx
- dependencies
- Content.jsx
- qr.py
- get
- build-arzobispado.mjs
- build.py
- Home.jsx
- regadmin.js
- regsvc.js
- What You Must Do When Invoked
- q
- package.json
- Contacto.jsx
- lib/translate.js
- 001_init.sql
- App.jsx
- Peregrinos.jsx
- useLang
- Tarjetas de presentación MCJ — guía rápida
- react-router-dom
- routes/seo.js
- routes/auth.js
- gen-panel-icons.js
- routes/media.js
- graphify reference: extra exports and benchmark
- post
- graphify reference: query, path, explain
- app.js
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- rows.js
- graphify reference: incremental update and cluster-only
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- sw.js
- 004_translation.sql
- extraction-spec.md
- 003_media.sql
- 005_registrations.sql
- 006_contact.sql
- ref_node_assert
- index.jsx
- devDependencies
- vite

## God Nodes (most connected - your core abstractions)
1. `useLang()` - 67 edges
2. `q()` - 45 edges
3. `get()` - 39 edges
4. `adminRoutes()` - 38 edges
5. `environment` - 36 edges
6. `errText()` - 34 edges
7. `post()` - 31 edges
8. `react-router-dom` - 30 edges
9. `useLoad()` - 30 edges
10. `react` - 29 edges

## Surprising Connections (you probably didn't know these)
- `headTags()` --calls--> `pageTitle()`  [EXTRACTED]
  server/lib/seo.js → src/i18n/meta.js
- `buildApp()` --indirect_call--> `adminRoutes()`  [INFERRED]
  server/app.js → server/routes/admin.js
- `buildApp()` --indirect_call--> `publicRoutes()`  [INFERRED]
  server/app.js → server/routes/public.js
- `buildApp()` --indirect_call--> `regPublicRoutes()`  [INFERRED]
  server/app.js → server/routes/regpublic.js
- `buildApp()` --indirect_call--> `seoRoutes()`  [INFERRED]
  server/app.js → server/routes/seo.js

## Import Cycles
- None detected.

## Communities (76 total, 12 thin omitted)

### Community 0 - "retreats.js"
Cohesion: 0.03
Nodes (70): src_assets_images_adoracion_camino_belen, src_assets_images_adoracion_cenaculo, src_assets_images_jaim_alabastroroto, src_assets_images_jaim_belenretiro, src_assets_images_jaim_jesucristonuestraesperanza, src_assets_images_mesharet_betsalel, src_assets_images_mesharet_catequistas, src_assets_images_mesharet_hospitalidad (+62 more)

### Community 1 - "hourly.js"
Cohesion: 0.14
Nodes (19): ref_node_url, runHourly(), ALL, approverRoles, can(), PERMS, R, REVIEWER (+11 more)

### Community 2 - "PanelApp.jsx"
Cohesion: 0.15
Nodes (22): nav(), ContentForm(), Mas(), MediaPage(), PickerDialog(), activeTo(), mainNav(), moreNav() (+14 more)

### Community 3 - "build-equipo.mjs"
Cohesion: 0.13
Nodes (22): byDerej, calRows, css, derejSlide(), DJ, esc(), foot(), here (+14 more)

### Community 4 - "CONSTITUCIÓN DE ARQUITECTURA — MI CAMINO ES JESÚS (MCJ)"
Cohesion: 0.11
Nodes (18): 0. PROPÓSITO DE ESTE DOCUMENTO, 10. RESUMEN DE PENDIENTES (BACKLOG GENERAL), 1.1 Naturaleza de cada Dérej, 1.2 Sistema de códigos internos, 1.3 Categorías de formato (tipo de contenido), 1.4 Etiquetas de Tiempo Litúrgico, 1.5 Presencia sacerdotal obligatoria, 1. LA ARQUITECTURA GENERAL: LOS SEIS DÉREJ (דֶּרֶךְ - "CAMINOS") (+10 more)

### Community 5 - "environment"
Cohesion: 0.04
Nodes (45): build, environment, expose, restart, volumes, ADMIN_NAME, ADMIN_PASS, ADMIN_USER (+37 more)

### Community 6 - "useData"
Cohesion: 0.16
Nodes (19): Nosotros, src_assets_fotos_web_nosotros_comunidad, src_assets_fotos_web_nosotros_escalinata, Async(), cache, load(), useData(), adaptRetreat() (+11 more)

### Community 7 - "build-pptx.cjs"
Cohesion: 0.12
Nodes (13): ASSETS, fs, HEX, JSZip, OUT, path, PLAN, PptxGenJS (+5 more)

### Community 8 - "admin.js"
Cohesion: 0.27
Nodes (20): audit(), labelOf(), notifyDecision(), srcHash(), autoTranslate(), getTranslation(), month(), putTranslation() (+12 more)

### Community 9 - "environment"
Cohesion: 0.05
Nodes (37): build, depends_on, environment, ports, profiles, command, condition, environment (+29 more)

### Community 10 - "ui.jsx"
Cohesion: 0.08
Nodes (35): ACTIONS, Dashboard(), day(), ORDER, photoUrl(), Ctx, pendingCount(), PendingGroups() (+27 more)

### Community 11 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 12 - "env"
Cohesion: 0.09
Nodes (21): runs-on, steps, DB_HOST, DB_NAME, DB_PASS, DB_USER, MAIL_DISABLED, SESSION_SECRET (+13 more)

### Community 13 - "regpublic.js"
Cohesion: 0.18
Nodes (15): arcoDue(), contactSchema, SUBJECTS, sendMail(), trySend(), approvers(), notifyReminders(), notifySubmitted() (+7 more)

### Community 14 - "Despliegue en Dokploy (producción)"
Cohesion: 0.14
Nodes (13): 1. Preparación, 2. Base de datos MySQL (AWS RDS, externa), 3. Aplicación, 3b. Inscripciones, contacto y reCAPTCHA (F4), 3c. Panel como app y avisos (push), 4. Tarea programada (recordatorios, publicación programada, inscripciones, retención y limpieza), 5. Primer despliegue (checklist), 6. DNS (+5 more)

### Community 15 - "React + Vite"
Cohesion: 0.50
Nodes (3): Expanding the Oxlint configuration, React Compiler, React + Vite

### Community 16 - "regrules.js"
Cohesion: 0.05
Nodes (37): approverRolesOf(), deliver(), DIGEST_HOUR, digestDue(), digestMsg(), endpointOk(), HOSTS, inboxRoles() (+29 more)

### Community 17 - "Inscripciones.jsx"
Cohesion: 0.13
Nodes (23): Due(), PILL, ST, SUBJECT, today(), ACTIONS, Cupo(), EventCard() (+15 more)

### Community 21 - "react"
Cohesion: 0.17
Nodes (20): react, Avisos(), detectEnv(), Instalar(), InstallCard(), IosGuide(), read(), b64ToBytes() (+12 more)

### Community 22 - "Media.jsx"
Cohesion: 0.13
Nodes (33): ACTIONS, ENTITY_NAME, InviteForm(), Users(), userState(), api(), ApiError, del() (+25 more)

### Community 23 - "schemas.js"
Cohesion: 0.05
Nodes (45): ref_node_module, buildSql(), cols(), esc(), fixIds(), insertIfMissing(), OUT, PUB (+37 more)

### Community 24 - "Plan técnico v3: backend, panel y gestión de contenido (MCJ)"
Cohesion: 0.10
Nodes (20): 0. Estado actual, 10. Retención de datos (aceptada), 11. Despliegue: Docker + Dokploy, 12. Aviso de privacidad (LFPDPPP) y bloqueadores de lanzamiento, 13. `.env.example` (nombres; en producción van en el panel de Dokploy), 14. Migración de datos (seed), 15. Fases y estimación (developer a medio tiempo), 16. Preguntas abiertas (+12 more)

### Community 25 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, create-admin, db:down, db:up, dev, dev:api, job:hourly (+7 more)

### Community 26 - "Translation.jsx"
Cohesion: 0.15
Nodes (19): bodyErrors(), bodyToForm(), clean(), cleanList(), drop(), formToBody(), ICONS, list() (+11 more)

### Community 27 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, argon2, fastify, @fastify/cookie, @fastify/helmet, @fastify/multipart, @fastify/rate-limit, @fastify/static (+8 more)

### Community 28 - "Content.jsx"
Cohesion: 0.12
Nodes (31): ctx, CONTENT, Final(), FormBody(), go(), next(), patchWithVersion(), persist() (+23 more)

### Community 29 - "qr.py"
Cohesion: 0.35
Nodes (11): esc(), main(), make(), path_d(), QR vCard para las tarjetas de Mi Camino es Jesús (SVG vectorial, un solo…, Escapa los caracteres especiales de vCard: \\ ; ,, Camino único (corridas horizontales de módulos oscuros) con la esquina superior…, selftest() (+3 more)

### Community 30 - "get"
Cohesion: 0.16
Nodes (24): Audit(), get(), Bandeja(), ContentList(), Facts(), FormScreen(), History(), nuevo() (+16 more)

### Community 31 - "build-arzobispado.mjs"
Cohesion: 0.20
Nodes (8): FONT_FILES, FORMATS, here, localFonts, src, tmp, ref_node_child_process, root

### Community 32 - "build.py"
Cohesion: 0.07
Nodes (61): A(), B(), back_a(), back_c2(), C(), capy(), centerline(), check() (+53 more)

### Community 33 - "Home.jsx"
Cohesion: 0.08
Nodes (32): Calendario, Proyectos, src_assets_fotos_web_hero_patio, src_assets_fotos_web_hero_velas, src_assets_fotos_web_tira_adoracion, src_assets_fotos_web_tira_cruz, src_assets_fotos_web_tira_mesa, src_assets_fotos_web_tira_predicador (+24 more)

### Community 34 - "regadmin.js"
Cohesion: 0.23
Nodes (12): ref_node_crypto, decrypt(), encrypt(), parseKey(), cell(), toCsv(), forbidden(), kindOf (+4 more)

### Community 35 - "regsvc.js"
Cohesion: 0.15
Nodes (29): GOOGLE_VERIFY, verifyCaptcha(), justFilled(), acceptOffer(), act(), availability(), bad(), cancel() (+21 more)

### Community 36 - "What You Must Do When Invoked"
Cohesion: 0.07
Nodes (26): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+18 more)

### Community 37 - "q"
Cohesion: 0.24
Nodes (15): q(), hashEndpoint(), idsOf(), pushDecision(), pushFull(), pushSubmitted(), pushToUsers(), runDailyDigest() (+7 more)

### Community 38 - "package.json"
Cohesion: 0.11
Nodes (18): name, private, type, version, argon2, fastify, @fastify/cookie, @fastify/helmet (+10 more)

### Community 39 - "Contacto.jsx"
Cohesion: 0.21
Nodes (15): Contacto, Inscripcion, EMPTY, Field(), RegistrationForm(), submit(), captchaToken(), issueMap() (+7 more)

### Community 40 - "lib/translate.js"
Cohesion: 0.18
Nodes (15): batches(), buildSystemPrompt(), claudeBatch(), draftOnSubmit(), escapeRe(), hasTerm(), keepWarnings(), leaves() (+7 more)

### Community 41 - "001_init.sql"
Cohesion: 0.16
Nodes (15): audit_log, derej, pilgrimages, retreat_sessions, retreats, reviews, seasons, sessions (+7 more)

### Community 42 - "App.jsx"
Cohesion: 0.14
Nodes (13): App(), AvisoPrivacidad, Home, onPanelHost, PanelApp, PeregrinacionDetalle, ProyectoDetalle, SesionDetalle (+5 more)

### Community 43 - "Peregrinos.jsx"
Cohesion: 0.31
Nodes (5): Peregrinos, PerPillars(), Polaroid(), PER_PHOTOS, Peregrinos()

### Community 44 - "useLang"
Cohesion: 0.19
Nodes (15): useLang(), CardFoot(), CARDS, Catalog(), ChipList(), DEREJ_ORDER, groupByCorte(), groupByTipo() (+7 more)

### Community 45 - "Tarjetas de presentación MCJ — guía rápida"
Cohesion: 0.22
Nodes (8): Canva, Fuentes (instalarlas antes de abrir nada), Hacer el QR de una persona, Illustrator, Medidas e impresión, Nombres largos, Regenerar todo desde cero, Tarjetas de presentación MCJ — guía rápida

### Community 46 - "react-router-dom"
Cohesion: 0.19
Nodes (12): react-router-dom, Footer(), LINKS, Header(), LangSwitch(), NAME, OTROS_HINT, SubLink() (+4 more)

### Community 47 - "routes/seo.js"
Cohesion: 0.08
Nodes (42): ref_node_test, ref_node_vm, buildCalendar(), formatRange(), FREE, MES, parts(), TO (+34 more)

### Community 48 - "routes/auth.js"
Cohesion: 0.17
Nodes (24): buildApp(), one(), authenticate(), COOKIE, cookieOptions(), createSession(), csrf(), destroySession() (+16 more)

### Community 49 - "gen-panel-icons.js"
Cohesion: 0.18
Nodes (12): sharp, icon(), logoAt(), OUT, reach(), SVG, w, ImageError (+4 more)

### Community 50 - "routes/media.js"
Cohesion: 0.36
Nodes (7): IMAGE_FIELDS, MEDIA_REF, dirs(), mediaRoutes(), referencedIds(), REFS, where()

### Community 51 - "graphify reference: extra exports and benchmark"
Cohesion: 0.22
Nodes (8): graphify reference: extra exports and benchmark, Step 6b - Wiki (only if --wiki flag), Step 7 - Neo4j export (only if --neo4j or --neo4j-push flag), Step 7a - FalkorDB export (only if --falkordb or --falkordb-push flag), Step 7b - SVG export (only if --svg flag), Step 7c - GraphML export (only if --graphml flag), Step 7d - MCP server (only if --mcp flag), Step 8 - Token reduction benchmark (only if total_words > 5000)

### Community 52 - "post"
Cohesion: 0.16
Nodes (16): src_assets_logos_logotipo, post(), ChangePassword(), Forgot(), Invite(), Login(), Reset(), SetPassword() (+8 more)

### Community 53 - "graphify reference: query, path, explain"
Cohesion: 0.33
Nodes (5): For /graphify explain, For /graphify path, graphify reference: query, path, explain, Step 0 — Constrained query expansion (REQUIRED before traversal), Step 1 — Traversal

### Community 54 - "app.js"
Cohesion: 0.13
Nodes (21): ref_node_fs, ref_node_path, ref_node_util, zod, { values }, bool, config, opt (+13 more)

### Community 55 - "graphify reference: add a URL and watch a folder"
Cohesion: 0.50
Nodes (3): For /graphify add, For --watch, graphify reference: add a URL and watch a folder

### Community 56 - "graphify reference: commit hook and native CLAUDE.md integration"
Cohesion: 0.50
Nodes (3): For git commit hook, For native CLAUDE.md integration, graphify reference: commit hook and native CLAUDE.md integration

### Community 57 - "rows.js"
Cohesion: 0.15
Nodes (13): CAL_DATES, json(), seedRows(), src_assets_images_equipo_angelica, src_assets_images_equipo_cristopher, src_assets_images_equipo_jehosua, src_assets_images_equipo_maribel, src_assets_images_equipo_silvia (+5 more)

### Community 58 - "graphify reference: incremental update and cluster-only"
Cohesion: 0.50
Nodes (3): For --cluster-only, For --update (incremental re-extraction), graphify reference: incremental update and cluster-only

### Community 61 - "sw.js"
Cohesion: 0.50
Nodes (3): clean, isPanelPath(), safeUrl()

### Community 71 - "index.jsx"
Cohesion: 0.19
Nodes (14): PilgrimNext(), Failed(), DICT, langOf(), strip(), useMeta(), PAGE_META, pageTitle() (+6 more)

### Community 72 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, oxlint, @types/react, @types/react-dom, vite, @vitejs/plugin-react

## Knowledge Gaps
- **433 isolated node(s):** `$schema`, `plugins`, `react/rules-of-hooks`, `react/only-export-components`, `name` (+428 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 613 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-router-dom` connect `react-router-dom` to `Home.jsx`, `PanelApp.jsx`, `package.json`, `Contacto.jsx`, `index.jsx`, `useData`, `App.jsx`, `ui.jsx`, `useLang`, `Inscripciones.jsx`, `post`, `Content.jsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `PanelApp.jsx`, `package.json`, `index.jsx`, `Contacto.jsx`, `useData`, `App.jsx`, `ui.jsx`, `react-router-dom`, `Inscripciones.jsx`, `post`, `Media.jsx`, `Translation.jsx`, `Content.jsx`, `get`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Why does `zod` connect `app.js` to `regadmin.js`, `q`, `package.json`, `admin.js`, `regpublic.js`, `regrules.js`, `schemas.js`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `adminRoutes()` (e.g. with `buildApp()` and `authenticate()`) actually correct?**
  _`adminRoutes()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `plugins`, `react/rules-of-hooks` to the rest of the system?**
  _433 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `retreats.js` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Should `hourly.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14 - nodes in this community are weakly interconnected._