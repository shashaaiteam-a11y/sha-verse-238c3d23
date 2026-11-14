# SHA-VERSE Safe Module Isolation

## Goal
Reduce unintended cross-module regressions while preserving existing app behavior, shared social features, Android integrations, and the current backend. Do not rebuild the app or split its database.

## Approach
Work audit-first and incrementally. Because many real implementations are outside `src/modules/` and modules intentionally share data, do not move or rewrite broad areas based on folder names alone. Each implementation step must be separately scoped and reviewed; stop if impact cannot be contained safely.

## Phases
1. **Baseline and ownership map (read-only):** Map each feature's actual pages, hooks, components, services, tables, shared providers, and cross-module consumers. Identify test/build and user-flow baselines for affected areas. Resolve ambiguous ownership before edits.
2. **Define boundaries (small source change):** Document module ownership and the allowed shared contracts. Add no new abstraction unless it protects a confirmed cross-module seam. Keep existing public import paths working during transition.
3. **Pilot one contained flow:** Choose the lowest-risk flow from the completed map. Introduce a narrow typed interface around that flow without changing its behavior, permissions, database schema, or UI. Add regression coverage for the pilot and each identified consumer.
4. **Migrate incrementally:** Repeat one module/flow at a time only after the preceding step passes. Map every shared-file consumer before edits. Preserve shared behavior through explicit contracts; do not duplicate services or split shared tables.
5. **Lifecycle and account-boundary checks:** Separately test module hide/show, realtime/timer cleanup, navigation, sign-in/sign-out cache transitions, and shared global providers. Fix only reproduced problems, in isolated changes.
6. **Verification and closeout:** Run the project's required TypeScript check and production build, relevant tests, and affected-module interaction checks after each approved change. Report what was verified and any remaining untested device/live-backend behavior.

## Safety limits
- No mass file moves, scratch rebuild, database/RLS/auth changes, dependency updates, or visual redesign as part of isolation work.
- No promise that regressions can be eliminated entirely; the goal is to limit blast radius and detect regressions before release.
- The first approved implementation step remains the read-only ownership/baseline map. Later steps require a scoped impact review before each change.
