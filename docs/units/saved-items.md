# Saved Items

Saved Items provides a private saved-post collection. Profile saving remains
supported by the API and storage model but is not exposed in the Web UI.

**Status:** Partial
**Tier:** Minimal  
**Last edited:** 2026-11-30T21:13:05Z
**Platforms:** Web and API
**Canonical sources:** [WEB-R-015](../rules.md#web-r-015-post-likes-and-saves-are-durable-unique-reactions), [WEB-R-026](../rules.md#web-r-026-saved-posts-are-available-without-saved-profiles), [SAVED-R-001–008](#business-rules), `web/components/saved-screen.tsx`, and the authenticated save APIs.

## Canonical ownership

This document owns Saved collection surfaces and privacy. [Posts](./posts.md)
owns the post Save reaction. [Profiles](./profiles.md) owns profile identity
and availability; profile-save records remain API-backed but have no active
Web action or collection surface.

## Related units

- [Posts](./posts.md) — defines post Save/Unsave behavior.
- [Profiles](./profiles.md) — supplies profile identity and lifecycle state.
- [Feed](./feed.md) — supplies saved-post cards and pagination.
- [Design System](../design-system.md) — supplies shared loading, empty, and
  recoverable error-state principles.

## UX and flows

### Saved Posts (active)

The sidebar's **Saved** entry opens `/saved/posts`. `/saved` redirects to that
route. The shell shows one **Posts** tab; there is no Profiles tab. The legacy
`/saved/profiles` and `/starred` paths redirect to `/saved/posts`.

Post cards expose Save/Unsave through the star control in the lower action row.
The active state uses the filled brand star, and the adjacent save count is a
public aggregate. Successful toggles reconcile with the server response. A
failed request restores the previous state and shows recoverable feedback.

The collection is private to its owner. It shows only posts the viewer can
currently access. If an owner changes a post to private and the viewer loses
access, the item is omitted without deleting the save relationship, so it can
reappear if access is restored. Loading, successful empty, and error states are
distinct. Errors offer retry; pagination failure preserves loaded posts and
pauses automatic pagination until retry.

### Saved Profiles (inactive Web UI)

The profile Save action and Profiles collection are not shown. `/saved/profiles`
redirects to `/saved/posts`. Existing profile-save records and their private,
unique API behavior remain intact. The API may return unavailable profile rows
without identity details; there is no current Web UI for viewing or removing
those rows.

If the Profiles surface is restored, its prior contract remains: show available
profile identity, explicit Follow/Requested/Following state, retry rather than
guess after a relationship lookup failure, confirmation before unfollow,
Remove from saved without unfollowing, and confirmation plus success feedback
for Block. Deactivated profiles remain redacted and removable until reactivated
or permanently deleted.

Saved posts reuse ordinary post-card actions owned by [Posts](./posts.md). The
visible Share control is not wired to a sharing workflow yet.

## Business rules

- **SAVED-R-001:** Saves are private to the saving user and have no actor list.
- **SAVED-R-002:** Deleted, private, blocked, or inaccessible content is
  omitted from the user's saved-post list without deleting the save record.
- **SAVED-R-003:** One user has at most one active Save per content object.
- **SAVED-R-004:** `/saved/posts` is the active collection route; `/saved`
  redirects there. `/saved/profiles` and `/starred` also redirect there.
- **SAVED-R-005:** Profile saves remain private and unique per viewer/profile
  pair in API/storage behavior; the Web UI exposes no action to create or remove
  them.
- **SAVED-R-006:** The API retains unavailable saved-profile rows without
  identity details for deactivated or pending-deletion profiles; reactivation
  restores details, while permanent deletion removes the relationship through
  the account cascade. The Web UI currently does not display these rows.
- **SAVED-R-007 (inactive UI contract):** If the saved-profile list is
  re-enabled, a row renders its ProfileCard identity once and uses a visible
  star-with-slash removal control.
- **SAVED-R-008 (inactive UI contract):** If the saved-profile list is
  re-enabled, available rows expose Follow/Following state and a More menu
  containing Remove from saved and Block user actions.

## Acceptance criteria

- [ ] **SAVED-AC-001** Saved posts load only for their owning user.
- [ ] **SAVED-AC-002** Save and Unsave are unique, repeat-safe, and update the
  Saved Posts list after success.
- [ ] **SAVED-AC-003** Save actors and other users' Saved collections are never
  exposed.
- [ ] **SAVED-AC-004** An inaccessible post is omitted without losing its save,
  then reappears if access is restored.
- [ ] **SAVED-AC-006** `/saved/posts` and its single Posts tab survive refresh
  and browser navigation; `/saved` redirects to the posts route.
- [ ] **SAVED-AC-007** Loading, empty, and failure states are distinct; a
  failure offers retry and never masquerades as an empty list.
- [ ] **SAVED-AC-008** Failed Save/Unsave actions restore the item state and
  provide recoverable feedback.
- [x] **SAVED-AC-012** The Web UI exposes post saving and one Posts collection;
  profile-save actions and the Profiles surface remain unavailable.

Profile-specific criteria **SAVED-AC-005**, **SAVED-AC-009**,
**SAVED-AC-010**, and **SAVED-AC-011** are inactive until the Saved Profiles
surface is restored.

### Verification checklist

- [ ] Save and Unsave posts from Home, profile, and detail cards; confirm star
  state and count reconcile after success and revert with feedback on failure.
- [ ] Confirm Saved in the sidebar opens `/saved/posts` and only the Posts tab
  appears; refresh and use browser back/forward.
- [ ] Confirm `/saved` redirects to `/saved/posts`; confirm `/saved/profiles`
  and `/starred` redirect to the posts collection.
- [ ] Use separate accounts to verify owner isolation and save privacy.
- [ ] Make a saved post inaccessible, confirm it disappears without losing its
  save, then restore access and confirm it returns.
- [ ] Force the saved-post request and pagination to fail; confirm loaded rows
  remain and retry works instead of showing an empty state.

## Known limitations

Saved Profiles is unavailable in the Web UI, although profile-save API records
remain supported. Browser and staging acceptance of the restored Posts-only
experience remains pending.
