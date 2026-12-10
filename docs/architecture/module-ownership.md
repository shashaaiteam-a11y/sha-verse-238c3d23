# SHA-VERSE module ownership map

This is a source-level map, not a claim that the features are fully independent. Several `src/modules/` files are routing/re-export facades; the current feature implementation often remains in legacy folders. Shared authentication, navigation, query cache, database client, and app bridges remain intentional application-wide dependencies.

## Feature entry points and current source locations

| Feature | Route entry / owner | Current implementation locations | Important shared connections |
|---|---|---|---|
| Home | `src/modules/home/pages/Home.tsx` | `src/pages/Home.tsx`, `src/hooks/useFeed.ts`, `src/components/` feed and story components | Shared profiles, posts, stories, relationships; Home also aggregates content from other areas. |
| Movion | `src/modules/movion/pages/*` | `src/pages/Movion.tsx` composes the route from `src/movion/`; Movion still consumes feature-specific hooks from `src/hooks/` and UI from `src/components/`; `src/modules/movion/api.ts` exposes stable shared UI for legacy pages | Shared auth and database client; video/channel/social data. |
| NovaChat | `src/modules/novachat/pages/NovaChat.tsx` | `src/pages/NovaChat.tsx`, `src/components/novachat/`, `src/hooks/useNovaChat.ts` | Shared auth/query infrastructure and server AI function. |
| Bookshelf | `src/modules/bookshelf/pages/*` | `src/pages/` reader/book pages, `src/components/bookshelf/`, `src/hooks/useBooks.ts` and related hooks; `src/modules/bookshelf/api.ts` is its side-effect-free helper contract | Shared auth/database/storage and social/channel data. |
| Groups | `src/modules/groups/pages/*` | `src/pages/Group*.tsx`, `src/components/groups/`, `src/hooks/useGroup*.ts` | Shared auth, memberships, posts, messages and reactions. |
| Profile | `src/modules/profile/pages/*` | `src/pages/Profile.tsx`, `src/components/profile/`, `src/hooks/useProfile*.ts` | Shared profile, friendship/block and post/video data; shared chat/call entry points. |
| Chats | `src/modules/chats/pages/Messages.tsx` | Actual chat components/hooks are split between `src/modules/chats/` and `src/components/`, `src/hooks/` | Shared auth, conversations, presence, realtime and call host. |

Check the current imports and route wiring before moving a file: this table records the known layout, while the source remains authoritative.

## App-wide foundations (not module-owned)

- `src/App.tsx`: router, global providers, query client, global bridges, route-level boundaries and primary keep-alive roots.
- `src/components/KeepAliveModules.tsx`: mounts primary modules once and hides inactive ones; hidden code may continue timers/subscriptions unless it opts into visibility pausing.
- `src/lib/navigation/moduleVisibility.tsx`: opt-in visible/hidden signal for feature work.
- `src/contexts/AuthContext.tsx`, `MobileContext.tsx`, and `AdContext.tsx`: shared state/providers.
- `src/integrations/supabase/client.ts`: central client used directly in many feature hooks and services. Do not edit the generated client file.
- `src/services/RTChatService.ts` and `src/services/api/`: shared service code; these still use the central client and are not a complete data-access boundary.
- `src/components/ErrorBoundary.tsx`: root, route, and keep-alive module render containment. These boundaries do not guarantee containment of every async, network, event, or native failure.

## Boundary rule and limits

Feature implementation under `src/modules/<feature>/` and `src/movion/` must not import another feature's implementation directly. Put genuinely shared behavior in an explicitly shared layer or keep orchestration at the app/router level. A feature's small `api.ts` file may expose stable, side-effect-free contracts without re-exporting page trees. The Movion audit found no direct imports from other `src/modules/*` folders, but many dependencies on top-level hooks and components remain; therefore Movion is not yet fully isolated. `src/lib/architecture/moduleBoundary.test.ts` checks direct feature-to-feature import paths. This is a narrow guard: it does not prove data ownership, runtime isolation, or absence of indirect coupling through global providers, database tables, events, or shared hooks.

For a feature-specific change, first search all consumers of every shared file it touches, then test the affected flow and consumers. Do not bulk-move the legacy implementation until each move has an import/consumer map and regression coverage.