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
