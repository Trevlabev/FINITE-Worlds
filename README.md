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
