# SHA-VERSE safe module isolation

- [x] Read-only ownership, shared-dependency, and test baseline audit.
- [x] Add the first narrow boundary rule, source ownership guide, and direct-import regression test; no runtime behavior changed.
- [x] Run the new test, required TypeScript check, production build, and relevant existing tests (30 tests passed).
- [ ] Keep the three confirmed public-read alerts active; the user declined dismissal, and no policies were changed.
- [ ] Ask the user who should read `pages` and `channel_membership_tiers`; the newly surfaced alerts require an access choice before any policy change.
- [x] Pilot a side-effect-free Bookshelf helper API; preserve its filtering behavior and migrate only its two known imports.
- [x] User selected Movion as the next module; perform its impact map read-only before any scoped changes.
- [x] Movion impact map completed: no direct cross-module imports, but shared top-level hooks/components remain; two pages consume `MovionHeader`.
- [ ] Ask user to approve the small MovionHeader public-API pilot before changing its shared consumer path.