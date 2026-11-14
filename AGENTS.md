# AGENTS.md — Project rules

## Error containment
- Every routed page and every keep-alive module must stay wrapped in the error boundary layers (`src/components/ErrorBoundary.tsx`: root in `main.tsx`, per-route via `withSuspense`'s `RouteErrorBoundary` in `App.tsx`, per-module inside `KeepAliveModules.tsx`). Why: a render error in one module must never blank the whole app — new routes/layers must keep these wrappers intact.
- Never add a route that renders without `withSuspense` (or an explicit boundary) — the dev-only `/__crash-test` route exists to verify containment in the browser.

## Safe development (user-mandated)
- One approved change at a time; before touching a shared file (used by 2+ modules), map every consumer and test each after the change.
- Never modify unrelated modules, global CSS, DB/RLS, or business logic for a module-specific issue.
- After any change: run `npx tsgo --noEmit -p tsconfig.app.json` and `npm run build` with real exit codes before declaring done.
- Module boundaries: keep direct feature-to-feature imports out of `src/modules/*` and `src/movion`; put intentional shared behavior behind shared contracts and cover these boundaries with `src/lib/architecture/moduleBoundary.test.ts`. Why: prevent accidental direct coupling while preserving deliberate app-wide services.
