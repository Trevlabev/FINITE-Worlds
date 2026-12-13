# FINITE Worlds
One-shots that actually take one shot. A GreenKappa Labs development prototype, v0.1.0 (2026-12-12).

## Scope
- The Method: proposed fixed-duration, elastic-content adventure design.
- The Worlds: original scenario scaffold, The City That Dies at Midnight.
- The Director: human-GM companion with countdown, authored encounter profiles, pacing gates, consequence flags, outcome recording, notes, local session persistence, and JSON export.

This is not a validated one-shot methodology, complete D&D module, autonomous AI GM, or virtual tabletop. The GM adjudicates mechanics and outcomes. Completion depends on table behavior and agreed time-bounded procedures.

## Deployment
Static, dependency-free site at index.html. In repository Settings > Pages, select Deploy from a branch, main, /(root), then Save. Expected project URL: https://trevlabev.github.io/FINITE-Worlds/ . Verify Pages deployment status and the actual URL before claiming release. No custom domain or paid service required. Open index.html locally for a manual preview; browser storage behavior may differ for file URLs.

## TableArc provenance
Public stylesheet from Trevlabev/TableArc-Site, style.css, blob e77bfbc5615ae3d8b929422a0fd234c94c088082, reused inline with FINITE-specific overrides. Related project linked in footer. Private Trevlabev/TableArc engine inspected at directory level only; no private source, game data, secrets, or engine assets published. No TableArc runtime integration yet. Review asset licensing before future reuse and public distribution.

## Verification
Initial site commit d61feaeb008eeaa6e79dca5a8676eb322d960ab4. Source read back (index.html blob d903f61113a983f0359c28144830e7a7048ffb57); JavaScript parsed successfully. Seven pure-function assertions tested budgets, remaining time and encounter admission. Thirteen simulated-DOM assertions exercised initial state, countdown, pause, exploration transition, encounter selection, compression, outcome, cutoff, finale, ending, notes, completion and reset. These are development checks, not browser end-to-end tests; actual browser layout, reload persistence, export download, accessibility, deployment and independent table playtests remain unverified.

## Next
Extract scenario data, core scheduling and presentation into separate modules once the prototype is reviewed. Design a stable adventure schema, test diverse tables, and consider adapters for TableArc's rules and encounter services after source and licensing review. Keep the Director usable without AI or a backend. Use main as canonical integration branch and short-lived feature branches for subsequent changes.

## Rollback
Use GitHub to revert the change that caused a regression, preserving history, and verify Pages publishes the reverted revision. To disable the site, change Pages settings. No prior website existed at initial implementation.

## Director v0.2.0 candidate

Open `director.html` from the project site. The landing page no longer runs a duplicate Director implementation. The workspace offers a beat > scene > encounter index, five live time displays, opening/finale/closure gates, authored resolution suggestions, explicit GM-confirmed outcomes, consequence log, notes, local persistence, native FINITE JSON v1 import (staged preview) and story/session export. Beat and scene clocks measure cumulative active encounter play time; the session clock also includes planning time while running. Pause stops all clocks. Previous v0.1 browser data is retained and exportable, not silently migrated.

### Import contract
Download the sample package from the workspace for an editable template. Native schema requires metadata (type=finite.adventure, version=1, id, title, author, premise, duration, reserve), ordered beats (opening, zero or more elastic, finale, closure), scenes and encounters. IDs must be globally unique across beats, scenes and encounters. Each nested budget must fit its parent; total beat budgets plus reserve cannot exceed duration. Required encounters are reserved for anchors. Each encounter needs a bounded-resolution procedure and explicit suggested outcomes. The GM decides actual results. Native import is limited to 2 MB and is staged before replacement.

TableArc authored adventure package v1 (SRD 5.1) can be converted to a downloadable review-only draft for 2–20 scenes. The adapter uses explicit scene order when valid and maps scene packets into reference fields. First/last scenes are proposed anchors; a closure and four-hour budget are proposed. Review all assumptions and edit source.conversion from draft to reviewed before native import. No automatic migration of separate encounters, actors, maps, fictional clocks, state triggers or route logic. No PDF/Word prose parsing yet.

### Source and provenance
Adapted UI/data patterns after inspecting private TableArc files: src/components/FoundrySceneIndex.jsx (443d0b716431b67787dfc95efb36e4e0f5956443), ScenePacketCard.jsx (c4bc93b7ff09670c3fd4ff9fb772851e4d6f295b), AdventureImportPreviewPanel.jsx (e30a073e9ce310ef2c5720df3efd4268d4d00329), src/adventure/authoredAdventurePackage.js (6d3bfbe4c9bd54d03d6a9b85a136bc5fd1313a19), playableAdventureModuleContract.js (0fc4d49da771f1206582c33a846fa0bab4ac2ac3), and src/styles/tablearc-design-system.css (dc21639aee98f2ff52ac75931fcdf07f9c1a7886). New vanilla JS/CSS implementation, not a copy of private engine source or binary assets. Landing retains previously reused public CSS. TableArc conversion is a partial content adapter, not runtime interoperability.

### Verification
13 initial core assertions, a synthetic TableArc conversion check, 15 simulated-DOM flow checks (including import rejection and staging, pause, cutoff guidance, consequences, closure, reload and reset), and JavaScript syntax check passed. Actual browser rendering, mobile, downloads, accessibility and live Pages verification remain untested. The prototype scenario is system-neutral and not independently playtested. Forced resolution is advisory; no automatic story outcome or absolute runtime guarantee.

## Director + Architect v0.3.0 development candidate (2026-12-12)

### Changes
- Landing page now links to both workspaces and two original library scaffolds: The City That Dies at Midnight (240 minutes, 7 encounters) and The Last Train to Nowhere (120 minutes, 5 encounters). Deep links ask before replacing a populated session; use the Director library selector to reload updated built-in content.
- Shared `finite-core.js` owns structural validation, time budgets, profile selection, admission, next-encounter recommendation and playtest statistics. Built-in content lives in `adventures/`.
- Director displays a planned beat timeline with elapsed-time cursor, individual budgets, brief/standard/expanded profiles where authored, and suggestions for shorter eligible profiles. Active encounters cannot expand to a longer profile; shortening does not reset elapsed time. The GM still determines outcomes. Optional encounters must fit remaining elastic, scene and beat budgets. Anchor encounters remain available when overdue.
- Architect provides a separate local working copy: metadata, selected beat/scene/encounter fields, resolution profiles, outcomes, optional scene addition/removal, full JSON editing, native and TableArc draft import, conversion review and validated JSON export. It does not silently replace a Director session. Apply edits before navigating or exporting. New drafts start from the sample template, not an empty story.
- Playtest summary and JSON report show resolved counts, timing, overruns and recorded pacing interventions. Results are observations, not proof that the format works in all circumstances.

### Validation and known limitations
- 22 combined assertions passed using JavaScript execution and simulated DOM interaction: both story contracts, gates, profile selection and overrun advice, invalid profile and reserved ID rejection, deep link, timeline, clock, completion, Architect edits, malformed JSON rejection, and landing links. A further focused assertion verifies the shorter-profile recommendation at the cutoff. Earlier v0.2 tests remain historical; actual browser rendering, touch responsiveness, file downloads, accessibility and production Pages delivery still need verification.
- Existing v0.2 local sessions remain separate from Architect drafts; older adventure content may not contain new profiles. Export before replacing any session. The v0.1 export remains available.
- Timing profiles and story scaffolds are unvalidated at real tables. There is no full D&D mechanical module, automatic adjudication, executable TableArc map/rules engine, or universal runtime guarantee.
- No private TableArc code/assets or external service credentials were copied in this revision. The public site's earlier TableArc CSS reuse remains documented above.
- Canonical integration branch remains main; v0.3 work is on feat/director-workspace in draft PR #1 pending browser validation. Expected Pages URL could not be verified. Do not claim deployment until a successful Pages build and representative live interaction are observed.

## v0.4.0 identity integration
Original FINITE logo PNGs, v0.2 transformation MP4s and poster imported from Drive (see assets/identity/provenance.json). Public landing now uses ivory/navy/gold editorial design and user-initiated video playback. Director retains dark workspace and adds a simplified SVG hourglass driven by the session timer; Architect uses a light editorial palette. No gameplay logic or story contract changed. Browser and Pages verification still pending. To roll back, revert the identity integration commit; prior session storage keys unchanged.

## Opening animation
The public landing page uses the original 12.5-second TableArc-to-FINITE v0.2 widescreen reveal as a skippable opening. Muted autoplay with optional sound, reduced-motion and data-saver bypass, replay on refresh, no replay on back/forward or direct anchor entry. Playback failure releases the overlay. Director and Architect remain uninterrupted. Committed directly to main.

Opening correction: every normal landing page entry or reload plays the original reveal, with a branded fallback while video loads. Duplicate in-content video section removed; Architect and Director unchanged.


## Public landing refresh — 2026-12-12
The public landing presents FINITE as a development preview, separates methodology, scenario scaffolds, and experimental workspaces, and states the validation gaps explicitly. Existing Architect, Director, story links and local storage contracts are unchanged. The opening uses the corrected standalone FINITE v0.2 square MP4 at 2.5x speed (nominal 5 seconds), silent, with a 6-second absolute deadline and 1.8-second startup deadline. Normal direct visits/reloads still play the intro; reduced-motion, data-saver, slow-network, back/forward and anchor-entry bypasses remain. The full reveal is available via an explicit link. No full theme WAV or private source archive is published. Revert the public landing commit to restore the previous experience. Browser/live Pages validation remains required.

## v0.5.0 application shell
Worlds (app.html) provides library import, preparation and session launch; Architect saves reviewed stories into the library; Director records setup, archives replaced/completed sessions, exposes a progression map, a manual six-segment fictional clock and a separate player display; Retrospective reviews and exports local snapshots. Player display publishes only explicit scene title/location/read-aloud text. Local storage only. The progression map is a hierarchy, not a dependency graph. No actual media assets, TableArc mechanics or full graph editor added. Existing session keys retained. Revert the integration commit for rollback.

### v0.5 narrative eligibility extension
Optional elastic encounters may define requires: [{encounter: ID, outcome: optional exact outcome label}]. Validation rejects unknown references, mismatched labels, cycles and prerequisites on required anchors. Director admits only satisfied encounters, shows live eligibility, and surfaces established effects in the finale. Architect supports editing prerequisites. This is a limited dependency model, not a general graph editor; built-in stories retain their existing open exploration routes. No autonomous adjudication.

## v0.6 production workspace
Optional scene.production fields: art/map/audio (same-site assets paths), npcs [{name,role,motivation,secret}], handouts [{title,text}]. Architect edits these fields; Director displays private NPC references and explicitly publishes scene text, map, art or handouts to the same-browser player screen. Local PNG/JPEG/WebP (15 MB) and audio (40 MB) uploads use IndexedDB; exported JSON retains references, not file bytes. Detached files remain for archives; no media garbage collection yet. Two original schematic maps and starter reference content added. Party HP, conditions, initiative, round and dice tray are manual system-neutral tools, not TableArc engine integration. Audio cue loading is explicit, playback via browser controls. Existing v1 packages remain compatible. New assets and scenes are prototype content, not playtested. No external network media or AI service. Rollback by reverting this commit.

### v0.6 verification and persistence correction
Run `node tests/production.test.cjs` for the maintained pure/model checks. The same test body passed 16 checks in JavaScript execution; 15 additional simulated-DOM flow checks passed in the development session. Prepared-only sessions and sessions with production-only changes are now archived before replacement. Existing saved copies of built-in adventures do not silently gain revised authored content; launch a new library copy to use the new scene packets. Browser IndexedDB, actual audio playback, second-window synchronization and production Pages delivery remain unverified.

## v0.6.2 — TableArc-informed interface
Shared FINITE workspace tokens, light editorial reading surface, navy story rail, gold active markers, original line icons, compact live situation strip, and a two-column scene/outcome workspace on wide screens. Responsive mobile retains one-column focus views. Theme adapted from TableArc master 678b77f46cf85191366302b8858e11a7d6c29756, especially tablearc-design-system.css and tablearc-experience.css, CurrentScenePanel, RightRailPanel and ScenePacketCard. Original HTML/CSS/JS implementation; no TableArc engine or private source shipped. No changes to adventure contracts, storage, timers, or adjudication. Player display retains cinematic dark theme. Revert commit for rollback.

## v0.6.3 — Method research pilot
[Working method](docs/FINITE-METHOD-v0.1.md) and [pilot worksheet](docs/FINITE-001-PLAYTEST.md). Optional narrative-unit metadata, manual readiness, earned culmination opportunities and lower-bound estimate. Last Train: five optional investigation units; original anchor IDs/outcomes retained. New sessions use updated library copy. Existing saves unchanged. Legacy anchor gates remain; no general graph solver or certification. Run `node tests/method.test.cjs`.

## v0.6.4 — Narrative state and information delivery
[State authoring standard](docs/FINITE-STATE-AUTHORING-v0.1.md). Optional structured state projection, explicit information confirmations, and append-only protected GM record. Last Train has six outcome-derived variables and three essential facts with three authored sources each. Finale fallback does not grant unearned resources. Custom outcomes retain their actual record and are marked unmapped. Archived state is visible in Retrospective. No generalized mutation/route solver or human validation. Run `node tests/narrative-state.test.cjs`. Existing local adventure copies unchanged.

## v0.7.0 — Adaptive narrative route planner
[Planner contract](docs/FINITE-ROUTE-PLANNER-v0.7.md). Bounded shortest-profile coverage search, selectable function lanes, active commitments, observed fact/enum prerequisites on optional units, no assumed future outcomes. Legacy anchor gates remain enforced; coverage advisory. Run `node tests/route-planner.test.cjs`. No human validation.

## v0.7.1 — Unified resolution console
[Console contract](docs/FINITE-RESOLUTION-CONSOLE-v0.7.1.md). Explicit table stage, contextual next action, estimated flexibility, essential information and protected-element reminders. Shorter profiles require explicit review and Apply. Existing controls remain available. No automatic adjudication. Run `node tests/resolution-console.test.cjs`.

## v0.7.2 — FINITE-001 complete research manuscript
[Read/print](last-train-manuscript.html) · [Authoring notes](docs/FINITE-001-MANUSCRIPT.md). Eight expanded units, five dramatic roles, player handouts, GM worksheet and separate feedback forms. No certification. Generate with `node scripts/build-last-train-manuscript.cjs`.

## v0.7.3 — Research lab
[Research protocol](docs/FINITE-RESEARCH-PROTOCOL-v0.7.3.md). Manual and archive-seeded anonymous pilot records, individual questionnaires, explicit closure and wall time, descriptive cohort and timing summaries, validated JSON import/export. No human evidence bundled. Print heading correction. Run `node tests/research.test.cjs`.

## v0.8.0 — Visual Narrative Unit authoring
[Architect contract](docs/FINITE-ARCHITECT-v0.8.md). Function lanes, editable method units, fact sources, state, culmination and observed prerequisites. Existing package schema, explicit draft initialization, validated apply, protected reference deletion and unchanged multiline media preservation. Run `node tests/architect-method.test.cjs`.

## v0.8.1 — Structured content authoring
Individual editable approach, outcome, dependency, NPC and handout cards. Multiline and delimiter characters retained. Unchanged fields/profile labels retained; no empty production packet added. Apply validates references atomically. Unsaved navigation warning. Run `node tests/architect-content.test.cjs`. No new registry or asset packaging yet.

## v0.8.2 — Adventure construction
Clean standard-duration skeletons, budget-aware development structure creation, duplication, reordering, movement, removal and single structural undo. [Contract](docs/FINITE-ARCHITECT-STRUCTURE-v0.8.2.md). Run `node tests/architect-structure.test.cjs`.

## v0.8.3 — Interactive narrative graph
[Graph contract](docs/FINITE-ARCHITECT-GRAPH-v0.8.3.md). Draggable local nodes, explicit dependency arrows, zoom and fit, validated connection editing and structural undo. Run `node tests/architect-graph.test.cjs`.
