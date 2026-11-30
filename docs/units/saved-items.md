# Saved Items

Saved Items defines private saved-post and saved-profile behavior. Its web UI
is currently disabled; saved records and API behavior are retained.

**Status:** Partial
**Tier:** Minimal  
**Last edited:** 2026-11-30T20:49:59Z
**Platforms:** Web and API
**Canonical sources:** [WEB-R-015](../rules.md#web-r-015-post-likes-and-saves-are-durable-unique-reactions), [WEB-R-025](../rules.md#web-r-025-saved-feature-is-disabled-in-the-web-ui), [SAVED-R-001–008](#business-rules), `web/components/saved-screen.tsx`, and the authenticated save APIs.

## Canonical ownership

This document owns saved-item surfaces and privacy. [Posts](./posts.md) owns
the Save reaction itself. [Profiles](./profiles.md) owns profile identity and
availability; this unit defines how saved profiles respond to those states.

## Related units

- [Posts](./posts.md) — defines Save/Unsave behavior.
- [Profiles](./profiles.md) — supplies profile identity and lifecycle state.
- [Feed](./feed.md) — supplies the saved-post feed surface.
- [Design System](../design-system.md) — supplies shared loading, empty, and
  recoverable error-state principles.

## Current web status

Post Save/Unsave controls and profile Save actions are not shown. The Saved
sidebar entry is removed. Direct visits to `/saved`, `/saved/posts`,
`/saved/profiles`, and legacy `/starred` redirect to `/home`. Existing saved
relationships remain in storage; the authenticated API endpoints and backend
privacy rules are unchanged. There is no in-product Saved collection until the
feature is re-enabled.

### Retained behavior if the web UI is re-enabled

The prior canonical routes were `/saved/posts` and `/saved/profiles`; this route
contract is inactive while the UI is disabled. Save counts were display-only
because Save actors are private.

### Saved experience

- Keep **Posts** and **Profiles** as separate, linkable routes. The selected
  section is reflected in the URL and survives refresh and browser navigation.
- If re-enabled, expose Save/Unsave and profile-save actions; successful changes
  update the relevant list promptly, while failures retain or restore the item
  and provide recoverable feedback.
- Show loading while each section fetches. A failed request shows a clear error
  and **Try again**; it must never be presented as an empty collection. Retry
  the affected section without changing the other section or the user's route.
- Use distinct, helpful empty states for saved posts and saved profiles, with a
  short hint about where to save each kind of item.
- Show only posts the viewer can currently access. If an owner changes a post
  to private and the viewer loses access, omit the post without exposing its
  content. Preserve the viewer's save relationship so the post can reappear if
  access is later restored.
- Show available saved profiles with their identity, follow state, and
  available actions. When a saved profile is deactivated or pending deletion,
  retain a removable placeholder without identity details or a profile link;
  restore the profile row if the account becomes available again.
- Removing a profile from Saved removes only the saved relationship and does
  not change whether the user follows that profile.
- Keep the collection private to its owner. Never expose a list of people who
  saved a post.

### Follow-state behavior

The saved-profile row loads the authenticated follow relationship before
enabling its action. While pending, it shows a neutral disabled **Loading…**
control. If status cannot be loaded, the row shows **Follow status
unavailable** with **Try again** and does not guess **Follow**.

Once loaded, the control clearly shows **Follow**, **Requested**, or
**Following**. **Requested** cancels the pending request when activated.
Activating **Following** opens a confirmation dialog before unfollowing.
Removing a profile from Saved changes only the saved relationship. **Block
user** requires confirmation; after the block succeeds, the row is removed and
a success message explains the result.

Saved posts reuse the ordinary post-card actions owned by [Posts](./posts.md).
The visible Share control is not wired to a share workflow yet; see the Posts
unit's known limitations.

### Loading and recovery status

The API filters inaccessible saved posts and preserves their save records; the
profile API returns unavailable saved-profile rows without identity fields.
The web renders a section-specific error and **Try again** control for initial
and pagination failures. It preserves already loaded items, retries the
affected section, and pauses automatic pagination after a failure so it does
not repeatedly retry in the background. Empty states render only after a
successful empty response.

## Business rules

- **SAVED-R-001:** Saves are private to the saving user and have no actor list.
- **SAVED-R-002:** Deleted, private, blocked, or inaccessible content is omitted
  from the user's saved list.
- **SAVED-R-003:** One user has at most one active Save per content object.
- **SAVED-R-004:** The web routes `/saved`, `/saved/posts`, `/saved/profiles`,
  and `/starred` redirect to `/home` while the feature UI is disabled.
- **SAVED-R-005:** Profile saves remain private and unique per viewer/profile
  pair in retained API/storage behavior; the web UI currently exposes no action
  to create or remove them.
- **SAVED-R-006:** A deactivated or pending-deletion saved profile remains as
  an unavailable API row without identity details. Reactivation restores its
  details; permanent deletion removes the relationship through the account
  cascade. The web removal action is unavailable while the Saved UI is disabled.
- **SAVED-R-007 (inactive UI contract):** If the saved-profile list is
  re-enabled, a row renders its ProfileCard identity once and uses a visible
  star-with-slash removal control.
- **SAVED-R-008 (inactive UI contract):** If the saved-profile list is
  re-enabled, available rows expose Follow/Following state and a More menu
  containing Remove from saved and Block user actions.

## Current acceptance criteria

- [x] **SAVED-AC-012** No post or profile save action or Saved sidebar entry is
  exposed, and all Saved routes redirect to `/home` while stored records remain
  untouched.

## Reactivation acceptance criteria

The following criteria describe the previously implemented UX and are inactive
while the web feature is disabled. They must be verified again before restoring
the Saved UI.

- [ ] **SAVED-AC-001** Saved posts and profiles load only for their owning user.
- [ ] **SAVED-AC-002** Save and Unsave are unique, repeat-safe, and update the
  Saved list after success.
- [ ] **SAVED-AC-003** Save actors and other users' Saved collections are never
  exposed.
- [ ] **SAVED-AC-004** A post that becomes inaccessible is omitted without
  losing the save relationship, and reappears if access is restored.
- [ ] **SAVED-AC-005** Available saved profiles show identity, follow state,
  and available actions; unavailable profiles hide identity and links while
  remaining removable.
- [ ] **SAVED-AC-006** Posts and Profiles use separate stable routes that
  survive refresh and browser navigation.
- [ ] **SAVED-AC-007** Each section distinguishes loading, empty, and failure;
  a failure offers retry and never masquerades as empty.
- [ ] **SAVED-AC-008** Failed Save, Unsave, or remove actions retain/restore the
  item and provide recoverable feedback.
- [ ] **SAVED-AC-009** A saved-profile follow control stays disabled and neutral
  until status loads; lookup failure provides retry and never guesses **Follow**.
- [ ] **SAVED-AC-010** Known relationship states expose Follow, Requested with
  cancel, or Following with an unfollow confirmation.
- [ ] **SAVED-AC-011** Removing a profile from Saved leaves its follow state
  unchanged; successful blocking removes the row and confirms the result.

### Verification checklist

- [ ] Check owner isolation and private-save privacy with separate accounts.
- [ ] Make a saved post inaccessible, confirm it disappears without losing its
  save, then restore access and confirm it returns.
- [ ] Deactivate and reactivate a saved profile; confirm the redacted removable
  placeholder and restoration behavior.
- [ ] Force each list request to fail; confirm an error and working retry, not
  an empty state.
- [ ] Confirm follow status stays disabled while loading and offers retry
  without guessing Follow after a failed lookup; check Follow, Requested/cancel,
  and Following/unfollow-confirmation states.
- [ ] Remove a followed profile from Saved and confirm it stays followed; block
  a profile and confirm the row disappears with success feedback.
- [ ] Check save/remove success and failure feedback, both routes, refresh,
  keyboard operation, and responsive layout.

## Known limitations

Profile saves do not expose save counts or a profile-saver list. Browser and
staging acceptance of the documented Saved UX remains pending.
