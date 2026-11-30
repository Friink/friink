# Posts

Posts are Friink's authored content objects, including ordinary posts, nested
replies, quotes, media attachments, likes, saves, visibility, and canonical
permalinks.

**Status:** Active  
**Tier:** Standard  
**Last edited:** 2026-11-30T21:13:05Z
**Platforms:** Web and API

## Canonical ownership

This document owns what a post is, how it is created and viewed, its content
relationships, visibility, reactions, and post-level navigation. [Feed](./feed.md)
owns selection and ordering; [Media](./media.md) owns upload mechanics.

## Related units

- [Feed](./feed.md) — surfaces posts and owns feed pagination/ordering.
- [Profiles](./profiles.md) — surfaces author-scoped posts and replies.
- [Media](./media.md) — owns image preparation and storage.
- [Connections](./connections.md) — contributes visibility and following rules.
- [Blocking](./blocking.md) — restricts access to protected content.
- [Notifications](./notifications.md) — receives mention and Like events.
- [Design System](../design-system.md) — owns shared post-card patterns.

## Rules

- **POSTS-R-001:** One posts model stores posts, replies, and quotes; kind and
  parent relationships determine behavior.
- **POSTS-R-002:** Post content and media limits are enforced by client hints
  and authoritative API validation.
- **POSTS-R-003:** Replies preserve their nested conversation tree while visual
  indentation remains capped for readability.
- **POSTS-R-004:** Private post visibility is enforced server-side, including
  when viewing, replying, or quoting.
- **POSTS-R-005:** Visible private posts may be quoted by authorized viewers;
  existing quotes remain when an account becomes private, and unavailable
  quoted originals render a non-clickable unavailable block.
- **POSTS-R-006:** Canonical post URLs use author username plus authoritative
  public post ID; cosmetic slug text is not the lookup key.
- **POSTS-R-007:** Likes and Saves are unique durable reactions per user/content
  object. Like identity visibility follows privacy rules; Saves have no actor
  list. Signed-in users can Save/Unsave posts in the Web UI; profile saving
  remains API-backed without a Web action under
  [WEB-R-026](../rules.md#web-r-026-saved-posts-are-available-without-saved-profiles).
- **POSTS-R-008:** A post card's non-interactive area navigates to detail;
  controls, profile links, mentions, and quoted-post links retain their targets.
- **POSTS-R-009:** Unavailable post details use a calm post-like unavailable
  state rather than a technical 404 presentation. The state explains that the
  post may be private, deleted, or no longer visible and provides a `Go home`
  action. Authenticated client-side failures retain the app shell; route-level
  failures use the same card in a lightweight page wrapper.
- **POSTS-R-010:** Post-detail routes use the contextual `Post` shell state;
  the header must not present Home as the current screen and the drawer must
  not highlight Home or another destination while the detail is open.
- **POSTS-R-011:** Post, reply, and quote composer text is held in screen-local
  memory only and is not restored from browser storage after leaving the route.
- **POSTS-R-012:** When a focused mention-enabled composer is emptied, it keeps
  focus and restores the caret while showing its placeholder again. The user
  can continue typing without clicking back into the editor; the send action
  remains disabled until the composer has valid content or allowed media.

## UX and flows

The composer supports text, replies, quotes, and submit-time image attachments.
Its mention-enabled editor preserves focus when the user deletes all text, so
the empty placeholder is a visual state rather than a forced focus change.
Feed and detail cards show author identity, body, quoted content, expansion,
replies, Like, and Save actions. The star control toggles the signed-in user's
private saved relationship and displays the public save count. Loading,
unavailable, private, empty, and error states remain explicit. A missing,
deleted, private, or inaccessible
direct post URL renders a post-like unavailable card without exposing a
technical error code; the canonical post URL still redirects when the post is
otherwise accessible.

Published media uses the shared responsive gallery: a natural-ratio single
image, balanced two-image grid, lead-image three-image layout, or four-tile
overflow layout. Selecting any tile opens a contained full-screen lightbox with
counter, previous/next controls, close behavior, keyboard navigation, and
background-scroll locking. Tall images preserve their full aspect ratio.

## Technical contract

Post routes and schemas live in `api/app/routers/posts.py` and
`api/app/schemas/posts.py`; shared UI uses `FeedPost`, `PostDetailScreen`, the
composer, and `PostUnavailableState`. Deletion removes associated media before
marking the post deleted. The API continues to return a privacy-preserving
404-equivalent for posts the viewer cannot access; the web maps that response
to the unavailable-post state.

The post options menu exposes `Delete post` only to the post owner. Save and
Unsave use the authenticated reaction API. The Saved Posts collection is at
`/saved/posts`; see [Saved Items](./saved-items.md) for route, privacy, and list
recovery behavior. Deletion requires confirmation, calls the authenticated
delete endpoint, and removes the post from the current feed or returns from its
detail route after success.

On direct post-page reload, the app frame may appear while entry validation is
pending, but post details, replies, and actions remain hidden until the
server-authorized post request succeeds. See [Account Access](./account-access.md#startup-experience).

## Acceptance criteria

- [ ] **POSTS-AC-001** Post, reply, and quote payloads enforce their kinds.
- [ ] **POSTS-AC-002** Private visibility is enforced for all access paths.
- [ ] **POSTS-AC-003** Canonical public URLs resolve by public ID.
- [ ] **POSTS-AC-004** Like and Save toggles are unique and retry-safe; Save
      updates the star state and Saved Posts list after success.
- [ ] **POSTS-AC-005** Media failure does not leave half-created posts.
- [x] **POSTS-AC-006** Owners can delete their posts from the post options menu.
- [ ] **POSTS-AC-007** A direct post reload may show the app frame while
      session validation runs, but post details, replies, and actions remain
      hidden until their server-authorized requests succeed.

## Known limitations

Link attachments remain reserved for future behavior. Final crop dimensions are
not persisted. The visible Share control on `FeedPost` is not wired to a share
sheet, copy-link action, or other share workflow yet.
