# FINITE adaptive route planner — v0.7.0 candidate
2026-12-12. Advisory coverage search for optional Method metadata; no replacement of v1 anchor gates.

A route is a sequence of unresolved narrative units with potential coverage of GM-unconfirmed functions, plus all unresolved legacy required anchors. Active commitments appear first. Confirmed functions are not demanded again; a resolved but unconfirmed function is not silently marked satisfied. If no remaining carrier exists, ask the GM to review actual evidence or use authored alternatives.

Search uses shortest authored profiles, subtracts time already spent on the active commitment, simulates only time and encounter completion, and uses existing admission gates (including full reserved finale/closure allocations and reserve for optional content). Future exact outcome prerequisites never unlock from projected completion. State predicates require observed state; no future disclosures, trust or assets assumed. Coverage means opportunity, not fulfillment. No live state changes from planning. Selecting the first proposed unit/profile does not start or resolve it.

Uniform-cost search: at most 20 unresolved encounters, 512 expanded states, queue cap 2048. Shortest means shortest modeled estimated route using the shortest profiles, not a proof of real-world completion. Limited means search incomplete. Over-budget means a modeled complete route exceeds remaining time; uncovered means no complete route found under current modeled conditions, not that a story cannot finish. Existing engine permits GM-led closure irrespective of advisory coverage. No automatically skipped or replaced anchors, no emergency auto-resolution. Reassess after actual choices.

## Optional state predicates
method.units[].conditions: up to 10 objects {type:"fact",id} or {type:"variable",id,value}. Only optional elastic units; all conditions must hold. Fact requires explicit disclosure. Variable requires a mapped outcome or initial value; unmapped results fail. Self-dependent variables and finale-only sources rejected. Complex state cycles and reachability not proved. The pilot keeps open exploration and has no new state gates. Existing outcome-based opportunities unchanged. Architect advanced JSON can edit. No migration or schema version bump.

## Verification
Run node tests/route-planner.test.cjs. Human validation remains pending.