# Changelog

## 2026-11-30T21:46:13Z

- [restore Friink public accent] Matched the `/temp` concept's primary accent
  to the public site's fixed `#33aa55` brand green in light and dark themes.
  Aligned the primary button hover treatment with the public landing page.

## 2026-11-30T21:44:38Z

- [live landing call to action] Replaced the temporary concept's launch
  newsletter block with a live-status message and direct account-creation
  action. The main `/` landing page remains unchanged.

## 2026-11-30T21:36:01Z

- [isolated local preview cache] Added the optional `NEXT_DIST_DIR` override to
  the Web Next.js config so a local preview can use a separate build cache. The
  default remains `.next`; `.next-preview` is ignored by Git. Loaded the
  temporary landing page at `http://localhost:3001/temp` and confirmed its
  title, page content, and visible layout in the browser. Next.js updated its
  generated `tsconfig.json` and `next-env.d.ts` type references for this cache.

## 2026-11-30T21:32:07Z

- [temporary public landing concept] Added a separate `/temp` landing page
  concept with a product preview, concrete feature story, transparent planned
  plan states, newsletter invitation, responsive layout, and dark-mode styles.
  The current `/` page is unchanged. The targeted web TypeScript check passed;
  browser preview initially hit a Windows lock in the existing Next.js output,
  then loaded successfully on port 3001 with an isolated cache.

## 2026-11-30T21:07:38Z

- [Web-only account switcher styling] Moved accent-color styling from the
  shared account-switcher component into Web `globals.css`. The shared component
  now only exposes a neutral trigger part and expanded-state attribute; Auth
  shell styling is unaffected.

## 2026-11-30T21:03:22Z

- [sidebar account switcher] The account-switcher chevron now uses the host
  accent color on hover, focus, press, and while expanded; keyboard focus keeps
  a visible outline. Updated the shared implementation and design contracts.

## 2026-11-30T20:49:59Z

- [saved UI] Disabled post and profile saving controls, removed the Saved drawer
  entry, and redirected Saved routes to `/home`. Existing saves and backend
  APIs remain unchanged. Updated product rules and Saved, Posts, Profiles, and
  design documentation. The targeted web TypeScript check passed.

## 2026-11-30T20:31:42Z

- [bug register] Added BUG-WEB-001 for the Vercel TypeScript build failure,
  recorded the confirmed missing-import cause and local fix, and left deployment
  build confirmation pending.

## 2026-11-30T20:29:37Z

- [web build] Restored the `getUnreadNotificationCount` import used by the
  AppShell count refresh and mark-all rollback handlers. This fixes the
  TypeScript errors reported by the Vercel production build; a local web
  TypeScript check passed. The Vercel build was not rerun; no API behavior
  changed.

## 2026-11-30T20:24:26Z

- [UX documentation audit] Aligned the product design system with the
  Saved-profile rule that relationship actions stay unavailable until status
  resolves and provide retry on lookup failure. Clarified that the visible
  post Share control is not wired to a sharing workflow in the Posts and Saved
  unit docs. Existing Saved, notification, and public-session contracts were
  reviewed against their implementation and remain current.

## 2026-11-30T20:21:14Z

- [saved UX documentation] Added manual verification steps for follow-status
  loading and retry, Follow/Requested/Following transitions, unfollow
  confirmation, and ensuring Remove from saved leaves follow state unchanged.
  Documented block-row removal feedback verification. Browser/staging
  acceptance remains pending.

## 2026-11-30T20:19:42Z

- [saved profile UX] Implemented explicit Follow, Requested, and Following
  states after connection status loads. The relationship action stays disabled
  while loading, and failed lookups show a retry instead of guessing Follow.
  Unfollowing now requires confirmation; a successful block removes the Saved
  row and confirms the result. Updated Saved Items docs and current rule/design
  contracts. Browser and staging acceptance remain pending.

## 2026-11-30T20:12:01Z

- [saved UX documentation] Documented the planned saved-profile relationship
  states: disabled/neutral while loading, retry instead of guessing after a
  failed lookup, clear Follow/Requested/Following actions, and confirmation
  before unfollow. Clarified that Remove from saved does not unfollow and that
  successful blocking removes the row with feedback. Recorded the current
  lookup-state gap in the unit and design implementation contract.

## 2026-11-30T20:09:12Z

- [saved UX documentation] Synced the Saved Items unit, active WEB-R-016,
  and design implementation contract with the new list-recovery behavior.
  Documented retryable initial-page and pagination errors, preservation of
  loaded rows, paused auto-pagination, successful-empty-only empty states, and
  saved-post reappearance after access returns. Browser/staging acceptance
  remains pending.

## 2026-11-30T20:07:09Z

- [saved UX] Implemented distinct loading, empty, and retryable error states
  for saved posts and profiles. Failed first-page and pagination requests now
  show a section-specific alert with **Try again**, preserve items already
  loaded, and pause automatic pagination until retry. Empty states appear only
  after a successful empty response. Updated the Saved Items unit; browser and
  staging acceptance remain pending.

## 2026-11-30T20:01:58Z

- [saved UX] Documented the complete planned Saved experience: separate
  addressable Posts/Profiles lists, clear loading/empty/error/retry states,
  private-post access changes that preserve the save while hiding inaccessible
  content, recoverable save/remove feedback, and removable redacted rows for
  unavailable profiles. Recorded current client error-state gaps and added
  stable acceptance criteria and a verification checklist. No product code
  changed.

## 2026-11-30T19:49:34Z

- [notifications documentation] Aligned the product and implementation design
  contracts with notification read-state behavior. Documented that selecting
  an unread bell preview marks it read, opening the preview does not, and
  “read” means seen while request actions remain until success. Replaced the
  stale Notifications document reference with the current unit path. Browser
  and staging acceptance remain pending.

## 2026-11-30T19:44:24Z

- [notifications UX] Implemented visibility-based read tracking without a
  scroll prerequisite, with a one-second dwell at 50% visibility and timer
  cancellation when the row leaves view. Keyboard focus, row activation, and
  bell-preview selection mark items read. Request Accept/Decline controls now
  remain until the request action succeeds. Updated the active notifications
  rule and unit; browser/staging acceptance remains pending.

## 2026-11-30T19:35:59Z

- [notifications UX] Documented the planned read-state contract in the
  Notifications unit: read after one second at 50% visibility without requiring
  scroll, cancel the timer if visibility ends, mark on keyboard focus or
  activation, preserve actions on seen-but-pending requests, and keep Mark all
  as read. Recorded the current short-list and uncancelled-timer gaps. No
  application behavior changed.

## 2026-11-30T19:12:01Z

- [public session detection] Logged BUG-AUTH-017 and fixed the public root's
  stale legacy-session probe. The guard now checks the Better Auth-backed
  `/auth/better-me` endpoint, redirects only for an active product session,
  and no longer lets a stale failure marker suppress a valid session check.
  Updated the Account Access, Error Handling, Design System, AUTH-R-040, and
  AUTH-R-050, and CLIENT-R-006 documentation. Staging browser acceptance
  remains pending.

## 2026-11-29T02:40:00Z

- [documentation] Reconciled the active rules, design contracts, and Staff
  Admin unit with the direct `/cp` route guard. The docs now distinguish the
  drawer’s discovery role from the server-authoritative staff boundary and
  document that known non-staff identities are redirected before the panel
  shell renders.

## 2026-11-29T02:30:00Z

- [staff access] Closed the direct `/cp` rendering gap for non-staff users.
  The client route now withholds the Control Panel shell while redirecting a
  known non-staff identity to Home; API-side staff and privileged-session
  authorization remains authoritative.

## 2026-11-29T02:20:00Z

- [chat] Fixed conversation history disappearing after a full-page reload.
  Server-authoritative messages now use component state instead of the shared
  shell-state store, avoiding a stale temporary recovery-identity key during
  Better Auth session restoration. Draft and pending-send continuity remains
  in the shell-state provider.

## 2026-11-29T02:10:00Z

- [session UX] Removed the non-actionable `Checking your session.` toast from
  normal app-shell restoration. The cached shell now uses its quiet inert
  placeholder while Better Auth validation is pending; actionable recovery
  messages remain available after restoration failure.

## 2026-11-29T02:00:00Z

- [documentation] Reconciled the active rules and unit documents with the
  Better Auth onboarding migration, reserved `friink` username, controlled
  `admin@friink.com` username exception, and production admin
  `is_staff`/`superadmin` state. Added the active setup endpoint to the
  session-authority and lifecycle contracts and refreshed account-access
  history.

## 2026-11-29T01:50:00Z

- [staff access] Assigned the existing database-backed `superadmin` role to
  the production `admin@friink.com` / `@admin` product user. Verified that
  `is_staff=true` and the effective role list contains `superadmin`; no direct
  permission grant was added.

## 2026-11-29T01:45:00Z

- [reserved usernames] Added active system reservation `friink` to the
  production API database's `reserved_usernames` table. Signup and username
  availability checks now prevent users from claiming the platform name.

## 2026-11-29T01:40:00Z

- [staff access] Enabled `users.is_staff` for the existing production product
  account `admin@friink.com` / `@admin`. No staff role or direct permission
  grant was changed; the account now appears as staff but remains subject to
  the database-backed role and permission model.

## 2026-11-29T01:35:00Z

- [profile setup] Fixed the setup wizard's Skip, Continue, and Finish saves by
  adding the active Better Auth cookie-backed `PATCH /auth/better-me/setup`
  endpoint and routing the Web client through it. The documented optional-step
  behavior is preserved; the retired FastAPI bearer-session setup endpoint is
  not restored. Updated the lifecycle rule and unit documentation.

## 2026-11-29T01:12:00Z

- [auth onboarding] Aligned the standalone onboarding component with the
  shared Auth visual contract in light and dark themes, including visible
  left-aligned labels, bordered inputs, shared typography, button treatment,
  and inline error feedback. Fixed onboarding error mapping so product
  username conflicts return `409` instead of a misleading `502`, with failed
  provisioning restoring the prior Auth state. Allowed only the controlled
  `admin@friink.com` / `admin` pair through the internal profile bridge; staff
  and role promotion remain separate API-database operations. Updated the
  Account Access, design-system, and active-rules documentation.

## 2026-11-29T00:32:00Z

- [staff bootstrap] Retired the FastAPI-only `bootstrap_admin.py` path and its
  tests. It could not create a matching Better Auth identity, so production
  bootstrap is now blocked until the Auth-owned dual-database workflow is
  implemented.

## 2026-11-29T00:24:00Z

- [chat] Fixed conversation polling stopping permanently after one failed
  message-history request. Poll timers now reschedule through a `finally` path,
  and initial/focus-triggered polls safely absorb transient failures so later
  four-second attempts continue.

## 2026-11-29T00:17:40Z

- [legacy auth cleanup] Removed the unmounted FastAPI progressive-login,
  diagnostics, operations, and refresh-diagnostics modules, their obsolete
  model registrations, and the now-unused progressive-login and refresh-
  diagnostics tests. Added an Alembic migration that drops the orphaned
  `progressive_auth_flows` and `auth_refresh_attempts` tables. Active legacy
  session, OTP, and lifecycle persistence remains because staff/lifecycle
  endpoints still depend on it.

## 2026-11-29T00:06:55Z

- [profiles] Fixed other-user profiles showing `Profile unavailable.` because
  the Web client still called the retired FastAPI auth profile endpoint.
  Added active public `/profiles/{username}` identity, posts, and replies
  routes with optional Better Auth viewer context for blocking and privacy.
  Anonymous profile rendering is supported; profile mutations remain
  authenticated.
- [verification] Added an anonymous public-profile API regression test and
  completed Web TypeScript, Python compilation, and diff checks. Browser and
  deployed Web/API acceptance remain pending.

## 2026-11-28T23:50:24Z

- [documentation] Reconciled Auth and design documentation with the current
  implementation: account-switcher avatars currently use initials rather than
  profile photos, Auth shell navigation/logout glyphs are `24px`, and signup's
  provider-level email count remains pending real-flow verification because
  both manual OTP and Better Auth verification paths are present.

## 2026-11-28T23:46:25Z

- [auth rules] Added AUTH-R-051 requiring future transactional Auth emails to
  use the approved Friink sender identities, purpose-specific subjects,
  security-safe body structure, expiry guidance, and accessibility language.

## 2026-11-28T23:44:30Z

- [auth email] Updated transactional email sender names, aliases, and copy.
  Security messages now use `Friink Auth <noreply@...>`, welcome uses
  `Friink <hello@...>`, OTP subjects identify their purpose, and bodies include
  the configured expiry and neutral security guidance.

## 2026-11-28T23:36:21Z

- [auth shell] Reduced account-shell navigation and logout glyphs from `28px`
  to `24px`, preserving the `48px` interaction areas.

## 2026-11-28T23:32:48Z

- [documentation] Added the Auth account-shell `28px` glyph and `48px` hit-area
  contract to the Account Access unit and Auth service README.

## 2026-11-28T23:31:44Z

- [auth shell] Reduced account-shell navigation and logout glyphs from `32px`
  to `28px` while preserving the `48px` interaction areas.

## 2026-11-28T23:30:09Z

- [account switcher] Fixed oval avatars by synchronizing avatar width, height,
  flex basis, aspect ratio, and circular clipping for the trigger and account
  rows.

## 2026-11-28T23:23:36Z

- [documentation] Added the Auth field-label and password-toggle alignment
  behavior to the Account Access unit and Auth service README.

## 2026-11-28T23:22:41Z

- [auth UI] Fixed active Auth field alignment by restoring the shared visually
  hidden label utility, left-aligning field wrappers, and vertically centering
  password visibility controls against the input box.

## 2026-11-28T23:17:38Z

- [documentation] Reconciled the active Auth documentation with the current
  Better Auth ownership, Add-account and logout fixes, shared Auth entry
  primitives, light/dark visual contract, and retained legacy Web UI boundary.

## 2026-11-28T23:15:31Z

- [auth UI] Unified the active Auth entry screens around shared screen, brand,
  field, and input primitives. Standardized centered layout, typography,
  input tokens, focus states, feedback placement, and light/dark behavior while
  leaving authentication logic and legacy Web auth UI unchanged.

## 2026-11-28T22:59:54Z

- [account add flow] Kept the hosted Add-account intent in React state during
  hydration so the Auth entry page remains server/client consistent.

## 2026-11-28T22:58:19Z

- [account add flow] Implemented explicit Better Auth `add-account` intent
  propagation from the shared account switcher through `/start` and login.
  Add-account authentication now preserves the current session, avoids the
  generic existing-session blocker, handles re-entering the current email, and
  preserves the return target through signup.

## 2026-11-28T22:52:23Z

- [bug register] Documented BUG-AUTH-015, the AppShell sidebar logout no-op for
  slotless Better Auth sessions, including its provider-boundary root cause and
  local fix status.

## 2026-11-28T22:50:26Z

- [auth logout] Fixed the provider boundary in the shared AppShell logout
  flow. Restored Better Auth sessions are marked explicitly and now use only
  Better Auth sign-out; legacy account-slot fallback remains isolated to
  transitional sessions. Other Better Auth multi-sessions remain available.

## 2026-11-28T22:36:53Z

- [navigation] Fixed the mobile account-switcher menu clipping at the drawer
  boundary. The shared menu is now viewport-anchored, repositions on scroll and
  resize, and scrolls internally when needed. Added BUG-NAV-004 and updated the
  navigation/design contracts.

## 2026-11-28T22:29:19Z

- [documentation] Updated the active design system, rules, and Posts unit
  documentation to describe the composer’s focus and caret behavior when its
  text is deleted to empty.

## 2026-11-28T22:30:00Z

- [composer UX] Fixed the mention-enabled composer losing focus when its text
  was deleted to empty. The editor now keeps the caret available while the
  placeholder returns and the empty send state remains enforced.

## 2026-11-28T22:26:38Z

- [logout] Fixed the shared sidebar logout proxy so Better Auth receives the
  browser origin context required for sign-out validation and every cookie
  clearing header is returned to the browser.

## 2026-11-28T22:24:50Z

- [session recovery UX] Simplified the loading status to `Checking your
  session.` while preserving the bounded retry behavior, and renamed the
  public-navigation action from `Go to public site` to `Return to Friink`.
  Updated the shared recovery UI and active UX documentation.

## 2026-11-28T22:16:12Z

- [navigation] Fixed BUG-NAV-003: the expanded sidebar account-switcher host
  could consume 45% of the profile row and squeeze the signed-in handle to an
  unusable fragment. It now reserves a fixed 2rem rail and the profile label
  no longer adds duplicate right spacing.

## 2026-11-28T22:12:59Z

- [bug register] Added BUG-AUTH-014 for the Web logout failure at the
  Better Auth cross-origin boundary and documented the same-origin proxy fix
  with browser acceptance still pending.

## 2026-11-28T22:11:45Z

- [better auth logout] Fixed the Web logout request boundary by adding a
  same-origin `/api/auth/sign-out` proxy. It forwards the browser cookie to
  Better Auth and relays the sign-out cookie response, avoiding cross-origin
  logout failures when the Web origin is not directly allowlisted by Auth.

## 2026-11-28T22:05:30Z

- [documentation] Reconciled the architecture, active rules, Account Access,
  Settings, and bug-register documentation with the Better Auth hard cutover.
  Documented hosted login/session/logout ownership, the `/auth/better-me`
  bridge, unmounted legacy FastAPI routes, incomplete legacy Web callers, and
  BUG-NAV-002's local fix and pending browser acceptance.

## 2026-11-28T22:02:33Z

- [better auth logout] Updated the Web app's shared logout path to call
  Better Auth's hosted `/api/auth/sign-out` endpoint for cookie-backed
  sessions, then clear local state and return public. Legacy FastAPI logout is
  no longer used for current Better Auth sessions.

## 2026-11-28T21:58:55Z

- [settings navigation] Fixed BUG-NAV-002 by removing the Settings and Control
  Panel route-level current-user refresh trigger that reused the global session
  recovery notice. Routine navigation now uses the restored user state while
  genuine session restoration failures retain the shared recovery flow.

## 2026-11-28T21:58:12Z

- [better auth login] Routed the Web `/start` entry through the hosted Better
  Auth `/start` flow as well as `/login`, removing its remaining dependency on
  the unmounted FastAPI progressive-auth endpoints.

## 2026-11-28T21:53:36Z

- [better auth login] Added the `/auth/better-me` API bridge endpoint and
  switched Web session restoration without a legacy access token to use the
  Better Auth cookie. This restores the hosted Better Auth login return path
  without re-registering legacy FastAPI login, refresh, or session routes.
  The Settings navigation defect BUG-NAV-002 remains open and unchanged.

## 2026-11-28T21:42:32Z

- [api auth cutover] Unmounted the legacy FastAPI auth, refresh diagnostics,
  operations, and progressive-auth route groups and removed their refresh
  middleware hooks. Better Auth routes, the Better Auth bridge, and product
  routers remain mounted; legacy `/auth/*` callers are intentionally broken for
  one-feature-at-a-time repair. Better Auth files were not changed.

## 2026-11-28T21:02:43Z

- [bug register] Recorded BUG-NAV-002 for Web Settings and Control Panel
  showing the global session-recovery loading notice during routine
  current-user refreshes. No product code changed.
- [api auth migration] Moved product-router current-user and origin checks to
  a Better Auth-backed dependency module, leaving the legacy FastAPI auth
  router registered as the next hard-cutover target. Better Auth files were
  not changed.

## 2026-10-19T02:08:00Z

- Fixed Better Auth product-profile provisioning to flush the parent API user
  before inserting username history, preventing a PostgreSQL foreign-key race
  that caused onboarding to return HTTP 500.

## 2026-10-19T02:15:00Z

- [auth documentation] Expanded `auth/docs/MATURITY-PLAN.md` with the
  integration-pilot cleanup and hardening phase, including legacy auth removal,
  reliable provisioning, recovery behavior, environment reconciliation,
  verification, documentation, and staging acceptance gates.

## 2026-10-19T02:25:00Z

- [web auth cleanup] Replaced the Web app's legacy account-slot switcher with
  the shared `@friink/account-switcher` package backed by Better Auth
  multi-session endpoints. Removed the Web-side account discovery, switching,
  add-account, and remembered-account removal UI path.

## 2026-10-19T02:40:00Z

- [auth UI] Simplified the authenticated Auth shell: the Better Auth account
  switcher now sits in the upper-right, navigation is a slim right rail, the
  profile lives at `/{username}`, and `/security` is the security overview with
  `/security/sessions` beneath it. Added `/settings` and moved logout to the
  rail footer.

## 2026-10-19T03:20:00Z

- [web auth UI] Updated the Web sidebar account-switcher presentation so the
  dropdown control appears only when the drawer is expanded, disappears when
  collapsed, and can extend beyond the sidebar without being clipped. Changes
  remain local and unpushed for review.

## 2026-10-19T03:30:00Z

- [account switcher] Hardened the shared switcher for Web consumers: GET
  requests no longer send an unnecessary JSON content type, session loading is
  independent from device-account listing, and wrapped session-list responses
  are accepted. The current account now remains usable when account discovery
  temporarily fails.

## 2026-10-19T02:50:00Z

- [auth deployment] Fixed the Auth shell deployment by committing the shared
  `account-shell.tsx` component that the new routes import. Auth typecheck and
  production build now pass, including `/security`, `/security/sessions`, and
  `/settings`.

## 2026-10-19T03:00:00Z

- [auth UI] Restyled the authenticated shell with a left black navigation rail
  and black header, removed their borders, and added theme-specific content
  surfaces (`#eeeeee` light, `#222222` dark) with a rounded upper-right corner.

## 2026-10-19T03:10:00Z

- [auth UI] Removed the authenticated shell's outer page gutters, set the page
  background to black, and moved the content surface's rounded corner to the
  upper-left. Changes are local and intentionally unpushed for review.

## 2026-10-19T00:18:05Z
- [auth UI] Added the standalone hosted-flow screen layer for verification,
  email verification, account status, deactivation, deletion, reactivation,
  deletion cancellation, secure handoff, consent, and expired-link states.
  These screens use local/mockable actions; Web App/API integration remains
  deferred.

## 2026-10-19T00:08:15Z
- [auth documentation] Added `auth/docs/MATURITY-PLAN.md`, defining the
  standalone Auth maturity phases and explicitly deferring Web App/API
  integration until Auth passes its readiness gate.

## 2026-10-18T11:53:25Z
- [auth multi-session] Added the Better Auth `multiSession` plugin and client
  plugin, bounded by `AUTH_MAX_SESSIONS`, with explicit session expiry and
  update-age settings modeled on Muflah. The auth catch-all now exposes the
  standard device-session list, active-session switch, and session revoke
  contract. The webapp and API remain unchanged for a later cutover.

## 2026-10-18T12:00:00Z
- [auth app] Added the server-rendered `/me` active-session page. It displays
  the current Better Auth user's non-secret identity/session metadata and a
  signed-out login state without changing the webapp or API.

## 2026-10-18T12:10:00Z
- [auth account switcher] Added `@friink/account-switcher`, an auth-only Web
  Component modeled on Muflah's account switcher. It lists device sessions,
  switches the active Better Auth session, revokes the current session, and
  starts an add-account login flow. It is mounted on `/me`; webapp/API
  integration remains deferred.

## 2026-10-18T21:40:38Z
- [auth OTP flows] Completed the staged signup and login flows. Signup now uses
  email OTP → password → profile → session; login uses email → password → OTP
  → session. Added auth-owned flow routes and encrypted short-lived
  pending-auth cookies. The webapp and API remain unchanged.

## 2026-10-18T21:42:12Z
- [auth password recovery] Changed forgot-password from link-only recovery to
  email OTP verification followed by a new password, using Better Auth's
  Email OTP password-reset endpoints.

## 2026-10-18T21:48:03Z
- [auth OTP reliability] Fixed the UUID-backed `verification.id` default needed
  by Better Auth's server-only signup OTP generator. Added a reproducible SQL
  migration, controlled provider-error responses, and cleanup of failed OTP
  verification rows.

## 2026-10-18T21:56:56Z
- [auth signup OTP] Fixed signup OTP verification before account creation by
  using the encrypted pending-auth flow, and removed the misleading `000000`
  OTP input placeholders.

## 2026-10-18T22:04:00Z
- [auth health] Added the Muflah-compatible unauthenticated `GET /api/health`
  endpoint returning the auth service status.

## 2026-10-18T22:14:58Z
- [auth OTP parity] Aligned signup and login with Muflah's custom pending-auth
  OTP flow, restored the shared `purpose` route contract, and kept password
  recovery privacy-preserving through Better Auth's native hashed OTP reset.

## 2026-10-18T22:19:21Z
- [auth recovery UX] Added a neutral “Check your email” step before showing
  password-reset OTP and new-password fields.

## 2026-10-18T22:26:05Z
- [auth parity] Replaced the divergent Friink Auth implementation with the
  Muflah Auth application and UI, adapted package scopes and branding to Friink,
  preserved the Friink environment contract, and added the Muflah onboarding
  user fields to the auth schema.

## 2026-10-18T22:28:00Z
- [auth username policy] Kept onboarding username collection while allowing
  usernames to be changed later.

## 2026-10-18T22:31:00Z
- [auth signup compatibility] Restored Better Auth UUID ID generation required
  by Friink's UUID-backed auth database after copying the Muflah implementation.

## 2026-10-18T01:00:15Z
- [auth app] Converted `auth/` into a deployable Next.js Better Auth service.
  Added the PostgreSQL-backed Better Auth instance, cross-subdomain cookie
  configuration, Next.js catch-all auth route, login/signup/forgot-password and
  reset-password pages using `@friink/auth-ui`, migration/check scripts, and
  Vercel-compatible build configuration. The existing `web/` app was not
  changed.

## 2026-10-18T00:51:18Z
- [auth configuration] Normalized `auth/.env` and `auth/.env.example` to the
  exact 16-variable Better Auth production contract. Removed future-only and
  client-prefixed placeholders and set `AUTH_COOKIE_DOMAIN=.friink.com` for
  the apex/subdomain cookie plan. The local secret remains present but is not
  committed.

## 2026-10-18T00:38:02Z
- [auth configuration] Expanded the ignored local `auth/.env` and tracked
  `auth/.env.example` with the complete Better Auth production contract:
  trusted origins, session policy, OTP policy, email settings, branding, and
  future key/application configuration placeholders. Secret, database, and
  provider-key values remain blank locally.

## 2026-10-18T00:25:05Z
- [auth UI] Added the auth-owned `@friink/auth-ui` package with the existing
  Friink visual language for login, signup, password recovery, shared fields,
  password criteria, buttons, responsive layout, dark mode, and brand assets.
  The package uses callback props and is not connected to the web app or
  Better Auth handlers yet.

## 2026-10-18T00:16:47Z
- [auth foundation] Added a vanilla `better-auth@1.7.10` package under
  `auth/`, generated its npm lockfile, added the production environment
  contract, and created an ignored local `auth/.env` with blank secret and
  database values. No auth server, schema, or Friink integration is wired yet.

## 2026-10-18T00:08:30Z
- [auth prototype] Emptied the standalone `auth/` folder and removed the
  unused Django/allauth prototype, local virtualenv, local environment files,
  signing key, and development-only state. Friink's active FastAPI/JWT auth
  path remains unchanged; documentation now records the prototype as removed.

## 2026-10-14T22:29:30Z
- [web analytics] Disabled Mixpanel client batching so the lightweight UX
  events are sent immediately and are visible promptly in Live View.

## 2026-10-14T22:05:46Z
- [web analytics] Pointed the browser SDK at Mixpanel's EU ingestion host so
  events from the EU Friink project appear in its dashboard.

## 2026-10-14T20:19:14Z
- [web analytics] Added an optional browser-only Mixpanel integration for
  pathname page views and authenticated user identity lifecycle. It is gated by
  `NEXT_PUBLIC_MIXPANEL_TOKEN`, disables broad autocapture, and does not require
  API or database changes. Added the Analytics unit documentation and deployment
  configuration notes.

## 2026-10-14T19:49:25Z
- [auth-service documentation] Recorded the deployment and integration state of
  the standalone auth prototype, including its separation from the active
  FastAPI login path and the reported `DisallowedHost` blocker.

## 2026-10-14T19:50:01Z
- [auth prototype] Restored `auth/.gitignore` so local environment files,
  virtualenv files, SQLite state, and OIDC signing material remain untracked.

## 2026-10-14T19:24:05Z
- [auth prototype] Initialized the development allauth/PostgreSQL schema and
  imported three existing userdata accounts with email verification, bcrypt
  credential preservation, and private cross-references to their unchanged
  Friink UUIDs. Added an idempotent importer and database-specific settings.
  The auth service is not connected to Friink login; staging was not changed.

## 2026-10-03T10:37:29Z
- [auth prototype] Added blank staging and development `DATABASE_URL`
  templates under `auth/` and ignored `.env.*` files so environment-specific
  database connectors stay out of Git. The existing `auth/.env` was left
  untouched.

## 2026-10-03T10:27:10Z
- [auth prototype] Added an ignored `auth/.env` placeholder with an empty
  `DATABASE_URL` for the user to fill with the development auth database
  connector. No credentials or connection settings were added.

## 2026-10-02T23:34:47Z
- [auth prototype] Installed Django `5.2.11` and django-allauth `65.19.7` in
  the isolated `auth/.venv`. Added the missing OIDC `requests` dependency and
  standard Django template/messages settings; created local SQLite migrations
  and a local signing key. The login page and OIDC discovery endpoint return
  HTTP 200 on `127.0.0.1:8001`.

## 2026-10-02T23:26:55Z
- [development database] Upgraded the isolated development database from
  revision `20261001_0060` to `20261002_0062` and passed `alembic check`.
  No staging data was copied. The head migration removed the retired
  `account_session_slots` table and its 18 development rows.

## 2026-10-02T23:16:43Z
- [auth prototype] Extended the isolated django-allauth service with its
  built-in OpenID Connect provider so a local client can explore authorization
  code sign-in and registered callbacks. Documented local signing-key setup,
  discovery endpoints, and the future `auth.friink.com` browser flow. Friink's
  current login and API remain disconnected.

## 2026-10-02T23:01:47Z
- [auth prototype] Added an isolated, local-only Django/allauth headless
  service scaffold under `auth/` with SQLite persistence, console email, and
  email-code login enabled. Documented localhost run and exploration steps;
  existing Friink authentication remains untouched.

## 2026-10-02T22:06:41Z
- [web session recovery] Bounded ambiguous session restoration to eight
  attempts ten seconds apart, with progress, retry, and a public-site exit.
  Definitive auth failures now return to the public site after the coordinated
  refresh attempt; a web-only marker prevents stale cookies from looping back
  into app entry. Cookie and backend behavior are unchanged.

## 2026-10-02T21:04:46Z
- [auth/session] Reviewed the client and API refresh paths during a five-minute
  staging observation. The incognito session produced two slot-scoped refresh
  responses with HTTP 200 and no new 401 through 21:04:46Z, supporting a stale
  slot/session mapping in the earlier browser over a refresh-rotation failure.
  One 20:58Z diagnostic row reports HTTP 200 without a slot header or expected
  cookie, which the checked API source rejects; that runtime/telemetry mismatch
  remains unresolved.

## 2026-10-02T20:52:08Z
- [auth diagnostics] Investigated the staging 401 against the recent auth work.
  The latest staging database refresh record was a single `401
  SESSION_NOT_FOUND` at 20:23:31Z on deployment `d23932e`; the slot header and
  expected refresh cookie were present, but no auth-session row matched the
  stored slot hash. Earlier slotless 401s at 00:12–00:25Z were recorded on
  `8a3bc9e` and match BUG-AUTH-013's reported failure mode. The latest result
  establishes that the supplied slot ID has no matching session row, likely a
  stale or foreign slot reference; diagnostics do not capture enough browser
  state to identify how that slot became stale.

## 2026-10-02T00:24:19Z
- [account switcher] Made the idle refresh button white by default and accent
  colored on hover, focus, and active interaction without a hover background.
  The refresh spinner remains unchanged.

## 2026-10-02T00:20:30Z
- [auth/session] Fixed the slotless bootstrap refresh race. The web client now
  resolves or briefly waits for the selected account slot before refreshing;
  unresolved slot state is transient and cannot trigger Session ended or a
  public-site redirect.
- [bug tracking] Added BUG-AUTH-013 with the staging evidence and acceptance
  checks for this failure mode.

## 2026-10-02T00:15:00Z
- [session recovery] Removed the redundant “Checking your other accounts…”
  status from the session-ended modal. The initial remembered-account loading
  message remains visible only while discovery is pending and disappears when
  the account list resolves.

## 2026-10-02T00:09:52Z
- [bug tracking] Closed BUG-AUTH-003 as not reproduced on the latest staging
  behavior; historical refresh-reuse evidence remains preserved.
- [bug tracking] Closed BUG-AUTH-004 as fixed previously.
- [bug tracking] Closed BUG-AUTH-002 after the public-entry logic change.
- [bug tracking] Updated BUG-AUTH-006 to fixed with staging testing in
  progress.

## 2026-10-02T00:07:22Z
- [bug tracking] Closed BUG-AUTH-011 after correlated staging diagnostics and
  runtime log access were confirmed available.
- [bug tracking] Closed BUG-AUTH-007 after the terminal recovery redirect-loop
  fix was tested on staging without reproducing the loop.

## 2026-10-02T00:05:29Z
- [bug tracking] Closed BUG-AUTH-010 after the latest staging build was tested
  with the updated account-switch API calls. The register now records the
  former refresh-family accumulation as resolved while preserving its
  historical, unproven relationship to session-recovery reports.

## 2026-10-02T00:01:48Z
- [session stability] Added one selected-slot coordinated recovery retry for
  `SESSION_NOT_FOUND` and `REFRESH_TOKEN_INVALID` responses during access-token
  updates, cookie-backed entry validation, and remembered-account restore.
  Genuine failed refresh/revocation still reaches terminal recovery.
- [bug tracking] Logged BUG-AUTH-012 for token-update races being misclassified
  as dead sessions.

## 2026-10-01T23:55:00Z
- [account switcher] Aligned the idle refresh glyph to the same right-edge
  status position as the account-refresh spinner without changing the spinner
  slot or loading behavior.
- [documentation] Updated the shared account-selector design contract.

## 2026-10-01T23:47:05Z
- [session recovery] Made terminal recovery a single-modal flow. The first
  session-ended modal now discovers remembered accounts in place, shows a
  loading state during discovery, hides Close/X when a usable account exists,
  and returns to the public site with Close/X only when no account is available.
- [documentation] Updated the account-access, design-system, rules, and shared
  Modal contracts.

## 2026-10-01T23:35:40Z
- [session entry/feed] Decoupled shell readiness from the initial Home feed
  request. The shell now becomes interactive after session/current-user
  readiness, while Home shows its own loading state during prefetch and falls
  back to the normal feed request if prefetch fails.
- [documentation] Synchronized the active account-access, feed, and rules
  contracts with the new shell/feed boundary.

## 2026-10-01T23:25:09Z
- [session stability] Extended per-slot browser refresh coordination to a
  45-second lease and 60-second successful-result publication window. This
  gives slow tabs time to observe the owner’s result and revalidate through
  their own HttpOnly cookies instead of initiating duplicate refresh calls.
- [documentation] Recorded the cross-tab coordination timing in the active
  account-access and authentication rules.

## 2026-10-01T23:08:19Z
- [account switcher] Added an idle refresh control to the switcher header;
  it occupies the same slot as the discovery spinner and triggers the existing
  deduplicated refresh flow. Disabled switcher actions now use an explicit
  not-allowed cursor.
- [documentation] Updated the active account-access, rules, and design
  contracts for the refresh affordance and blocked-action feedback.

## 2026-10-01T23:03:44Z
- [session entry/feed] Start the first Home Explore or Following feed request
  immediately after `/auth/session` validates the selected slot, overlapping
  user hydration. Successful pages are passed into `HomeScreen` without a
  duplicate request; failed prefetches fall back to the existing Home load.
- [documentation] Updated the active account-access, feed, and rule contracts
  for the coordinated entry flow.

## 2026-10-01T22:54:36Z
- [documentation] Corrected the active session-recovery rule so successful
  account switches are documented as reloading the current URL rather than
  navigating to `/home`.

## 2026-10-01T22:52:08Z
- [session recovery] Fixed cross-tab refresh followers reusing stale local
  access tokens after another tab completed a refresh. Followers now
  revalidate through their own HttpOnly slot cookie; only the refresh owner
  reuses its in-memory refreshed session.

## 2026-10-01T22:41:32Z
- [account switcher] Preserved the current URL after successful account
  switches by reloading the same page. The selector stays open with a row
  loader during switching, and Add account opens immediately from tab-loaded
  availability without a second discovery call; capacity feedback stays in
  the modal and the selector remains open after successful add-account login.

## 2026-10-01T22:28:14Z
- [session entry] Added `GET /auth/session` as a minimal authoritative slot
  validation response. New tabs now reuse matching safe cached profile metadata
  after that check and only fetch `/auth/me` when the cache is unavailable or
  mismatched; account login and switching still use the full user response.

## 2026-10-01T22:10:50Z
- [account switcher] Added a non-mutating `/auth/accounts/available`
  discovery response that lists accounts with usable device-bound refresh
  cookies and returns switcher/add-account state in one call. The switcher now
  uses cached summaries, stops loading on menu open/focus/session events, and
  no longer auto-refreshes access tokens while displaying the list.

## 2026-10-01T21:54:02Z
- [session entry] Removed the `friink_session_hint` cookie and server-side
  public-root redirect. The public guard now performs only the lightweight
  `/auth/entry-status` probe and sends positive results to `/home`, leaving all
  validation, refresh, and recovery to the app shell. Accepted the brief
  public-site flash during the probe.

## 2026-10-01T21:46:07Z
- [deployment] Removed the stale `AccountSessionSlot` import from Alembic
  metadata loading. The cleanup migration can now run after the dedicated slot
  model has been removed.

## 2026-10-01T21:38:56Z
- [auth/database] Simplified account switching so slots are transient views over
  existing device-bound `auth_sessions` rows. Removed the dedicated
  `account_session_slots` model dependency and added migration `20261002_0062`
  to drop that table, with no replacement account-switch tables or columns.
  Updated password-reset cleanup, focused account tests, and active auth docs.

## 2026-10-01T21:22:51Z
- [auth] Removed the generic refresh/access-cookie authentication path. New
  browser sessions require a device-bound account slot and use only
  slot-scoped refresh and access cookies; legacy generic cookies are expired
  during migration. No database migration was required. Updated the account
  access contract, active rules, and refresh-reuse bug notes.

## 2026-10-01T20:43:50Z
- [feed/performance] Removed the Home-route shell feed prefetch so
  `HomeScreen` owns one initial `/posts` request. Non-Home shell post-state
  prefetch behavior remains unchanged. Updated the Feed, architecture,
  implementation rulebook, and bug-register documentation; the broader
  authenticated user-plus-feed bootstrap remains a separate security-sensitive
  proposal.

## 2026-10-01T20:50:41Z
- [documentation] Added active rule `FEED-R-012` to keep the Home initial-feed
  request ownership and duplicate-prefetch prevention synchronized between the
  Feed unit and `docs/rules.md`.

## 2026-10-01T20:22:28Z
- [documentation] Added the stale cross-tab termination-notice validation
  rule to `docs/rules.md`, completing the rulebook coverage for the session
  recovery fix.

## 2026-10-01T19:02:00Z
- [database] Added migration `20261001_0061` for the model-declared
  `auth_refresh_attempts.user_id` index so deployment-time Alembic schema
  checks remain clean.

## 2026-10-01T18:48:30Z
- [session recovery] Fixed route entry trusting a stale shared termination
  notice before validating the current account slot. Reopening the app now
  restores a still-valid session instead of showing failure and silently
  falling back to another remembered account.

## 2026-10-01T18:38:54Z
- [database] Applied the durable refresh-diagnostics migration to the
  development and staging Neon databases without changing branches. Both now
  report Alembic head `20261001_0060`.

## 2026-10-01T18:32:06Z
- [auth observability] Added a durable, redacted `auth_refresh_attempts`
  record and migration for every refresh request, correlated by request,
  operation, hashed tab/slot identifiers, deployment, outcome, failure class,
  and duration. Added the browser tab ID to refresh correlation headers while
  keeping credentials and raw identifiers out of persistence. Applied the
  additive migration to production; the table remains empty until the API
  build is deployed.

## 2026-10-01T18:10:14Z
- [account access] Fixed the multi-tab account-switcher lock behavior by
  separating switch/remove/add busy states, keeping Add account available
  during a switch, refreshing open-tab menus after selection events or focus,
  and aborting stalled account switches after 15 seconds with retryable copy.
  Updated the active account-access and design contracts.

## 2026-10-01T17:52:07Z
- [design] Standardized the Beta badge across light and dark themes as a
  solid accent-color label with white text and no theme-specific variant.
  Updated the visual design contracts.

## 2026-10-01T17:45:00Z
- [connections UX] Replaced the generic connection add control with contextual
  Unfollow and Remove follower actions, including both actions for mutual
  relationships. Grouped Requests into Incoming and Sent, using tick/cross
  controls and removing redundant request subtitles.

## 2026-10-01T17:34:30Z
- [navigation] Updated scrollable tab arrows to square, no-radius controls
  that match the full height of the shared tab strip. Updated the design
  contracts.

## 2026-10-01T17:09:36Z
- [session UX] Aligned the session-validation loading placeholder with the
  shared Friink design language: it now follows the app content rhythm,
  uses restrained neutral and accent surfaces, preserves the inert shell, and
  respects reduced-motion preferences. Updated the loading-state design and
  account-access contracts.

## 2026-10-01T17:12:00Z
- [session UX] Corrected the validation skeleton hierarchy so its loading
  lines render inside one capped content box instead of beside a standalone
  rectangle. The shared app-entry width now also wins over the generic
  main-content width rule.

## 2026-09-30T00:00:17Z
- [documentation] Synchronized `docs/rules.md` with the current signed-in
  TopBar and CountPill implementation, including 10px counter text, 16px
  pill geometry, retired signed-in Header behavior, and serialized terminal
  session-recovery ownership with Close/X and Continue here semantics. Also
  corrected the active chat-unread rule to reference TopBar and CountPill.

## 2026-09-29T23:52:46Z
- [documentation] Aligned Error Handling and AUTH-R-008 with the implemented
  cached app-frame session-validation flow, including inert controls, hidden
  protected content, retry behavior, and the uncached recovery state.

## 2026-09-29T23:48:44Z
- [session UX] Replaced the blocking reconnect screen during app entry with
  the signed-in shell from cached safe identity, or a neutral shell placeholder
  when no identity is cached. Pending frames are inert and contain no route
  data; profile, post, and chat details remain hidden until session and
  server-authorized data requests succeed. Network failures retain retryable
  entry UI when cached identity is available. Updated account-access,
  error-handling, feed, profile, post, chat, design-system, and active rule
  documentation. TypeScript check passed; staging/browser acceptance pending.

## 2026-09-29T22:41:14Z
- [feed/profiles] Recorded BUG-LOAD-001 for intermittent Home and profile
  loading failures reported with multiple tabs. Documented the observed
  request fanout and retry behavior; root cause remains unconfirmed pending
  request status/body and current-build reproduction. No application behavior
  changed and no tests run.

## 2026-09-29T22:29:32Z
- [docs/navigation] Clarified BUG-NAV-001 as an unconfirmed in-app route-state
  concern and added BUG-OPS-001 for uncertain mutation outcomes after the
  initiating tab closes. Linked both issues from the Navigation unit and
  triage plan. Recorded that the new issue needs endpoint-specific reproduction
  before selecting an implementation. Documentation-only; no tests run.

## 2026-09-29T22:03:18Z
- [account-access] Implemented BUG-AUTH-011 request-correlated refresh
  diagnostics. API responses now include an opaque request ID; every refresh
  request records a structured, redacted runtime outcome with deployment,
  route, status/failure class, and slot-cookie/header presence. Updated Account
  Access, Error Handling, and the bug register. Local endpoint verification
  covers success and invalid-token failure; staging log access/retention remain
  pending. The focused pytest assertion passed; its Windows SQLite fixture
  cleanup then raised the existing file-lock `PermissionError`.

## 2026-09-29T21:50:21Z
- [account-access] Implemented BUG-AUTH-010: account switches reuse the
  destination slot's validated active refresh cookie and issue only an access
  token. Missing or unusable cookies are repaired after locking and validating
  the destination session; existing families are not bulk-revoked. Added API
  regression coverage and updated active rules, account-access docs, and the
  bug register. The focused test passed, but pytest's Windows SQLite cleanup
  raised its known file-lock `PermissionError`; staging acceptance is pending.

## 2026-09-29T21:33:43Z
- [account-access] Implemented BUG-AUTH-009 recovery ownership synchronization
  and serialized user actions through the shared account-operation lock.
  Waiting tabs can continue recovery; modal close controls disable during an
  active restore. Updated session-recovery design and bug documentation. Token
  handling and server-side validation are unchanged. TypeScript check passed;
  browser/staging acceptance remains pending.

## 2026-09-29T14:40:13Z
- [docs/bugs] Added a validity triage and closure plan for every unresolved
  register item, separating confirmed defects from local fixes awaiting staging
  acceptance and reports that need a current-build reproduction. Ordered the
  work by evidence/dependency, documented when to close a non-reproducing or
  superseded bug, and linked the account-access, error-handling, navigation,
  and chat unit docs. No application behavior changed.

## 2026-09-29T14:22:19Z
- [account-access] Recorded the latest multi-tab staging session-recovery
  findings as BUG-AUTH-009 through BUG-AUTH-011; reopened BUG-AUTH-008 with
  the disabled-switcher report and added the read-only DB evidence to
  BUG-AUTH-003. Updated Account Access and Error Handling docs. No application
  code, auth behavior, or tests changed.

## 2026-09-29T13:58:48Z
- [account-access] Routed authenticated logout controls through a shared,
  server-backed handler serialized with account switches; added zero-hint
  terminal recovery handoff to shared app recovery. Updated active rules, unit
  docs, BUG-AUTH-007, and migration status. Token mechanics unchanged; browser
  and staging acceptance pending.

## 2026-09-29T13:22:21Z
- [docs/account-access] Expanded the two approved post-stability auth patches
  into implementation plans and acceptance gates. Documented that neither
  changes refresh/token mechanics; logout intentionally revokes the selected
  session. No application behavior changed.

## 2026-09-29T13:16:23Z
- [docs/account-access] Reconciled the implementation plan against active
  rules and agent history. The Add-account limit fix is implemented locally
  with staging acceptance pending; recorded its test runner's SQLite cleanup
  failure. Separated verification items, two approved patches after session-
  stability validation, and deferred proposals. No code or active rules changed.

## 2026-09-29T13:03:33Z
- [docs/account-access] Documented two approved route-recovery follow-ups,
  both deferred until refresh/cookie stability is validated: shared server-backed
  logout across authenticated routes (MIG-002), and handoff from hint-zero
  terminal public entry into shared app recovery (MIG-003). Updated the refresh
  stability bug with the user's report of stability at a five-minute access
  lifetime and the one-day refresh lifetime check planned for 2026-09-30. No
  application behavior changed.

## 2026-09-29T12:35:50Z
- [docs/account-access] Recorded the approved plan to route every authenticated
  logout control through the shared server-backed operation, including
  remembered-account fallback and retryable failure behavior. Added ACCESS-AC-048
  and migration note MIG-002. No application behavior changed.

## 2026-09-29T12:09:15Z
- [account-access] Made deterministic refresh retries idempotent: the recorded
  operation recovers its active child after grace, retries during grace reuse
  that child across operation IDs, and unrelated stale retries after grace
  still revoke the family. Added local regression coverage and updated the auth
  rules, account-access unit, and bug records. Staging deployment remains
  pending.

## 2026-09-29T11:45:50Z
- [account-access] Reproduced two refresh-rotation failure paths against an
  isolated SQLite API: a same-operation retry after grace revokes the family,
  and a different-operation retry within grace invalidates the first child.
  Recorded the non-atomic localStorage lock fallback as an unverified browser-
  dependent race hypothesis. No auth behavior changed.

## 2026-09-29T11:23:02Z
- [account-access] Added a local API regression check that expires access JWTs
  after one second and completes three sequential refresh rotations. The
  sequential short-expiry path passed; this does not cover concurrent clients
  or browser cookie persistence.

## 2026-09-28T00:43:23Z
- [account-access] Expanded BUG-AUTH-003 with read-only production evidence:
  repeated refresh-token reuse for @muflah, including an Android session.
  Narrowed the generic-cookie explanation because normal restore requests send
  the slot header; the exact stale-cookie source remains unknown.

## 2026-09-28T00:31:17Z
- [account-access] Reopened BUG-AUTH-003 after staging showed refresh-token
  reuse in Chrome and Firefox. Recorded the matching API family revocations,
  active session rows, the build/deployment window, and a likely stale generic
  cookie path from code review; the exact request path remains unconfirmed.

## 2026-09-28T00:00:36Z
- [account-access] Labeled the terminal recovery modal's secondary action
  **Close** to match its X control. Adjusted the shared count pill's line box
  to use its full height for vertical text alignment; the component dimensions
  and padding are unchanged.

## 2026-09-27T23:52:30Z
- [account-access] Replaced cause-specific terminal-session dialogs with a
  neutral Session ended modal, remembered-account choices, Add account, and
  Cancel/close fallback. Documented the UX across Account Access, Account
  Lifecycle, Error Handling, and the design contracts.

## 2026-09-27T23:14:24Z
- [navigation] Updated the shared unread-count pill to an 8px corner radius,
  16px height, 10px type, and 2px vertical / 6px horizontal padding. Synced
  the navigation and design contracts.

## 2026-09-27T23:12:02Z
- [account-access] Recorded the user-reported staging pass for login and
  ordinary account switching. Kept the cross-tab regression marked untested,
  updated BUG-AUTH-008 to reflect the staging-branch patch, and aligned the
  TopBar pill design contract with the implemented 16px CSS pill.

## 2026-09-27T23:04:31Z
- [account-access] Replace raw browser fetch errors on auth forms with
  “We couldn’t reach Friink just now. Please try again.” Server-returned
  authentication messages remain unchanged.

## 2026-09-27T23:00:46Z
- [account-access] Serialize account switches across tabs and retry session
  restoration when the browser-wide selected account changes mid-request.
  Documented the behavior and recorded the staging multi-tab defect; staging
  acceptance remains pending.

## 2026-09-27T22:03:33Z
- [account-access] Show account-switch failures in the shared toast stack with
  the copy “Couldn’t switch accounts. Please try again.” Documented the
  failure feedback in the Account Access unit.

## 2026-09-27T21:46:21Z
- [account-access] Corrected account-switch source/destination slot handling so
  a target failure cannot be treated as termination of the active session.
  Public entry now clears a stale redirect hint and remains public after a
  confirmed terminal restore failure. Targeted API tests and web type-check
  passed; a staging reload recovered `@muflah`, while two-account switch
  acceptance awaits re-authenticating the second staging account.

## 2026-09-27T20:43:36Z
- [navigation] Extracted message and notification count pills into the shared
  `CountPill` component and retired the hidden signed-in Header implementation.
  Preserved zero hiding, 1–9 labels, the `9+` cap, and the message unread
  fallback. Updated navigation and design contracts.

## 2026-09-27T20:36:01Z
- [account-access] Closed BUG-AUTH-003 as resolved after updating session
  bootstrap to validate the slot access cookie before refreshing. Recorded
  that the current implementation is deployed to staging per user confirmation;
  the trigger for historical stale-token replays remains unknown.

## 2026-09-27T20:23:09Z
- [error-handling] Replaced the initial session-recovery loading copy with
  “Reconnecting…” and “We’re getting your session ready.” The dedicated
  network-failure copy is unchanged.

## 2026-09-27T18:12:04Z
- [web/session-recovery] Documented then implemented a dedicated full-page
  network failure state. It appears on the first detected fetch/network error,
  exposes **Refresh** for an immediate restore attempt, and retries in the
  background every 30 seconds without overlapping requests. Other ambiguous
  failures retain the four-attempt flow. No auth/token logic changed.

## 2026-09-27T17:32:35Z
- [web/session-recovery] Implemented four total restore attempts at 10-second
  intervals for ambiguous failures; cause-specific in-app modals; explicit
  restore-or-login after ordinary expiry; lifecycle fallback to another valid
  session or the public site; and Home after account switching. Applied the
  flow to app-shell, public, profile, post, username-chat, and login entry
  points. Updated AUTH-R-008/AUTH-R-040 and Account Access, Account Lifecycle,
  and Error Handling docs. No server auth, token, or session-validation logic
  changed. Browser and staging acceptance remain pending.

## 2026-09-27T16:30:31Z
- [error-handling] Distinguished ordinary session expiry from account
  deactivation/pending-deletion recovery. Lifecycle actions log out the
  initiating account and route to another valid session or public; other
  clients see the cause before the same fallback. Login remains the ordinary
  expiry fallback. Requirements only; no application behavior changed.

## 2026-09-27T16:13:24Z
- [error-handling] Clarified that the planned restore-or-login choice is an
  intentional UX enhancement to the current behavior in AUTH-R-008; that rule
  should be updated when the enhancement is implemented. Documentation only.

## 2026-09-27T16:07:42Z
- [error-handling] Recorded the agreed session-recovery UX: four attempts at
  10-second intervals for ambiguous failures, no restoration without a usable
  refresh token, Home after account switching, restore-or-login choice,
  equivalent Okay/close actions, consistent web entry-point behavior, and
  recovery within the originating surface. Requirements only; no auth or
  application behavior changed.

## 2026-09-27T15:43:26Z
- [error-handling] Recorded the user's session-validity definition, fallback
  order, and cached-shell expectation; clarified API-side refresh-cookie
  validation. Added a recommendation for four total attempts on ambiguous
  failures only, pending approval. No product behavior changed.

## 2026-09-27T15:04:42Z
- [error-handling] Documented six session-error presentation flows with draft
  copy: background recovery and “Take me back” for technical failures, and
  Okay-only modals for confirmed session/lifecycle failures. Recorded open UX
  decisions. No product behavior changed.

## 2026-09-27T14:52:22Z
- [error-handling] Defined full-page, toast, and modal as the only shared
  error-display types and added a draft template for each. Usage criteria
  remain open; no product behavior changed.

## 2026-09-27T14:48:53Z
- [error-handling] Added the proposed core boundary that errors and recovery
  stay within the originating public-site, web-app, or native mobile surface.
  No product behavior changed.

## 2026-09-27T14:43:07Z
- [error-handling] Created a template-based requirements draft, registered it
  in the documentation viewer, and captured the initial user-proposed session
  recovery modal requirement. No product behavior changed.

## 2026-09-27T14:33:44Z
- [docs] Moved the retired Session Handling note into `docs/archives/`, added
  it to the documentation viewer registry/search, and corrected its links to
  the canonical Account Access and Account Lifecycle units.

## 2026-09-27T14:18:22Z
- [account-access] Consolidated session entry, recovery cases, route-specific
  failure surfaces, and cross-tab behavior into the template-based unit.
  Retained `session-handling.md` as a deprecated pointer; no code changed.

## 2026-09-27T14:06:18Z
- [account-access] Documented the confirmed public-entry/session-recovery
  redirect-loop paths and the unknown browser-specific state as BUG-AUTH-007.
  Documentation only; no application code or auth behavior changed.

## 2026-09-27T13:30:24Z
- [subscriptions] Removed the public plans comparison page. The landing-page
  comparison link opens Settings, and legacy `/subscriptions` requests
  permanently redirect to `/settings/subscription`.

## 2026-09-27T13:07:53Z
- [public-entry] Refresh the redirect hint on session saves, including access
  token refreshes, and keep it positive when another remembered slot remains;
  write zero when clearing the last remembered slot.

## 2026-09-27T11:57:14Z
- [public-entry] Changed the web-origin redirect hint to a nonnegative integer:
  public routes redirect only for valid positive values; zero and invalid values
  render the public site. The cookie remains a redirect mechanism only.

## 2026-09-26T22:50:19Z
- [account-access] Added a read-only staging audit to BUG-AUTH-003: refresh
  reuse family counts, active session/token mismatches, latest slot-replacement
  sequence, and stale local-log limitations. Trigger remains unconfirmed.

## 2026-09-26T13:46:26Z
- [design-system] Set top-bar counter pills to 2px horizontal padding so the
  count stays visually centered inside a compact pill.

## 2026-09-26T13:44:23Z
- [account-access] Added a non-sensitive web-origin session hint. Public entry
  routes redirect to `/home` immediately when present; session restoration
  remains authoritative, with `/auth/entry-status` retained for legacy clients.

## 2026-09-26T13:33:29Z
- [design-system] Vertically centered the notification and message counter text
  within the top-bar pills by matching the line box to the 16px pill height.

## 2026-09-26T13:32:36Z
- [design-system] Changed active tab labels to bold white across shared, Settings,
  Profile, and Connections tabs; existing accent underlines remain.

## 2026-09-26T13:29:03Z
- [design-system] Set the signed-in top-bar logo artwork to 38px high and page
  titles to 18px, keeping the existing 40px control rail and icon sizing.

## 2026-09-26T13:22:52Z
- [operations] Started the local web app and API, with the API using staging
  configuration. Verified local health and staging DB connectivity. Production
  was already at migration head with no schema drift, so no DB migration was
  needed.

## 2026-09-26T13:15:19Z
- [design-system] Removed borders from top-bar unread-count pills and fixed
  their text color to white in both themes.

## 2026-09-26T13:13:46Z
- [design-system] Reduced signed-in top-bar icon glyphs from 24px to 20px,
  retaining their 40px hit areas. Updated product and implementation design
  contracts.

## 2026-09-26T13:10:43Z
- [account-access] Clarified that the availability endpoint decides whether
  to show the switcher from both the configured limit and available account
  count.

## 2026-09-26T13:07:02Z
- [account-access] Decoupled switcher visibility from the account-add limit.
  When a limit is lowered to one, already remembered accounts remain switchable;
  Add account is hidden, and the switcher is hidden only when one account is
  available. Added regression coverage for lowering the limit.

## 2026-09-26T12:53:21Z
- [account-access] The API now reports when `MAX_REMEMBERED_ACCOUNTS_PER_DEVICE=1`
  disables account switching. The web drawer hides switch/add controls while
  preserving ordinary sign-in and logout; added focused API coverage.

## 2026-09-26T12:44:44Z
- [account-access] Aligned session restoration and terminal recovery with
  Session Handling: acknowledge cause-specific notices before fallback, keep
  ambiguous failures retryable, and coordinate one notice across tabs with
  takeover. Updated acceptance and verification status.

## 2026-09-26T12:37:37Z
- [session-handling] Aligned AUTH-R-008, AUTH-R-013, and AUTH-R-040 with the
  documented public-entry, acknowledged termination, fallback, and cross-tab
  behavior. Recorded current local checks and pending staging acceptance.

## 2026-09-26T11:45:38Z
- [account-access] Made the selected account client-wide: adding or switching
  updates the shared slot and reloads other tabs. Confirmed termination now
  falls back to the most-recent valid remembered account or the public site;
  ambiguous failures remain recoverable. Storage removal also reloads tabs after
  terminal failure. Added regression acceptance criteria.

## 2026-09-26T11:22:15Z
- [account-access] Aligned AUTH-R-040 in `docs/rules.md` with public entry
  behavior: any non-empty access/refresh cookie, including another account
  slot's cookie, prompts restoration; actual session validation stays server-side.

## 2026-09-26T11:14:22Z
- [account-access] Updated the public entry hint to detect any non-empty
  access/refresh cookie, including per-account cookies when the selected slot
  is missing or stale. Added focused API coverage; selected-session validation
  and most-recent valid-session fallback remain authoritative.

## 2026-09-26T10:50:59Z
- [account-access] Applied Alembic migration `20260925_0059` to the staging
  database using `api/.env.staging`; confirmed revision at head and no schema
  drift. API/web code was not deployed; staging browser acceptance remains.

## 2026-09-26T10:39:52Z
- [account-access] Added an API regression test proving same-operation retries
  replay the same refresh cookie without forking the token family. Moved the
  refresh audit write after the rotation commit and corrected the legacy grace
  revocation call. Refresh tests, web type-check/lint, migration graph, and
  diff checks pass locally; no shared database was migrated.

## 2026-09-25T22:27:54Z
- [account-access] Persisted the refresh operation ID per account slot before
  sending a refresh request, reused it after interrupted or ambiguous attempts,
  and sent it to the API. Automated verification and staging acceptance remain
  pending; cookie names and scope are unchanged.

## 2026-09-25T22:18:00Z
- [account-access] Added deterministic refresh successors and API support for
  refresh operation IDs. Matching retries can resend the same refresh cookie
  without storing the raw token or forking the token family. Added nullable
  derivation-key and operation-ID columns. Web persistence of operation IDs,
  automated and staging verification remain open.

## 2026-09-25T22:04:01Z
- [account-access] Deferred the add-account limit follow-up, broader
  multi-account state isolation, and client-bound session project. Documented
  the proposed API/web refresh-retry redesign, preserved the current cookie
  contract, and recorded that staging session acceptance is still failing.

## 2026-09-25T21:57:46Z
- [account-access] Updated BUG-AUTH-003 with the user's reproduction that
  repeatedly interrupting page reload during session restoration can end the
  session. The exact browser request/response timing remains to be captured.

## 2026-09-25T21:47:34Z
- [account-access] Added BUG-AUTH-006 documenting that refresh-token grace
  replay can create multiple usable replacement rows in one token family.
  Recorded the confirmed API behavior separately from the still-unknown
  staging request origin.

## 2026-09-25T04:26:37Z
- [account-access] Clarified the planned client-bound session model: a user's
  conceptual userspace is just a collection of sessions, client identity may
  persist across logins, and each login receives a distinct session UUID.
  Validation must require proof of the associated client credential.

## 2026-09-25T04:16:13Z
- [account-access] Recorded a planned client-bound session validation change:
  each browser/mobile client context must have an opaque client identifier,
  and API validation must require that identifier together with the active
  session. Documented that this is not implemented and listed design and
  verification requirements.

## 2026-09-25T01:20:58Z
- [account-access/navigation] Restarted the stale local API process with the
  current staging configuration. Browser smoke checks confirmed auth recovery
  returned to the active feed, an authenticated Explore-to-Following transition
  stayed in app, and a reload with a valid access cookie validated via
  `/auth/me` without another refresh exchange. Corrected the bug/unit-doc
  statuses to keep remaining staging and operation-matrix checks explicit.

## 2026-09-25T01:00:36Z
- [account-access/navigation/chat] Added slot-scoped HttpOnly access-cookie
  restoration with session-bound JWT validation, reactive coordinated refresh,
  and most-recent-account fallback only after confirmed session termination.
  Public routes now render immediately while session hints resolve in the
  background. Added account-scoped root shell state, chat draft/pending-send
  retention, and client-message idempotency for navigation retries. Updated
  rules, architecture, bug records, and owning unit docs. Navigation remains
  partially open because the AppShell instance and every route-owned operation
  are not yet persistent or audited.

## 2026-09-24T22:54:37Z
- [account-access/navigation] Opened three production/staging reliability
  bugs: refresh-token instability across reloads, session restoration blocking
  the public landing page, and page-level shell remounts that lose in-progress
  work. Added planned fixes to the owning unit and architecture documents;
  corrected AUTH-R-008 to describe the current bootstrap-refresh exception.

## 2026-09-24T22:49:16Z
- [connections] Changed the empty-state supporting copy to “Your connections
  will appear here.” and recorded the view-specific empty-state copy in the
  Connections unit document.

## 2026-09-24T22:19:59Z
- [account-access/design] Moved remembered-account recovery choices into the
  shared modal, ordered the current account first, and kept account-list
  scrolling inside the dialog.

## 2026-09-24T22:13:07Z
- [account-access/design] Constrained session recovery actions to a shared
  centered width. Paired actions now use equal columns and the account-choice
  action spans the same group width.

## 2026-09-24T21:58:14Z
- [account-access] Removed silent automatic cross-account recovery after a
  terminal refresh failure. Recovery retains safe context and requires
  explicit account choice; refresh coordination now uses one captured slot for
  keys and requests. Persisted slot recency within normal and grace refresh
  transactions. Updated recovery UI contracts and bug records. TypeScript,
  Python syntax, and whitespace checks passed; staging acceptance remains open.
  Focused auth/recovery lint passed; the route-level lint still reports existing
  hydration-effect and dependency warnings in `app-shell-route.tsx`.

## 2026-09-24T21:23:52Z
- [account-access/navigation] Recorded the agreed, not-yet-implemented fix
  direction in the bug register and owning unit docs: coordinate and request
  refresh for the same captured slot, prevent silent account changes on
  terminal failure, preserve token reuse protection, and persist restored-slot
  recency in the refresh transaction.

## 2026-09-24T21:15:34Z
- [account-access] Documented two diagnosed staging defects: refresh-token
  reuse can trigger silent remembered-account fallback, and a successfully
  restored slot's recency update is not persisted. Added the staging database
  event sequence, reproduction steps, confirmed findings, remaining hypotheses,
  proposed fix areas, and verification requirements to the bug register.

## 2026-09-24T20:37:39Z
- [design/navigation] Hid the tablet/desktop side-drawer scrollbar indicator
  while preserving native vertical scrolling, preventing the bar from flashing
  during width changes.

## 2026-09-24T20:29:07Z
- [design/navigation] Defaulted the side drawer to collapsed before reading its
  saved preference, so refresh no longer flashes the expanded layout. Saved
  expanded preferences still take effect after the cookie is read.

## 2026-09-24T20:20:36Z
- [design/navigation] Added temporary hover expansion for a collapsed drawer
  on non-touch pointers at tablet and desktop widths; page alignment and saved
  hamburger state remain unchanged.

## 2026-09-24T20:06:35Z
- [design/navigation] Kept the Profile identity row clear of the active
  destination gray fill and matched the expanded account-switcher hover,
  focus, and open backgrounds to that shared gray.

## 2026-09-24T19:55:59Z
- [design/navigation] Finalized and documented the SideDrawer and TopBar
  refinements: mobile title/logo placement, 24px TopBar controls, unread count
  pills, and account-switcher overflow containment.

## 2026-09-24T19:18:39Z
- [design/navigation] Reduced the new-message and notification presence dots
  in the TopBar to 2×2px.

## 2026-09-24T19:15:50Z
- [design/navigation] Matched TopBar icon hover and keyboard-focus backgrounds
  to the active drawer item's theme-aware gray; retained accent-colored icons.

## 2026-09-24T19:12:07Z
- [design/navigation] Constrained the portaled account switcher to a
  viewport-safe width, kept long account labels from shifting trailing controls,
  and contained row hover backgrounds within the menu. Updated active design
  contracts and navigation/account-access documentation.

## 2026-09-24T19:07:47Z
- [design/navigation] Matched the mobile expanded drawer to the desktop layout,
  using the shared 256px width cap and removing its mobile-only footer divider;
  the drawer remains a viewport-constrained overlay.

## 2026-09-24T18:57:55Z
- [design/navigation] Replaced the Profile row label with the current user's
  `@username`; long usernames truncate before the account switcher.

## 2026-09-24T18:51:03Z
- [design/navigation] Finalized the drawer layout: 256px expanded and 77px
  collapsed widths, 16px outer padding, 44px full-width rows, 28px icon cells,
  20px-high auto-width glyphs, 16px row and label gaps, a fixed unpadded 44px
  Profile picture, a 14px/12px account-switcher icon, and a bottom-anchored
  footer. Synchronized active design and navigation documentation.

## 2026-09-24T17:56:12Z
- [design/navigation] Set each drawer navigation/action icon cell to 28×28px
  and aligned uniform 20px glyph boxes within it; excluded the Profile picture.

## 2026-09-24T17:50:00Z
- [design/navigation] Set the collapsed drawer width to 76px; retained the
  256px expanded width and fixed 16px padding in both modes.

## 2026-09-24T17:44:59Z
- [design/navigation] Set the collapsed drawer width to 96px and applied fixed
  16px padding on all four sides in both expanded and collapsed modes.

## 2026-09-24T01:00:11Z
- [design/navigation] Removed custom drawer padding, margins, and gaps in both
  states, retained existing colors and icon sizing, and set collapsed width to
  64px. Centered collapsed icon cells with the Profile avatar.

## 2026-09-24T00:47:10Z
- [design/navigation] Set drawer icon hit cells to 44×44px around 20px glyphs,
  retaining 8px row gaps. Constrained collapsed rows so icons remain centered
  with the Profile avatar.

## 2026-09-24T00:40:37Z
- [design/navigation] Set the drawer's expanded and collapsed outer left/right
  padding to the shared 16px inset token; kept vertical and control spacing.

## 2026-09-24T00:30:21Z
- [design/navigation] Matched the expanded Profile row to collapsed geometry:
  44px avatar, 52px row, and 16px row spacing above and before navigation.
  Added shared theme tokens and synchronized Navigation/design contracts.

## 2026-09-24T00:26:23Z
- [design/navigation] Moved drawer icon dimensions and spacing to generated
  shared theme tokens and updated the implementation contract. Drawer CSS uses
  shared selectors; no inline styles were added.

## 2026-09-24T00:23:37Z
- [fix/navigation] Added explicit 4px padding to the drawer's 28px icon cells
  while retaining 20px glyphs and 8px gaps between 28px navigation rows.
  Verified the collapsed drawer's computed styles in the live local app and
  clarified the CSS contract in the navigation and design documentation.

## 2026-09-23T23:03:28Z
- [bug/chat] Logged the staging `/chats/new` people-search failure shown in
  the user's screenshot. Root cause and endpoint response remain unknown;
  staging diagnosis is still required.

## 2026-09-23T23:01:46Z
- [test/chat] Recorded the user's report that one staging message send
  succeeded. The `/chats/new` flow remains under test and Phase 5 remains open.

## 2026-09-23T22:59:17Z
- [release/database] Applied the repository migration gate to the production
  database, upgrading chat schema from `20260924_0057` to `20260924_0058`.
  `alembic check` reported no schema drift; no application deployment or
  feature-flag change was made. Chat acceptance remains open.

## 2026-09-23T22:55:03Z
- [docs/design] Refreshed the last-edited metadata for Navigation, the design
  system, and its implementation contract after the TopBar sizing update.

## 2026-09-23T22:46:29Z
- [design/topbar] Increased the shared TopBar utility glyphs to 20px, page
  title to 20px/800, and expanded-search input/buttons to match the larger
  controls. Set ActionMenu row icons to 16px and preserved the Friink logo
  size. Updated the navigation and shared design contracts.

## 2026-09-23T22:39:40Z
- [docs/auth] Recorded the reported local staging API/database incident and
  the remembered-account recovery path found in the web/API code. Clarified
  that chat migrations do not modify auth sessions or account slots, and
  preserved the limits of what can be proven without the incident request log.

## 2026-09-23T22:17:03Z
- [release/chat] Applied the chat compatibility migration to the staging
  database using the repository migration gate. Alembic reports the staging
  database at head, and `alembic check` detects no schema drift. Chat Phase 5
  remains open for regression and staging acceptance verification.

## 2026-09-23T22:13:36Z
- [design/tabs] Adjusted the shared tab label size to `0.8rem` after visual
  review; active labels remain bold. Updated the shared design contracts.

## 2026-09-23T22:10:49Z
- [design/tabs] Doubled shared tab-label type size from `0.64rem` to
  `1.28rem` and made the active label bold. Updated the design system,
  implementation contract, and Navigation unit.

## 2026-09-23T22:00:31Z
- [auth/ux] Changed the session-restoration loading copy to “Reconnecting…”
  and “Just a moment while we get you back in.” Updated the Account Access
  and Profiles unit docs and the active session-recovery rule.

## 2026-09-23T21:44:20Z
- [chat/membership] Implemented policy and shared conversation behavior on
  the staging branch: active-membership authorization and lists, direct-chat
  resolution, per-member receipts, group notification fan-out, member-aware
  message/search access, and disabled-by-default group operations. Added the
  direct-pair compatibility migration and synchronized active policy and unit
  documentation. Verification/release remains open; migration `20260924_0058`
  is not applied.

## 2026-09-23T21:21:33Z
- [chat/discovery] Implemented the one-person `/chats/new` flow on staging:
  server-filtered people search, immediate and final eligibility checks,
  account-switch reset, neutral states, and responsive modal behavior.
  Updated Chat and Search unit docs and the active chat discovery rule.

## 2026-09-23T20:40:24Z
- [chat/routing] Implemented Phase 2 on `development`: canonical
  conversation-ID context loading, username compatibility redirects, the
  `/chats/new` reserved route, and `/chat/new` compatibility routing. Added a
  real API regression assertion and updated the active chat route contract.

## 2026-09-23T20:26:23Z
- [release/branches] Resolved the local staging-to-main documentation
  conflicts while preserving both branch histories and preparing a clean
  promotion path.

## 2026-09-23T20:12:01Z
- [release/database] Applied chat membership migration `20260924_0057` to
  staging and verified the schema, conversation-type enum, and two-member
  backfill. Production remains unchanged.

## 2026-09-23T20:05:58Z
- [api/chat] Added the development-only conversation membership foundation:
  direct/group conversation types, composite-unique membership rows, and a
  stable-ID backfill for existing direct conversations. Pair columns remain
  compatible for the later member-aware service migration.
## 2026-09-23T19:25:20Z
- [release/branches] Propagated the committed Chat gallery and conversation
  UX documentation to development and staging; verified both branch trees are
  identical and pushed both remote branches.

## 2026-09-23T14:05:10Z
- [docs/chat] Consolidated the `/chats/new` UX contract and five-workstream
  implementation breakdown, including compatibility redirects, modal history,
  validation loading behavior, account-switch reset, and chat-specific search.

## 2026-09-23T14:00:47Z
- [docs/chat] Reconciled planned chat autocomplete with the active Search
  visibility rule: unauthorized private, blocked, deactivated, and
  pending-deletion users remain excluded from suggestions.

## 2026-09-23T13:58:02Z
- [docs/chat] Recorded the settled `/chats/new` UX decisions: two-character
  search, scrollable identity-rich suggestions, private-account discovery,
  immediate plus final server validation, neutral unavailable states, pending
  request behavior, modal close navigation, and one-person selection.

## 2026-09-23T13:46:25Z
- [docs/chat] Documented the planned ID-based conversation routes, `/chats/new`
  one-to-one resolver flow, and five-deliverable group-ready backend plan.
  Kept group creation explicitly planned and server-disabled until launch.

## 2026-09-23T12:49:11Z
- [chat] Replaced messy attached-image rendering with a bounded responsive
  gallery supporting single-image containment, balanced multi-image tiles,
  `+N` overflow, and the existing full-screen viewer interaction.

## 2026-09-23T12:31:55Z
- [release/database] Applied Alembic migrations `20260923_0055` and
  `20260923_0056` to development, staging, and production; all three passed
  the migration gate with no schema drift. Promoted the verified notification
  implementation to all three release branches.

## 2026-09-23T12:12:55Z
- [web/notifications] Added the account-scoped General settings flow for
  enabling and disabling browser notifications, including permission states,
  service-worker registration, current-device revoke behavior, and safe
  notification click routing.

## 2026-09-23T12:03:13Z
- [api/notifications] Scoped push subscriptions to `(user_id, endpoint)` so
  multiple remembered accounts can independently enable notifications on the
  same browser. Documented the Security and Activity notification categories.

## 2026-09-23T11:50:36Z
- [api/notifications] Added push-subscription persistence and authenticated
  list, create/replace, and revoke APIs with ownership, origin, and payload
  validation tests.

## 2026-09-23T11:37:23Z
- [docs/notifications] Recorded the five-deliverable Web Push implementation
  plan and the 7–10 engineering-day production-ready target.

## 2026-09-23T02:06:46Z
- [docs/chat] Recorded the deferred mobile-first chat-list proposal to omit usernames from conversation rows while retaining them in conversation headers and profiles.

## 2026-09-23T01:56:17Z
- [release/database] Applied and verified the current Alembic head in development, staging, and production; confirmed the three release branches contain identical file trees.

## 2026-09-23T01:35:00Z
- [chat] Reworked conversation rows to use the full ProfileCard, a two-line message/date/state middle column, and an overflow menu for Mute, Archive, and Block.

## 2026-09-23T01:20:00Z
- [chat/media] Added chat image attachments using the post-media JPEG compression preset, with up to eight images per message and persisted message-media associations.

## 2026-09-23T01:10:05Z
- [chat] Updated conversation rows to show the latest message beside the participant name with an ellipsis and moved the relative date to the line below.

## 2026-09-23T01:03:06Z
- [connections] Limited the Requests tab to private signed-in profiles and normalized unauthorized direct Requests routes to All.

## 2026-09-23T01:00:04Z
- [profiles/composer] Enabled the standalone floating post composer on the signed-in user's own profile while keeping it hidden on other profiles.

## 2026-09-23T00:58:03Z
- [saved-profiles] Replaced text Follow/Requested/Following controls with the shared icon-only follow state actions.

## 2026-09-23T00:55:22Z
- [saved-profiles] Added Follow/Following and More actions for Remove from saved and Block user on available saved profiles.

## 2026-09-23T00:52:12Z
- [posts] Integrated owner-only post deletion into the post options menu with confirmation and feed/detail removal handling.

## 2026-09-23T00:44:25Z
- [profiles/saved] Fixed Profile saved and removal confirmations displaying with the error/red toast tone.

## 2026-09-23T00:39:31Z
- [saved-profiles] Replaced the CSS-drawn removal slash with Font Awesome's layered star and slash glyphs.

## 2026-09-23T00:35:20Z
- [saved-profiles] Removed duplicate saved-profile identity copy and added a visible star-with-slash removal control.

## 2026-09-23T00:29:26Z
- [development] Migrated the explicit local development database to migration head so saved-profile requests no longer fail to fetch.

## 2026-09-23T00:19:45Z
- [profiles/saved] Switched profile saving to the star action icon, changed the saved label to Remove from saved, and applied the pending local database migrations that caused the fetch failure.

## 2026-09-23T00:05:46Z
- [profiles/saved] Added private saved-profile actions, a Saved Profiles list, and neutral removable handling for unavailable accounts.

## 2026-09-22T23:50:18Z
- [development] Fixed localhost startup on Windows by making the web dev scripts use Next.js Webpack mode when the native SWC binding is unavailable.

## 2026-09-22T23:44:25Z
- [profiles/composer] Fixed Reply and Quote actions on profile posts so they open the shared contextual composer while keeping the standalone profile post composer hidden.

## 2026-09-22T23:41:02Z
- [composer] Removed browser-local draft persistence; composer text now clears when leaving its screen and is not restored on return.

## 2026-09-22T23:29:46Z
- [navigation/posts] Fixed post-detail routes incorrectly retaining the Home header title and drawer highlight by giving them their own contextual shell state.

## 2026-09-22T23:05:00Z
- [docs] Audited the completed session work and corrected stale post-media documentation that still described the retired horizontal slider; the Posts and Media units plus shared design contracts now match the responsive gallery/lightbox implementation and explicitly record the still-planned picker helper/counter.

## 2026-09-22T23:00:00Z
- [feed/media] Fixed tall media clipping by preserving the natural aspect ratio for single-image previews and constraining lightbox images with explicit intrinsic sizing.

## 2026-09-22T22:55:00Z
- [feed/media] Replaced the generic media modal with a dedicated full-viewport lightbox: dimmed backdrop, contained image stage, close/previous/next controls, counter, keyboard navigation, backdrop dismissal, and body-scroll locking.
- [docs/design] Updated the shared post-media design contract to describe the lightbox behavior.

## 2026-09-22T22:50:00Z
- [feed/media] Fixed individual post routes dropping media when mapping API responses; main and quoted media now remain visible after opening a post.

## 2026-09-22T22:45:00Z
- [feed/media] Fixed the `+N` media overflow affordance so it explicitly opens the viewer and cannot be swallowed by the surrounding post or quoted-post link.

## 2026-09-22T22:40:00Z
- [feed/media] Replaced the horizontal portrait-strip gallery with responsive one-to-four item layouts, overflow counts, and a full-screen image viewer with previous/next controls.
- [docs/design] Documented the shared post-media interaction contract.

## 2026-09-22T22:30:00Z
- [discovery] Removed the Professionals tab from the Directory UI and normalized unsupported `tab=professionals` URLs to All.
- [docs/discovery] Updated the directory unit and active rule registry.

## 2026-09-22T22:24:00Z
- [staff/control-panel] Shortened the header action label to `End CP session`.

## 2026-09-22T22:22:00Z
- [staff/control-panel] Added an action-menu option to end only the privileged Control Panel session and return to Home while preserving ordinary account access.

## 2026-09-22T22:18:00Z
- [staff/control-panel] Simplified the Staff and Users tabs to display only `Search for a user.` while the persistent Control Panel search workflow is being consolidated.

## 2026-09-22T22:14:00Z
- [staff/overview] Aligned overview metric rows with Settings composition: icon, title, description, and trailing database count.

## 2026-09-22T22:10:51Z
- [staff/overview] Replaced custom overview cards with two independent full-width shared list rows for Total users and Staff users, matching the authenticated design contract.

## 2026-09-22T21:58:44Z
- [staff/overview] Added the first database-backed Control Panel overview cards for total users and staff users, protected by the existing staff-access gate.
- [docs/staff] Documented the overview summary-card contract and persistent-search relationship.

## 2026-09-22T21:40:16Z
- [staff/control-panel] Reworked the local Control Panel Users surface with a dedicated search workspace, clear/reset behavior, selected-user profile access, explicit dark-theme controls, and safer username matching including `@` prefixes.
- [staff/auth] Serialized staff-access validation before loading user results so an expired privileged cookie cannot race the users request and leave stale “Staff session expired” copy after verification succeeds.

## 2026-09-22T13:25:23Z

- [auth/public-routing] Reopened and corrected BUG-AUTH-002 by centralizing
  public and authenticated route entry on `restoreAuthSessionForEntry()` and
  responding to cross-tab session restoration events.
- [docs/auth] Updated the defect register, account-access contract, and active
  session-restoration rule to distinguish the incomplete previous fix from the
  shared bootstrap correction.

## 2026-09-22T12:33:44Z

- [subscriptions] Completed the manual plan-change notification path: staff
  grants, changes, and returns to Free now create recipient-owned in-app
  notifications linking to Subscription settings, with safe plan and expiry
  copy rendered through the existing notification surfaces.
- [api] Added the subscription notification enum migration and focused
  lifecycle assertions; no external push delivery was introduced.
- [docs/subscriptions] and [docs/notifications] synchronized the active
  manual-access notification contract and remaining expiry-notification scope.

## 2026-09-22T12:20:04Z

- [docs/notifications] Documented the planned cross-platform Web Push
  requirements, platform-neutral setup UX, subscription lifecycle, delivery
  reliability, security boundaries, acceptance criteria, and open questions.
- [docs/stack] Recorded standard Web Push with VAPID as the planned push
  delivery approach; no runtime behavior changed.

## 2026-09-22T12:00:08Z

- [auth/public-routing] Added explicit session-checking UX to the public
  landing route: loading while checking, Home redirect on success, public
  content for confirmed signed-out visitors, and retryable recovery on
  transient failures.
- [docs/auth] Marked BUG-AUTH-002 resolved and synchronized account-access and
  active auth/navigation rules.

## 2026-09-22T11:55:05Z

- [docs/bugs] Added BUG-AUTH-002 for inconsistent public-route session
  detection across fresh tabs, including confirmed behavior, open diagnostics,
  proposed fix, and verification requirements.

## 2026-09-22T11:19:27Z

- [chat] Restored the authenticated session before loading an individual chat
  after a full browser refresh; terminal refresh failures still route to login.
- [docs/chat] Marked BUG-CHAT-001 resolved and documented the direct-chat
  refresh-session contract and verification requirements.

## 2026-09-22T11:11:46Z

- [docs/bugs] Replaced the placeholder with a draft defect-register format,
  agent instructions, and BUG-CHAT-001 documenting the individual-chat refresh
  redirect defect; synchronized the docs README and viewer label.

## 2026-09-22T10:46:15Z

- [chat] Removed compounded shell bottom padding from direct conversations and
  set a consistent 1rem gap between the final message and floating composer.
- [docs/chat] Synchronized the chat spacing contract across active rules, unit
  documentation, and shared design documentation.

## 2026-09-22T10:38:57Z

- [chat] Extended the fixed desktop chat-header surface across the main panel
  while preserving participant alignment with the centered chat column, so
  scrolling messages no longer show through at the capped column's side gaps.
- [docs/chat] Synchronized the chat scroll and desktop header-surface contract
  across the chat unit, active rules, and shared design contract.

## 2026-09-22T00:08:28Z

- [docs/workflow] Added a clearly marked draft workflow covering work types,
  statuses, side states, staging-based definition of done, reopening, and
  production smoke checks.
- [docs/bugs] Added a placeholder defect-register document and linked both
  new documents in the documentation README and viewer.

## 2026-09-21T23:59:54Z

- [docs/testing] Made production-parity staging the authoritative acceptance
  gate, clarified the definition of done, and limited production verification
  to smoke checks after promoting the exact staging-verified artifact.
- [docs/deployment] Updated the active release flow and retained the former
  full production-gate workflow as legacy history; synchronized architecture
  and notes with the same staging-gate policy.

## 2026-09-21T23:21:14Z

- [auth/session] Implemented stale remembered-slot capacity handling,
  slot-scoped web session coordination, terminal-session fallback across
  remembered accounts, and recent-account login preselection. Added targeted
  local API regression coverage and synchronized account-access rules/status;
  staging browser acceptance remains pending.

## 2026-09-21T22:02:08Z

- [docs/account-access] Added the staged development plan for the add-account
  limit mismatch, terminal-session recovery, and per-slot client-state
  isolation, including ordering, verification, and migration expectations.

## 2026-09-21T21:44:25Z

- [docs/notes] Recorded the open staging bug where Add account can report a
  remembered-account limit despite the browser showing one account after
  repeated refreshes, including the required API and log comparison.

## 2026-09-21T21:33:31Z

- [docs/account-access] Documented the planned multi-account terminal-session
  recovery flow, per-slot client-state isolation, recent-account login
  preselection, credential/challenge boundaries, and expected no-schema-change
  path. Active rules remain unchanged until implementation and verification.

## 2026-09-22T00:00:00Z

- [chat] Removed the nested chat scrollbar and fixed the participant header
  below the global top bar while messages use the document scrollbar.
- [docs/design] Synchronized the chat scroll contract with the fixed-header,
  document-scroll implementation.

- [chat] Fixed direct-chat scrolling so the centered chat column owns one
  contained native scrollbar and the participant header remains sticky without
  widening the content surface.
- [docs/design] Synchronized chat scroll rules across the implementation,
  design contracts, and product documentation.

- [docs/rules] Recorded the shared accent-colored compact pill contract for
  Professional and Friink Registered profile badges, including the side drawer.

- [profile-badges] Restored the shared accent-colored compact pill treatment
  inside the side drawer so Professional and Friink Registered badges retain
  consistent geometry and color.

## 2026-09-21T00:00:00Z

- [subscriptions/backend] Wired non-mutual chat requests and long-post
  validation to server-resolved entitlements. Subscription responses now
  expose active entitlement keys; updated chat/subscription documentation and
  targeted tests.

## 2026-09-21T00:00:00Z

- [rules/design] Removed the profile-setup JSX inline style, corrected the
  server-resolved subscription wording, aligned private-post quote behavior,
  assigned a unique TopBar rule ID, and marked the superseded auth-refresh
  rule in the rule history.

## 2026-09-21T00:00:00Z

- [docs/notes] Recorded the UI/UX consistency audit backlog, intentional
  contextual exceptions, and recommended cleanup order across buttons,
  subscription states, Control Panel surfaces, rows, icon controls, and
  recovery messaging.

## 2026-09-21T00:00:00Z

- [control-panel/subscriptions] Added a plan-change review summary showing the
  selected user, plan, duration, current assignment, and replacement effect
  before manual access is confirmed.

## 2026-09-21T00:00:00Z

- [docs/subscriptions] Documented the planned manual-subscription UX:
  confirmation summaries, staff/user visibility, lifecycle notifications,
  expiry behavior, paid-feature gating, and end-to-end staff and user flows.

## 2026-09-21T00:00:00Z

- [chat] Kept the direct-chat participant header sticky below the global top
  bar while preserving page-level conversation scrolling.

## 2026-09-21T00:00:00Z

- [chat] Moved direct conversation scrolling to the page viewport so the
  participant header and message history no longer use a nested message-only
  scrollbar; viewport-based read visibility is preserved.

## 2026-09-21T00:00:00Z

- [chat] Fixed the conversation-list response crash by passing the peer
  receipt cursor when computing the latest outgoing message state.

## 2026-09-21T00:00:00Z

- [rules/chat] Clarified that tab-owned chat states—Muted, Requests, and
  Archived—must appear only in their dedicated tabs, not as repeated row
  metadata.

## 2026-09-21T00:00:00Z

- [chat] Fixed conversation-row hierarchy by removing the duplicated profile
  identity, adding unread/receipt state copy, and making mute/archive actions
  borderless with accent hover and active states. Muted and Archived remain
  represented by their dedicated tabs.

## 2026-09-21T00:00:00Z

- [search] Implemented URL-backed sort and date refinement. Posts and Messages
  support relevance/newest/oldest sorting plus preset or custom inclusive date
  ranges; People remains relevance-only. The funnel modal now applies changes
  to the API-backed search request.

## 2026-09-21T00:00:00Z

- [search] Added a search-route funnel control between the query field and
  ActionMenu. It opens a shared Sort and filter modal with sort and date
  controls as a presentation-only UI; search behavior and API contracts are
  unchanged.

## 2026-09-21T00:00:00Z

- [docs/rules] Synchronized the active rulebook with this session's UI work:
  shared primary/secondary button semantics, ordered and regrouped Settings
  navigation, and the authenticated Subscription plan comparison and copy.

## 2026-09-21T00:00:00Z

- [subscriptions] Removed the redundant paid-plans availability note from the
  authenticated Subscription tab; individual `Coming soon` actions remain.

## 2026-09-21T00:00:00Z

- [subscriptions] Refined Free, Pro, and Pro+ plan copy from the PRD across
  the authenticated settings comparison and public plans page. Added the
  correct mutual-chat, professional-use, 512-character, directory, analytics,
  feed-boost, reduced-ads, and introductory-pricing details.

## 2026-09-21T00:00:00Z

- [settings/subscriptions] Simplified the Subscription tab by reducing the
  current-plan row to name, price, and access status, while leaving feature
  details in the plan rows. Removed the standalone Plans header/link row.

## 2026-09-21T00:00:00Z

- [settings/subscriptions] Added an authenticated plan comparison to the
  Subscription tab. The server-resolved current plan remains at the top, while
  Free, Pro, and Pro+ use the shared settings-row treatment; paid actions stay
  disabled as `Coming soon` until billing is active.

## 2026-09-21T00:00:00Z

- [settings] Reordered Settings tabs to General, Profile, Privacy & Safety,
  Account, and Subscription.

## 2026-09-21T00:00:00Z

- [settings] Reordered Account rows so email, password, sessions, and login
  requests come before passive account metadata and lifecycle actions.

## 2026-09-21T00:00:00Z

- [settings] Reordered Privacy & Safety rows into visibility, communication,
  and safety groups without changing the page structure or setting behavior.

## 2026-09-21T00:00:00Z

- [profiles] Promoted profile Edit, Follow/Unfollow, and Message actions to the
  primary button treatment while preserving the Message button's compact
  icon-only geometry.

## 2026-09-21T00:00:00Z

- [design] Simplified shared action-button treatments: primary buttons use a
  solid accent surface, while secondary buttons use a translucent accent
  surface with accent text. Contextual post actions and icon-only utility
  controls remain unchanged.

## 2026-09-21T00:00:00Z

- [reliability] Fixed blank public-page loads during slow or unavailable
  session refreshes by rendering public entry pages immediately and redirecting
  only after a successful refresh. Local development now points the web client
  at the local API on `http://localhost:8000`.

## 2026-09-18T16:45:00Z

- [docs] Clarified that local web development uses Next.js's automatic
  `web/.env.development` loading and local API development must explicitly
  pass `api/.env.development` to Uvicorn so the production `.env` file is
  never selected accidentally.

## 2026-09-18T16:39:19Z

- [operations] Aligned the web and API environment-file layout to three
  environment-specific files: production `.env`, staging `.env.staging`, and
  development `.env.development`. Removed the obsolete local/template files
  and mapped the web/API origins to their corresponding Friink domains.

## 2026-09-18T21:34:02Z

- [docs] Completed the documentation audit for the profile drawer navigation
  fix. Added the neutral other-profile drawer state to the design-system
  guidance and clarified the isolated Neon PostgreSQL target used by local
  development; existing rules, design contracts, and unit documentation remain
  linked and unchanged in ownership.

## 2026-09-18T21:27:55Z

- [navigation] Corrected shared drawer state so other-user profile routes have
  no active drawer item, while the signed-in user's own profile still activates
  Profile.

## 2026-09-18T21:26:00Z

- [docs] Added `WEB-R-017` and `NAV-R-006` to make the profile drawer
  highlight invariant discoverable in the active rules and navigation unit.

## 2026-09-18T01:15:00Z

- [navigation] Stopped browsing another user's profile from incorrectly
  highlighting the Home drawer item. Profile navigation now reflects the
  active profile route, leaving no drawer item highlighted for other-user
  profiles as documented.

## 2026-09-18T00:45:00Z

- [design] Made profile badges card-owned and conditional: `ProfileCard` now
  renders only active icon-only Professional and Friink Registered badges,
  with accessible hover labels for their meanings.

## 2026-09-18T00:15:00Z

- [discovery] Added Font Awesome icons to the shared profile badges:
  `fa-briefcase` for Professional and `fa-shield-halved` for Friink
  Registered. Both badges remain supported beside one profile name.

## 2026-09-17T21:11:18Z

- [docs] Audited the session changes across the agent log, changelog, design
  contracts, active rules, and affected unit documents; confirmed the current
  documentation set is synchronized with the implemented work.

## 2026-09-17T21:09:14Z

- [operations] Brought the Production database from `20260917_0049` to the
  repository head `20260917_0051` by applying the existing `0050` and `0051`
  migrations. The deployment migration gate completed with no schema drift.

## 2026-09-17T23:15:00Z

- [design] Corrected shared Tabs label alignment by using symmetric vertical
  padding so active and inactive labels are centered within their hit areas.

## 2026-09-17T23:00:00Z

- [design] Restored the shared Tabs active text color to the configurable
  accent color so it matches the active underline.

## 2026-09-17T22:45:00Z

- [design] Restored the subtle full-width bottom rule on the shared Tabs
  component while retaining the accent-driven animated active-tab underline.

## 2026-09-17T22:30:00Z

- [design] Updated the shared Tabs active underline to use the configurable
  accent color while retaining theme-aware black/white active text.

## 2026-09-17T22:15:00Z

- [design] Made the shared Tabs active label and sliding underline black in
  light theme and white in dark theme, including system-dark mode.

## 2026-09-17T22:00:00Z

- [design] Restored the shared Tabs sliding active-tab underline while keeping
  the full-width component bottom rule removed.

## 2026-09-17T21:45:00Z

- [discovery] Reused the shared profile badge treatment beside directory
  names and changed Chat, Follow/Unfollow, and More to borderless icon-only
  controls matching post-card actions.

## 2026-09-17T21:30:00Z

- [design] Corrected the shared Tabs treatment: restored the active-tab
  underline, removed the full-width component bottom rule, and removed the
  selected-tab background fill.

## 2026-09-17T21:15:00Z

- [discovery] Refined the Directory UI: removed the redundant heading copy,
  moved status badges into the row middle, and added right-side Chat,
  Follow/Unfollow, and More actions in the documented order.

## 2026-09-17T21:00:00Z

- [design] Updated the global Tabs treatment to remove the selected-tab
  underline and sliding indicator, using accent text with a soft background
  for the active state instead.

## 2026-09-17T20:50:00Z

- [discovery] Implemented the Directory UI-only slice: shell-level All,
  Professionals, and Friink Registered tabs; responsive shared result rows;
  profile links; About text; and registration-status presentation. Backend
  eligibility, listing, and real directory data remain pending.

## 2026-09-17T20:40:00Z

- [search] Moved the Search scope tabs to the application shell so they span
  the full main panel while search results remain inside the capped content
  box.

## 2026-09-17T20:35:05Z

- [saved] Moved the Saved `Posts`/`Profiles` tab strip to the application
  shell so it spans the full main panel while saved content remains capped.

## 2026-09-17T20:30:10Z

- [search] Replaced bespoke search scope buttons with the shared `Tabs`
  component and removed duplicate search-only styling.

## 2026-09-17T20:26:40Z

- [search] Fixed the Search route header so its persistent query field no
  longer forces the optional suggestions dropdown open.

## 2026-09-17T20:20:18Z

- [search] Fixed the Search route header so its persistent query field no
  longer forces the optional suggestions dropdown open.

## 2026-09-17T20:20:18Z

- [search] Fixed dynamic search-route query propagation so submitted queries
  render the real Search surface and hydrate the input instead of falling back
  to the no-query placeholder.

## 2026-09-17T20:12:00Z

- [search] Added the MVP scope-control UX with All/People/Posts/Messages
  controls, URL-persisted selection, and API-side People/Posts filtering.
  Existing shared result rows and PostgreSQL search remain in use.

## 2026-09-17T20:00:36Z

- [docs/search] Recorded the rationale for the simple Search MVP in the Search
  unit and `docs/notes.md`: use PostgreSQL and existing permission data for
  People, Posts, and permitted Messages now, while preserving an API boundary
  for a future dedicated provider if measured scale requires it.

## 2026-09-17T19:58:08Z

- [docs/search] Defined the agreed MVP boundary: PostgreSQL-backed People,
  Posts, and Messages search with simple scope shortcuts, reliable query/result
  states, and basic pagination. Moved hashtags, global conversations, live
  personalized suggestions, highlighting, advanced ranking, analytics, and
  personalization to Planned.

## 2026-09-17T19:32:21Z

- [docs/search] Clarified that Search is a cross-cutting unit spanning people,
  posts, messages, conversations, and hashtags; Discovery remains focused on
  the professional directory.

## 2026-09-17T19:27:34Z

- [docs/search] Reassigned cross-surface search to a dedicated Search unit.
  Discovery now owns the professional directory and links to Search for
  people, posts, messages, conversations, and hashtag search behavior.

## 2026-09-17T19:27:34Z

- [docs/search] Documented the search gap-closure plan in the existing
  Discovery unit. Confirmed that a new Search unit is unnecessary because
  Discovery already owns search scope, UX, API behavior, acceptance criteria,
  limitations, and verification evidence.

## 2026-09-17T19:17:54Z

- [docs] Reconciled Discovery, Rules, Profiles, and Subscriptions documentation
  with the current implementation state. Search is now documented as partial
  pending a passing authenticated end-to-end flow; stale planned/placeholder
  references for registration and directory rules were corrected.

## 2026-09-17T02:33:52Z

- [docs/search] Recorded that the PostgreSQL search implementation is committed
  and pushed to both `development` and `staging`; staging route smoke testing
  confirms the authenticated `/search` endpoint is deployed.

## 2026-09-17T03:35:00Z

- [search] Added PostgreSQL-backed global and Messages search with trigram
  indexes, permission-aware API queries, real web results, and development/
  staging migration `20260917_0051`.

## 2026-09-17T03:15:00Z

- [release] Applied and verified Alembic head `20260917_0050` on both the
  development and staging databases. Pushed commit `102bd9b` to both matching
  remote branches; production was not changed.

## 2026-09-17T03:05:00Z

- [docs/search] Confirmed that search is owned by the Discovery unit and
  recorded its global/contextual scope, Messages search scope, actionable
  suggestions, permission boundaries, and indexed/paginated performance rules.

## 2026-09-17T02:55:00Z

- [web/navigation] Expanded the opened mobile search surface to the viewport
  gutters without changing desktop sizing or the search-route layout.

## 2026-09-17T02:45:00Z

- [docs/search] Recorded search ownership and requirements in Discovery and
  Navigation: global Home search, contextual surface search, actionable
  suggestions, Enter-to-results behavior, permission-aware indexed results,
  and Messages search scope.

## 2026-09-17T02:35:00Z

- [web/navigation] Made the shared search control available beside the Actions
  menu on contextual screens and expanded it across the search route between
  Back and Actions.

## 2026-09-17T02:25:00Z

- [dev] Started the local API with `api/.env.development` and the local web
  client on port 3000 using Webpack compatibility mode.

## 2026-09-17T02:15:00Z

- [docs/discovery] Documented the planned directory tabs, shared profile-row
  layout, combined registration labels, empty states, random initial ordering,
  and future profile-location/account-location fallback.

## 2026-09-17T02:05:00Z

- [web/registration] Added the owner-profile Actions menu application flow,
  Institute and Credential ID modal, pending/cancel state, and user-facing
  registration notification copy.

## 2026-09-17T01:50:00Z

- [web/design] Darkened the shared dark-theme scrollbar thumb and hover state
  while leaving the light-theme scrollbar unchanged.

## 2026-09-17T01:35:00Z

- [web/control-panel] Added the Professional Registration staff tab using
  reusable profile-card and list-row components, oldest-first request rows,
  search across registration fields, status filters, profile links, and
  confirmation modals for approval, rejection, and revocation.

## 2026-09-17T01:15:00Z

- [docs/professional-directory] Corrected UX and business-rule documentation:
  registered badges may be hidden, the directory is currently a professional
  listing without categories, registration is independent of subscription,
  and registration email notifications use the existing configured delivery path.

## 2026-09-17T01:00:00Z

- [web/settings] Strengthened the shared CSS hide rule for the retained Accent
  color component so later settings-row layout rules cannot re-display it.

## 2026-09-17T00:50:00Z

- [web/notifications] Softened unread notification rows to a muted neutral
  theme surface and added consistent vertical spacing in the dropdown.

## 2026-09-17T00:40:00Z

- [web/design] Set shared profile-card picture borders to white in light theme
  and `#111111` in dark theme, matching the dark background without accent color.

## 2026-09-17T00:30:00Z

- [api/professional-registration] Added the development-only backend foundation for self-declared professional status, staff-managed Friink registration, registration preferences, directory eligibility, and in-app/email status notifications. Applied migration `20260917_0050` to the development DB; registration application is no longer a subscription entitlement.

## 2026-09-16T23:44:00Z

- [docs/product] Replaced professional verification terminology with
  registration terminology across current product and design documentation;
  the planned staff-managed status is now `Friink Registered`.

## 2026-09-16T23:31:51Z

- [web/feed] Reverted the previous in-place post-feed update after it caused
  newly created posts to appear immediately at the top instead of following the
  existing feed loading behavior.

## 2026-09-16T23:26:25Z

- [web/feed] Kept Home mounted after publishing a normal post so the
  server-confirmed post appears in place without a full route reload or feed
  loading blink; non-Home posting still returns to canonical Home Explore with
  scroll preservation.

## 2026-09-16T23:23:27Z

- [docs/product] Documented the approved Friink verification direction: any
  user may apply with Institute and Credential ID, staff can approve/reject/
  revoke with decision messages, and Pro/Pro+ gates directory visibility
  rather than application submission.

## 2026-09-16T23:07:25Z

- [web/design] Replaced the accent-colored scrollbar thumb and hover state
  with muted-neutral theme-aware colors for light and dark surfaces.

## 2026-09-16T23:05:59Z

- [web/settings] Hid the Accent color row from General settings without
  removing its component, local preference state, or app-shell accent behavior.

## 2026-09-16T23:03:34Z

- [web/navigation] Removed the TopBar preview's centered `76rem` inner cap;
  the shared top-bar rail now fills the viewport while retaining its edge
  padding and existing action alignment.

## 2026-09-17T00:00:00Z

- [release] Applied migration `20260917_0049` and verified Alembic head/check
  on the isolated development, staging, and production databases; promoted
  the release through `development`, `staging`, and `main`.

## 2026-09-17T00:00:00Z

- [web/design] Added a shared CSS scrollbar treatment for the platform while
  preserving native scrolling and accessibility behavior.

## 2026-09-17T00:00:00Z

- [web/notifications] Limited the visible TopBar notification dropdown to
  eight rendered rows; additional unread notifications remain available by
  scrolling the list.

## 2026-09-17T00:00:00Z

- [web/auth-ux] Fixed a hydration regression in optimistic session bootstrap
  by deferring browser-only cached-user hydration until after mount.

## 2026-09-17T00:00:00Z

- [web/notifications] Fixed the active notification dropdown’s constrained
  layout so its list scrolls inside the available viewport space while the
  footer remains visible; geometry now also tracks top-bar reflow.

## 2026-09-17T00:00:00Z

- [web/auth-ux] Added frontend-only optimistic session bootstrap. The app can
  mount from safe cached user metadata while the existing HttpOnly-cookie
  refresh runs, without treating cached metadata as authentication.

## 2026-09-17T00:00:00Z

- [web/notifications] Made the TopBar notification dropdown calculate its
  maximum height from its actual rendered top edge instead of a fixed top-bar
  height token, keeping the scrollable list within the available viewport.

## 2026-09-16T22:42:00Z

- [web/navigation] Constrained the search suggestions dropdown to the active
  search bar width so it cannot extend beyond the search control.

## 2026-09-16T22:38:00Z

- [web/notifications] Made the active TopBar notification dropdown responsive
  to viewport width and height; long unread lists now scroll inside a viewport-
  bounded menu while keeping the footer visible.

## 2026-09-16T22:34:00Z

- [web/feed] Removed the refresh control's duplicate horizontal inset so it
  aligns with the feed body and floating composer without changing the shared
  content-column width.

## 2026-09-16T22:30:18Z

- [diagnosis] Investigated missing older posts. The professional badge change
  only adds an additive response field and does not alter post filtering,
  ordering, or pagination. The local API session was invalid and the current
  database contains only one active post total for `muflah`.

## 2026-09-16T22:26:59Z

- [web/navigation] Restored search expansion/submission, chat unread dots, and
  the notification unread dropdown inside the newer TopBar visual treatment.
- [docs/navigation] Updated the navigation, discovery, and design contracts
  to describe the active TopBar behavior.

## 2026-09-16T22:09:49Z

- [web/api] Completed migration `20260917_0049` and propagated the professional
  badge through data-backed profile cards across posts, quoted posts, likes,
  connections, chat, notifications, blocked users, and account surfaces.
- [data] Audited the live schema: the user badge column is present and the
  migration is current; professional entitlement keys remain separate from
  badge visibility.

## 2026-09-16T21:55:52Z

- [web/api] Implemented the professional profile badge preference. Users can
  enable `Show you are a professional on Profile` for professional networking;
  the server persists the choice and public profiles render the `Professional`
  badge next to the displayed name.

## 2026-09-16T21:40:52Z

- [docs/settings] Specified that the opt-in professional badge appears next
  to the user's displayed name on their public profile.

## 2026-09-16T21:38:35Z

- [docs/settings] Documented the planned conditional professional-profile
  badge setting under General > How I use Friink, including its opt-in,
  hidden-by-default, and non-entitlement behavior.

## 2026-09-16T21:40:00Z

- [web/ui] Positioned shared tab scroll arrows flush against the tab-strip
  edges so they no longer show an inset gap.

## 2026-09-16T21:30:00Z

- [web/ui] Fixed shared tab scroll arrows: the right arrow now disappears at
  the end of the strip, and arrow controls fit within the tab bar.

## 2026-09-16T21:18:38Z

- [web/design] Hid the legacy Header and NavigationBar for TopBar evaluation
  without deleting or unmounting either component; removed their reserved
  layout gap.

## 2026-09-16T21:20:00Z

- [web/design] Updated shared profile-picture avatar borders to use the
  current accent color consistently across themes.

## 2026-09-16T21:14:24Z

- [web/chat] Added a recoverable chat-list error state so conversation API
  timeouts no longer surface as an uncaught Next.js runtime overlay.

## 2026-09-16T21:02:00Z

- [web/design] Kept the compact Home-linked logo and centered title visible in
  every TopBar preview mode and matched its surface to the side drawer.

## 2026-09-16T20:57:55Z

- [web/design] Made the TopBar preview functional in both home and
  contextual modes while retaining the existing Header and NavigationBar.
  Contextual Back and ActionMenu now use AppShell state and callbacks.

## 2026-09-16T20:55:00Z

- [web/design] Reduced the visible TopBar mark to `1.5rem` while preserving
  its `2.5rem` accessible hit area; documented the planned Back/title/Action
  Menu contextual layout.

## 2026-09-16T20:50:00Z

- [web/design] Changed the TopBar preview from the full wordmark to the
  compact theme-aware Friink mark.

## 2026-09-16T20:45:00Z

- [web/design] Removed the redundant centered `FRIINK` label from the TopBar
  preview so the context area shows only the current screen title.

## 2026-09-16T20:40:00Z

- [web/design] Made the TopBar preview logo theme-aware: light surfaces use
  `logoFullBlack.svg` and dark surfaces use `logoFullWhite.svg`.

## 2026-09-16T20:37:01Z

- [web/design] Added a functional unified `TopBar` preview over the existing
  Header with consistent context, menu, Search, Chat, and Notifications areas.

## 2026-09-16T20:30:00Z

- [web/design] Removed the visible side outline from the shared content box;
  layout depth now comes from spacing and surface contrast rather than lines.

## 2026-09-16T20:26:17Z

- [web] Removed browser-default underlines from shared primary and secondary
  button links, including session recovery actions.

## 2026-09-16T20:23:41Z

- [web/design] Applied a shared visual polish pass: slightly larger type,
  improved line-height and action spacing, subtle content-panel depth, calmer
  feed hover treatment, clearer profile-tab hierarchy, and consistent motion.

## 2026-09-16T20:03:49Z

- [web] Replaced blank profile/session bootstrap states with an explicit
  restoration screen and in-place retry for recoverable API failures.

## 2026-09-16T04:30:00Z

- [web] Moved the other-user profile Block action into the shell-owned
  contextual NavigationBar overflow menu and removed the detached profile-row
  menu.


## 2026-09-16T04:15:00Z

- [release/docs] Recorded the signup criteria and profile-action fixes in the
  active Rules registry, then prepared the web-only changes for development and
  staging. No database migration is required for this release.


## 2026-09-16T04:00:00Z

- [web] Fixed profile connection actions so labeled controls such as Follow
  use one-line text-button geometry instead of icon-only grid sizing. Message
  and More remain icon-only controls.


## 2026-09-16T03:45:00Z

- [web] Aligned signup username guidance with password criteria and added
  accent feedback when the complete username rule is satisfied. Updated the
  account-access and shared design contracts.


## 2026-09-16T03:35:00Z

- [release] Pushed the verified implementation and documentation release to
  both `development` and `staging`. The staging Alembic migration gate applied
  the current schema and reported no pending operations.


## 2026-09-16T03:25:00Z

- [docs] Reconciled the active Rules registry with the borderless FeedPost
  Share/More utility contract and its Feed/design documentation.


## 2026-09-16T03:15:00Z

- [web] Removed the visible focus/hover outline from the plain FeedPost
  Share/More icon controls so they no longer resemble bordered buttons.


## 2026-09-16T03:05:00Z

- [web] Tightened the FeedPost header utility pair: removed the extra reserved
  right padding, restored the documented 12px gap, and reset inherited
  standard-button minimum dimensions from the plain Share/More controls.


## 2026-09-16T02:40:00Z

- [web] Fixed notification read-state races: stale polling cannot restore the
  bell dot or reclassify locally read notifications as new while read actions
  settle. Updated notification rules and unit documentation.

## 2026-09-16T02:18:00Z

- [web] Corrected the FeedPost header utility pair to Share then More, with
  shared vertical centering and a 12px gap inside the content inset.

## 2026-09-16T02:02:00Z

- [web/design] Added the shared 8px gap for icon-and-text primary and secondary
  buttons, excluding icon-only controls, and documented the global contract.

## 2026-09-16T01:48:00Z

- [web] Refined shared post controls so the four bottom actions span from the
  content edges, and reordered the header utilities to overflow then share with
  a 12px gap.

## 2026-09-16T01:32:00Z

- [web/api] Fixed profile post/reply loading by passing pagination arguments to
  the API with their correct names. Profile feeds now load author-scoped posts
  instead of receiving a server error. Updated the shared FeedPost action row
  to use the full content width with even spacing and refined the post-header
  utility spacing. Documented the profile and feed contracts.

## 2026-09-16T01:18:28Z

- [subscriptions] Added the first manual-plan-management UX slice: live staff
  user search, lifecycle-aware user detail/history, plan adjustment with
  preset/custom/no-expiry options, renewal extension, revoke, and a
  server-resolved Settings summary. Enforced inactive-account mutation
  boundaries and fixed local development staff-cookie behavior. Updated the
  subscription, Settings, Staff Admin, and active rules documentation.

## 2026-09-16T00:55:00Z

- [web] Fixed the feed prepend path to preserve scroll position after new posts
  without calling `flushSync` inside a React lifecycle effect.

## 2026-09-16T00:49:02Z

- [api] Replaced the hardcoded superadmin permission set with database-backed
  permission resolution, added subscription and professional-status permissions,
  and authorized subscription administration through `subscriptions.manage`.

## 2026-09-16T00:40:27Z

- [docs] Made the database-backed role and permission architecture explicit:
  permission definitions, role ownership, and assignments must not be
  hardcoded, and recorded the current superadmin shortcut as a migration gap.

## 2026-09-16T00:32:10Z

- [docs] Documented the agreed subscription UX across Subscriptions, Staff
  Admin, Settings, Account Lifecycle, and the shared design contracts,
  including manual assignment, expiry, notifications, professional status,
  profile-badge preferences, and planned billing boundaries.

## 2026-09-16T00:20:47Z

- [docs] Expanded the Subscriptions unit with the Free, Pro, and Pro+ plan
  definitions, manual-admin assignment behavior, and explicit future-billing
  boundaries.

## 2026-09-16T00:10:23Z

- [development] Assigned the existing `superadmin` role to the development
  `admin@friink.com` account.

## 2026-09-16T00:04:27Z

- [development] Provisioned the reserved staff admin account
  `admin@friink.com` / `@admin` in the development database using the guarded
  bootstrap command and the user-provided initial password.

## 2026-09-15T23:49:03Z

- [web] Added the shared accessible `Beta` badge and applied it only to the
  account-switcher header while that feature continues to stabilize.

## 2026-09-15T23:43:02Z

- [development] Migrated the isolated development database to the current
  Alembic head so the API model and database schema are aligned.

## 2026-09-15T23:34:06Z

- [development] Corrected `api/.env.development` to use the local frontend
  origin and development environment, with all OTP controls disabled.

## 2026-09-15T23:19:08Z

- [docs] Added an explicit root agent rule requiring product and UX changes
  to update their relevant unit document, or create and register one from the
  documentation template when no unit document exists.

## 2026-09-15T23:19:08Z

- [docs] Documented the shared post-like unavailable state, its privacy-safe
  copy, route-level and authenticated-shell placement, and non-disclosure
  behavior in the Posts unit and design contracts.

## 2026-09-15T23:14:48Z

- [web] Replaced the 404-styled unavailable-post route screens with a shared,
  post-like unavailable state that explains private, deleted, and inaccessible
  posts without exposing a technical error code.

## 2026-09-15T23:00:01Z

- [docs] Added the trailing slash to the Product units navigation and index
  breadcrumb to make its directory nature explicit: `/units/`.

## 2026-09-15T23:00:01Z

- [docs] Removed the `/` breadcrumb from the virtual Home introduction;
  breadcrumbs now appear only for documentation paths and unit indexes.

## 2026-09-15T23:00:01Z

- [docs] Fixed the new inline viewer home so the empty Home route renders the
  short introduction instead of falling through to an empty-path fetch.

## 2026-09-15T23:00:01Z

- [docs] Simplified the documentation viewer home to a short inline
  introduction, removed `README.md` from viewer navigation and search, and
  deleted the redundant `docs/home.md` file.

## 2026-09-15T22:49:24Z

- [docs] Changed the documentation viewer header Home and logo links to use
  `#doc=home.md`, preventing the implementation filename `index.html` from
  appearing in the URL.

## 2026-09-15T22:49:24Z

- [docs] Replaced leaked virtual breadcrumb/index hash identifiers with the
  semantic virtual paths `/` and `/units`.

## 2026-09-15T22:49:24Z

- [docs] Adjusted directory-style index links so hover and focus change only
  font color; removed the filled hover background to keep the treatment theme
  neutral in dark mode.

## 2026-09-15T22:49:24Z

- [docs] Replaced the Documentation and Product units index prose and bullet
  lists with plain directory-style links showing their exact source paths.

## 2026-09-15T22:42:50Z

- [docs] Simplified documentation breadcrumbs to show only the exact current
  source path, removing hardcoded Home and section prefixes.

## 2026-09-15T22:42:50Z

- [docs] Aligned sidebar section labels and breadcrumb parent labels with the
  documentation hierarchy: the root documentation section is `/` and Product
  units is `/units`.

## 2026-09-15T22:42:50Z

- [docs] Restored the muted breadcrumb text color for the current document
  path so it matches the older breadcrumb treatment while retaining the exact
  source-path labels.

## 2026-09-15T22:39:25Z

- [docs] Updated documentation viewer breadcrumbs to show the exact source
  paths, including `/home.md`, `/rules.md`, and `/units/<name>.md`, while
  preserving the existing static hash-based navigation.

## 2026-09-15T22:05:46Z

- [docs] Fixed the documentation viewer's navigation grouping after adding
  Deployment: core documents are now classified by their `units/` path instead
  of a hardcoded positional slice, so Notes and future core documents remain
  under Documentation.

## 2026-09-15T22:02:00Z

- [docs] Added `docs/deployment.md` as the canonical active deployment guide
  for environment flow, Alembic migration gates, release checks, and
  configuration boundaries. Replaced duplicated current-head guidance with
  links, synchronized agent guidance and the documentation viewer, and aligned
  the staging OTP policy.

## 2026-09-15T21:56:09Z

- [docs] Restored `docs/home.md` as the documentation viewer's Home content
  and synchronized the current documentation references with their archived
  locations. Corrected the API environment notes, migration-head reference,
  archive index links, and mobile-auth archive pointer.

## 2026-09-14T23:07:16Z

- [api] Replaced the generic root `Hello, World!` response with a minimal
  service identity JSON response and added a dependency-free `/health`
  liveness endpoint; `/health/db` remains the database readiness check.

## 2026-09-14T23:07:16Z

- [deployment] Restored `api/requirements.txt`, which had been deleted by the
  latest staging cleanup commit and prevented Vercel from installing the
  dependencies required by `scripts/migrate_before_deploy.py`.

## 2026-09-13T00:16:39Z

- [docs] Fixed mobile overflow in the documentation viewer by allowing long
  implementation paths, identifiers, and other unbroken text in articles to
  wrap within the content surface.

## 2026-09-13T00:12:36Z

- [docs] Fixed Markdown list rendering in the viewer so indented wrapped
  lines remain part of their preceding list item instead of becoming stray
  paragraphs between bullets.

## 2026-09-13T00:10:48Z

- [docs] Added the two explicit verification-discipline rules from the root
  agent guidance to `docs/testing.md`: targeted verification by default and
  mandatory real request/response checks for new or changed API endpoints.

## 2026-09-13T00:07:42Z

- [docs] Updated the documentation viewer to bypass browser caching when
  fetching Markdown, so edited documents appear without a hard refresh.

## 2026-09-13T00:05:14Z

- [docs] Made `docs/testing.md` the canonical shared testing guide, covering
  API, web, browser, deployment, acceptance, traceability, and release gates.
  Added root README and documentation-agent pointers to the guide.

## 2026-09-13T00:00:51Z

- [docs] Updated root agent guidance to point documentation work to
  `docs/AGENTS.md` and require keeping `docs/index.html` synchronized with
  documentation files.

## 2026-09-12T23:58:37Z

- [docs] Updated the documentation viewer navigation to include `AGENTS.md`
  and remove `template.md` from the sidebar and search registry.

## 2026-09-12T23:56:58Z

- [docs] Added a documentation-viewer synchronization rule requiring
  `docs/index.html` to be updated when documents are added, renamed, moved,
  archived, or removed.

## 2026-09-12T23:53:27Z

- [docs] Added `docs/AGENTS.md` with documentation source-of-truth boundaries,
  mandatory template usage, evidence rules, consistency guidance, and
  verification requirements.

## 2026-09-12T23:43:18Z

- [docs] Added the existing Friink favicon to the documentation viewer.

## 2026-09-12T23:41:32Z

- [docs] Made the sidebar section-heading typography explicit so the
  `#nav a` link rule cannot make it bold. Section headings now use the body
  font at 16px regular weight; document links remain 14px bold.

## 2026-09-12T23:40:05Z

- [docs] Restyled sidebar section headings to 16px regular text while
  document links remain 14px and bold.

## 2026-09-12T23:37:16Z

- [docs] Fixed sidebar section-heading hover styling so headings keep a
  transparent background and only change text color to brand green. Reduced
  section-heading text to 12px while document links remain 14px.

## 2026-09-12T23:33:16Z

- [docs] Added clickable Documentation and Product units sidebar headings.
  Section headings retain the muted section color by default and use brand
  green on hover or when active.

## 2026-09-12T23:29:53Z

- [docs] Changed the mobile documentation drawer to full width with a
  single-column navigation. The hamburger now becomes a Font Awesome X only
  while the drawer is open on mobile; desktop remains unchanged.

## 2026-09-12T23:26:17Z

- [docs] Styled the full-width zoom Reset button with the same themed border,
  transparent background, typography, text color, and hover/focus behavior as
  the other viewer controls.

## 2026-09-12T23:25:24Z

- [docs] Fixed mobile header grouping so the search and settings icons remain
  adjacent at the right side. When search opens as an overlay, settings keeps
  its right-side alignment.

## 2026-09-12T23:23:58Z

- [docs] Fixed the mobile sidebar by making it a fixed drawer overlay below
  the header instead of a normal-flow block that pushed page content into the
  drawer area.

## 2026-09-12T23:22:38Z

- [docs] Fixed mobile header alignment when search opens by reserving the
  right-side position for the settings control. Standardized header icon size
  to 1rem across desktop and mobile.

## 2026-09-12T23:20:39Z

- [docs] Reworked viewer zoom controls so `−`, percentage, and `+` form one
  row while Reset is a full-width control beneath them. Reset is disabled at
  the default 100% zoom.

## 2026-09-12T23:19:45Z

- [docs] Improved mobile documentation-viewer behavior: the header now uses a
  search icon that opens the search field on tap, and the sidebar starts
  collapsed on mobile widths.

## 2026-09-12T23:15:53Z

- [docs] Replaced the implicit clickable zoom percentage with a visible
  `Reset` button. The percentage is now a read-only status display.

## 2026-09-12T23:15:04Z

- [docs] Fixed System-mode theme styling for the custom theme dropdown and
  improved mobile responsiveness by wrapping the header, moving search to a
  full-width row, tightening mobile spacing, and scaling down small-screen
  controls.

## 2026-09-12T23:11:12Z

- [docs] Changed viewer zoom to browser-like page scaling so the whole
  documentation surface scales consistently. Made the current zoom percentage
  a reset control that returns directly to 100%.

## 2026-09-12T23:10:04Z

- [docs] Replaced the native Theme select in the documentation viewer with a
  styled accessible dropdown. It now follows the viewer design consistently,
  preserves System/Light/Dark selection, and supports keyboard navigation.

## 2026-09-12T23:07:08Z

- [docs] Added a System theme option to the documentation viewer. System mode
  removes the explicit theme override and follows the browser/OS color-scheme
  preference; Light and Dark remain explicit overrides.

## 2026-09-12T23:04:59Z

- [docs] Added a right-aligned gear settings menu to the documentation viewer
  with persistent Light/Dark theme selection and font-size zoom from 50% to
  150% in 10% increments, defaulting to 100%.

## 2026-09-12T22:57:00Z

- [docs] Refined documentation sidebar links to use a bold 14px label and a
  2px gap between adjacent items.

## 2026-09-12T22:54:49Z

- [docs] Added a built-in Documentation index to the viewer. The
  Documentation breadcrumb now opens a list of core documentation files, with
  each entry linking to its rendered document.

## 2026-09-12T22:52:35Z

- [docs] Scoped uppercase sidebar styling to the sidebar so breadcrumb labels
  retain normal casing. Added a built-in Product Units index reachable from the
  breadcrumb, listing all unit documents.

## 2026-09-12T22:54:00Z

- [docs] Fixed narrow-screen breadcrumb wrapping so Home stays in the same
  horizontal trail as the current section and document; very small screens
  may scroll the trail horizontally instead.

## 2026-09-12T22:50:00Z

- [docs] Changed the documentation viewer Home icon and logo to use normal
  `./index.html` links instead of hash-based Home routing, returning users to a
  clean document URL.

## 2026-09-12T22:47:00Z

- [docs] Fixed the documentation viewer search dropdown's dark-theme styling
  for its panel, border, text, shadow, and hover/focus states.

## 2026-09-12T22:43:51Z

- [docs] Updated the documentation viewer so Home is a header home icon rather
  than a sidebar entry, and replaced the repeated document label with
  breadcrumbs showing Home, Documentation or Product units, and the current
  document.

## 2026-09-12T22:37:05Z

- [cleanup] Removed the unused root `profile.jpg`. The application fallback at
  `web/public/media/profile.jpg` remains in place. Kept the root `package.json`.

## 2026-09-12T22:31:50Z

- [docs] Archived the obsolete deferred admin brainstorm as
  `docs/archives/admin.txt` and removed the now-empty root `admin/` folder.
  The current staff-admin contract remains in `docs/units/staff-admin.md`.

## 2026-09-12T22:24:00Z

- [docs] Retired the root `RULES.md` by moving it to
  `docs/archives/RULES.md`. Updated current documentation and agent guidance
  to maintain and consult `docs/rules.md` as the sole current rulebook. Kept
  historical log references unchanged. No application code was changed.

## 2026-09-12T22:20:39Z

- [docs] Made `docs/rules.md` the complete current source of truth by adding
  Platform and File(s) fields to all 116 rules, sourced from historical
  `RULES.md` where available. Five rules are explicitly marked for future
  implementation audit because the historical source did not record those
  fields. No application code was changed.

## 2026-09-12T22:12:00Z

- [docs] Kept Stack and Architecture in the core documentation navigation,
  outside the Product Units section.

## 2026-09-12T22:10:13Z

- [docs] Added `docs/stack.md` and `docs/architecture.md` to separate
  technology and implementation architecture from the root README. Added both
  documents to the documentation README and viewer navigation. No application
  code was changed.

## 2026-09-12T22:02:18Z

- [docs] Added `AGENTS.md` as the current operating guide for AI agents,
  separating agent workflow from the repository README and directing current
  product rules to `docs/rules.md`. No application code was changed.

## 2026-09-12T21:55:08Z

- [docs] Moved the Friink overview directly into `docs/index.html` as the
  built-in Home page, kept `docs/README.md` as a separate documentation
  README, and removed the unnecessary `docs/home.md` file. No application code
  was changed.

## 2026-09-12T21:52:07Z

- [docs] Separated the documentation viewer's `HOME` page from `README`.
  Added `docs/home.md` as the default Friink overview while keeping
  `docs/README.md` as the documentation-structure README. No application code
  was changed.

## 2026-09-12T21:48:57Z

- [docs] Changed the first documentation viewer entry to `HOME` and populated
  `docs/README.md` with a concise overview of Friink and its implemented
  product areas. No application code was changed.

## 2026-09-12T21:47:50Z

- [docs] Replaced the custom CSS hamburger with the project’s Font Awesome
  `fa-solid fa-bars` icon and kept it unchanged across sidebar states. No
  application code was changed.

## 2026-09-12T21:46:11Z

- [docs] Moved documentation search into the right side of the viewer header
  and added a live dropdown of matching files. Selecting a result renders the
  document in place. No application code was changed.

## 2026-09-12T21:43:17Z

- [docs] Removed archived migration history from the documentation viewer
  sidebar and changed all sidebar document labels to uppercase. No application
  code was changed.

## 2026-09-12T21:41:38Z

- [docs] Moved the completed migration process to
  `docs/archives/migration.md` and updated the documentation viewer and rules
  index to link to its archived location. No application code was changed.

## 2026-09-12T21:39:09Z

- [docs] Added a labeled divider between core documentation and product units
  in the documentation viewer sidebar. The grouping remains compatible with
  document search. No application code was changed.

## 2026-09-12T21:37:54Z

- [docs] Removed the visible border from the documentation viewer hamburger
  control while retaining hover and keyboard-focus feedback. No application
  code was changed.

## 2026-09-12T21:36:40Z

- [docs] Fixed dark-theme CSS precedence in the documentation viewer so dark
  surfaces, header, navigation states, and tables no longer mix with light
  styling. Reduced the header's horizontal margin to a simple 1rem. No
  application code was changed.

## 2026-09-12T21:34:11Z

- [docs] Added automatic light/dark theme support to the documentation viewer
  using the browser or operating system `prefers-color-scheme` setting. No
  application code was changed.

## 2026-09-12T21:31:53Z

- [docs] Refined the documentation viewer to match the public site more
  closely, including the actual local Nunito font, public typography, exact
  spacing conventions, 1280px header alignment, light surfaces, and public
  control styling. No application code was changed.

## 2026-09-12T21:29:53Z

- [docs] Aligned the documentation viewer with the public-site theme: light
  canvas, white surfaces, public green accent, muted gray typography, public
  divider color, Inter/Nunito type pairing, and restrained rounded surfaces.
  No application code was changed.

## 2026-09-12T17:50:12Z

- [docs] Refined the documentation viewer header and layout: reduced header
  height and logo size, and centered the content independently of the sidebar
  state. No application code was changed.

## 2026-09-12T17:47:23Z

- [docs] Added a responsive header to `docs/index.html` with a far-left
  hamburger button, canonical Friink logo, accessible sidebar state, and
  mobile sidebar behavior. No application code was changed.

## 2026-09-12T17:29:40Z

- [docs] Converted `docs/index.html` into a JavaScript documentation viewer
  that loads and renders the Markdown documentation in-page, with search,
  hash navigation, and internal document-link handling. No application code
  was changed.

## 2026-09-12T17:23:18Z

- [docs] Corrected the documentation hub format from Markdown to HTML at
  `docs/index.html`; removed `docs/index.md`. No application code was changed.

## 2026-09-12T17:20:38Z

- [docs] Moved the documentation hub from the repository root to
  `docs/index.md` and corrected its relative links. No application code was
  changed.

## 2026-09-12T17:17:24Z

- [docs] Added the root `index.md` documentation hub with links to core
  documentation, all 15 product units, archives, and project guidance. No
  application code was changed.

## 2026-09-12T17:12:49Z

- [docs] Added a unit-rule cross-reference to `docs/rules.md`, indexing the
  116 detailed rule IDs across the 15 unit documents while keeping their full
  wording and evidence in the unit docs. No application code was changed.

## 2026-09-12T17:08:41Z

- [docs] Populated `docs/rules.md` from the implementation-backed root
  `RULES.md`, adding stable rule IDs, effective timestamps, active rule clauses,
  unit cross-links, and a reserved history section for deferred or superseded
  rules. No application code was changed.

## 2026-09-12T16:47:17Z

- [docs] Normalized the `Last edited` metadata in all 15 unit documents to
  full UTC ISO 8601 timestamps using the dated migration entries in
  `AGENTLOG.md`. No application code was changed.

## 2026-09-12T16:25:00Z

- [docs] Resolved `MIG-001` by aligning the active refresh-token rule with the
  existing 30-day API implementation and environment contract. No code changed.

## 2026-09-12T16:20:00Z

- [docs] Completed migration of all 15 `docs/units` documents from archived
  material, active rules, and implementation evidence. The Directory remains
  explicitly unimplemented, professional/PMDC verification remains out of
  scope, and the refresh-token lifetime conflict remains open as `MIG-001`.
  No application code was changed.

## 2026-09-12T16:05:00Z

- [docs] Completed the first unit migration for `account-access.md` using
  archived documentation, active rules, and current implementation evidence.
  Preserved the open refresh-token lifetime conflict as `MIG-001`; no code was
  changed.

## 2026-09-12T15:45:00Z

- [docs] Recorded the first migration conflict: the active 14-day refresh-token
  rule disagrees with the API and example environment's 30-day default. The
  account-access migration is paused pending a product decision; no code was
  changed.

## 2026-09-12T15:40:00Z

- [docs] Established the product/implementation split between
  `docs/design-system.md` and `packages/design/design.md`, preserving the
  existing token and component contracts while adding standard design-system
  principles, usage patterns, accessibility, and authority boundaries.

## 2026-09-12T15:35:00Z

- [docs] Removed the migration playbook wording that could be read as
  permitting implementation fixes during conflict reconciliation.

## 2026-09-12T15:32:00Z

- [docs] Added a central migration-notes and conflicts register to preserve
  implementation-versus-rule findings for review after unit migration.

## 2026-09-12T15:30:00Z

- [docs] Added an approval gate to the migration playbook: implementation-
  versus-rule conflicts are recorded and escalated without modifying code.

## 2026-09-12T15:27:00Z

- [docs] Added the unit documentation migration playbook covering source
  precedence, one-unit-at-a-time reconciliation, implementation audits,
  conflict classification, and completion checks.

## 2026-09-12T15:24:00Z

- [docs] Clarified that Standard units include traceability and test matrices,
  while Minimal units require lightweight verification checklists.

## 2026-09-12T15:21:14Z

- [docs] Replaced the empty unit-document template with a complete product,
  UX, technical-contract, testing, traceability, and rebuild structure.

## 2026-09-12T13:23:20Z

- [fix] Normal login no longer fails when the device has reached the
  remembered-account limit; only Add account remains subject to that cap.
- [fix] The account switcher keeps a valid unslotted current login visible
  while preserving all existing remembered account slots.

## 2026-09-12T04:48:32Z

- [fix] Fixed account-switch synchronization so the active app shell updates
  when the account slot changes and the Home feed reloads for the new account.
- [fix] Profile posts now render the author-scoped response directly, avoiding
  a second client-side handle filter that could hide valid posts.

## Current State

- The three-step account setup wizard collects optional Profile picture,
  About/Location, and Friink usage intent. The values use existing profile
  update logic; the intent currently has no business-rule effects.
- Settings exposes read-only Joined and Region information, plus intent editing
  under General. The current Alembic migration head is `20260911_0047`.
- The latest tested onboarding implementation is pushed to both development and
  staging.

## 2026-09-12T04:07:18Z

- [auth] Added the progressive `Get started` CTA to the public header while
  retaining the legacy `Login` action on desktop and mobile. Narrow screens
  use compact sizing instead of hiding either action.
- [docs] Synchronized the public-header design and progressive-login rollout
  documentation with the implementation and feature-flag fallback.
- [rules] Updated the public-header rule to document both authentication
  actions and the disabled-`/start` fallback.

## 2026-09-12T04:20:12Z

- [verification] Ran the focused post and reaction suite locally. All 24
  post/reaction assertions completed successfully; pytest then exited non-zero
  because its Windows SQLite cleanup hook could not unlink the temporary test
  database.
- [verification] Web TypeScript passed. The Webpack production build remains
  blocked by the known Windows `spawn EPERM` limitation.

## 2026-09-12T04:43:27Z

- [diagnosis] Rechecked the post/profile data path after reports that both own
  and other-user posts are missing. The API author-scoped query and visibility
  logic include visible normal posts; the web profile and Home loaders still
  swallow request failures and render an empty state, masking whether the
  failure is authentication, API origin, or data availability.
- [verification] Local API health is responding, but its unauthenticated
  explore feed currently contains no posts. Local Next development cannot start
  because of the known Windows `spawn EPERM` limitation, so browser network
  reproduction remains unavailable.

## 2026-09-12T02:02:03Z

- [profiles] Fixed profile rendering to use the author-scoped posts collection
  instead of the global feed collection.
- [replies] Added `GET /users/{username}/replies`, client loading for profile
  Replies tabs, and reply-card mapping including parent identity metadata.
- [verification] API compilation, targeted post assertions, web TypeScript,
  the real unauthenticated replies-route check (`401`), and the Webpack
  production build passed. The known Windows SQLite teardown warning remains.

## 2026-09-12T01:52:00Z

- [verification] Read the active 919-line `RULES.md` and ran the full local
  platform checks. Web TypeScript and the Webpack production build passed.
- [verification] The API suite collected 149 tests but is not clean: assertion
  failures remain, followed by the known Windows SQLite teardown
  `PermissionError`. Web lint also fails with 65 errors and 38 warnings.
- [verification] The local API starts and returns HTTP 200. The local Next
  dev server fails with `spawn EPERM`, so browser-level platform verification
  could not be completed.

## 2026-09-12T01:45:50Z

- [diagnosis] Local audit found that `ProfileClient` fetches author-scoped
  `profilePosts`, but `AppShell` still passes the global `posts` collection to
  `ProfileScreen`; other-user post results are therefore discarded. The
  profile Replies tab has no API fetch/state path, so replies cannot appear
  there.
- [verification] Local API started and returned HTTP 200 at port 8000. The web
  dev server could not start because Next.js failed with `spawn EPERM` on this
  Windows environment; no browser click-through was possible. No code fix was
  made during diagnosis.

## 2026-09-12T01:35:00Z

- [docs] Added `docs/index.md` as the documentation index and source-of-truth
  map. Existing documents were not moved or rewritten.

## 2026-09-12T01:33:22Z

- [verification] Rechecked the implementation against `docs/posts.md` and
  reran local API compilation, all 23 post-test assertions, web TypeScript,
  the webpack production build, and `git diff --check`. The implementation
  remains aligned with the documented reply tree, permalink context, reaction,
  Quote, feed, and visibility rules.
- [verification] Pytest's assertions pass; its only failure is the known
  Windows temporary SQLite cleanup `PermissionError` during session teardown.

## 2026-09-12T01:29:22Z

- [posts] Implemented the `docs/posts.md` contract across API and web: visible
  descendant replies are returned in tree order, replies and Quotes support
  Like/Save reactions, and Quote visibility is rechecked server-side.
- [web] Added depth-capped threaded reply presentation with connector rails,
  collapsible branches, parent context for deep replies, ancestor context for
  reply permalinks, and a root conversation link.
- [docs/tests] Updated the design/rules contract and the private-visible Quote
  regression test to match the canonical posts contract.
- [verification] API compilation, all 23 post-test assertions, TypeScript, the
  webpack production build, and `git diff --check` passed. Pytest still exits
  non-zero during Windows temporary SQLite cleanup after the assertions pass.

## 2026-09-12T01:20:46Z

- [verification] Audited the implementation against `docs/posts.md` as the
  source of truth. API compilation, web TypeScript, the 23 post tests, and the
  webpack production build were exercised locally.
- [verification] The post tests passed assertions but pytest exited non-zero
  during Windows temporary SQLite cleanup. The build passed with the existing
  SWC native-binary warning and WASM fallback.
- [posts] The audit found the nested-reply presentation, reply permalink
  context, and Like/Save support for replies and Quotes are not implemented;
  current replies remain flat and reactions still reject non-`post` kinds.

## 2026-09-12T01:12:17Z

- [docs/posts] Added the agreed contract for normal posts, nested replies,
  reply permalinks, depth-capped threaded presentation, Likes/Saves on replies,
  visibility behavior, and Quote posts.
- [rules] Corrected the stale top-level-only reaction rule so visible replies
  are valid Like and Save targets.
- [docs] Added docs/posts.md to the README project-documentation index.

## 2026-09-12T00:39:05Z

- [web/auth] Fixed post-detail routes to restore a refreshable session before
  redirecting to login, covering both root and username-scoped post URLs.
- [profiles] Added an author-scoped posts endpoint and switched profile feeds
  away from filtering the limited global Explore page, so older own posts are
  available on the profile.
- [docs] Recorded the profile post-source rule in RULES.md.
- [verification] Web TypeScript check, API compilation, and `git diff --check`
  passed. An authenticated endpoint response check remains pending because no
  local API session is available.

## 2026-09-12T00:22:45Z

- [web/profile] Fixed hard navigation to another user's profile incorrectly
  redirecting through login when the refreshable session had not yet been
  hydrated into the in-memory auth store. Profile routes now restore a valid
  session before redirecting on terminal refresh failure.
- [verification] Web TypeScript check and `git diff --check` passed.

## 2026-09-11T06:50:00Z

- [web/auth] Fixed the standalone session-recovery screen so it follows the
  system theme by default and honors the app's explicit light/dark/system
  appearance preference instead of always rendering with light tokens.
- [docs] Recorded the theme behavior in README.md, RULES.md, and
  packages/design/design.md.

## 2026-09-11T06:00:00Z

- [web/navigation] Added Directory beneath Saved in the shared side drawer and
  wired it to the canonical `/directory` route using the existing Directory
  screen component.

## 2026-09-11T06:10:00Z

- [docs/notifications] Added the complete notification contract covering the
  unread-only dropdown, zero-unread empty state, scroll behavior, four-second
  polling, read-state rules, All/Security tabs, filters, inline actions,
  privacy, fallbacks, and acceptance checks.
- [docs] Synchronized README.md, RULES.md, and packages/design/design.md with
  the agreed notification contract. Failed-login notification behavior remains
  unchanged.

## 2026-09-11T06:20:00Z

- [web/notifications] Aligned the implementation with the notification
  contract: the bell dropdown now contains unread items only, is empty at zero
  unread, scrolls when needed, and no longer marks items read when activated or
  acted on. Full-list read marking now waits for user scrolling, and failed
  read operations reconcile against authoritative state.

## 2026-09-11T06:30:00Z

- [verification] Local web smoke check returned HTTP 200 with the expected
  Friink title. API compile passed and focused Phase 7 failed-login tests ran
  all four assertions successfully; the Windows pytest process still exits
  during fixture SQLite-file cleanup because the temporary database remains
  locked. The notification implementation does not change failed-login policy.

## 2026-09-11T06:40:00Z

- [verification/deployment] Local web and API verification completed for the
  notification contract. The tested changes were integrated with the remote
  staging history and are ready on both development and staging.

## 2026-09-11T00:29:48Z

- [web/notifications] Added the standard notification interaction model: All and
  Security views, unread-only filtering, explicit mark-all-as-read, read-on-view
  behavior, direct destination links, and inline follow/chat request actions.
- [web/notifications] Corrected the four-second polling consumer so existing
  unread notifications establish a silent baseline and important toasts fire
  only for genuinely new notification IDs.
- [chat] Added a persisted declined state and API action for received chat
  requests so Decline works consistently from notification surfaces.
- [docs] Synchronized RULES.md, packages/design/design.md, docs/chat-behavior.md,
  README.md, and AGENTLOG.md with the notification behavior.

## 2026-09-11T04:30:00Z

- [docs/auth] Documented the read-only Account-tab `Joined` field, using the
  server-side account creation timestamp with locale/time-zone-aware
  presentation. The requirement belongs with auth/account requirements, not
  the visual design contract.

## 2026-09-11T05:00:00Z

- [web/settings] Implemented the read-only Account-tab `Joined` field using
  the existing authenticated user `created_at` value; no API or migration was
  needed.
- [docs] Added the implemented Joined-date rule to `RULES.md` and
  `docs/auth-and-session.md`, and removed the product requirement from
  `packages/design/design.md`.

## 2026-09-11T05:30:00Z

- [auth/settings] Added the read-only Account-tab `Region` field, storing the
  coarse country-region signal available at account creation without storing
  the raw IP.
- [docs] Added `docs/updated-account-info.md` covering the Joined and Region
  fields, their fallbacks, and their separation from profile location.

## 2026-09-11T06:00:00Z

- [web/onboarding] Expanded the account setup wizard to three optional steps:
  Profile picture, About/Location, and Friink usage intent. The picture step
  continues to use the shared Settings crop tool.
- [auth] Persisted the optional `use_intent` preference and exposed Location
  and intent editing through the existing authenticated profile-update API.
- [web/onboarding] Prevented an incomplete wizard from reopening on every route
  change by remembering dismissal for the current browser onboarding session.

## 2026-09-11T04:00:00Z

- [docs/design] Added the progressive-entry UX contract, including neutral
  identifier presentation, server-authoritative branching, OTP Back/restart
  behavior, abandonment semantics, and the deferred public CTA rollout.

## 2026-09-11T03:30:00Z

- [web/progressive-auth] Fixed the `/start` title to render as `Friink | Get
  started` without the duplicated `Friink |` prefix.
- [web/progressive-auth] Fixed Back from the signup OTP step to restart through
  the progressive identifier branch instead of falling into the password step.
- [docs] Documented abandoned-flow behavior across the same and another
  browser, including existing reservation replacement and OTP expiry rules.

## 2026-09-11T02:00:00Z

- [auth/progressive] Added the feature-flagged `/start` progressive-login
  entry point and opaque, short-lived, single-use flow orchestration for
  existing-account password login and new-email verification.
- [auth] Reused the existing login, signup-email, OTP, throttling, session,
  and bootstrap protections; `/login` remains unchanged by default.
- [schema] Added the `progressive_auth_flows` migration and model.
- [web] Added the shared progressive identifier and neutral continuation
  presentation without switching the public CTA.
- [docs] Updated `docs/progressive-login.md` with implementation status,
  endpoint details, security requirements, fallbacks, and deferred rollout
  decisions. Staging browser, cross-origin-cookie, latency, and end-to-end
  parity verification remain pending.

## 2026-09-11T01:00:00Z

- [auth] Reduced the authentication/lifecycle full lockup to `13.5rem` and the
  fixed home mark to `1.75rem × 2rem`, restoring the established visual scale for
  login, reset-password, and recovery screens after the tight-viewbox migration.
- [docs] Documented the authentication logo optical sizing exception.

## 2026-09-11T00:45:00Z

- [authenticated-web] Reduced the shared desktop/mobile app-header full logo to
  `5rem` wide so the tight-viewbox asset matches the established compact optical
  scale at both responsive layouts.
- [docs] Documented the authenticated topbar logo sizing rule.

## 2026-09-11T00:30:00Z

- [public-site] Reduced the public header full-lockup and footer mark heights to
  compensate for the tighter logo viewboxes and restore the established optical
  scale.
- [docs] Documented the public-site optical sizing exception for the new logo
  assets.

## 2026-09-11T00:15:00Z

- [web] Restored post-card Share and More controls to the compact, borderless
  production treatment and preserved the same plain-icon exception for the
  composer attachment control.
- [docs] Updated the design contract to document the compact `1.75rem` post
  action controls and the composer’s exemption from shared `.icon-button`
  borders and hover/focus styling.

## 2026-09-11T00:00:00Z

- [branding] Replaced the padded platform logo SVGs with the new tight-viewbox
  black, white, and brand-color mark and full-lockup assets across the web app.
- [docs] Documented the canonical logo asset locations, synchronization rule,
  intrinsic dimensions, and surface-specific variant usage in the design contract.
- [verification] Production Webpack build and logo asset checksum comparison
  passed; the update was pushed to `origin/staging` as commit `1c13686`.

## 2026-09-10T20:30:00Z

- [control-panel] Reorganized `/cp` into Overview, Staff, Users, Security &
  Sessions, Audit Log, and Public site sections. Users remains the only
  functional section for the current rollout; the others are explicit
  placeholders.
- [docs] Updated the Control Panel architecture and design contracts to make
  the single drawer entry, internal tabs, and current implementation scope
  explicit.

## 2026-09-10T20:00:00Z

- [auth/signup] Existing-email signup now sends a single-use, 15-minute sign-in
  link to the registered address while keeping the browser response neutral.
  Unknown-email login remains generic and never auto-creates an account.
- [security] Reused the hashed, purpose-scoped password-reset token table for
  sign-in links; reset tokens cannot be consumed as sign-in links or vice versa.
- [verification] Added coverage for sign-in-link delivery, consumption, and
  replay rejection.

## 2026-09-10T19:30:00Z

- [auth/copy] Simplified duplicate-username feedback to `Username is taken.`
  across signup, profile settings, and API conflict responses.

## 2026-09-10T19:15:00Z

- [auth/privacy] Removed account-existence copy from email-first signup. An
  existing email now remains on the signup email step with the same neutral
  signup message and no login-with-this-email affordance.
- [verification] Added a regression assertion that existing and fresh signup
  starts share the same user-facing message.

## 2026-09-10T18:45:00Z

- [public-site] Updated the Development progress card from 25% to 50%,
  including the visible value and progress fill.
- [verification] Web TypeScript check passed.

## 2026-09-10T19:00:00Z

- [web/auth] Corrected the dark-mode login secondary action. The shared
  accent-soft token was being resolved at the light root scope, leaving the
  Back action with a pale surface despite the dark auth screen.
- [verification] Confirmed there is no later `.button-secondary` override;
  the scoped dark auth token now resolves against the dark paper surface.

## 2026-09-10T18:30:00Z

- [web/design] Formalized the three-surface boundary: public marketing,
  app-owned authentication/workflow, and authenticated app. Login, signup,
  password recovery/reset, OTP, and account-recovery screens now explicitly
  use the shared app button system while remaining outside the authenticated
  shell.
- [web] Corrected dark-mode auth tokens so secondary buttons use a dark,
  readable app treatment instead of a pale landing-style surface.
- [verification] Web TypeScript check passed.

## 2026-09-10T18:00:00Z

- [web/design] Simplified the canonical in-app action layout: primary and
  secondary buttons now remain intrinsic-width and align to the end of their
  action row across modals, auth, add-account, reset-password, and wizard
  flows. Removed the unused `.button-full-width` contract; narrow layouts may
  stack actions responsively without creating a new button type.
- [web] Removed the remaining auth and Add-account CSS rules that forced
  submit actions to fill the row; the screenshots now follow the same
  intrinsic-width modal action treatment.
- [verification] Confirmed the legacy full-width button class and auth
  full-row width rules have no remaining usage; the stylesheet diff is clean.

## 2026-09-10T17:35:00Z

- [web/account-switcher] Replaced the transient `Updating accounts…` header
  with a permanent `Switch Account` row. The refresh spinner now appears on
  the right only while accounts are loading; retry remains available only when
  a refresh fails.
- [verification] Web TypeScript check and diff validation passed.

## 2026-09-10T17:20:00Z

- [settings/profile] Added an editable Date of birth field to Settings >
  Profile using the existing server-side user attribute and minimum-age
  validation. It is not displayed on public profiles in this phase.
- [verification] Focused API date-of-birth update test and web TypeScript check
  passed; no database migration was required.

## 2026-09-10T17:00:00Z

- [web/design] Consolidated in-app buttons around shared primary and secondary
  action styles, intrinsic versus full-width layout rules, shared text links,
  and compact icon controls. Removed obsolete duplicate app button classes from
  the global stylesheet while leaving public landing-page styles unchanged.
- [verification] Web TypeScript check and webpack production build passed.

## 2026-09-10T16:35:00Z

- [release] Pushed the failed-login throttling release through `development`,
  `staging`, and `main` at commit `3a3c723`.
- [verification] Applied and verified the new Alembic migration in the
  isolated development database; staging and production use the API
  deployment migration gate. Confirmed staging and production web/API health
  endpoints after the push.

## 2026-09-10T16:00:00Z

- [auth/docs] Synchronized the failed-login throttling replacement across the
  design contract, active rules, authentication documentation, and dedicated
  `docs/failed-login-policy.md` contract. The documented policy is failures
  1–3 without cooldown, one minute at 4–5, five minutes at 6–8, and a capped
  fifteen minutes from failure 9 onward, with 24-hour inactivity expiry,
  password-reset clearing, and a hashed per-IP secondary throttle.
- [security] Explicitly kept device/session throttling out of scope for this
  phase; existing device recognition and risk-based OTP remain separate.
- [verification] Documentation now records the local implementation status,
  named focused tests, and the absence of staging/production changes.

## 2026-09-10T10:00:00Z

- [api/migrations] Removed the redundant `uq_plan_entitlement` declaration
  from `PlanEntitlement` and the unapplied subscriptions migration; the
  `(plan_id, entitlement_key)` composite primary key already enforces the
  required uniqueness and no longer creates Alembic schema drift.
- [verification] Confirmed staging and production remain at
  `20260909_0041`; no persistent database was changed. The local SQLite test
  harness cannot execute the PostgreSQL-specific Alembic migration chain.

## 2026-09-10T09:00:00Z

- [api] Made security-event writes idempotent for the deterministic
  `refresh-reuse:{token_id}`, `fresh-login:{auth_session_id}`, and
  `bootstrap-succeeded:{user_id}` keys using database-level conflict handling.
  Duplicate audit writes are now absorbed while the surrounding request keeps
  its original response; UUID-keyed audit paths were unchanged.
- [tests] Added duplicate-key coverage for all three deterministic event
  families, distinct-key insertion coverage, and a repeated refresh-reuse
  request regression asserting `401` rather than `500`.

## 2026-09-10T07:15:00Z

- [web] Added visible signup username criteria and normalized trailing/leading
  spaces before availability checks and submission.
- [api] Set username validation to 2–32 characters and made display names
  optional, trimmed, and limited to 124 characters.

## 2026-09-10T08:00:00Z

- [api] Added the admin-only subscriptions foundation: seeded Free/Pro/Pro+
  plans and entitlements, one-assignment server-time capability resolution,
  superadmin grant/revoke/read boundaries, lazy expiry, replacement history,
  and immutable security audit events for subscription mutations.
- [tests] Added deterministic lifecycle coverage for Free fallback, fixed and
  indefinite access, expiry, replacement, revocation, entitlement denial, and
  rejected client expiry/duration input. Staging request/response verification
  remains pending deployment of this revision.

## 2026-09-10T05:15:00Z

- [documentation] Documented OTP timeout recovery for standalone login and Add
  account, the account-selector async loading/refresh contract, and today's
  measured and reported latency findings in `docs/latency.md`.

## 2026-09-10T05:30:00Z

- [web] Stopped login-approval polling when OTP entry or submission is active,
  preventing a late approval-expired response from overwriting the OTP flow.
- [documentation] Recorded the mutually exclusive OTP/approval behavior in
  the authentication and rules documentation.

## 2026-09-10T05:45:00Z

- [api] Made OTP, approval, and denial challenge transitions serialized and
  server-authoritative; completed OTP challenges now report `otp_verified`.
- [web] Updated status handling while retaining stale-response protection.
- [documentation] Documented the durable challenge-state contract.

## 2026-09-10T06:25:00Z

- [documentation] Recorded the staging verification boundary: normal OTP
  completion passed, while concurrent OTP/approval and duplicate-completion
  guarantees remain unverified.

## 2026-09-10T03:00:00Z

- [web] OTP login now attempts refresh-cookie recovery after a client/network
  timeout, preventing a successfully committed login from being shown as a
  failure before redirecting to Home.

## 2026-09-10T02:00:00Z

- [verification] Recorded post-pooling local account-switch timings of
  approximately 1.0 and 1.7 seconds. The selector's full account-list refresh
  still took approximately 12 seconds, so switch completion and refresh
  latency remain separate performance signals.
- [configuration] Added the pooling variables to the local API `.env`,
  `.env.development`, and `.env.staging` files.

## 2026-09-10T01:15:00Z

- [api] Enabled a conservative, deployment-neutral SQLAlchemy connection pool
  by default (3 base connections, 2 overflow, pre-ping, LIFO reuse,
  five-minute recycling, and bounded checkout timeout), with environment
  controls and an explicit disable switch. Updated the related documentation.

## 2026-09-10T00:30:00Z

- [documentation] Recorded the deployment-neutral database pooling direction:
  conservative Neon Free defaults, Ubuntu tuning by worker count and
  `max_connections`, and a separate measured rollout before replacing the
  current `NullPool` baseline.

## 2026-09-10T00:00:00Z

- [web] Added single-flight account switching with an open selector, a spinner
  on the selected account, and temporary disabling of competing account actions. Successful
  switches now update and remount the app shell in place instead of forcing a
  browser-level reload. Documentation synchronized across the account-switcher
  guide, design contract, and rules.

## 2026-09-09T22:40:00Z

- [documentation] Synchronized `docs/account-switcher.md` with the current
  cached-first account selector, loading/retry behavior, inline logout actions,
  and profile-card confirmation dialog.

## 2026-09-09T22:30:00Z

- [web] Added stale-while-revalidate account-selector UX: cached accounts show
  immediately, refresh uses the shared spinner, overlapping requests are
  deduplicated, and failures preserve the list with a retry action. Documented
  the behavior in `design.md` and `RULES.md`.

## 2026-09-09T22:20:00Z

- [web] Restored the right-side logout icon for non-current account rows and
  prevented duplicate rendering. Account-list refresh behavior is now
  documented and runs after logout changes.

## 2026-09-09T22:10:00Z

- [web] Made the account selector refresh the device-scoped account list before
  opening so newly added accounts appear on the first open. Synchronized the
  behavior in `design.md` and `RULES.md`.

## 2026-09-09T22:00:00Z

- [web] Removed the duplicate decorative logout icon from non-current account
  rows so only the right-side clickable logout action remains.

## 2026-09-09T21:50:00Z

- [web] Added right-side logout icon actions to non-current account rows and
  showed the selected account's profile card in the existing logout-confirmation
  dialog; the current-account checkmark and drawer logout remain unchanged.

## 2026-09-09T21:40:00Z

- [web] Removed the redundant Manage accounts surface and added direct logout
  rows for non-current accounts in the account selector, reusing the existing
  confirmation dialog while preserving the current-account checkmark.

## 2026-09-09T21:30:00Z

- [web] Added a single short retry for saved-account loading after transient
  auth-refresh failures, using the latest session token before showing an
  account-list error.

## 2026-09-09T21:20:00Z

- [web] Restricted saved-account loading warnings to the Manage accounts
  modal so transient account-list failures no longer appear as persistent
  orange text in the main navigation.

## 2026-09-09T21:12:00Z

- [web] Made the Add account availability check non-blocking so temporary
  staging/auth check failures no longer leave a persistent orange warning;
  add-account login still receives the API's account-limit enforcement.

## 2026-09-09T21:02:03Z

- [web] Corrected the Add account modal action order so `Sign up` is on the
  left and `Continue` is on the right, aligned the modal buttons with the
  shared 3rem / 0.75rem 1.25rem Button contract, and restored white text on
  brand buttons in the dark modal theme.

## 2026-09-09T20:55:02Z

- [documentation] Synchronized `README.md`, `packages/design/design.md`, and
  `RULES.md` with the Next.js 16.3.4 / React 19.3.0 web baseline and the
  installed FastAPI 0.141.1 API baseline, including the local Windows Webpack
  fallback note.

## 2026-09-09T20:18:47Z

- [web] Upgraded Next.js to 16.3.4 and React to 19.3.0. Migrated App Router
  `params` and `searchParams` to async APIs, added the ESLint flat config, and
  updated the web and root dependency manifests. TypeScript and the Webpack
  production build pass locally; ESLint still reports existing effect-pattern
  and anchor-rule violations.

## 2026-09-09

- [docs] Updated `packages/design/design.md` to document the centered modal
  header grid, global themed modal chrome, responsive shell, and shared
  primary/secondary action-button sizing now implemented in `globals.css`.

## 2026-09-09

- [web] Aligned modal text actions with the shared Button primitive: semantic
  primary/secondary buttons now use the documented 3rem height and padding,
  while icon-only settings controls are no longer used for modal text actions.

## 2026-09-09

- [web] Unified modal chrome across all usages: centered titles now align with
  or without a back button, header/body/footer theme and spacing come from the
  shared modal rules, and desktop/tablet/mobile sizing is responsive.

## 2026-09-09

- [api] Added redacted Resend rejection/request diagnostics so local email
  delivery failures expose the provider status and response without logging
  API keys, OTPs, or message recipients.

## 2026-09-08T23:40:00Z

- [web/api] Removed the 16-character password cap from signup, password
  change, and password reset flows and updated the password guidance to say
  "at least 8 characters". The API retains a 72-byte bcrypt compatibility
  guard so long passwords are never silently truncated.

## 2026-09-08T23:28:43Z

- [web/auth] Aligned the signup password field with browser password-manager
  heuristics by adding explicit semantic `name` and `id` metadata. Confirmed
  that Chrome does not guarantee symbol composition from a complex `pattern`
  regex; server-side password validation remains authoritative.

## 2026-09-08T23:19:28Z

- [web/auth] Added explicit semantic names and IDs to signup and password-change
  password/confirmation fields so browser password managers can identify and
  fill the confirmation inputs. The web production build passes.

## 2026-09-08T23:13:45Z

- [local-development] Updated `localhost/localhost.ps1` to require and load
  `api/.env.development`, use valid `Start-Process` working-directory
  handling, disable the incompatible Windows Uvicorn reload mode, and start
  the API/web services with the intended local settings.
  Verified the API database health endpoint and web login route locally.

## 2026-09-08T23:02:37Z

- [production/database] Applied pending Alembic migrations through
  `20260909_0041` using the production `api/.env` target. Confirmed the
  database is at head and `alembic check` reports no schema drift.

## 2026-09-09

- [documentation] Synchronized the README, rules, design contract, and auth
  incident documentation with the `development` branch workflow and isolated
  development database verification. Clarified that Phase 6 implementation is
  present while deployment-level rotation compatibility and partial-failure
  recovery rehearsals remain open; no runtime behavior changed.
- Reconciled the historical auth/session progress audit with the current
  `development` branch: Phase 7 staging trigger/delivery evidence is recorded,
  the cooldown-limited duplicate-suppression gap is explicit, and stale
  “out of scope”/“staging pending” wording is retained only as history.

- [development] Created the local `api/.env.development` from the staging
  configuration and applied the current Alembic head to the newly supplied
  development database; `alembic check` reports no drift.

- [auth/phase6] Added deliberate session invalidation with per-user security
  epochs, protected per-user/all-account operator revocation paths, recognized
  device invalidation, auditable scopes/reasons/counts, and the approved
  security re-login response. Added independent compromised-admin containment
  and the initial incident-response runbook.
- Applied the security-epoch migration to staging and verified the staging
  configuration’s local API health and operator-route protection.
- Operator actions now require a bounded idempotency key and replay the
  original completed result on retry.
- Added focused Phase 6 tests for revocation accounting, idempotent replay,
  and compromised-admin containment.
- Rotation coverage now verifies both mixed-key overlap and rejection after old
  key retirement.
- Added bounded `JWT_CLOCK_SKEW_SECONDS` leeway with boundary coverage for
  rotation-safe expiry handling.
- Completed a controlled local containment rehearsal against the staging
  database using a disposable plus-address account: signup 201, containment
  200, idempotent replay 200, and both pre-existing access and refresh
  credentials rejected with 401 afterward.
- Staging E2E verified signup OTP delivery/verification, authenticated session
  containment, deliberate security re-login routing, and identical results on
  a repeated scoped revoke-all request.
- Completed the authorized staging platform-wide revocation rehearsal; the
  operation covered 40 users, 19 sessions, 52 refresh tokens, and 22 devices,
  and the same-key retry did not duplicate the operation.
- Rehearsed a coordinated staging rollback and restoration through the GitHub
  staging branch; both Vercel projects reached Ready and the staging login page
  rendered during rollback. Direct API browser verification was blocked by
  Chrome, so mixed-runtime response compatibility remains unclaimed.
- Updated the Phase 6 auth/session contract to mark implementation complete
  for the exercised operations and to identify the deliberately injected
  partial-failure recovery rehearsal as the final remaining gate.

## 2026-09-09

- [docs/auth-session] Added the deliberate-session-revocation UX contract:
  generic expiry remains generic, ambiguous failures preserve auth, and
  intentional mass revocation/incident lockdown uses a distinct security
  re-login message.

## 2026-09-09

- [auth/recovery] Suspicious-login reset links now require a password different
  from the current password. Ordinary password recovery may still reuse the
  current password; the distinction is stored on the reset token purpose.

## 2026-09-09

- [web/auth] Fixed password-reset page alignment by using the same shared
  centered auth-form structure as login and forgot-password. The production
  web build passes.

## 2026-09-08

- [auth/email] Clarified Phase 7 suspicious-login email copy: explain the
  detected attempts, distinguish recognized activity from unrecognized
  activity, provide one `Reset password` action, and retain the 30-minute
  single-use note.

## 2026-09-08

- [verification/phase7] Staging trigger and delivery passed: the third failed
  login began the expected 30-minute cooldown, one alert arrived in the
  authorized inbox, and its reset link opened the themed reset page. Duplicate
  suppression remains untested in staging because the account is locked during
  the cooldown. Live wrong-password copy still needs correction from
  `Invalid credentials.` to the agreed neutral Friink wording.

## 2026-09-08

- [auth/phase7] Implemented the active-account failed-login security alert at
  the third consecutive failure, with rolling 24-hour suppression, durable
  event/outbox records, asynchronous reset-link delivery, and no change to
  generic login responses or existing cooldown tiers. Local focused tests pass;
  staging provider and inbox verification remains pending.

## 2026-09-08

- [docs/auth] Consolidated password-recovery UX, reset-link states, security
  email copy, and Phase 7 recovery boundaries in `docs/forget-password.md`.
  Related auth, design, and rules documents now reference that source of truth.

## 2026-09-08

- [docs/auth] Synchronized the Phase 5a–5d status, staging evidence, Control
  Panel design contract, rules, README, and progress record after live staging
  verification. Production rollout remains a separate gate.

## 2026-09-08

- [staging/auth] Fixed the missing `staff_mutation` security-event enum member
  that caused privileged staff step-up to return HTTP 500 in the deployed API.
- [staging/auth] Verified admin step-up and all five Control Panel sections live
  after redeployment; Phase 5 staging verification is complete.

## 2026-09-08

- [web/auth] Fixed the shared session-recovery fallback so it follows the
  Friink lifecycle/error design contract with the wordmark, home mark, themed
  actions, and responsive spacing. Transient reconnect failures now explain
  that the account has not been signed out, while terminal session failures
  retain the login path.

## 2026-09-08

- [staging/auth] Applied migrations `20260908_0038` and `20260908_0039` to the
  staging Neon database. Alembic reports no drift. The reserved staging
  superadmin already existed, so the one-time bootstrap correctly refused to
  overwrite it. Live API verification is pending because the deployed staging
  API currently refuses connections.

## 2026-09-08

- [auth/phase-5] Implemented local Phase 5b–5d server boundaries: seeded
  permission catalog and superadmin role migration, multi-role/direct-grant
  evaluation, opaque privileged step-up sessions, staff status invalidation,
  administrative lock/unlock, session revocation, audit events, and a
  functional Control Panel loading/step-up/empty/error/data surface. Existing
  API tests, Python compilation, web TypeScript, and Alembic head checks pass;
  staging migration/request/browser verification remains open.

## 2026-09-08

- [docs] Synchronized `README.md`, `RULES.md`, and `packages/design/design.md`
  with the current Phase 5a status and the agreed staff-role, permission, and
  Control Panel UX contracts. Detailed auth/reset/login contracts remain in
  `/docs`.

## 2026-09-08

- [docs/auth] Added the missing Control Panel UX contract: no-role empty
  state, permission-based tab visibility, combined multi-role access,
  separate direct-grant display, marketer/Public Site access boundaries, and
  explicit loading/denied/expired/retry/access-lost states.

## 2026-09-08

- [docs/auth] Reduced the initial Phase 5 role seed to `superadmin` only.
  Additional roles such as admin, moderator, support, or marketer are created
  later by the superadmin when needed.

## 2026-09-08

- [web/control-panel] Removed the duplicate in-content CP heading and aligned
  the page structure with Settings by using the shared `simple-screen`,
  `settings-panel`, and `settings-section` composition.

## 2026-09-08

- [web/control-panel] Refined `/cp` to use the shared tab and settings-row
  patterns as a navigation shell only. Removed implied clickable actions and
  labeled sections by their planned Phase 5 delivery boundary.

## 2026-09-08

- [web/control-panel] Replaced the first CP mock layout with a design-contract
  implementation using the shared `Tabs`, `ContentBox`, `PageSurface`, and
  `ListRow` primitives. Removed bespoke CP sizing, cards, spacing, and tab CSS.

## 2026-09-08

- [web/control-panel] Added the authenticated `/cp` control-panel shell for
  staff users with Overview, Users & Accounts, Roles & Permissions, Security &
  Sessions, and Audit Log tabs. The tab content is presentational until the
  Phase 5 server-authorized actions are implemented.

## 2026-09-08

- [docs/auth] Added additive per-user permission grants to the Phase 5
  contract. Roles remain the baseline; superadmins may grant or revoke one
  extra permission for an individual user without changing their role.

## 2026-09-08

- [docs/auth] Filled the remaining Phase 5 contract gaps: initial role and
  permission matrix, editable role-name rules, superadmin safeguards,
  privileged-session step-up and timeout behavior, administrative lock/session
  revocation semantics, control-panel UX boundaries, and staging-only
  acceptance requirements.

## 2026-09-08

- [docs/auth] Synchronized the auth/session document with the implemented
  Phase 5a bootstrap, corrected the account-switcher default to four, clarified
  reserved admin identity enforcement, recorded current test/rollout status,
  and separated the outstanding password-reset security-event gap.

## 2026-09-08

- [auth/bootstrap] Hardened the reserved superadmin bootstrap command with
  explicit environment/database targeting, PostgreSQL transaction
  serialization, conflict/refusal handling, normal signup validation,
  redacted bootstrap security events, and rollback-safe account creation.
- [db] Added bootstrap security-event enum values and documented the required
  `DATABASE_TARGET` deployment setting.
- [tests] Added bootstrap acceptance coverage for first run, rerun and identity
  conflicts, password failures, concurrent execution, environment ambiguity,
  confirmation mismatch, and secret-free event payloads.

## 2026-09-08

- [docs/auth] Expanded Phase 5a into an implementation-ready contract covering
  reserved identity, execution/configuration boundaries, concurrency, password
  handling, recovery, audit, UI scope, rollout, and acceptance evidence.

## 2026-09-08

- [web/auth] Fixed password-reset success navigation by clearing stale local
  auth state before returning to login.

## 2026-09-08

- [web/auth] Fixed password-reset dark-mode contrast and blank fields, and
  added visibility toggles plus the shared password requirements checklist.

## 2026-09-08

- [auth/staff] Added email-only password reset links with single-use hashed
  tokens, 30-minute expiry, refresh-session revocation, and a reset page.
- [staff] Added the authenticated `is_staff` flag, conditional Control panel
  drawer entry, and password-safe `admin@friink.com` / `@admin` bootstrap.
- [docs] Added `docs/forget-password.md` and synchronized auth, rules, and
  design contracts.

## 2026-09-08

- [web/auth] Split login into progressive two-step identifier and password
  screens, preserving the identifier with a clear change action.

## 2026-09-08

- [auth] Fixed reactivation for a recently deactivated account on the same
  browser. The existing revoked device record is restored instead of causing a
  duplicate-key database error that appeared in the UI as `Failed to fetch`.

## 2026-09-08

- [web/ui] Routed the deactivation modal’s `Okay` action to `/` after
  recovery. Users without another account remain on the public site, while
  the public-route guard sends restored sessions to `/home`.

## 2026-09-08

- [web/ui] Replaced the full account-deactivated page with a shared modal
  titled `Account Deactivated` and a single `Okay` action. The action restores
  the most-recent remembered account when available, then routes to `/home`.

## 2026-09-08

- [web/ui] Clarified the deactivated-account fallback action as
  `Continue with another account` instead of the ambiguous `Try again` label.

## 2026-09-08

- [docs] Synchronized auth/session lifecycle references with the 8-minute
  post-reactivation deactivation cooldown and API-owned OTP override.

## 2026-09-08

- [web/auth] Replaced the permanent blank protected-route state after an
  ambiguous refresh failure with retry and login recovery actions.
- [diagnosis] Confirmed the OTP decision is API-owned; an OTP prompt means the
  serving staging API instance did not have effective `OTP_ENABLED=false` for
  that request, regardless of when the frontend page loaded.

## 2026-09-08

- [auth/lifecycle] Reduced the post-reactivation deactivation cooldown to 8
  minutes and return the server-authoritative remaining seconds.
- [web/ui] Added a live countdown toast for the cooldown, including the
  singular-minute and cooldown-complete states.
- [verification] Added API coverage for the cooldown response and passed the
  lifecycle/account regression suite plus web TypeScript validation.

## 2026-09-08

- [web/ui] Updated the account-switcher dropdown to show each remembered
  account's profile picture as the leading avatar, with the shared default
  image fallback and a trailing checkmark for the active account.
- [verification] Web TypeScript validation and `git diff --check` passed.

## 2026-09-08

- [web/ui] Restyled `/account-deactivated` to follow the lifecycle design
  contract with shared Friink branding, responsive centered presentation,
  explicit all-session logout/read-only chat/billing copy, and fallback-aware
  action treatment.
- [verification] Web TypeScript validation and `git diff --check` passed.

## 2026-09-08

- [auth/accounts] Fixed deactivation fallback recovery by excluding revoked
  session slots from account discovery, preserving multiple fallback candidates,
  trying them in recency order, and keeping retry available after a restore
  failure.
- [tests] Added coverage proving a surviving account slot can refresh after a
  different account is deactivated.

## 2026-09-08

### Added
- [config/auth] Added the API-owned `OTP_ENABLED` master switch, defaulting to
  `true`; `OTP_ENABLED=false` is available for local, test, and staging
  validation and bypasses signup, login-risk, lifecycle, and email-change OTP.
- [config/auth] Added a production startup guard that rejects
  `ENVIRONMENT=production` with `OTP_ENABLED=false`.
- [web] Updated email-change and account-deletion UI flows to follow the API's
  `verification_required` response instead of assuming an OTP challenge.

### Verified
- [api] Full test suite passed: `110 passed`.
- [web] TypeScript validation and production build passed; existing lint
  warnings remain unrelated to this change.
- [docs] Synchronized the active rules, lifecycle contract, auth/session
  contract, and design contract with the master OTP setting.

## 2026-09-07

- [release/account-switcher] Pushed staging branch commit `6358b0d` to the
  staging remote. Staging web and API health checks returned successfully;
  the clean-profile Chrome account-switcher run passed signup, add, switch,
  reload, logout fallback, limit-plus-one refusal, and slot re-add. Browser
  acceptance is scoped to Chromium/Chrome; deployment-stability follow-up
  remains separate.
- [docs/account-switcher] Synchronized account-switcher rules, design
  behavior, changelog evidence, and the open release-gate status. No phase is
  marked closed without its required status-block evidence.

- [auth/accounts] Guarded refresh commits against stale cross-tab account
  slots; a refresh now aborts if the active slot changes in flight or the API
  returns a different slot. Failed account switches remain visible as a
  retryable alert after the switcher closes.
- [auth/accounts] Required slot-aware logout to authenticate the active account
  as well as the device-bound slot; legacy refresh-cookie logout remains
  supported. Added cross-account authorization regression coverage.
- [diagnostics/auth] Removed internal user, token, and refresh-family identifiers
  from auth debug logs; structured deployment and flow diagnostics remain.
- [auth/accounts] Preserve the most-recent remembered account after the active
  account is deactivated. The confirmation page now offers `Go Back` to
  restore that slot, or sends users to the public site when no other account
  is available.
- [config/auth] Set `MAX_REMEMBERED_ACCOUNTS_PER_DEVICE` to an explicit default
  of 4 in API config and environment templates; retain the validated 1–16
  range. Existing remembered slots are not removed when the configured limit
  is lowered.
- [auth/accounts] Preserved the active local session when logout fails with an
  ambiguous network/API error, surfaced a retryable error, and reload
  account-scoped UI after successful Add-account authentication so the new
  account cannot inherit stale content. Recoverable account-removal failures
  now show a retryable notice while preserving the active account.
- [tests] Added an isolated SQLite fallback bootstrap for fresh checkouts,
  including schema setup, foreign-key enforcement, UTC timestamp normalization,
  and migration-seeded reserved usernames; the maintained API suite now passes
  105 tests without staging credentials. Added boundary coverage for duplicate
  Add-account reuse, failed-switch preservation, limit enforcement, concurrent
  account-list/switch requests, inactive-slot isolation, plus direct
  runtime-environment coverage for both OTP flags.
- [follow-up/auth] Production note: the web API timeout is temporarily 30
  seconds to allow serverless startup and synchronous OTP email delivery. Move
  OTP delivery to a durable, retryable email outbox before production so
  provider latency cannot block or invalidate the login challenge response.
- [auth/accounts] Fixed OTP completion for a second account to preserve an
  existing `friink_device_id` instead of replacing the browser device identity
  and hiding previously remembered account slots. Added regression coverage for
  OTP login across two accounts on one browser.
- [deployment/auth] Confirmed `LOGIN_RISK_OTP_ENABLED` is read by the API from
  its own runtime environment; staging must set it on the FastAPI Vercel
  project and redeploy that project, not only the web project.
- [fix/auth/accounts] Refreshed the device account inventory when the
  switcher opens and after Add account completes, with stale-request guards so
  newly added accounts remain visible without a page reload.
- [ux/chat] Fixed chat layout ownership so only the message list scrolls. The
  participant profile card/separator remains stationary, and the final message
  now has an 8px gap after accounting for the floating composer.
- [auth/accounts] Made account switching durable across browser restarts by
  issuing the target account's slot refresh cookie during switch and repairing
  missing slot cookies during refresh.
- [auth/accounts] Reconciled the active account with the authenticated access
  token instead of trusting a stale local slot pointer. Refresh responses now
  replace the stored slot, and account discovery repairs existing browsers by
  matching the authenticated username to its device slot.
- [ux/accounts] Removed the redundant active-account header from the account
  switcher and reordered its final actions to Add account, then Manage
  accounts.
- [ux/accounts] Simplified the account switcher header to show only `Using as
  @username`; documented the management-action divider as a shared thin-line
  grouping treatment.
- [auth/accounts] Fixed `@username` login normalization and preserved legacy
  active sessions by migrating the current account into a device slot before
  another account is added. This keeps the previous account available in the
  switcher instead of silently losing its route.
- [ux/accounts] Added a dedicated in-app account-auth modal presentation. It
  removes the standalone auth logo/home layout, starts with Email or username
  and Password, exposes Login and Sign up actions, and follows the active app
  light/dark theme while preserving the existing login/signup flow.
- [routing/auth] Made `/login` signed-out-only. Persisted sessions now redirect
  to `/home` before the standalone form renders, including demo sessions;
  authenticated account addition continues through the SideDrawer modal.
- [ux/accounts] Moved account switching, account management, and add-account
  controls out of the SideDrawer footer into an account caret attached to the
  drawer profile card. The menu shows the active account, all remembered
  accounts, Manage accounts, and Add account; no backend behavior changed.
- [docs/auth] Split mobile-specific authentication and session requirements into `docs/auth-and-session-mobile.md`; the general document now owns shared backend and web scope without duplicating mobile implementation details.
- [phase4] Closed the current web/API-focused Phase 4 release scope. Mobile account-session requirements remain preserved and deferred until a mobile client exists.
- [phase4] Deferred mobile account-session implementation and acceptance until a mobile client exists; requirements remain preserved as a future gate.
- [auth/signup] Repeated signup with an existing email no longer creates a reservation or sends an OTP. The flow stays on the email step with a clear login-or-different-email recovery action.
- [auth] Recorded the deliberate signup UX exception to generic account-enumeration responses: no account details or identifiers are exposed, but the submitted address is confirmed as already in use to prevent a misleading OTP flow.

## 2026-09-06

- [ui/setup] Restyled the account setup wizard to use the existing Friink
  theme, progress treatment, ProfileCard preview, iconography, upload action,
  and responsive modal spacing instead of the former plain presentation.
- [verification] Live staging still shows the pre-fix wizard until the updated
  web build is deployed; local TypeScript and production build checks pass.

- [docs/auth] Added a Phase 4 handoff checkpoint documenting the verified
  web/API state and the remaining mobile and full browser/device staging gates.

- [auth/accounts] Implemented the Phase 4e server/web slice: device-scoped
  opaque account slots, server-enforced limits, safe listing, switching,
  removal, and slot-specific HttpOnly refresh cookies.
- [database] Applied migration `20260906_0035` to staging; Alembic reports no
  drift.
- [verification] Dedicated staging account-flow acceptance passed (`1 passed`);
  web TypeScript and production build checks passed. The web/API Phase 4 slice
  is implemented; mobile and the full browser/device release matrix remain.

- [ux/auth] Recorded the agreed Instagram/X-style account UX: Add-account
  modal, drawer switching, ProfileCard-based Manage Accounts, confirmation
  removal, most-recent-account fallback, duplicate activation, and lifecycle
  account removal behavior.

- [docs/auth] Closed the Phase 4d requirements decision: new-device login uses
  credentials once, then either emailed OTP or existing-session approval, with
  no sequential second verification.
- [auth/device] Implemented existing-session new-device approval, OTP-or-
  approval completion, web approval polling, and Settings Approve/Deny controls.
- [database] Applied migration `20260906_0036` to staging; Phase 4 acceptance
  passed (`2 passed` across account-slot and approval flows).
- [auth/security] Login approval requests now create account-wide security
  notifications, and the first completed path (Approve, Deny, or OTP) closes
  the alternatives. Web approval notifications can surface a toast and link
  to Settings; account switching synchronizes across open tabs.
- [verification] Re-ran staging-backed Phase 4 acceptance (`2 passed`), API
  compile, web TypeScript, production build, and `git diff --check`.
- [auth/signup] Fixed a staging-discovered defect where signup completed
  email verification, then unnecessarily called login and triggered a second
  risk OTP. Signup now returns the authenticated session directly; deployment
  and live re-verification remain required.

## 2026-09-07

- [docs] Synchronized auth/session closeout references: code hardening is in
  `84127a8`, supporting progress documentation is in `4c6b629`, and
  `staging` matches `origin/staging`.
- [docs] Recorded that no runtime, migration, or account-lifecycle contract
  changes were made in this documentation-only follow-up.

## 2026-09-06

- [verification] Confirmed auth/session hardening commit `84127a8` is pushed to
  `origin/staging`; the staging branch and remote match.
- [verification] Reran the three named regression tests for lifecycle-vs-lock,
  fail-closed device cookies, and refresh-reuse signaling: `3 passed`.

## 2026-09-06

- [auth/security] Added regression guards proving lifecycle deactivation rejects
  pre-issued access tokens while ordinary account locks do not; added explicit
  documentation at the lifecycle enforcement boundary.
- [auth/security] Confirmed rotated/revoked refresh-token reuse records the
  durable `refresh_reuse_detected` event while preserving the generic client
  401; no schema change was required.
- [auth/security] Added explicit missing-device-cookie coverage. The existing
  device-recognition path is already fail-closed and forces OTP.
- [verification] Staging auth-boundary and refresh-reuse suite passed (`8
  passed`); API compilation passed.

## 2026-09-06

- [email] Replaced the repeated full sender-address setting with one verified
  `RESEND_FROM_DOMAIN`; the API now generates purpose-specific aliases through
  one centralized mapping (`noreply`, `hello`, and `security`).

## 2026-09-06

- [config] Synchronized `api/.env.example` with the current JWT key-rotation,
  login-risk OTP, and account-lifecycle environment settings.

## 2026-09-06

- [account-lifecycle] Added lifecycle state storage and migrations through
  `20260906_0034`, including server-configurable `ACCOUNT_DELETION_GRACE_DAYS`
  (32) and `ACCOUNT_DELETION_WARNING_DAYS` (4), deletion failure flags, and a
  token-protected internal worker/recovery endpoint.
- [account-lifecycle] Added password-confirmed deactivation, password+OTP
  deletion confirmation, OTP-gated reactivation, session/device revocation,
  retained-chat anonymization, public-content deletion, and settings/login UX.
- [verification] Staging and production both report no Alembic drift; staging
  lifecycle tests pass (`2 passed`) and the web production build passes.
- [note] Warning-link delivery, billing-provider cancellation, full abuse and
  transition-concurrency controls remain open contract gates.

## 2026-09-06

- [auth/privacy] Replaced non-auth user-identity UUIDs with `public_id` in notifications, connections, blocking, posts, and like-actor responses; object UUIDs remain object identifiers.
- [chat] Replaced participant, sender, and requester UUIDs with public handles, fixing frontend identity comparisons and adding regression assertions.
- [verification] Chat staging regression passed (`1 passed`); reaction/notification and blocking API-backed regressions passed (`3 passed`). Existing connection unit failures are fixture failures unrelated to response serialization.

## 2026-09-06

- [deployment] Added the API Vercel build gate: `alembic upgrade head` runs before the API build and `alembic check` must pass afterward; either failure blocks deployment. This replaces the unsafe manual-only ordering that previously allowed code to ship before its migration.
- [security-audit] Audited non-auth API response schemas for internal user UUID exposure. Task B implementation is intentionally deferred pending review of the public-handle replacement pattern.

## 2026-09-05T22:32:26Z

- [docs/account-lifecycle] Promoted the lifecycle draft to an approved business contract and recorded the refined deactivation, reactivation, pending-deletion, permanent-deletion, billing, chat, tombstone, staff-override, concurrency, and cautious failed-login security requirements.
- [docs/auth] Synchronized the lifecycle decision boundary: Phase 7 remains active-account-only, deactivation immediately invalidates access, and lifecycle runtime work remains gated on reset-link, deletion-job, abuse-control, concurrency, staff, and UX verification.

## 2026-09-05T22:02:50Z

- [auth/security] Completed Phase 3a/3b/3c with durable security events, fresh-login in-app notifications, a unique retryable notification outbox, stale-job recovery, and a provider-neutral future email adapter hook.
- [database] Applied Alembic migration `20260906_0032` to both supplied staging and production Neon databases; both advanced from `20260906_0031` and pass `alembic check`.
- [verification] Phase 3 acceptance passed against staging and production; API compilation, web TypeScript, and Next production build passed. The email channel remains unconfigured by design and is not claimed as live email delivery.

## 2026-09-06

- [reactions] Renamed the persisted Star reaction vocabulary to Save: `star_count`/`post_stars` become `saved_count`/`post_saves`, API state and routes use `saved`/`save`, and the frontend uses the `/saved` surface with a legacy `/starred` redirect. Alembic migration `20260906_0031` is data-preserving; staging is migrated and production remains pending.
- [verification] Applied migration `20260906_0031` to the configured Neon staging database; Alembic reports `20260906_0031 (head)`, no pending operations remain, and the focused authenticated Like/Save reaction flow passed. Production remains a separate migration and release gate.
- [docs/account-lifecycle] Added the draft account lifecycle contract for deactivation, pending deletion, reactivation, permanent deletion, login routing, and the required pre-development discussion gate.
- [docs/auth] Added a Phase 7 pre-development note linking the lifecycle draft and preserving the active-account-only notification rule until the notification conflict and related architecture gaps are resolved.
- [web] Split the Saved surface into route-backed `/saved/posts` and `/saved/profiles` views, with the latter reserved for future profile saving. Removed the redundant post-header Save star and made the counted lower-row star the Save/Unsave control.
- [docs] Updated `RULES.md` with the Saved route contract and the single lower-row Save control rule.
- [docs/auth] Added planned Phase 7 for failed-login-attempt notification: trigger at the third consecutive failure/30-minute cooldown, suppress repeats to one per rolling 24-hour window, preserve account privacy and deactivated/pending-deletion reactivation behavior, and require staging send/receive evidence before a green flag. No Phase 7 green flag is claimed.

## 2026-09-05

- [web/auth] Hardened token-response handling after live staging showed a post-OTP `user.id` crash when the token response omitted the embedded user object; the client now hydrates `/auth/me` from the approved access token before building the session.
- [auth/signup] Closed the email-first signup OTP flow: the legacy full-payload signup-start route is unavailable when OTP is enabled, reservations expire after 30 minutes, newer starts replace older reservations, and expired reservations have a bounded cleanup hook.
- [auth/login] Added risk-based OTP for new or changed devices, server-managed hashed device recognition, username-or-email login parity, and distinct progressive cooldown versus full-account-lock messaging. Locked accounts block login and refresh while already-issued access JWTs expire normally.
- [auth/identity] Added dedicated email-change ownership OTP endpoints with current-password confirmation and opaque public user handles; auth responses no longer expose date of birth, location, or internal user UUIDs. Added database-enforced case-insensitive email uniqueness.
- [verification] Applied Alembic migrations through `20260905_0030` to the configured Neon database. The auth/session regression set passed 23 tests; Python compilation, TypeScript (`--incremental false`), Next production build, and `git diff --check` passed.

## 2026-09-03T20:20:34Z

- [release-readiness] Confirmed both staging and production databases are at migration head `20260904_0024`. Staging’s authenticated Likes/Stars E2E flow passed; production schema verification passed without writing test data.
- [docs] Recorded that the remaining step is deploying the current web/API code to both environments and completing browser/manual verification across mobile, tablet, and desktop.

## 2026-09-03T20:19:38Z

- [database] Applied migration `20260904_0024` successfully to both staging and production Neon databases; both now report the migration as head.
- [verification] The focused authenticated Likes/Stars E2E test passed against staging, including concurrent idempotency, notification/privacy behavior, lists, and cleanup. Production passed read-only verification for the migration revision, reaction tables, counters, and `likes_visible` column; no temporary test records were written to production.
- [verification] The corrected test now treats UnLike → Like as a new Like event, which correctly creates a new owner notification; concurrent duplicate requests while already liked remain idempotent.

## 2026-09-03T20:02:30Z

- [reactions] Added the documented first-release Likes and Stars implementation: durable unique post relations, denormalized public counts, authenticated idempotent toggles, Like-owner notifications, current-user Starred feed, profile Likes tab, privacy-controlled Like identity/list visibility, responsive Like actor modal with search/cursor pagination, and neutral unavailable-post handling.
- [web] Reworked shared post actions so comment/quote/Like/Star counts stay together while Share sits beside More; replies do not expose post-only reaction controls.
- [verification] Web TypeScript, Python compilation, OpenAPI route discovery, regression tests with local test settings, and the production build passed. Live reaction API/migration E2E remains open because this checkout has no configured database connection or JWT secret; a fake localhost database was not used as a substitute.
- [docs] Added `docs/like-and-star.md` and synchronized `RULES.md`, `packages/design/design.md`, `README.md`, and `AGENTLOG.md`.

## 2026-09-03T18:25:32Z

- [web/header] Corrected Chat to use the hollow envelope glyph requested in the header reference while retaining the existing placement, unread dot, routing, and equal action-cell sizing.

## 2026-09-03T17:51:27Z

- [web/modal] Hardened the shared Modal across mobile, tablet, and desktop: it now portals to `document.body` at the top application layer, constrains itself to the viewport, keeps header/actions visible while the body scrolls, and scales the profile crop stage for short or narrow screens.

## 2026-09-03T17:47:57Z

- [web/header] Corrected header action icon presentation after visual review: Search, Chat, and Notifications now use equal fixed action cells with a shared centered icon box, and Chat uses the outlined regular comment icon to match the surrounding hollow icon treatment.

## 2026-09-03T17:44:01Z

- [web/tabs] Made overflow arrows viewport-agnostic: whenever the tab strip is wider than its available space, the arrows now appear on mobile, tablet, and desktop. The right arrow disables at the end and the left arrow remains conditional on the current scroll position.

## 2026-09-03T17:39:45Z

- [web/tabs] Improved mobile tab discoverability without changing the tab strip's visual language. Overflowing tabs now use a hidden-scrollbar horizontal viewport, with a conditional right chevron that advances one item at a time and a left chevron that appears after scrolling back from the default position. The right control disables at the end, and the design contract was updated.

## 2026-09-03T17:33:00Z

- [web/settings] Standardized settings rows into three columns: equal `3rem` rounded setting and action squares on the left and right, with the shared setting title/summary/control body in the middle. Converted right-side settings actions to icon-only controls with accessible labels and moved privacy toggles into the middle content column. Updated the design contract and settings presentation rule.

## 2026-09-03T17:20:29Z

- [web/navigation] Moved Chat from the side drawer into the global header between Search and Notifications. The header Chat link routes to `/chats`, shows an accent dot when any conversation has unread messages using the existing four-second conversation polling loop, and the legacy `/chat` root now redirects to `/chats`. Added the `/chats` list route and synchronized the README, chat behavior contract, design contract, and active navigation rules.

## 2026-09-03T01:25:30Z

- [infra/database] Production now uses its own temporary Neon database (`ep-restless-paper-b3szoet8`), while staging remains on the existing Neon database. The fresh production database migrated through `20260903_0023`; `alembic current`/`heads` matched and `alembic check` passed cleanly. Bidirectional test-row isolation and production `friink-prod-media` avatar/post-media PUT+GET verification passed; temporary test data was removed. Synchronized the README Stack, `RULES.md`, and `packages/design/design.md` with this environment boundary. Future production migration to the Droplet remains planned.

## 2026-09-03T00:35:45Z

- [media/profile-picture] New profile-picture uploads now save an environment-neutral object key and derive the public URL from `R2_PUBLIC_URL` at response time. Existing legacy URL rows were not migrated. Migration `20260903_0023` and focused regression coverage passed; the shared DB/separate-bucket staging-vs-production conflict remains open.

## 2026-09-02T22:47:13Z

- [auth/phase2d] Added the staging-database/server substrate for recognized devices: hashed opaque device identifiers, auth-session linkage, and a protected one-year HttpOnly device cookie. Same-cookie login reuse and new-cookie rotation are covered by a focused test. The risk-based OTP/MFA challenge for new or suspicious devices remains open because delivery is disabled; Phase 2 is not closed.

## 2026-09-03T22:37:14Z

- [verification/phase2c] Confirmed the new signup-start endpoint is deployed on staging. `/health/db` returned `200`; signup-start returned `202` with `verification_required:false`; and credentialed staging CORS preflight returned the expected origin, credentials, methods, and `Vary: Origin`. OTP completion and existing-email comparison remain unverified because delivery is disabled.

## 2026-09-03T22:38:30Z

- [verification/phase2a-b] Confirmed staging reserved-name enforcement for `AdMiN` and `SECURITY`, plus syntax rejection for usernames containing spaces. The Phase 2 gate remains open.

## 2026-09-03T22:27:14Z

- [auth/phase2c] Added delivery-independent signup reservations, opaque reservation tokens, hashed six-character alphanumeric OTPs with four-minute expiry/single-use/five-attempt limits, neutral signup-start responses, verification-before-account-creation endpoints, migration `20260903_0021`, and the disabled-by-default `SIGNUP_OTP_ENABLED` flag. Phase 2 remains open pending staging deployment, email delivery integration, and the full staging verification trace.

## 2026-09-02T20:22:34Z

- [docs/auth-session] Replaced mandatory OTP on every new login with risk-based OTP/MFA, preserving ordinary password login and persistent sessions. Added a server-authoritative device-recognition model for new/suspicious-login challenges and updated Phase 2 accordingly. No runtime behavior was changed.

## 2026-09-02T20:16:12Z

- [docs/auth-session] Incorporated the prior signup/login requirements and decisions: six-character four-minute OTPs, fresh OTP on every new login, immediate reuse of incomplete signup emails, progressive login cooldowns, in-memory access-token preference, CSRF protection, durable outbox requirement, and six phased implementation/verification gates. No runtime behavior was changed.

## 2026-09-02T19:48:53Z

- [docs/auth-session] Converted cookie behavior, frontend failure classification, JWT rotation/clock skew, and duplicate-login races into mandatory implementation evidence and acceptance checks. No runtime behavior was changed.

## 2026-09-02T19:42:11Z

- [docs/auth-session] Clarified the approved planning decisions in `docs/auth-and-session.md`: persistent sessions use a 30-day sliding idle target, refresh failures must distinguish terminal invalid-session results from ambiguous failures, and login security events/notifications plus identity history and reserved usernames are explicitly in scope. No runtime behavior was changed.

## 2026-09-02T19:20:54Z

- [docs/auth-session] Added `docs/auth-and-session.md`, consolidating the proposed authentication and session architecture: privacy-preserving signup/email verification, cosmetic username casing and history, reserved usernames, durable sessions, login security notifications, OTP device enrollment, staff roles and permissions, superadmin bootstrap, account locking, audit events, rate limits, risks, limitations, and rollout requirements. No runtime behavior was changed.

## 2026-09-02

- [chat] Added explicit blocked-receipt and pending-request intersection behavior: blocked conversations do not advance delivery ticks, and blocking freezes a pending requester’s existing eight-message count without resetting or extending it after unblock.

- [chat] Added visible-app inbox delivery synchronization: every incoming message discovered by the 4-second conversation sync is marked delivered, while viewport scrolling remains the only read trigger.

- [web/chat] Refined stacked outgoing bubble corners and receipt tick presentation with overlapping ticks, circular theme-aware backgrounds, and light/dark read-state contrast.

## 2026-09-02

- [blocking] Added bilateral block/unblock APIs, transactional follow cleanup, blocked-profile protection, profile block confirmation, and Privacy blocked-people search/list UI.
- [blocking] Verified the blocking flow end to end and corrected synchronous database cleanup execution.

## 2026-09-02

- [web/chat] Added visibility-aware 4-second polling to the `/chat` conversation list so previews, ordering, unread pills, and row state stay current across tabs and devices.

## 2026-09-02

- [web/chat] Added the Read receipts control to Settings > Privacy, connected to the persisted mutual-privacy preference API.

## 2026-09-02

- [chat] Added per-user delivery/read cursors, receipt privacy infrastructure, unread counts and separators, sent/delivered/read tick states, and polling-based receipt updates. See `docs/read-receipts.md`.

## 2026-09-02

- [chat/web] Set the chat message limit to 2,048 characters with a persistent composer counter and added a 4px gap between consecutive message bubbles.

## 2026-09-02

- [web/chat] Fixed the chat composer using the shared post composer’s multiline and mention-editor variants, restoring the current embedded layout in chat without changing post-mode behavior or applying the post-only character counter.

## 2026-09-02

- [chat] Added paid chat requests with an eight-message requester cap, reply/Accept unlock, request/all/muted/archived tabs, per-user mute/archive settings, chat notifications, block-aware read-only access, and a future subscription-tier entitlement boundary. See `docs/chat-behavior.md`.

## 2026-09-02

- [chat/diagnosis] Audited the chat composer disable paths. The main defect is that `disabled={!conversation || chatAccessDenied}` treats every conversation initialization failure that leaves `conversation` null as a disabled composer, including network/API failures; the backend only directly denies with authentication, mutual-follow, identity, or conversation-access responses.

## 2026-09-02

- [chat] Hid the shared floating bar on the chat route while retaining the existing composer wiring for a later re-enable.

## 2026-09-01

- [profile/connections] Corrected the profile-loading state transition so other-user profiles expose the proper Follow/Following/request action instead of retaining the self-profile state.

## 2026-09-01

- [chat] Narrowed composer disabling to the actual mutual-follow authorization failure instead of treating every conversation-loading error as “Chat unavailable.”

## 2026-09-01

- [connections] Kept the signed-in account's Requests tab available independently of cached privacy state, restoring the API-backed Accept and Reject controls for pending private-profile follow requests.

## 2026-09-01

- [web/profile] Wired the profile Message action to the username-scoped chat route; it was previously rendered as an inert button.

## 2026-09-01

- [web/composer] Disabled the floating composer on profile pages so profiles remain focused on identity, actions, and profile content. Feed, chat, and other explicitly supported composer surfaces are unchanged.

## 2026-09-01

- [chat] Corrected chat authorization to require mutual accepted follows: both users must follow each other before a conversation can be created, listed, read, or used for sending. Updated the Direct Messages setting copy to match the enforced policy.

## 2026-09-01T16:20:00Z

- [notifications] Added 4-second adaptive unread-count polling with hidden-tab pausing, focus/visibility recovery, and full-list refresh while Notifications is open. Existing notification UI and read behavior remain unchanged.

## 2026-09-01T16:01:43Z

- [chat] Replaced local mock conversations with authenticated REST-backed conversations and messages. Added cursor-based history, 4-second adaptive polling behind a transport interface, optimistic sends with client-message idempotency, accepted-connection authorization, and the schema/migration needed for future WebSocket transport without changing the chat UI.

## 2026-09-01T15:31:42Z

- [auth] Enforced case-insensitive username identity across signup and Settings. Validated usernames are canonicalized to lowercase, both flows check availability, the API remains authoritative for races, and a database migration adds a unique `lower(username)` index after existing collisions are resolved.

## 2026-09-01T15:13:11Z

- [docs] Reconciled `README.md`, `RULES.md`, `packages/design/design.md`, `CHANGELOG.md`, and `AGENTLOG.md` with the current working implementation. Current media behavior and known gaps are documented; historical entries remain unchanged.

## 2026-09-01T14:59:34Z

- [docs/web-architecture] Documented exclusive design-file ownership for the logged-in web app: design changes may use only `web/theme.config.ts` and `web/app/globals.css`. TSX, page-specific CSS, CSS Modules, route stylesheets, and other web-app files must not contain design rules.

## 2026-09-01T14:58:26Z

- [web/layout] Moved the shared 16px desktop content gutter outside the visible 720px `ContentBox` column, matching the floating-bar rail’s outer gutter. Feed surfaces can now reach the same visible cap as the composer while remaining inset on narrower screens.

## 2026-09-01T14:49:35Z

- [docs/web-architecture] Added a standing rule that logged-in web-app TSX must never define or modify visual design. TSX is limited to structure, semantic classes, state, behavior, and accessibility; visual changes belong in `web/app/globals.css` and `web/theme.config.ts` tokens.

## 2026-09-01T14:46:01Z

- [docs/web-architecture] Added a standing ban on page-specific CSS for the logged-in web app. Future app styling must use semantic classes and shared rules in `web/app/globals.css` with `web/theme.config.ts` tokens; the public-site landing stylesheet remains explicitly out of scope.

## 2026-09-01T14:41:37Z

- [docs/web-architecture] Added an absolute, standing ban on inline CSS in `web/` to `AGENTLOG.md` and `packages/design/design.md`: no JSX `style` props, HTML style attributes, or component-level inline CSS declarations. Static styling must use shared CSS/tokens; runtime values must use documented shared mechanisms. The public site is excluded.

## 2026-09-01T14:37:18Z

- [web/architecture] Removed JSX `style` props from the web app and moved static layout styling into `web/app/globals.css`. Runtime geometry and user-selected accent values now flow through documented CSS custom properties. The public site was not changed.

## 2026-09-01T14:10:09Z

- [web/layout] Unified the feed `ContentBox` and fixed floating composer on the single `content-col`/`--space-content-col` token at a 720px cap. Confirmed they remain separate DOM branches but now resolve through the same shared width contract at mobile, tablet, and desktop breakpoints.

## 2026-09-01T13:55:17Z

- [web/layout] Applied the confirmed 256px sidebar and 64px topbar dimensions through `web/theme.config.ts` and the shared CSS variable system. Updated the Header design contract and inventoried all topbar-dependent offsets; no scroll-padding or scroll-margin declarations were found. Broader consolidation remains paused for visual confirmation.

## 2026-09-01T13:23:39Z

- [audit] Completed the spacing/sizing consolidation audit. Found no Tailwind arbitrary utility classes, no `tailwind.config.ts`, no ESLint configuration or Tailwind lint plugin, and no pre-commit setup. The app currently uses `web/app/globals.css` and `web/theme.config.ts`; inline dimension cases are limited to dynamic indicator positioning, pull-to-refresh height, composer auto-height, action-menu positioning, accent swatch color, and the error page’s inline layout styles. Repeated CSS values are concentrated in existing global rules, including `1rem`, `0.75rem`, `0.5rem`, `1.25rem`, `2rem`, `3rem`, `2.25rem`, `1.5rem`, `0.25rem`, `2.5rem`, `1px`, and `8px`. No implementation changes were made pending a decision on adapting the requested Tailwind deliverable to the existing CSS-token stack.

## 2026-09-01T13:10:31Z

- [audit] Diagnosed the current postMedia crop, persistence, and feed-rendering implementation before any fix. Confirmed the checked-in composer still enforces a fixed 3:5 crop, `PostMedia` stores no final dimensions/aspect ratio, each image is cropped independently, and feed rendering uses fixed 3:4 containers for multi-image galleries without API-provided ratio reservation. No rules or application code were changed.

## 2026-09-01T13:04:05Z

- [web/layout] Increased the shared tablet/desktop `ContentBox` and contextual `FloatingBar` cap from 640px to 720px while preserving the same sidebar-relative centering and shared responsive gutter.

## 2026-09-01T12:57:51Z

- [web/layout] Increased the shared tablet/desktop content cap to 640px and kept `ContentBox` and the contextual `FloatingBar` on the same sidebar-relative, centered rail. The rail now uses the shared responsive content gutter.

## 2026-09-01T12:48:48Z

- [web/media] Added a shared single-image gallery variant that preserves the image's natural aspect ratio within the responsive content width/height bounds and removes the empty trailing gallery background; multi-image sliders retain uniform 3:4 slides.

## 2026-09-01T12:39:42Z

- [docs] Updated `RULES.md` to reflect the active submit-time post-media flow, media-only posts, and the current distinction between the 3:5 crop tool and 3:4 rendered gallery frames. Verified the README requirement to append changelog and agent-log entries after every task remains present.

## 2026-09-01T12:27:02Z

- [web/media] Updated rendered post-media slides to a 3:4 aspect ratio, added an 8px gap between images, and applied the shared 8px radius to every image frame.

## 2026-09-01T12:23:43Z

- [web/layout] Constrained list surfaces with a shrinkable grid track so media content cannot overflow the 512px `ContentBox`; this removes the apparent content/floating-bar size mismatch while preserving shared panel centering.

## 2026-09-01T12:14:25Z

- [web/layout] Corrected the shared runtime theme token from `640px` to `512px`, which had been overriding the CSS content-width cap in staging. Updated the floating-bar/content-panel alignment contract.

## 2026-09-01T12:08:00Z

- [web/layout] Corrected the desktop floating-bar rail so it shares the main-panel boundary after the side drawer; the bar remains capped at 512px and centered with flex alignment. Updated the active layout documentation and design contract.

## 2026-09-01T10:54:14Z

- [auth/verification] Completed the real authenticated two-tab refresh-race test: one coordinated refresh occurred, neither tab logged out, no reuse-detection event fired, and both tabs succeeded on follow-up authenticated requests. Added Web Locks as the primary cross-tab lock with storage coordination fallback and recorded the evidence in AGENTLOG.md.

## 2026-09-01T07:47:32Z

- [verification] Attempted the real authenticated two-tab refresh-race test. Verification remained blocked by the local Next runtime missing generated server chunks and a development-server `spawn EPERM`; no authenticated result is claimed and no application code was changed.

## 2026-09-01T07:21:00Z

- [auth] Replaced proactive/per-feature refresh behavior with the authoritative reactive-only model, added cross-tab refresh coordination, removed cross-environment API fallback, updated the API test expectation layer, and synchronized RULES/session documentation.

## 2026-09-01T06:33:58Z

- [auth/diagnosis] Audited the unexpected logout path; documented refresh failure handling, cross-tab reuse races, JWT configuration history, cookie settings, and the limits of available deployment/incident evidence. No runtime fix was made.

## 2026-09-01T06:28:00Z

- [web/design] Kept the composer’s normal contextual placeholder visible while a post, media-only post, or empty quote submission is busy; progress remains indicated by the posting spinner and button label.

## 2026-09-01T06:26:08Z

- [web/design] Removed the desktop sidebar offset from the floating-bar rail so the 512px bar centers in the viewport with ordinary flex alignment.

## 2026-09-01T06:16:01Z

- [web/design] Replaced floating-bar viewport positioning with a centered fixed rail and capped the bar at the shared 512px content width.

## 2026-09-01T06:13:06Z

- [web/design] Re-aligned the shared `FloatingBar` with the reduced 512px `ContentBox` rail and corrected its desktop panel-relative positioning so both surfaces stay centered and share the same content edges.

## 2026-09-01T12:05:00Z

- [docs] Reconciled `RULES.md` and `packages/design/design.md` with the recent post-media, modal, and content-width changes.

## 2026-09-01T11:35:00Z

- [web] Reduced the shared desktop `ContentBox` maximum width from `1024px` to `512px`; mobile remains fluid.

## 2026-09-01T11:15:00Z

- [web] Made the shared modal topmost and changed post-media thumbnails to open a navigable 3:5 crop tool directly with Reset and Apply controls.

## 2026-09-01T10:50:00Z

- [docs] Synced `RULES.md` with the complete post-media implementation, including reordering, submit-state feedback, retry behavior, and slider rendering.

## 2026-09-01T10:40:00Z

- [docs] Updated `RULES.md` to match the new post-media slider behavior and responsive height contract.

## 2026-09-01T10:30:00Z

- [web] Replaced the post-media grid with a fixed-height horizontal slider that preserves each image’s aspect-ratio width and shows all associated photos on desktop and mobile.

## 2026-09-01T10:10:00Z

- [web] Added drag-and-drop ordering for post attachments and fixed the thumbnail remove icon’s clipping/stacking.

## 2026-09-01T09:55:00Z

- [web] Added the profile-upload-style spinner animation to the post button while a post and its media are being submitted; the button is disabled until the operation completes.

## 2026-09-01T07:00:00Z

- [web] Fixed desktop post-media gallery sizing by adding a responsive width/height cap while preserving the mobile portrait frame.

## 2026-09-01T06:45:00Z

- [verification] Confirmed the exact post-media object is publicly readable through the Cloudflare `r2.dev` URL with HTTP 200; the custom media hostname remains DNS-unresolved.

## 2026-09-01T06:30:00Z

- [diagnosis] Reconfirmed that post-media rendering reaches the image element but the exact custom media URL still fails DNS resolution for `staging-media.friink.com`.

## 2026-09-01T06:15:00Z

- [diagnosis] Confirmed post-media rendering failure is DNS resolution: the API returns the custom media URL, but `staging-media.friink.com` has no resolvable public hostname.

## 2026-09-01T05:45:00Z

- [docs] Added `docs/audit.md`, a combined technical and architectural audit of auth, sessions, profile pictures, post media, R2, staging evidence, and known limitations.

## 2026-09-01T05:20:00Z

- [api/web] Added post-media URL response fields and a shared Instagram-style responsive gallery for feed, detail, replies, and quoted posts.

## 2026-09-01T04:55:00Z

- [api] Fixed the post-media upload-plan HTTP 500 by serializing storage upload dataclasses into the declared Pydantic response models; added regression coverage.

## 2026-09-01T04:45:00Z

- [diagnosis] Identified the post-media upload-url 500 as a Pydantic response-validation failure: `PostMediaUpload` dataclasses are passed directly where `PostMediaUploadUrlItem` models are required. No code fix was applied in this diagnostic step.

## 2026-09-01T03:05:00Z

- [web/auth] Disabled proactive session refresh for post-media requests while preserving reactive refresh on `401 TOKEN_EXPIRED`; profile-picture behavior is unchanged.

## 2026-09-01T02:45:00Z

- [docs] Expanded `docs/media-upload.md` into a complete technical audit with staging evidence, R2/CORS findings, current post/profile flows, deployment uncertainty, and unresolved viewing/session diagnostics.

## 2026-09-01T01:52:00Z

- [api] Decoupled post-media upload/confirmation from public R2 HEAD/GET verification and made `R2_PUBLIC_URL` optional for upload planning; profile-picture APIs remain unchanged.

## 2026-09-01T01:40:00Z

- [verification] Direct staging R2 post-media upload and authenticated metadata read succeeded; the configured public R2 URL returned 403 for both HEAD and GET. Test objects were removed.

## 2026-09-01T01:26:19Z

- [api] Completed the post-media isolation by removing the obsolete post-media methods from the profile-capable storage service; profile-picture methods and APIs remain unchanged.

## 2026-09-01T01:24:25Z

- [api/web] Rebuilt post-media upload storage and orchestration as an isolated post-specific feature. Added a dedicated post R2 service and kept profile-picture APIs/storage untouched; post images retain their namespace, JPEG/500KB, eight-image, ownership, confirmation, association, and cleanup rules.

## 2026-09-01T01:07:40Z

- [api/web] Added a post-specific media confirmation API and changed the post client to request, upload, and confirm one image at a time before associating media with the post. Post-media namespace, JPEG/500KB limit, eight-image limit, ownership checks, and cleanup rules remain post-specific; profile-picture code was not changed.

## 2026-09-01T00:53:00Z

- [diagnostic] Reproduced the reported post-media toast as a network-level failure: the local web app was configured for `http://localhost:8000` while no API listener was running. Started the local FastAPI API with the ignored staging R2 configuration, installed the already-declared local `boto3` dependency, verified database health/CORS, and confirmed post presigned-URL generation.

## 2026-09-01T00:45:39Z

- [docs] Added `docs/media-upload.md`, an implementation audit of profile-picture and post-media preparation, presigned R2 transfer, confirmation, persistence, cleanup, diagnostics, configuration risks, session behavior, and verification steps.

## 2026-09-01T00:40:38Z

- [web] Refactored the general post-media presigned upload path around a reusable storage PUT helper, added stage-specific transfer errors, and made cleanup include keys before each PUT so partially received uploads can be removed; profile-picture upload behavior is unchanged.

## 2026-09-01T00:34:10Z

- [web/design] Removed the underline from rendered mention links in every state while keeping them accent-colored; documented the shared mention styling contract.

## 2026-09-01T00:30:00Z

- [web/design] Renamed the dynamic in-app accent token to `--color-accent` and derived soft, hover, focus, and interaction backgrounds from the selected accent instead of fixed green values.

## 2026-09-01T00:07:47Z

- [api] Added stage-specific post-media failure handling and request references for upload-plan generation, object verification, database association, response serialization, and cleanup logging; profile-picture APIs were not changed.

## 2026-08-31T23:43:16Z

- [web] Added explicit brand-colored mention links that remain green after visiting, plus a device-local Accent color setting under Settings > General that changes only the in-app brand token.
- [design/rules] Documented the six-digit hex validation and public-site isolation contract.

## 2026-08-31T23:36:05Z

- [api] Hardened post-media confirmation to fall back from unreliable R2 S3 `HEAD` metadata calls to bounded public-object HEAD/GET verification, matching the working profile-picture flow while retaining JPEG and 500KB checks.
- [diagnostic] Reproduced staging `Failed to fetch` with two attached images; attachments remained intact and no console errors appeared. The live deployment must be redeployed before this fix can be tested there.

## 2026-08-31T23:30:08Z

- [web/api] Allowed media-only posts by enabling submission when attachments exist and relaxing the API's non-quote empty-content validation; added a regression test and corrected the post-media compression documentation comment.
- [diagnostic] Reproduced staging post-media submission failure: two attached images remained after the UI showed `Failed to fetch`. No console errors were emitted; source-level attachment retention is working, but staging API/R2 deployment or configuration still requires verification.

> README.md is the authoritative source for the stack. Read it once per work session,
> and always before tasks involving stack, infrastructure, environment setup, or
> deployment configuration.

> INSTRUCTIONS FOR AI AGENTS: Before starting any task, read this file
> for project history and current state. After completing any change to the
> codebase, add a dated entry here summarizing what changed and why. Also
> read AGENTLOG.md for the most recent detailed change context.
>
> DESIGN SYSTEM RULE: Before making any visual, UI, layout, spacing, or
> styling change, you MUST read packages/design/design.md in full —
> specifically the "Tokens" and "Component Contracts" sections. All rules,
> dimensions, alignments, and component variants documented there are
> binding and must be strictly adhered to without creating ad-hoc overrides.
>
> NOTE FOR AGENTS: Whenever you update this file, you MUST also append a
> corresponding detailed entry to AGENTLOG.md describing the exact files or
> scope touched and why. Keep both files synchronized.

This changelog uses dated entries instead of release versions. Keep the "Current State" section updated in place, then append new dated entries below it with app tags. New entries must use a UTC ISO 8601 timestamp with seconds and a `Z` suffix (`YYYY-MM-DDTHH:mm:ssZ`); retain date-only values when the historical time is unknown.

## Current State
_Last updated: 2026-09-10_

- [api] The FastAPI backend includes SQLAlchemy/Postgres wiring via sync psycopg3 sessions, Alembic migrations, Neon Postgres support, auth/session and account lifecycle routes, idempotent deterministic security-event audit writes, staff controls, the admin-only manual subscriptions foundation with Free/Pro/Pro+ capability resolution and lazy expiry, unified post/quote/reply creation, private-profile visibility enforcement, follow requests/connections, notifications, OTP/email flows, focused tests, and Vercel entrypoint support. The subscriptions backend and security-event idempotency fix are live on staging; the subscriptions migration is aligned with the composite-primary-key model.
- [auth] Cross-account session-state scoping remains an open risk: the browser-origin coordination keys and BroadcastChannel are not yet namespaced per account slot. This was investigated but not reproduced with a second test account and has not been fixed.
- [auth] Security-event audit writes now run through a separate, exception-isolated transaction boundary on auth, refresh, login, logout, failed-login, staff, and subscription mutation paths. Audit failures are logged and absorbed without changing the primary response or token/session state.
- [release] Commit `5a8df2f38b45d216e6542229d2e4d8a9adda77c4` is present on both `origin/staging` and `origin/development`; it adds the shared-modal staff verification presentation. This records branch state only and is not a production-readiness declaration.
- [api] Posts, quotes, and replies now use a single `posts` table with nullable `quoted_post_id`, `parent_post_id`, and a `kind` enum; replies are fetched per post thread while post images use submit-time R2 uploads and the `post_media` association table.
- [api] Connections use a single `follow_requests` table: pending rows represent requests, accepted rows represent active directional follows, rejected rows retain the 24-hour resend cooldown, and canceled rows retain sender-cancel history for the 3-hour/24-hour resend lockout cycle. Pending requests are auto-accepted when a private account flips public.
- [api] In-app notifications are implemented with a `notifications` table, unread/feed/read endpoints, and synchronous notification creation for follow, request, accept, and private-to-public auto-accept events.
- [web] The deployed frontend makes **real fetch calls** to the FastAPI backend via `web/lib/auth.ts` and `web/lib/data.ts`. There is no demo/mock mode for logged-in flows; signup, login, post creation, connections, and profile editing all require the API. `NEXT_PUBLIC_API_BASE_URL` must still be set in the Vercel **web** project to the deployed API base URL, but the app no longer silently falls back to `http://localhost:8000` in deployed browsers; missing config now fails clearly instead of surfacing as a misleading localhost network error. The subscribe section submits to Zoho Forms for real email collection.
- [api/web] The staging profile-picture flow has been verified end to end: the cropped image uploads to R2, confirmation persists the profile URL, and replacing a picture removes the previous stored object, including legacy flat keys.
- [docs/infra] Added `R2.md`, a production-ready Cloudflare R2 and Vercel configuration guide based on the verified staging setup, with secret-handling, CORS, public URL, deployment, and troubleshooting steps.
- [infra] **Two separate Vercel projects** are required: one for the Next.js `web` app (deployed from `web/`) and one for the FastAPI `api` app (deployed from `api/`, entrypoint `api/api/index.py`). There is no root `vercel.json`; each project is configured independently in the Vercel dashboard. The web project needs `NEXT_PUBLIC_API_BASE_URL` set to the API project's deployed URL. The API project needs `DATABASE_URL`, `JWT_SECRET_KEY`, `FRONTEND_URL` (set to the web URL for CORS), and the other vars in `api/.env.example`. The application uses **sync `psycopg` (psycopg3)** through SQLAlchemy, avoiding the async DB driver/event-loop path that caused staging serverless crashes. The current repository does not independently verify the Vercel dashboard deployment/configuration state; that remains an operational release check.
- [web] The public landing page is now a native Next.js App Router route at `/`, not an iframe wrapper around `web/public/friink-site/index.html`. Landing styles are scoped in a CSS module, landing media assets live under top-level `web/public/brand` and `web/public/media`, and the old `web/public/friink-site/` folder has been removed.
- [web] Page titles now use the `Friink | Page Name` format through route-level metadata. Dynamic profile titles use the known display name when available and fall back to `@username`; deleted demo route names are guarded so `/compose`, `/dev-settings`, and `/floating` return 404 instead of becoming profiles.
- [web] The shared `FloatingBar` is the persistent contextual surface: it now hosts the reusable `Composer` for real post creation by default, starts floating-post entry in a compact single-line layout, expands into multiline borderless entry only as text needs vertical space, and uses the `/chat` route for message lists and direct chat. The old `/compose` route and post compose page components have been removed.
- [web/layout] The shared visible `ContentBox` and contextual `FloatingBar` use the same fluid 720px maximum on tablet/desktop, centered within the available main panel after the side drawer; the shared 16px desktop/8px mobile gutter sits outside that visible cap.
- [web/architecture] Logged-in app design is owned exclusively by `web/theme.config.ts` and `web/app/globals.css`; TSX contains structure/behavior and the app has no page-specific CSS or JSX inline styling. The public landing CSS module is separate and outside this rule.
- [web/media] Post media currently uses a fixed 3:5 react-easy-crop frame, submit-time R2 upload, up to 8 images, a shared 3:4 frame for multi-image galleries, and natural-ratio single-image display. Final crop width, height, and aspect ratio are not currently persisted in the database; freeform crop bounds and first-image carousel-ratio locking are not implemented.
- [auth] Usernames are case-insensitive identities. Signup and Settings perform availability checks, accepted usernames are stored canonically in lowercase, and the API/database enforce uniqueness.
- [chat] Chat conversations and messages are API-backed. The active conversation uses a 4-second polling transport with focus/visibility recovery, cursor-based incremental loading, and retry-safe client message IDs; mute/request filtering remains unimplemented.
- [notifications] The header unread count and open Notifications screen now use a 4-second polling transport with adaptive backoff after failures.
- [web] Added a dedicated `/notifications` screen with Friink-styled notification rows, wired the header bell to open it, and connected it to the API-backed in-app notification feed. The notifications page is now stripped down to the list only, and feed/chat identities open dummy profile views that can launch chat.
- [web] Post headers and the sidebar/profile identity block now use the reusable `ProfileCard` pattern, and the home tabs are reduced to `Explore` and `Following`.
- [web] Post cards navigate to the canonical post detail page when clicking non-interactive card areas. `Show more...` appears only for post body text that exceeds four visible lines and expands the card in place on both feed and post detail surfaces.
- [web] The Home/Explore feed now uses cursor-based loading for older posts, foreground-only polling for newer posts, top-of-feed manual refresh fallback, and local last-viewed post restore so the feed no longer depends on full-page reloads to update.
- [web] Home feed restore now treats stale last-viewed post anchors as recoverable: if `/posts/context/{post_id}` fails, the client clears the saved anchor and falls back to the normal `/posts` feed load instead of showing `Could not load the Home feed.`.
- [web] Chat now uses the shared `Tabs` component under the page navigation with `All`, `Muted`, and `Requests` filters.
- [web] Connections `All` now combines live followers and following, while the private-account `Requests` tab shows both received pending requests with Accept/Reject actions and sent pending requests with Cancel actions.
- [web] Connections tabs no longer fall back to sample/demo people when there are no live followers or following.
- [web] Profile action buttons are now right-aligned, the sidebar profile highlight only tracks the signed-in user profile, and Settings now uses shared row sections with Profile owning separate Name, Username, and About rows while Account holds email and user ID.
- [web] Profile summary content now uses the shared 8px inline inset so the profile card, About text, follower/following stats, and profile actions maintain the minimum spacing inside the ContentBox.
- [web] Header search controls now place the magnifier before the close icon, and the notification bell stays right-aligned while opening a recent-notifications dropdown with an unread dot, count pill, and All Notifications link.
- [web] Removed the duplicate header action right inset so the bell aligns exactly with the right edge of the mobile navigation three-dots control.
- [web] Restored the fourth default recommendation in the floating search suggestions dropdown.
- [web] Removed the unnecessary search-dropdown scrollbar, added the Open Search footer link, and hid the notification count pill and empty placeholder when there are zero unread/recent items.
- [api/web] Post URLs now use an 8-character random `public_id` plus an on-the-fly, eight-word/64-character content slug; UUID primary and foreign keys remain unchanged, and stale username/slug segments redirect to the canonical URL.
- [api] Neon database migration `20260830_0009` has been applied successfully and existing posts have been backfilled with public IDs.
- [docs] README is now the single source of truth for the verified stack, and it contains standing instructions for keeping CHANGELOG, AGENTLOG, design, and rules documentation current.
- [web] Updated the login/signup screen dark-mode background to `#161616`, kept the auth form fluid with a `31rem` maximum width, and aligned mobile auth controls to the right.
- [docs] Documented the login/signup responsive-width, dark-mode, and mobile action-alignment contracts in `packages/design/design.md`.
- [dev] Restarted the local Next.js server after a generated `.next` stylesheet cache caused the landing page CSS asset to return 404; the landing source was unchanged and styles were verified loading again.
- [web] Kept the mobile Forgot password control left-aligned while retaining right-aligned mobile auth action groups.
- [web] Moved profile edit/message/follow actions to a left-aligned row below the inline follower/following statistics across all viewport types.
- [docs] Updated the profile layout contracts in `packages/design/design.md` and `RULES.md` to record the stacked, left-aligned action row.
- [web] Unknown username routes now show `Does not exist or unavailable.` instead of rendering a synthetic demo profile, including while the lookup is pending.
- [docs] Documented the unavailable-profile behavior in `RULES.md` and the ProfileScreen contract.
- [web] Fixed client-side profile navigation so a previously loaded profile cannot flash while the new username is resolving; stale lookup results are ignored and a loading state is shown.
- [docs] Documented the profile loading and stale-request handling contract.
- [web] Replaced hardcoded profile follower/following zeros with API-backed counts and made each statistic open the matching Connections tab.
- [docs] Documented the profile count and statistic-navigation contract.
- [web] Made the complete profile statistics ununderlined links, with profile links targeting the canonical `/{username}/connections` route; the shared Connections screen now loads the requested user's data.
- [docs] Documented profile-specific Connections routes and three-tab behavior for other users.
- [web] Updated profile statistic hover/focus styling so the number and its following/followers label change color together.
- [web] Connections tab changes now update the current URL's `tab` query parameter, removing it when returning to `All`.
- [web] The reusable `Modal` now supports an optional left-side back arrow; the profile-picture crop modal uses it to return to the previous profile-picture step.
- [web] Settings update controls and modal save ticks now use the shared platform button height of `3rem`.
- [api/web] Added persisted profile setup state and a resumable two-step setup wizard for new accounts, covering optional profile picture and About steps with skip, close, and completion behavior.
- [web] Authenticated bootstrap now clears sessions only for explicit `401` responses, preserving valid sessions during network, API, deployment, or migration failures.
- [web] Setup close now dismisses the local modal even when progress persistence fails, and duplicate identical toasts are suppressed.
- [web] New-account signup now explicitly starts profile setup at step 1, and Settings/setup share one `ProfilePictureCropModal` implementation.
- [api/db] Applied profile setup migration `20260831_0011` to the shared database; Alembic is now at head for localhost, staging, and production.
- [web] Hardened auth refresh handling so only an explicit refresh-token 401 can clear local session state; refresh timeouts, CORS/network failures, 403s, 5xx responses, and malformed responses now remain retryable.
- [web] Added refresh/logout generation guards, refresh-before-login recovery for missing or malformed local auth state, and a 15-second request timeout. Server-side refresh-token revocation remains open because tokens are currently stateless JWTs without server records.
- [docs] Added a design-only proposal for opaque refresh-token rotation/revocation, reuse detection, legacy-session migration, and access-token `kid` key rotation; no implementation or schema changes were made.
- [docs] Added `docs/session-updates.md` as a handoff for the completed session rotation/revocation implementation, deployment requirements, verification evidence, and remaining caveats.
- [verification] Runtime verification of session/logout hardening was attempted against the signed-in staging app. Items requiring fault injection, storage mutation, network traces, or an in-flight request could not be tested in the available browser surface; staging-to-production fallback was diff-verified unchanged.

## 2026-08-31

### Changed

- [web] Standardized signed-in Connections navigation on `/{username}/connections` and its filtered subroutes, matching other-user profile routes. Legacy `/connections` routes remain available as compatibility entry points.
- [api/web] Renamed the Home `Connections` tab to `Following`, changed its slug to `/home/following`, and added server-side follow-only filtering across feed pagination, polling, and context restoration. `/home/connections` redirects to the new slug.
- [web] Made the header Friink logo link to `/home`.
- [web] Removed repeated visible setting titles from expanded Settings fields while retaining accessible input labels.
- [web] Converted stable SideDrawer destinations to real anchors so Chrome can preview their routes on hover and users can open them in a new tab.

## 2026-09-01

- [web] Fixed the mention editor caret appearing after the placeholder after typing, deleting, and refocusing by removing the browser's leftover empty contenteditable node.

- [web] Fixed failed post-media submissions incorrectly clearing local attachments: caught submit failures now return an unsuccessful result to the shared Composer, which preserves the text and images for retry; direct R2 fetch failures now show a clearer storage-upload message.

- [web] Fixed composer context dismissal, empty mention-editor caret behavior, and missing author avatars in reply/quote previews by reusing the target post's resolved profile-picture URL.

- [api/web] Implemented submit-time post-image uploads: up to 8 locally previewed/cropped images are compressed with the shared `postMedia` preset, uploaded to R2 under `post-media/{user_id}/`, server-validated and associated atomically with the post; failed attempts clean up uploaded objects and post deletion removes associated objects.

- [audit] Completed the Phase 1 post-media upload audit: confirmed the composer workflow is client-only, the API rejects media payloads, `post_media` is currently a placeholder, and no post-media R2 upload, association, or cleanup path exists. Implementation is deferred pending review.

- [api/web] Implemented user-facing session management under Settings > Account with server-managed auth sessions, nullable refresh-token linkage, current-session detection from the refresh cookie, individual and revoke-others actions, and device/browser metadata fallbacks.
- [db] Applied additive Alembic migration `20260901_0013` for `auth_sessions` and nullable `refresh_tokens.session_id`; no existing session rows were backfilled or invalidated.

- [web] Restored the composer placeholder after clearing a mention-enabled draft and added best-effort local browser draft persistence across navigation, without database writes.

- [docs] Added `docs/session-management.md` covering the proposed Account sessions feature, data model, API/UI scope, migration impact, risks, and verification requirements; no implementation changes were made.

- [web] Added the UI-only post media workflow: multiple image selection up to eight files, inline thumbnails between the composer `+` control and character count, modal preview/crop/delete controls, and tighter expanded-composer spacing.

- [web] Fixed portaled in-app action menus so they follow the selected app light/dark theme instead of losing `.app-shell` color variables when rendered under `document.body`.

- [web] Matched the public account menu to the reference geometry: it opens directly beneath the unchanged profile picture with a 2px gap and 2px right offset, while remaining above the public header.

- [web] Updated the floating post composer to be borderless and transparent, expand into a full-width top editor as typing begins, grow to eight lines, then scroll while keeping composer controls in the bottom row.

- [web] Corrected the public account-menu placement to sit below the profile picture with a 2px top gap and 2px right offset instead of overlapping the header.

- [api/web] Added editable inline mention tokens to post, reply, and quote composers; recognized users show a small profile picture and handle while rendered posts retain compact clickable `@username` links.

- [web] Added native `minLength`, `pattern`, and `title` password-policy hints to Signup and Settings > Account so browsers and password managers can better generate or validate compliant new passwords.

- [web] Added a live password-requirements checklist to Settings > Account so users can see why Update password is disabled and which signup rule still needs attention.

- [web] Fixed the public signed-in account menu layering and theme treatment: it now renders above the header, overlaps the visible avatar, and shows display name plus secondary handle before the three account actions.

- [docs] Updated RULES.md to reflect that authenticated users may browse public pages, the shared public account menu, and the hidden internal UUID policy; superseded the old authenticated-landing redirect rule.

- [web] Removed default link underlines from SideDrawer anchor destinations while preserving real browser-previewable routes.

- [web] Restored standard `autocomplete="current-password"` on Settings > Account so browser password managers can offer saved credentials.

- [web] Removed the internal UUID from the normal Settings > Account screen; users see account controls rather than database implementation identifiers.

- [web] Matched Settings > Account password fields to Login/Signup with empty-on-entry current password, eye visibility toggles, and autofill prevention for the current-password field.

- [web] Updated the shared public header so signed-in avatars open an ActionMenu with the user profile, Feed, Settings, and Log out; removed the redundant subscriptions-page Home link and reused the app Font Awesome icons.

- [api/web] Added password change in Settings > Account with current-password verification, standard password validation, matching confirmation, and session-preserving hash replacement.

- [api/web] Hardened post creation after the mention timeout investigation: mention notifications are now best-effort after the post is committed, and staging-to-production fallback is restricted to safe read requests so timed-out mutations cannot be replayed across environments.

- [docs] Standardized known documentation timestamps to UTC ISO 8601 with seconds and a `Z` suffix, while preserving date-only historical entries whose exact times are unknown; added timestamp instructions to README, CHANGELOG, and AGENTLOG.

- [web] Standardized the Settings > Profile picture Upload control to the shared `3rem` square action size used by settings save controls.

- [web] Added visible labels to Settings profile-picture Upload, settings Update, and crop confirmation controls while preserving the shared action sizing and contextual wording.

- [web] Standardized app display and action typography on local Nunito for headings, buttons, tabs, navigation labels, and action links while retaining Inter for body and user-authored content.

- [web] Renamed the reusable `NavigationMenu` component to `ActionMenu` and reused it from the post composer plus button for Font Awesome Add media and Add link actions; UI only, with backend upload/link behavior still deferred.
- [api/web] Added username mention links in post text and mention notifications that identify the author and open the canonical post containing the mention.
- [api/web] Fixed quoted-post identity payloads and mappings so quoted cards show the original author's display name and profile picture.
- [web] Made the shared `ActionMenu` viewport-aware with portal-based fixed positioning, automatic vertical flipping, edge clamping, and scroll/resize recalculation.
- [web] Added a public Plans section to the landing page and a full `/subscriptions` comparison page for Friink Free, Pro, and Pro+; paid actions remain Coming soon until billing exists.
- [web] Added a dedicated Settings > Subscription tab with the current Free plan summary and a link to `/subscriptions`.
- [web] Reordered the landing page narrative to present Development progress and Our vision before Plans, followed by the newsletter CTA.
- [web] Made the landing and `/subscriptions` pages reuse an auth-aware public `Header`; signed-in users see their profile picture as the return link instead of a Login CTA, the landing page no longer redirects signed-in visitors, and the subscriptions page follows the landing dark theme consistently.
- [web] Fixed public plan-card feature-list and price text remaining dark in dark mode by applying the shared light foreground color to those selectors.
- [web] Fixed the public `Compare all plans` link hover/focus state so it remains readable in dark mode, and clarified the public-site light/dark design contract.

### Changed

- [api/web] Made available quoted-post blocks link to the original post's canonical detail page while preserving parent-card and author-profile navigation; unavailable quoted posts remain non-clickable status blocks.

## 2026-08-30

### Changed

- [web] Refined login/signup responsive styling: dark-mode auth background is `#161616`, the form is explicitly fluid up to `31rem`, and mobile auth controls remain right-aligned.
- [docs] Added the login/signup visual contract to `packages/design/design.md`.
- [dev] Recovered localhost landing-page styling by restarting Next.js after a stale generated CSS asset returned 404; no landing-page source changes were needed.

### Verified

- [web] `npm run build` passed at the repository root; Next.js compiled, type-checked, and generated all routes successfully.
- [dev] Live `http://localhost:3000/` verification confirmed landing CTA styles loaded and `scrollWidth` remained below the viewport width.

## 2026-08-30

### Added

- [api] Added the `posts.public_id` migration, unique/indexed storage, public-id lookup endpoint, and centralized slug generation utility.

### Changed

- [web] Updated feed, profile, detail, creation, metadata, and legacy post links to use `/{username}/{slug}-{public_id}` or `/{username}/{public_id}` for empty slugs.
- [docs] Documented public post URL rules and the completed Neon migration in `README.md` and `RULES.md`.
- [docs] Merged the audited stack reference into `README.md`, removed the obsolete duplicate stack file, and corrected the ORM/session reference to synchronous SQLAlchemy with psycopg3.
- [docs] Removed the post URL explanation from the Local Development section after confirming the complete routing rule already lives in `RULES.md` and the implementation history is recorded above.
- [web] Consolidated the search and notification floating lists into the shared `ContextualDropdown` component with a centered “Nothing to show.” empty state.
- [web] Matched the search dropdown footer styling to the notifications footer by scoping search row styles away from the Open Search action.
- [docs] Added a RULES.md architecture rule requiring shared ContextualDropdown usage for floating Search and Notifications lists.
- [web] Tightened the settings username prefix wrapper again so the `@` marker sits outside the entered text cleanly.
- [web] Fixed the `[username]` profile route to read the path slug directly so other-user profile pages open reliably instead of falling back to the signed-in profile.
- [web] Settings username prefixes reset inherited absolute positioning, and other-user profile actions now use a compose/send message icon while own-profile Edit stays unchanged.
- [web] Canonical post detail URLs now use the author-scoped slug shape `/{username}/{postId}`. The legacy `/posts/{postId}` route remains only as a compatibility redirect to the canonical author-scoped URL.
- [web] Post detail URLs now treat `postId` as the only lookup key; if the cosmetic username segment is stale or wrong, the route permanently redirects to the current owner username instead of rendering under the mismatched path.
- [web] Frontend API requests now retry `https://api.friink.com` when a request to the staging API host fails at the network layer, covering the current staging-web case where the deployed bundle targets `https://staging-api.friink.com` but that host is unavailable.
- [web] The three-dot page navigation control now opens a reusable dummy options menu instead of expanding the sidebar.
- [web] The floating post composer enforces a frontend-only 256-character limit with an `x/256` counter, while backend post content still accepts up to 512 characters. Quote posts may be submitted without typed quote text.
- [web] Header notifications show a numeric unread badge from `0` to `99`, then `99+`; Settings saves use icon-only tick buttons with success toasts, and the Private Profile toggle saves immediately through the API.
- [web] Removed the unused `FloatingActions` component, its empty render in the app shell, and its leftover CSS.
- [docs] Cleaned up the `AGENTLOG.md` component registry so it no longer singles out specific page modules as uniquely reusable.
- [docs] Hardened `packages/design/design.md` into an enforceable component contract doc by adding concrete Tokens, Component Contracts, and Unresolved subsections.
- [docs] Resolved `packages/design/design.md` historical discrepancies in Layout, Navigation, and Feed Behavior with dated changelog paper trails; verified all shared component contracts against live implementations; added the permanent design system standing instruction to `CHANGELOG.md` and `AGENTLOG.md`.

## 2026-08-30

### Added
- [web] Added the `/search/[query]` route so submitted header searches open canonical query URLs and render results using shared row layout primitives.
- [web] Added mobile swipe gestures to the shared Tabs component: right-to-left advances to the next tab and left-to-right returns to the previous tab.

### Changed
- [docs] Documented shared ContextualDropdown ownership, common empty-state behavior, and the allowed Search/Notifications row-specific exceptions in RULES.md.
- [web] Unified contextual dropdown footer controls so Search and Notifications share the same compact border, spacing, and link treatment.
- [web] Reused one contextual dropdown component for header search and notifications, keeping notification styling as the shared base while allowing each list's row content and footer to vary.
- [web] Made search and notification dropdowns naturally size from zero to four visible items, added `/search` navigation from the search footer, and limited the notification count pill to unread counts of at least 1 (`99+` above 99).
- [web] Added the missing fourth default search suggestion, `Search hashtags`, so the floating search dropdown uses its documented four-row capacity.
- [web] Corrected `.topbar-actions` right-edge spacing by removing its extra 16px padding; the shared topbar and navigation bar now resolve to the same 8px right inset.
- [web] Updated the shared Header notification flow to pass recent notification items from AppShell, show up to four items in a floating dropdown, and navigate to the full Notifications screen from the footer or an item.
- [web] Restored the bell's green unread dot indicator and moved the actual unread count into the dropdown footer; no numeric badge is shown on the bell itself.
- [web] Reordered the search panel actions so the magnifying-glass submit control appears before the close control.
- [web] Tightened the profile meta row into a two-column grid with stats and actions sharing the same row, matched stats min-height to action button height for visible vertical centering, and removed legacy profile CSS that could confuse the cascade.
- [web] Added the shared inline content inset to `.profile-summary`, moving profile summary content 8px inward from the ContentBox edges for consistent minimum spacing.
- [web] Refined the profile meta-row breakpoint so the mobile stacked action layout only applies on narrow coarse-pointer/touch views; narrow desktop browser views keep stats and profile actions vertically aligned on one row.
- [docs] Added the profile header/content-box spacing rule to `RULES.md`, covering desktop stats/action alignment, mobile stacking, and shared `ProfileScreen` ownership.
- [web] Made the profile header summary explicit inside `ProfileScreen`, grouping profile card, about text, stats, and actions into one component-level section inside `ContentBox` with standard spacing.
- [docs] Audited this session's UI fixes as component-level changes and added explicit README, rules, and design guidance prohibiting quick page-level or inline fixes for shared UI behavior.
- [web] Reworked the profile header meta area so stats and edit/message/follow actions share one row inside the `ContentBox` on desktop, while mobile stacks actions below stats and keeps them right-aligned.
- [web] Made active header search full-width on mobile with 8px side insets, added a close icon button beside the right-side submit icon, and capped the suggestions dropdown to four visible rows.
- [web] Kept the expanded header search icon on the right as a submit button, removed suggestion-row icons, and wired Enter/search-button submission to `/search/{searched-string}`.
- [web] Visiting the Notifications page now marks notifications read through the existing API helper and immediately clears the header unread badge state.
- [web] Kept profile names color-stable when hovering identity links inside shared list rows, including Connections rows.
- [web] Locked the fixed mobile tab strip to the shared navigation bar height token so tabs begin on the next pixel after the navigation bar during slow scroll, preventing feed content from showing between them.
- [web] Changed the header search action from route navigation to an inline search input with a same-width suggestions dropdown 8px below it, matched bell/search icon boxes, and adjusted notification badge spacing to avoid scrollbar clipping.
- [web] Fixed mobile drawer close behavior through the shared header hamburger event handling, tightened header notification badge spacing so the pill is not clipped, and made feed post star/more icon sizing override the shared icon font exactly.
- [web] Removed the visual gap between the mobile navigation bar and top tabs, reduced top tab height to 90% of the previous height, and grouped feed post star/more actions into one fixed-height spaced cluster matching the navigation overflow icon metrics.
- [web] Matched feed post star/overflow action metrics to the navigation overflow icon, increased the navigation bar height to match the tab strip, and restored bold compact navigation title text at 95% of its previous size.
- [web] Replaced the header notification dot with a numeric unread-count badge that clamps above 99.
- [web] Replaced Settings text update buttons with icon-only tick buttons, right-aligned wrapped save controls, success toasts for saved fields, and immediate API saves for the Private Profile toggle.
- [web] Tuned the mobile navigation title to 90% of its previous size and regular weight, restored 16px mobile bottom spacing for the floating bar, and kept 8px left/right mobile insets.
- [web] Changed post cards so non-interactive card clicks navigate to post detail, while `Show more...` only appears after four-line body overflow and expands the current card in place.
- [web] Allowed quote submission without typed quote text while keeping normal posts and replies text-required, and documented the frontend-only 256-character composer limit.
- [docs] Updated `packages/design/design.md`, `RULES.md`, `CHANGELOG.md`, and `AGENTLOG.md` for the navigation, floating bar, post expansion, quote submission, and composer-limit contracts.

### Verified
- [web] `npx tsc --noEmit --incremental false` passed in `web`; live localhost verification confirmed four search options without a scrollbar, Open Search routing to `/search`, and no notification count pill or empty placeholder at zero unread/recent items.
- [web] Live localhost measurement confirmed the header bell and navigation three-dots right edges match at `0px` delta on the profile/post-detail viewport.
- [web] `npx tsc --noEmit` passed in `web`; live localhost verification confirmed the search action order and notification dropdown at `http://localhost:3000/muflah`.
- [web] `npx tsc --noEmit` passed in `web` after tightening profile meta-row grid alignment; `npm run build` is currently blocked by generated `.next` cache/Windows cleanup errors after source compilation.
- [web] `npx tsc --noEmit` and `npm run build` passed in `web` after refining the profile meta-row mobile breakpoint.
- [web] `npx tsc --noEmit` and `npm run build` passed in `web` after hardening the profile summary/content-box alignment source changes.
- [docs] Component-level audit passed: current-session UI behavior lives in shared components/state owners or documented shared CSS contracts; only component-owned dynamic measurement styles remain (`Tabs` indicator and Home pull-to-refresh height).
- [web] `npx tsc --noEmit` and `npm run build` passed in `web` after the component-level audit documentation updates.
- [web] `npx tsc --noEmit` passed in `web` after the profile meta-row alignment change.
- [web] Verified the profile padding adjustment live at `http://localhost:3000/muflah`; no build was required because this was a CSS-only update to `web/app/globals.css`.
- [web] `npm run build` passed in `web` after clearing the generated `.next` cache that had a Windows/OneDrive lock from the prior build attempt.
- [web] `npx tsc --noEmit` passed in `web` after the mobile header search layout fix.
- [web] `npm run build` passed in `web` after the mobile header search layout fix.
- [web] `npx tsc --noEmit` passed in `web` after the header search route/result layout change.
- [web] `npm run build` passed in `web` after the header search route/result layout change.
- [web] `npx tsc --noEmit` passed in `web` after wiring Notifications page visits to read-all badge clearing.
- [web] `npm run build` passed in `web` after wiring Notifications page visits to read-all badge clearing.
- [web] `npx tsc --noEmit` passed in `web` after the mobile tab swipe gesture change.
- [web] `npm run build` passed in `web` after the mobile tab swipe gesture change.
- [web] `npx tsc --noEmit` passed in `web` after the list-row profile-name hover fix.
- [web] `npm run build` passed in `web` after the list-row profile-name hover fix.
- [web] `npx tsc --noEmit` passed in `web` after the mobile navigation/tabs offset fix.
- [web] `npm run build` passed in `web` after the mobile navigation/tabs offset fix.
- [web] `npx tsc --noEmit` passed in `web` after the header search/bell adjustment.
- [web] `npm run build` passed in `web` after clearing the generated `.next` cache that had a Windows readlink cleanup error.

## 2026-08-29

### Added
- [api] Added JWT/session resilience safeguards: required `JWT_SECRET_KEY`, API startup secret fingerprint logging, classified auth failure codes/logs, minimal JWT schema validation, Alembic `SESSION INVALIDATION:` migration convention, and focused token resilience tests.
- [web] Added access-token resilience in the frontend auth client: proactive refresh at 80% of token lifetime, one silent refresh-and-retry on `TOKEN_EXPIRED`, and deduped concurrent refresh attempts.
- [docs] Created `rules.md` as the root product/business rules contract, covering currently active code-backed behavior for auth, privacy/connections, posts/replies/quotes, notifications, web navigation/client behavior, and infrastructure.
- [api] Added the `notifications` table/model/schema/service/router with paginated `GET /notifications`, `GET /notifications/unread-count`, single-read, and read-all endpoints.
- [api] Added synchronous in-app notification creation for public follows, new followers, sent/received private follow requests, request acceptance, and private-to-public auto-accept.
- [api] Added sender-cancel resend cooldown logic: three cancels within a rolling 3-hour cycle lock resending until 24 hours from that cycle's first cancellation.
- [web] Wired the notifications screen to the live API feed and connected the Connections Requests view to both incoming and outgoing pending requests.
- [api] Added feed pagination and restore endpoints: `GET /posts` now returns cursor-based pages with `next_cursor` and `has_more`, `GET /posts/updates` returns posts newer than the current top item, and `GET /posts/context/{post_id}` returns anchor-centered feed context for last-read restoration.

### Changed
- [web] Extended `ProfileCard` with an optional profile link and updated Connections and Notifications rows to render linked `ProfileCard` identity blocks instead of separate avatar/title/handle fragments.
- [docs] Updated `RULES.md` and the design contract so profile identity shown in app content should use linked `ProfileCard` where profile navigation is intended.
- [docs] Normalized `rules.md` `Since` timestamps and all `AGENTLOG.md` date lines to `YYYY-MM-DD (HH:MM UTC-0)`.
- [api] Enforced private-post visibility server-side for post fetches, feed/update/context serialization, replies, and quoted-post cards. Private authored posts now serialize quoted cards as `Content not available` for non-authorized viewers.
- [api] Blocked quoting private-profile posts at post creation, including for the private-profile owner, matching the existing product decision.
- [web] Authenticated post-read requests now include the saved bearer token when available so private-profile visibility can be evaluated by the API.
- [web] Removed the demo-data fallback from Connections tabs so `All`, `Followers`, and `Following` only display real API data.
- [web] Fixed Connections filtering so `All` shows both followers and following from live API data, with duplicate/mutual people de-duped into one row.
- [web] Hid the Connections `Requests` tab for public profiles based on the existing DB-backed `is_private` account setting.
- [web] Added shared top tabs to the Chat page and wired the message list to the selected `All`, `Muted`, or `Requests` filter.
- [api] Applied pending staging database migrations `20260829_0006` and `20260829_0007`, adding `users.is_private` and `follow_requests.removed_at`; this fixed the live staging `GET /posts` 500 that surfaced in the web app as `Could not load the Home feed.`.
- [web] Made Home feed last-viewed restoration resilient to stale staging/localStorage anchors by clearing a failed saved anchor and retrying the normal `GET /posts` initial load before surfacing the fatal feed error.
- [web] Added a network-only API-origin fallback so browser requests that are compiled to `https://staging-api.friink.com` retry `https://api.friink.com` before surfacing `Failed to fetch.`, while successful requests and normal HTTP auth errors continue unchanged.
- [web] Centralized frontend API-origin resolution so local development still defaults to `http://localhost:8000`, while deployed/browser contexts now require `NEXT_PUBLIC_API_BASE_URL` instead of silently attempting localhost and surfacing a generic `Failed to fetch.` on login.
- [web] Added mismatch handling on the canonical `/{username}/{postId}` route so it fetches the post by `postId` only, compares the URL username with the post owner's current username, and issues a permanent redirect to the correct URL when they differ while preserving query params.
- [web] Rebuilt the Home/Explore feed as a self-updating controller with IntersectionObserver-based older-post loading, 10-second foreground polling for newer posts, deferred prepends during active scrolling, local last-viewed post persistence/restore, and a top refresh fallback UI for missed/pending updates.
- [web] Extended the frontend API client and shared page surface to support the new feed contract and top-of-feed interaction states without changing profile, connection, or post-creation logic.
- [web] Added a shared `getPostPath()` helper and switched canonical post detail navigation from `/posts/{postId}` to `/{username}/{postId}` across feed cards, starred-post rows, and post-detail quote creation redirects.
- [web] Added the new App Router post-detail route at `web/app/[username]/[postId]` and kept the old `/posts/{postId}` page as a compatibility redirect that resolves the post author and forwards to the canonical username-scoped path.

### Verified
- [docs] Scanned `rules.md` `Since` fields and `AGENTLOG.md` date lines and confirmed they all use UTC-0 timestamps in 24-hour format.
- [docs] Confirmed `rules.md` exists at the project root and follows the requested per-rule template.
- [api] `api/.venv/Scripts/python.exe -m pytest` passed with 44 tests, including the requested reject/cancel cooldown coverage and private-post visibility checks.
- [api] `api/.venv/Scripts/python.exe -m compileall app tests` passed.
- [api] `alembic upgrade head` applied `20260829_0008`; `alembic current` now reports `20260829_0008 (head)` for the configured database.
- [api] FastAPI TestClient `GET /posts?limit=1` returned HTTP 200 against the configured database after the migration.
- [web] `npx tsc --noEmit` passed in `web`.
- [web] `npm run build` passed in `web`.
- [web] `npm run build` passed in `web` after removing the Connections tabs demo fallback; the first attempt hit a stale generated `.next` readlink error, then passed after clearing `web/.next`, and the follow-up broad removal also passed.
- [web] `npm run build` passed in `web` after the Connections `All`/Requests visibility fix.
- [web] `npm run build` passed in `web` after adding Chat tabs.
- [api] Before applying migrations, local ORM reproduction against `api/.env.staging` failed with `column users.is_private does not exist`; after `alembic upgrade head`, the same feed query returned 9 items.
- [api] `alembic current` against staging now reports `20260829_0007 (head)`.
- [api] Live `GET https://staging-api.friink.com/posts` now returns `200` with the paginated feed payload and CORS headers for `https://staging.friink.com`.
- [web] `npm run build` passed in `web` after the stale Home feed restore fallback.
- [web] Reproduced in the in-app browser that `https://staging.friink.com/login` showed `Failed to fetch.` after submit while `https://friink.com/login` reached the backend and returned `Invalid credentials.` for the same dummy payload; fetched the deployed login bundles and confirmed staging was compiled against `https://staging-api.friink.com` while production was compiled against `https://api.friink.com`.
- [web] `npm run build` passed in `web` after adding the staging-to-production API network fallback.
- [web] `npx tsc --noEmit` passed in `web` after the fallback change.
- [web] `npm run build` passed in `web` after replacing the silent deployed localhost fallback with the shared API-origin resolver.
- [web] `npx tsc --noEmit` passed in `web` after the API-origin change.
- [web] New staging follow-up evidence on 2026-08-29: login succeeded, but the user then reported `Could not load the Home feed.`; browser repro started but was interrupted before the failing feed request could be isolated, so this remains a separate pending staging issue.
- [web] `npm run build` passed in `web` after adding the username-mismatch permanent redirect on the post detail route.
- [web] `npx tsc --noEmit` passed in `web` after the mismatch-redirect update.
- [api] `api/.venv/Scripts/python.exe -m pytest tests/test_posts.py` passed with cursor-helper coverage after the feed endpoint changes.
- [api] `python -m compileall api/app api/tests` passed after the feed pagination additions.
- [web] `npm run build` passed in `web` after the Home feed controller rollout.
- [web] `npx tsc --noEmit` passed in `web`.
- [web] Manual browser verification is still pending for post-route scenarios that require live username changes and reassignment; no commit was made in this pass.
- [web] `npm run build` passed in `web`, and the generated route manifest now includes `ƒ /[username]/[postId]` plus the legacy redirecting `ƒ /posts/[postId]`.
- [web] `npx tsc --noEmit` passed in `web` after rebuilding `.next` types.

## 2026-08-29

### Changed
- [api] Added a separate `removed_at` timestamp on `follow_requests` so owner-side follower removal now triggers its own 24-hour re-follow cooldown without affecting sender-canceled requests.
- [api] Removed followers can no longer immediately re-follow a public or private account; re-follow attempts are blocked until 24 hours after the owner removed them.

### Verified
- [api] `api/.venv/Scripts/python.exe -m pytest tests/test_connections.py` passed after adding the follower-removal cooldown rule.
- [api] `python -m compileall api/app api/tests` passed after the follower-removal cooldown update.

## 2026-08-29

### Added
- [api] Added account privacy support with a persisted `users.is_private` flag, public-account instant follow behavior, a 24-hour cooldown after denied private follow requests, transactional auto-accept of pending requests when a user switches from private to public, and a dedicated owner-side remove-follower action.
- [web] Wired the Settings privacy toggle to the real account setting and added owner-side follower removal from the Connections follower list when API data is available.

### Changed
- [api] Kept `follow_requests` as the single directional relationship table and reused retained `rejected` rows plus `responded_at` for denial-cooldown tracking, avoiding a second audit table.
- [api] Defaulted new accounts to public (`is_private = false`) unless the user explicitly turns privacy on later.
- [web] Extended shared auth/profile types so privacy state flows through login, `/auth/me`, public profile lookup, and follower/following UI mapping.

### Verified
- [api] `api/.venv/Scripts/python.exe -m pytest tests/test_connections.py tests/test_auth_updates.py` passed with 18 tests covering the new connection/privacy behavior.
- [api] `python -m compileall api/app api/tests` passed after the connection/privacy changes.
- [web] `npx tsc --noEmit` passed in `web`.
- [web] `npm run build` passed in `web`.

## 2026-08-29

### Changed
- [web] Added a shared client-side `formatRelativeTime` utility in `web/lib/time.ts` and moved post, reply, thread, starred-row, notification, and chat timestamp rendering onto it so all user-facing timestamps now follow the same local-time rules.
- [web] Refactored shared frontend post and mock-conversation data to carry raw ISO timestamps (`createdAt`) instead of preformatted display strings, preventing different screens from baking in conflicting date styles.

### Verified
- [web] `npx tsc --noEmit` passed in `web` after the timestamp refactor.
- [web] `npm run build` passed in `web` after replacing the timestamp formatting logic.
- [web] Ran direct formatter boundary checks for seconds, minutes, same-day time, next-day local-date rollover, and invalid-input fallback; outputs matched the new spec.

## 2026-08-29

### Added
- [api] Added temporary, env-gated auth debug logging around JWT issuance and verification failure paths so staging can capture PyJWT exception type, unverified `iat`/`exp`, current server time, request path/method, auth flow context, and `VERCEL_GIT_COMMIT_SHA` without logging raw tokens.
- [web] Added an `X-Friink-Auth-Context` header on authenticated frontend API calls so the backend debug logs can distinguish normal authenticated requests from refresh-exchange traffic during staging investigation.

### Changed
- [api] Gated the new auth debug logging behind `AUTH_DEBUG_LOGGING_ENABLED` so the extra token-claim logging can be enabled temporarily on staging and removed or left off before merge.

### Verified
- [api] `python -m compileall api/app` passed after the temporary auth-debug instrumentation was added.
- [web] `npx tsc --noEmit` passed in `web` after adding the auth-context request metadata.

### Pending
- [api][web] Real staging deploy-boundary reproduction and evidence collection are still required before any root-cause fix is applied or any commit is made.

## 2026-08-29

### Fixed
- [api] Posts now return real `reply_count` and `quote_count` aggregates from the database instead of leaving the frontend to hardcode zeros.
- [web] Home, Profile, and Post Detail now all read the same API-backed reply/quote counts through the shared `FeedPost` mapping path, so post action counts stay consistent across surfaces.

### Verified
- [web] `npm run build` passed in `web` after wiring real post counts through the API/frontend contract.

### Changed
- [web] Kept the shared floating composer active on profile pages, and when viewing another user's profile it now seeds the post draft with their `@username` as an editable mention suggestion.
- [docs] Updated `packages/design/design.md` to record the profile-page floating composer and removable mention-prefill rule.

### Verified
- [web] `npm run build` passed in `web` after the profile floating-composer update.

### Fixed
- [web] Corrected the mobile navigation back-button availability so it reflects real browser history instead of disabling itself just because the current screen is `Home`; returning to Home after visiting Connections, a profile, or a post now still leaves back navigation available.

### Verified
- [web] `npm run build` passed in `web` after the back-button history fix.

### Changed
- [web] Brought the persistent floating bar onto the same centered content rail as `ContentBox` and inset it by `16px` on both sides, so it no longer renders wider than the app content on large screens.
- [docs] Updated `packages/design/design.md` and `AGENTLOG.md` with stricter reuse guidance: prefer shared layout primitives over new wrapper components, and avoid inline or targeted spacing fixes for global layout issues.

### Verified
- [web] `npm run build` passed in `web` after the floating-bar rail alignment and design/log guidance update.

### Fixed
- [web] Moved Home, Chat list, Notifications, Connections, Starred, Settings, and Profile onto a shared `PageSurface` wrapper so screen components no longer carry their own competing outer content-box spacing rules.
- [web] Removed the remaining page-specific outer padding from the logged-in screens and normalized shared inset usage in headers and tabs, so the `ContentBox` contract now drives width and horizontal rhythm consistently across those surfaces.
- [docs] Updated `packages/design/design.md` to make `PageSurface` the required first-level screen wrapper inside `ContentBox`, with `ContentBox` as the sole owner of app-page max width, centering, and side gutters.

### Verified
- [web] `npm run build` passed in `web` after the page-surface unification and spacing cleanup.

### Changed
- [web] Confirmed Connections was already on the shared `ListRow` primitive and converted the Starred screen to the same row-summary pattern, with rows opening post detail while keeping lightweight reply/quote actions available.
- [web] Capped the shared logged-in `ContentBox` at `1024px` on desktop and centered it within the main panel so wide screens no longer stretch primary content awkwardly.
- [web] Moved the Settings > Profile `Name` update button onto the same row as the input, matching the `Username` row pattern.
- [docs] Updated `packages/design/design.md` so the `1024px` desktop content cap, Starred row-summary direction, and inline single-line settings field rule are explicit.

### Verified
- [web] `npm run build` passed in `web` after the Starred row conversion, desktop width cap, and inline Name-row update.

### Fixed
- [web] Quote posts now place the feed `Show more...` link below the quoted-post block instead of above it, so the quote card stays visually attached to the post body it belongs with.
- [web] Softened the feed `Show more...` treatment from emphasized link styling to a lighter, regular-weight secondary affordance.
- [docs] Updated `packages/design/design.md` to lock in the quoted-post `Show more...` placement rule and the lighter default link styling.

### Verified
- [web] `npm run build` passed in `web` after the quote-card `Show more...` placement and styling update.

### Changed
- [docs] Strengthened `packages/design/design.md` so page-gutter ownership is now an explicit contract: `ContentBox` owns the outer responsive inset, row/card primitives may reuse the inset token internally, and screen wrappers must not add duplicate page-width centering or side gutters unless a documented exception exists.

### Verified
- [web] `npm run build` passed in `web` after tightening the design-system ownership rule and syncing the repo logs.

### Fixed
- [web] Centralized the primary app-page horizontal gutter inside the shared `ContentBox` and removed competing screen-level side padding/width assumptions from Settings and Notifications, so Home, Settings, and Notifications now align to the same responsive content rails.
- [docs] Updated `packages/design/design.md` to make `ContentBox` the owner of the standard app-page horizontal gutter instead of leaving inset control to individual screens.

### Verified
- [web] `npm run build` passed in `web` after the shared content-box gutter fix.

### Changed
- [web] Moved `Username` from Settings > Account into Settings > Profile, where `Name`, `Username`, and `About` now render as separate shared-row sections with independent update buttons and status messages.
- [web] Changed the shared composer preview behavior so replies show the referenced post in the composer just like quotes, improving composition clarity on both the home timeline and dedicated post page.
- [web] Added visible reply and quote counts beside the corresponding feed action icons, keeping the action bar aligned while making thread/citation activity scannable.
- [docs] Updated `packages/design/design.md` so the settings tab ownership, always-visible feed `Show more...` rule, and feed action-count contract are explicit.

### Fixed
- [web] Feed cards now always render the `Show more...` link to the post detail route instead of showing it only when body overflow is detected.

### Verified
- [web] `npm run build` passed in `web` after the settings row split, composer reply-preview change, and feed action/show-more updates.

### Fixed
- [web] Corrected drawer interaction behavior so the header hamburger persists the desktop open/collapsed state across route changes, while drawer item taps still close the drawer on mobile and outside clicks continue to dismiss it on mobile only.

### Verified
- [web] `npm run build` passed in `web` after the drawer desktop/mobile behavior fix.

## 2026-08-29

### Added
- [web] Added a dedicated post detail route at `/posts/[postId]` that renders the full post and reserves space for future replies, with dynamic page titles in the format `Friink | Post by User name` when the post can be resolved.
- [api] Added `GET /posts/{post_id}` so the frontend can load a single post for detail routes and metadata generation.

### Fixed
- [web] Restored sidebar icons in the collapsed drawer state after the recent icon-slot refactor by explicitly preserving the collapsed icon wrapper display rules.
- [web] Feed posts now clamp to four lines and show a `Show more...` link only when content overflows, routing to the new full post page instead of expanding inline in the feed.

### Verified
- [web] `npm run build` passed in `web` after the collapsed-sidebar fix, feed clamp/show-more behavior, and post detail route implementation.

## 2026-08-29

### Changed
- [web] Expanded the shared `ListRow` primitive from Chat and Connections to the remaining row-style screens, so Notifications, Directory, and Calendar event lists now reuse the same base row component instead of hand-rolled row markup.

### Verified
- [web] `npm run build` passed in `web` after the wider `ListRow` rollout.

## 2026-08-29

### Changed
- [web] Added a shared `ListRow` component for list-style people/conversation rows and moved both Connections and Chat list screens onto the same row structure and spacing contract.

### Fixed
- [web] Removed the full-app navigation flash between logged-in pages by initializing the shared app shell route from the cached auth session before route effects run.
- [web] Eliminated the layout drift between Connections and Chat list rows by replacing their separate row markup/CSS with one shared implementation.

### Verified
- [web] `npm run build` passed in `web` after the shared list-row refactor and the global page-transition flash fix.

## 2026-08-29

### Fixed
- [web] Changed the public landing page metadata title from `Friink | Home` to `Friink | A place for humans.` so the marketing route is distinct from the signed-in Home screen.

## 2026-08-29

### Changed
- [web] Reordered the `SideDrawer` primary navigation so `Home` appears before `Profile`, matching the intended priority order in the left rail.
- [web] Moved the floating post composer character count into the composer row beside the send button instead of rendering it below the bar.

### Fixed
- [web] Centered side-drawer icon slots more precisely so active items keep their icons visually centered within the green selected state.
- [web] Stopped the Settings route from briefly rendering a blank/white screen while refreshing `/auth/me` by seeding the shell from the existing stored session before the background refresh completes.

### Verified
- [web] `npm run build` passed in `web` after the side-drawer, composer-count, and settings refresh UX fixes.

## 2026-08-29

### Changed
- [api] Added a public `GET /auth/users/{username}` profile lookup so frontend profile and direct-chat screens can fetch a real stored `display_name` and `about` for other users instead of fabricating those values from the username slug.
- [api] Extended post responses to include `author_display_name` alongside `author_username` so the frontend can render the signed-up display name while keeping the username as the handle.
- [web] Updated profile, direct-chat header, and feed post mapping to treat the signup/settings `name` field as the canonical visible display name and keep `username` only for handle routing and mentions.

### Fixed
- [web] Removed the fallback behavior that synthesized other-user profile names from usernames on `/{username}` and direct chat headers when real profile data is available.

### Verified
- [web] `npm run build` passed in `web` after the display-name/profile wiring updates.
- [api] Targeted pytest validation could not run in this shell because `pytest` is not installed in the current Python environment.

## 2026-08-29

### Changed
- [web] Scoped the shared `FloatingBar` so it only renders on `/home` for post creation and on direct `/{username}/chat` routes for message composition, instead of appearing across every logged-in screen.
- [web] Standardized the remaining in-screen chat compose path to use the shared `web/components/composer.tsx` `Composer` component so post and chat composition both flow through the same reusable surface.
- [api] Added unified reply and quote support to post creation by introducing a `kind` field plus `parent_post_id`, and exposed `GET /posts/{post_id}/replies` for thread loading.
- [web] Added shared composer context states for replying and quoting from both the feed and post detail page, keeping the user on the current screen while the floating composer switches mode.
- [web] Extended the shared `Composer` with reusable context labels and quoted-post preview cards so post, reply, and quote composition use one component contract.
- [web] Updated the post detail screen to render real reply rows under the main post and to show full quoted-post content there instead of the feed clamp treatment.

### Fixed
- [web] Preserved post kind and quoted-post display metadata through the post thread mapper so replies stay in-thread and quote previews show the correct display name.
- [web] Cleaned up quote preview clamping so quoted content stays single-line only where intended instead of depending on brittle sibling selectors.
- [web] Feed post bodies and quoted post content now preserve newline formatting instead of collapsing multi-line posts into a single rendered line.
- [web] Added a 512-character limit and live character count to the floating post composer, matching the settings profile `About` field pattern.
- [web] Adjusted the compact multiline post composer textarea spacing so the `Write a post...` placeholder sits vertically centered before expansion.

### Known Issue
- [api][web] After the reply/quote post model changes, the app has been reported as failing to show existing posts and failing to create new posts. A temporary compatibility fallback for null legacy `kind` values was tried and then reverted because it did not resolve the issue. Treat migration/application state and live API contract drift as the first things to investigate in the next pass.

### Fixed
- [api] Applied Alembic migration `20260829_0005` to the staging database after direct inspection showed staging was still at `20260828_0004` and the `posts.kind`, `posts.parent_post_id`, and `post_kind` enum objects were missing.
- [api] Fixed the SQLAlchemy `Post.kind` enum mapping so it binds lowercase enum values (`post`, `quote`, `reply`) instead of Python enum member names (`POST`, `QUOTE`, `REPLY`), which was causing `GET /posts` to crash with `invalid input value for enum post_kind: "REPLY"`.

### Verified
- [api] Direct staging DB inspection now reports Alembic `20260829_0005`, `posts.kind`, `posts.parent_post_id`, and `post_kind` values `post`, `quote`, `reply`.
- [api] Reproduced the failing ORM query locally against staging DB before the enum fix, then confirmed the feed query succeeds and a temporary post inserts as lowercase `post`; the temporary smoke-test row was deleted.
- [api][web] Skipped frontend/browser verification and full web build per user direction; Vercel should build on deploy, and the user will test the browser flow.

## 2026-08-29

### Changed
- [web] Updated quote composer context copy to include the target display name, matching the reply label pattern: `Quoting User Name`.

### Verified
- [web] Build not run; text-only composer label update.

## 2026-08-29

### Audited
- [api][web] Confirmed reply threading and quote citation are not collapsed into one relationship: replies use `parent_post_id`, while quotes continue to use the separate `quoted_post_id` relationship and nested `quoted_post` response data.

### Notes
- [api] No code change needed for the relationship-separation concern. Future delete semantics still need an explicit product decision because both reply parents and quoted posts are self-referential post links with different likely behaviors.

### Verified
- [api][web] Read-only audit only; no build or tests run.

### Verified
- [web] `npm run build` passed in `web` after the reply/quote composer, post-thread updates, newline rendering, floating-bar visibility, and shared-composer/count updates, but runtime post loading/creation is currently reported broken and was not resolved in this pass.

## 2026-08-29

### Changed
- [web] Ported the static `friink-site` homepage into native Next.js JSX with scoped landing styles and React-managed subscribe form behavior, removing the iframe-wrapped landing page and deleting the old static `web/public/friink-site/` source once live references were gone.
- [web] Added route-level metadata/layout wrappers for all current app routes so titles render as `Friink | Home`, `Friink | Chat`, `Friink | Settings`, `Friink | Starred`, `Friink | Connections`, `Friink | Notifications`, `Friink | Login`, dynamic display-name profile titles, and error titles.
- [web] Removed the demo `/dev-settings` and `/floating` pages and guarded retired/demo names in the dynamic username route so they return 404 instead of being interpreted as profile slugs.
- [web] Reused the existing composer implementation as the default floating-bar post box instead of creating a new component. It starts in the compact single-line layout with attachment on the left, text in the middle, and post/send on the right; submitting from the floating bar creates a real post through the posts API and returns to Home.
- [web] Renamed `web/components/chat-composer.tsx` and `ChatComposer` to `web/components/composer.tsx` and `Composer` so the shared control is not chat-specific.
- [web] Made the floating composer functional by submitting through the existing posts API, removed the `/compose` route, and deleted the old post compose page/control components.

### Fixed
- [web] Added an auto-expanding floating-post composer mode with readable dark-theme text, borderless textarea styling, and bottom-aligned attach/send controls after text wraps or new lines are added. Chat keeps its existing one-line visual behavior.
- [web] Constrained the expanded floating composer to a readable max width and reduced the multiline textarea height cap so short multiline posts do not render as an oversized full-width box.
- [web] Pinned expanded floating composer controls to the bottom row so the attachment button remains bottom-left while multiline text occupies the top row.
- [web] Removed the expanded-only floating composer width override so the composer keeps the same width when switching from single-line to multiline.
- [docs] Updated `packages/design/design.md` to rename `ChatComposer` to `Composer`, document the compact-to-expanded floating-post behavior, and set composer attachment/send controls to the standard `8px` radius.
- [docs] Updated `packages/design/design.md` so `FloatingBar` + `Composer` are the canonical post creation surface.

### Verified
- [web] `npm run build` passed after the native landing page port and route metadata changes; the build route table contains 13 routes and no `/compose`, `/dev-settings`, or `/floating` pages.
- [web] Dev server checks on `http://localhost:3001` confirmed `/`, `/home`, `/chat`, `/connections`, `/connectionsfilter`, `/login`, `/notifications`, `/settings`, `/starred`, `/debug/error-preview`, `/mayachen`, `/mayachen/chat`, `/muflah`, and `/muflah/chat` return distinct `Friink | ...` titles with no `public-site-frame` or `friink-site` references.
- [web] Browser checks confirmed the landing page renders full-width at 1440x900 and 390x844, has no horizontal overflow on mobile, has no visible broken images, and updates the visible tab title to `Friink | Home`; deleted routes show the browser title `Friink | Error (404)`.
- [web] `npm run build` passed after the floating composer changes and again after the rename.

## 2026-08-28

### Fixed
- [api] Applied pending Neon database migrations through `20260828_0004`, restoring staging login and post feed endpoints after the deployed API code expected columns/tables that were not present yet.
- [api] Converted Alembic's migration runner from async SQLAlchemy to sync SQLAlchemy/psycopg so local and deployment maintenance commands use the same DB driver path as the API.
- [api] Made the follow-request enum migration resilient to a pre-existing `follow_request_status` enum left by an earlier partial migration attempt.

### Verified
- [api] `alembic current` reports `20260828_0004 (head)`.
- [api] Live `GET https://staging-api.friink.com/posts` returns `200` with CORS headers for `https://staging.friink.com`.
- [api] Live `POST https://staging-api.friink.com/auth/login` returns `200` for the provided test account.

## 2026-08-28

### Fixed
- [api] Replaced the API's SQLAlchemy async engine/session with sync psycopg3-backed sessions while preserving the existing FastAPI route responses. This removes the async database connection path that caused staging endpoints such as `POST /auth/login` and `GET /posts` to crash before CORS headers could be attached.

### Changed
- [api] Updated auth, post, and connection services/routers to use sync SQLAlchemy sessions under the existing async route/service surface, and changed `SQLAlchemy[asyncio]` to `SQLAlchemy` in `api/requirements.txt`.

### Verified
- [api] `python -m compileall app` passed.
- [api] `python -m pytest` passed all 25 tests when ignoring leftover pytest cache temp folders with Windows permission errors.
- [api] A direct SQLAlchemy `SELECT 1` probe against the configured Neon database returned `1`.

## 2026-08-28

### Fixed
- [api] Extended FastAPI CORS `allow_origins` in `api/app/main.py` to unconditionally include `https://staging.friink.com`, so staging browser requests are not rejected at the CORS layer even when `FRONTEND_URL` env var is unset or defaults to localhost.
- [docs] Removed stale "self-contained demo mode / no backend requirement" claim from CHANGELOG.md "Current State"; replaced with accurate description of real API wiring and required two-Vercel-project infra topology.

### Notes
- **Manual actions required in Vercel dashboard before staging is fully functional:**
  1. Verify or create the FastAPI API Vercel project (Root Directory: `api/`).
  2. Set API project env vars for Staging: `DATABASE_URL`, `JWT_SECRET_KEY`, `ENVIRONMENT=staging`, `FRONTEND_URL=https://staging.friink.com`, plus JWT timing vars.
  3. Set web project Staging env var: `NEXT_PUBLIC_API_BASE_URL=https://<api-project-url>`.
  4. Redeploy both projects to pick up the new env vars.

## 2026-08-28

### Added
- [web] Added an app-level `ToastStack` for logged-in errors, fixed lower-right on desktop and bottom-centered on mobile with timestamps and stacked ordering.

### Changed
- [web] Routed post, settings, profile-connection, and connection-request errors through toasts instead of inline page/body error text.

## 2026-08-28

### Changed
- [web] Made direct `/[username]/chat` routes resilient: missing/nonexistent local conversations now render an empty chat shell instead of a not-found message, and the composer stays disabled unless the connection status allows chat.

## 2026-08-28

### Added
- [api] Added persisted user profile fields for display name and about text, with a migration and server-side 256-character about validation.
- [web] Added a Settings Profile tab where users can edit Name and About, and wired the profile Edit action to open that tab.
- [web] Added an Account tab email update field with the same changed-state Update button behavior as username.

### Changed
- [api] Extended `PATCH /auth/me` to support partial username, email, display name, and about updates with uniqueness checks for username and email.
- [web] Persisted signup Name as backend `display_name` and mapped returned profile fields into the shared auth session.
- [docs] Updated the design contract for Settings/Profile edit ownership.

## 2026-08-28

### Changed
- [web] Removed seeded dummy posts from the app shell timeline so posts come from the API or remain empty.
- [web] Pointed the local frontend API base URL at the current FastAPI server on `http://localhost:8000`.
- [web] Normalized network fetch failures so `Failed to fetch.` includes terminal punctuation.

## 2026-08-28

### Added
- [api] Added the dual-handshake Connections system with send, accept, reject, cancel, unfollow/remove, followers, following, incoming pending, outgoing pending, and per-profile status endpoints.
- [api] Added Alembic schema for `follow_requests` with pending/accepted uniqueness per requester-recipient pair and a self-follow check constraint.
- [web] Wired other-user profile follow state/actions and incoming follow request accept/reject UI to the Connections API.

### Notes
- [api] Followers/following lists are public until a profile visibility system exists; pending incoming/outgoing request lists remain scoped to the signed-in user.
- [api] Follower/following counts are computed live from accepted rows rather than denormalized.

## 2026-08-28

### Changed
- [web] Moved Home and Chat from the default `FloatingBar` into the `SideDrawer`, leaving the floating default action as Post only.
- [web] Updated the sidebar navigation order to Profile, Home, Connections, Chat, Starred, and reduced the collapsed desktop profile avatar size for better alignment.
- [docs] Updated the design contract to match the new SideDrawer/FloatingBar navigation split.

## 2026-08-28

### Added
- [api] Added text-only post creation and quote-post creation using a unified `POST /posts` endpoint with optional `quoted_post_id`.
- [api] Added Alembic schema for `posts` plus reserved `post_media` placeholders without upload, compression, storage, or share logic.
- [web] Wired the compose flow to the posts API and added basic quote display in feed posts and the composer.

### Changed
- [docs] Updated the design system content-width guidance to remove the obsolete fixed `1024px` shell-content rule.

### Notes
- [api] Media handling remains deferred pending the object storage decision.
- [api] Quote-of-a-quote is allowed and displays only the directly quoted post. Soft-deleted or unavailable quoted originals serialize as `Original post unavailable.`

## 2026-08-27

### Changed
- [docs] Updated `docs/checklist.txt` to reflect the current Friink tooling: Next.js/React/TypeScript frontend, FastAPI backend, SQLAlchemy/Alembic, Neon Postgres, PyJWT auth, Vercel hosting, local scripts, and current testing tools.

## 2026-08-27

### Changed
- [api] Standardized FastAPI auth and validation error copy so all backend-surfaced error messages end with a period.

### Verified
- [api] Re-scanned auth/frontend error string patterns for missing terminal punctuation.
- [api] Ran `.\.venv\Scripts\python.exe -m pytest` in `api`; all 5 tests passed, with a sandbox-only pytest cache write warning.

## 2026-08-27

### Changed
- [api] Updated the duplicate-username signup error copy to `Username is already taken.` so the frontend alert includes the final period.

### Verified
- [api] Ran `.\.venv\Scripts\python.exe -m pytest` in `api`; all 5 tests passed, with a sandbox-only pytest cache write warning.

## 2026-08-27

### Verified
- [web] Checked the merged auth changes after conflict resolution: no conflict markers were present, `npm --prefix web run build` completed successfully after the known sandbox worker-spawn retry, and `npx tsc --noEmit` passed in `web`.

## 2026-08-27

### Changed
- [web] Reconnected the auth client to FastAPI signup/login responses, preserved backend auth error details in the login/signup alert, and stopped the signup username field from using browser username autofill.

### Verified
- [web] Ran `npm --prefix web run build`; the first sandboxed attempt hit the known Next.js worker-spawn `EPERM`, then the elevated rerun completed successfully with all 16 routes generated.
- [web] Ran `npx tsc --noEmit` in `web`.

## 2026-08-27

### Added
- [api] Created ignored local FastAPI environment files for development, staging, and production, with separate JWT secrets for staging and production.

### Changed
- [api] Tightened `api/.gitignore` so secret-bearing `.env*` files stay local while `.env.example` remains tracked.

### Verified
- [api] Confirmed `.env`, `.env.staging`, and `.env.production` are ignored by git and that FastAPI settings load the local development `.env`.

## 2026-08-27

### Changed
- [web] Updated the root landing route so users with a persisted non-default auth session are redirected from `/` to `/home`, while logged-out/demo-fallback visitors still see the landing page.

### Verified
- [web] Ran `npx tsc --noEmit` in `web` and `npm --prefix web run build`; the build generated all 16 routes successfully after running outside the sandbox due to local worker-spawn `EPERM`.

## 2026-08-27

### Added
- [api] Implemented backend-only authentication for FastAPI with separated config, models, schemas, routers, and services for signup, login, refresh, logout, and current-user lookup.
- [api] Added async SQLAlchemy models for `users` and `otp_codes`, Alembic configuration, and the initial auth migration.
- [api] Added JWT utilities, bcrypt password hashing, environment-driven CORS/cookie behavior, OTP/email service stubs, and a Vercel `api/index.py` entrypoint.
- [api] Added focused tests for password validation, username validation, age validation, and lockout behavior.

### Changed
- [api] Updated README and `.env.example` with auth, migration, local/Vercel environment, and frontend cookie-call notes.

### Verified
- [api] Installed new dependencies in `api/.venv`, reset/migrated Neon staging, confirmed tables `alembic_version`, `otp_codes`, and `users`, ran an end-to-end temporary signup/login smoke test, and deleted the temporary user.
- [api] Ran `python -m pytest` in `api`; all 5 tests passed. App import also succeeded. Secret scan confirmed the Neon credential was not written to repo files.

## 2026-08-27

### Added
- [api] Added Postgres/Neon wiring for FastAPI via `DATABASE_URL`, including a `/health/db` endpoint, local `.env` example, and `scripts/reset_database.py` to drop/recreate the `public` schema.

### Changed
- [api] Added `psycopg[binary]` and explicit `python-dotenv` dependencies for database connectivity and local environment loading.

### Verified
- [api] Installed the Postgres driver in `api/.venv`, reset the provided Neon staging database's `public` schema, and confirmed the FastAPI database health code returns `database: true`.

## 2026-08-27

### Changed
- [dev] Extended `localhost/localhost.ps1` so one script stops existing listeners on both web port `3000` and FastAPI port `8000`, starts the FastAPI API from `api/.venv`, starts the Next.js web app, and prints both local URLs.

### Verified
- [dev] Parsed `localhost/localhost.ps1` with PowerShell's parser to confirm syntax is valid without launching dev-server windows.

## 2026-08-27

### Added
- [api] Created a fresh FastAPI starter in `api/` with `app/main.py`, `requirements.txt`, API-specific `.gitignore`, and setup/run notes in `api/README.md`.

### Verified
- [api] Created/repaired `api/.venv`, installed FastAPI/Uvicorn, launched Uvicorn on `http://127.0.0.1:8000`, and confirmed `/` returns `Hello, World!`.

## 2026-08-27

### Changed
- [docs] Updated `packages/design/design.md` prose sections (Layout, Navigation, Feed Behavior) to accurately describe current shipped behavior (partitioned navigation across `FloatingBar`, `SideDrawer`, and `Header`; `/chat` route naming; `Explore`/`Connections` home tabs) with dated paper trail notes.
- [docs] Verified all 10 component contracts against active component implementations across all usage contexts (no contract violations found).
- [docs] Added a permanent standing instruction to `CHANGELOG.md` and `AGENTLOG.md` requiring agents to read `design.md`'s Tokens and Component Contracts sections before making any visual/UI/UX changes.

### Verified
- [web] Ran `npm --prefix web run build` to confirm clean compilation and zero route errors.

### Verified
- [docs] Re-read the top of `AGENTLOG.md` to confirm the registry note was removed cleanly.

## 2026-08-27

### Removed
- [web] Deleted `web/components/floating-actions.tsx` after confirming it was only imported/rendered as an empty placeholder.
- [web] Removed the matching `FloatingActions` import/render from `AppShell` and pruned the stale `.floating-actions` CSS.

### Verified
- [web] Confirmed no `FloatingActions` / `floating-actions` references remain outside generated build metadata, then ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all 16 route generations passed.

## 2026-08-27

### Added
- [web] Added a reusable `NavigationMenu` component with placeholder action buttons for the three-dot page navigation control.

### Changed
- [web] Rewired the nav bar overflow button to toggle the new options menu with outside-click and Escape dismissal.

### Verified
- [web] Ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all 16 route generations passed.

## 2026-08-27

### Changed
- [web] Reset the settings account username prefix positioning so the `@` marker no longer overlaps the handle text.
- [web] Changed only the other-profile message action icon from a comment/message bubble to a compose/send message icon.

### Verified
- [web] Ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all 16 route generations passed. Google Fonts optimization was skipped because the stylesheet could not be downloaded in the restricted network environment.

## 2026-08-26

### Changed
- [web] Switched the `[username]` profile route to derive the viewed handle from the actual URL path, and only treat the page as the signed-in profile when the slug matches the current user.

### Verified
- [web] Ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all route generation passed after the profile-route fix.

## 2026-08-26

### Changed
- [web] Adjusted the settings account username prefix wrapper so the `@` marker sits outside the text field instead of overlapping the entered username.

### Verified
- [web] Ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all route generation passed after the prefix-spacing cleanup.

## 2026-08-26

### Changed
- [web] Aligned the profile action button to the right for both own-profile Edit and dummy-profile message states.
- [web] Prevented the sidebar profile item from showing active when viewing another user’s dummy profile.
- [web] Fixed the settings account username field so the `@` prefix no longer gets covered and matches the signup input treatment.

### Verified
- [web] Ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all route generation passed after the profile-state and settings spacing updates.

## 2026-08-26

### Changed
- [web] Moved the feed post date to sit below the profile card block, with the date left-aligned under the avatar/name/handle cluster.
- [web] Adjusted the dummy profile view spacing so the bio, follower stats, and action control line up from the left edge instead of floating in the middle.
- [web] Restored the self-profile action to Edit while keeping the dummy profile action as a message icon.

### Verified
- [web] Ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all route generation passed after the profile spacing/action updates.

## 2026-08-26

### Changed
- [web] Reworked post headers to use the reusable `ProfileCard` pattern: avatar/name/handle on one line, with the post date moved below that block.
- [web] Simplified the home tab set to `Explore` and `Connections` only.
- [web] Applied the same identity block pattern to sidebar/profile contexts so the app uses a single shared profile card style.

### Verified
- [web] Ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all route generation passed after the `ProfileCard` refactor.

## 2026-08-26

### Changed
- [web] Removed the notifications-page heading/copy/banner chrome so the page opens directly into the notification list.
- [web] Removed the chat list page title and search box, and shifted the compose affordance into dummy profile views instead.
- [web] Made feed posts and chat identities link into browsable dummy profiles, and added a message button to non-own profile views.

### Verified
- [web] Ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all route generation passed after the chat/profile updates.

## 2026-08-26

### Added
- [web] Added a dedicated Notifications route and screen so the header bell opens a first-class inbox-style page instead of a placeholder control.

### Changed
- [web] Extended the shared app-shell screen union and page routing to support `/notifications`.

### Verified
- [web] Ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all route generation passed, including the new notifications page.

## 2026-08-27

### Changed
- [web] Renamed the floating navigation component and styling namespace to `FloatingBar` / `floating-bar`, and made the default three-icon navigation compact while contextual composer modes span the available page width.
- [web] Moved direct-chat attachment, message, and send controls into the floating bar. Moved post attachment and publish controls into the same bar while keeping the post textarea in the compose screen.
- [web] Renamed the message-list route from `/messages` to `/chat` and updated app-shell navigation.
- [dev] Consolidated the root `localhost/` helpers around `start-local-dev.ps1`; it now stops only the listener on port 3000 and clears the generated `.next` cache before launching the web dev server. Removed the unused status checker and stale backend-oriented setup guide.
- [web] Removed stale fixed post-footer CSS, the header’s compensating negative logo margin, and viewport/transform-based floating-bar positioning in favor of container-relative layout constraints.
- [web] Refined navigation and header behavior: `/chat` is the visible Chat label, the shared back control is history-aware, desktop header/sidebar controls have a single aligned hamburger, and chat/compose no longer show duplicate back buttons.
- [web] Added a visible Back control to the login form, matching the signup-flow control and returning to the landing page.

### Fixed
- [web] Restored the default floating navigation fallback when no contextual controls are provided, so the Compose control remains available.
- [web] Removed nested compose scrolling and constrained the post textarea to end above the persistent floating bar.

### Verified
- [web] Ran `npm run build` in `web`; Next.js compilation, lint/type checks, and all route generation passed.

## 2026-08-18

### Changed
- [web] Integrated the Zoho Email Subscription form into the landing page subscribe section (`#subscribe`). The form now POSTs to the real Zoho endpoint with proper hidden fields and field attributes, while keeping the user on-page via a hidden iframe target.
- [web] Fixed form submission bug where disabling inputs synchronously in the submit handler caused the `Email` field to be excluded from POST data; deferred UI feedback with `setTimeout`.

### Verified
- [web] Form structure matches the original Zoho form schema; submit handler allows native form submission before disabling inputs.

### Removed
- [api] Removed auth controllers, services, DTOs, database schemas, drizzle migrations, and serverless handler from `api/`.
- [infra] Removed `api/vercel.json` and cleaned up `api/package.json`.

### Changed
- [web] Added `<base target="_top">` to `web/public/friink-site/index.html` to ensure iframe landing page links break out to top-level routes smoothly.
- [infra] Updated root `package.json` and local start scripts (`start-local.ps1`, `start-local.cmd`, `scripts/*`) to focus on launching the Next.js web application.

### Verified
- [web] Ran `npm --prefix web run build`, successfully generating all 15 static/dynamic routes with zero compile errors.

## 2026-08-17

### Changed
- [web] Made the Vercel frontend demo self-contained: the public landing page now provides a direct `Explore the demo` path and the local login/signup flow no longer checks username availability through the unavailable API.
- [infra] Removed the obsolete API build and API-only route override from the root Vercel config, allowing the Next frontend's normal routes to serve on the demo deployment.
- [docs] Recorded the production-safe frontend-only demo behavior in the repo notes.

### Verified
- [web] `npx tsc --noEmit` passes, a source audit confirms there are no frontend API/network requests, and `npm run build` completes successfully with Next's single-worker build setting.

### Changed
- [web] Flattened the shared radius styling so buttons and single-line inputs use an 8px corner radius instead of the pill-style `--radius-pill` default across the app and landing UI.
- [docs] Recorded the styling adjustment and the live localhost verification state in the repo notes.

### Verified
- [web] `http://localhost:3000` responded with `200 OK` after the shared style update.


### Changed
- [web] Enabled a localhost-only demo auth bypass so the login button creates a demo session instead of calling the unavailable backend. This lets the frontend render all app screens and routes without the API running.
- [docs] Added the localhost startup troubleshooting notes to the repo history so future agents understand why the API was not reliable and why the frontend-only demo path was adopted.

### Fixed
- [web] Kept the app accessible locally by bypassing backend auth during UI exploration while the API remains intentionally left alone.
- [repo] Synced `CHANGELOG.md` and `AGENTLOG.md` to reflect the current frontend-only localhost workflow.

### Notes
- The Nest API was unstable locally due to a missing dist entrypoint issue, port conflicts on `:3001`, and a broken watch launch path; it was not required to achieve a working frontend demo.
- The frontend now creates a demo session in `localStorage` on login, so local navigation and page viewing are possible even when the backend is down.
- The app is intended to run locally with `npm --prefix web run dev:local`; the API is intentionally not required for the UI-only demo mode.

## 2026-08-16

### Fixed
- [docs] Corrected inconsistent `Notes` labels and newest-first entry guidance in `AGENTLOG.md`.
- [web] Added the requested blank source line to the public landing page without changing its behavior.
- [infra] Fixed the backend Vercel deployment issue by adding `api/vercel.json` with an explicit `outputDirectory`, preventing the “No Output Directory named public found” error for the Nest API serverless function.
- [infra] Corrected the monorepo routing in the root `vercel.json` so the Next app serves `/`, `/login`, and other app routes normally while `/api/*` continues to route to the Nest serverless function.
- [web] Closed the final TypeScript build blockers by tightening the literal tab unions in the app shell and fixing the stale signup back-navigation step in the login flow.
- [docs] Removed the `User` field from the root `AGENTLOG.md` template so future entries stay consistent and no one adds it again.

### Verified
- [web] `cd web && npm run build` completed successfully.
- [api] `cd api && npm run build` completed successfully after the Vercel config fix.
- [web] `cd web && npm run build` completed successfully with compilation, lint/type checks, and page optimization all passing.

## 2026-08-15

### Added
- [web] Development-only `/dev-settings` page for UI-only settings iteration.
- [web] Bottom-fixed post composer actions and a compose-mode hide state for the floating bottom navigation.
- [infra] Vercel serverless wrapper and deployment config for the Nest API.
- [web] Landing page font split using local Nunito for display/CTA styling while app shell remains on Inter.
- [repo] Agent audit workflow with `AGENTLOG.md` and sync instructions in `CHANGELOG.md`.

### Changed
- [web] Removed the Settings header chrome and kept the tab bar directly under the header for cleaner UI previews.
- [api] Switched the database module to a global `pg` Pool to fit serverless hosting constraints.
- [web] Added route guards to redirect signed-in users away from public auth screens and route logout to `/`.
- [web] Tightened tab callback typing and state unions to satisfy strict TypeScript builds.

### Fixed
- [api] Repaired the local API startup workflow, rebuilt the server, and validated the app could run locally for auth testing.
- [web] Fixed CSS and runtime issues in the settings UI and route logic.
- [repo] Removed stale agent docs and synced the changelog/agent log history.

### Notes
- The `/dev-settings` route is development-only and should be gated or removed before production.
- Required Vercel environment variables: `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `SIGNUP_OTP_ENABLED`, and `NEXT_PUBLIC_API_BASE_URL`.

## 2026-08-14

### Added
- [api] Added JWT login and made OTP signup optional behind an environment flag.
- [api] Enabled CORS for the local web app and cleaned up JWT typing so the backend builds locally.
- [api] Removed the unnecessary `baseUrl` entry from the API TypeScript config.
- [api] Added the missing `name` column migration for signup.
- [web] Wired login/signup forms to the API endpoints.
- [web] Persisted auth sessions in `localStorage` and redirected authenticated users into the app shell.
- [web] Replaced hard-coded user identity with the signed-in user across the app shell and profile/composer screens.
- [web] Split signup into a two-step credentials/profile UI.
- [web] Right-aligned signup actions and styled the back control as a hollow button.
- [web] Updated landing page CTA behavior so all `Early access` actions route to `/login`.
- [web] Added the Settings tabs for General, Account, and Privacy & Safety.
- [mobile] Added the initial mobile brand asset structure.

### Changed
- [web] Simplified signup helper copy while keeping the step labels clear.
- [web] Removed the long login helper paragraph and the password hint from the signup UI.
- [web] Added client-side validation and a best-effort username uniqueness check.
- [web] Fixed password visibility toggles, tab order, and date-picker icon visibility.
- [web] Refined the custom error page presentation and error code display.
- [web] Restored the public landing page at `/` and kept `/login` as the auth entry point.

### Notes
- This is the baseline snapshot for the monorepo so future work can be traced by app and date.
- Local demo flow is testable after restarting the API with the correct JWT env values and applying the DB migration.
- Added local startup check scripts to confirm the API and web app both run on the expected ports before verification.

## 2026-08-30

### Changed

- [docs] Consolidated the overlapping README agent guidance into one section, clarified targeted verification versus handoff commits, and added the README stack-read pointer to this file.
- [docs] Final README cleanup corrected `RULES.md` filename casing, removed a duplicated documentation instruction, and retained the existing README-read pointer.
- [docs] Fixed missing Markdown list markers in the README agent-instructions section so all “after finishing” guidance renders consistently.
- [docs] Indented multiline continuations in those list items so the README renders as valid, consistently formatted Markdown.
- [api/web] Prepared profile-picture media support: added nullable user URL/timestamp fields, migration `20260830_0010`, a real boto3/R2 storage service, authenticated upload-url and confirmation endpoints, R2 env placeholders, and settings UI with preview/loading/error states. Shared profile and sidebar avatars use the stored URL when present and retain initials fallback otherwise. RULES.md was not changed because existing avatar guidance already covers the optional/default behavior.
- [api] Alembic upgrade to `20260830_0010` applied cleanly; remaining setup is limited to adding the five R2 environment values when staging credentials arrive.
- [docs] Completed the R2 documentation pass by adding the `ProfileCard.imageUrl` fallback contract, the Settings profile-picture UI contract, and the optional-profile-picture product rule in `packages/design/design.md` and `RULES.md`.
- [web/api] Added client-side profile-picture compression before the existing upload flow using the browser Canvas API: JPG/JPEG, PNG, and WebP are normalized to JPEG at the avatar preset (600px max edge, ~250KB target), HEIC/HEIF and unsupported types are rejected explicitly, transparent pixels flatten to white, and the backend confirmation safety net rejects objects over 3MB. The picker now displays processing separately from upload progress. A future `postMedia` preset can be added without changing the utility API.
- [web] Added `react-easy-crop` square cropping before profile-picture compression; updated the avatar preset to 512px square/~250KB without upscaling smaller crops, and implemented an unwired `postMedia` preset at 1024px max edge/~500KB with preserved aspect ratio.
- [web] Added the provided root `profile.jpg` unchanged at `web/public/media/profile.jpg` and made the shared `ProfileCard` use it as the default whenever no user-uploaded profile picture URL exists.
- [web] Enforced a 128px minimum source short edge before profile-picture cropping and capped `react-easy-crop` zoom at `shorterEdge / 128`, preventing unusably small crop selections.
- [verification] Completed the profile-picture pipeline audit: schema/migration, R2 service, protected endpoints, frontend sequence, compression presets, avatar fallback coverage, and cross-task consistency were checked. Fixed the upload button/handler so an uncropped file cannot bypass the modal; TypeScript and diff checks pass.
- [verification] Normalized the remaining legacy Questions/Directory avatar renderers to the shared `ProfileCard` fallback path so no code path bypasses the default profile image.
- [local] Added the supplied staging R2 account, access key, secret key, and bucket name to ignored `api/.env`; `R2_PUBLIC_URL` remains blank pending the bucket public URL/custom domain and no secret values were added to tracked files.
- [web] Moved the profile-picture cropper into an accessible modal/popup with backdrop dismissal, cancel/close controls, title/help text, and explicit Confirm crop action.
- [web] Added contextual profile-picture upload errors that distinguish API startup, R2 transfer/CORS, and API confirmation failures, including relevant HTTP status and staging configuration guidance.
- [docs] Clarified in `api/.env.example` that staging R2 values belong in Vercel Preview and must not be committed.
- [web] Renamed the profile-picture file picker action to `Upload`, moved the tick confirmation control into the crop modal, made the final upload action explicit, and removed crop-dialog horizontal overflow.
- [web] Structured profile-picture failure toasts with a plain-language title, stable code, user-facing summary, and smaller diagnostic detail beneath it.
- [web] Replaced developer-oriented profile-picture failure details with plain-language summaries and next steps while retaining a support code.
- [web] Restored the last server-confirmed profile picture after a failed upload so an optimistic local preview cannot imply that the account was updated.
- [api] Hardened profile-picture confirmation with a public-object verification fallback and safe handling for unexpected confirmation failures.
- [api] Made R2 confirmation resilient when the public development endpoint does not support `HEAD`: confirmation now falls back to a bounded `GET` while preserving the 3 MB object-size limit.
- [api] Made previous profile-picture cleanup fully best-effort so legacy object keys cannot cause a successful replacement to return an error after the database update.
- [api] Changed profile-picture replacement cleanup to mandatory deletion before the new database URL is committed, with support for deleting legacy flat object keys.
- [api] Fixed the profile-picture confirmation `500`: the route accidentally resolved `refresh(...)` to the `/auth/refresh` handler after committing the new picture. Confirmation now returns the committed result directly.
- [api/security] Kept FastAPI API documentation available in staging while disabling Swagger, ReDoc, and OpenAPI routes in production.
- [verification] Confirmed the staging profile-picture upload succeeds end to end after aligning the web client, FastAPI confirmation route, R2 verification, database persistence, and mandatory previous-object deletion.
- [api/web] Included each post author's profile-picture URL in post responses and preserved it through feed, live-update, post-detail, and reply mapping so shared feed profile cards render uploaded avatars for other users.
- [web] Made tab state URL-addressable with canonical paths for Home, Connections, Chat, Settings, and Profile tabs; legacy tab roots redirect to their default tab.
- [web] Kept the server-confirmed profile picture visible during selection, cropping, processing, and upload; the crop-modal tick now performs the upload and closes only after success, with the duplicate upload button and empty-selection copy removed.
- [web] Changed empty About rendering so visitors see no placeholder, while the signed-in owner sees `Add about in settings.`; new accounts already retain an empty About by default.
- [web] Limited the Settings About textarea to 128 frontend characters and moved the live `x/128` counter inside the field's lower-right corner.
- [web] Enlarged the profile-page avatar to `5rem`, twice the standard ProfileCard avatar size, without changing feed or list avatars.
- [web] Standardized Settings around a shared `SettingsRow` with matching leading-icon/right-action dimensions, moved field save ticks to the common rail, added Theme and Privacy confirmation ticks, and aligned profile-picture Upload with that rail.
- [web] Extracted the profile-picture crop dialog into a reusable global `Modal` with a top-right close cross and bottom action ribbon, placing Cancel beside the upload tick.
- [web] Corrected Privacy settings layout by moving all two-state controls into the right action rail, adding left-On/right-Off segmented toggles, and top-aligning ticks with the leading icons.
- [web] Replaced the profile-picture picker’s text Upload button with an accessible upload icon button.
## 2026-09-03 — Auth/session Phase 1 implementation in progress

- Added a 60-second, one-use refresh-token grace path for the immediately previous token, preserving family revocation for repeated or stale replay.
- Added the refresh-token grace migration and configured the 30-day refresh lifetime/grace settings in environment templates.
- Changed web access-token handling to memory-only storage, retained cross-tab coordination, and limited automatic logout to coded terminal refresh failures.
- Added auth-origin protection and Phase 1 contract tests for cookie attributes, origin policy, rotation grace, and token resilience.
- Verification: API Phase 1 contract, refresh-rotation, and token-resilience tests pass (10 tests); web TypeScript check and production build pass. Live staging success-login headers remain required before the Phase 1 gate can close.
### Phase 1 live verification attempt

- Staging login and refresh succeeded with the authorized test account.
- Live headers showed `HttpOnly; Max-Age=1209600; Path=/; SameSite=none; Secure` on login, refresh, and the one-use replay-grace response.
- The required 30-day value is `Max-Age=2592000`; staging is still configured for 14 days, so the Phase 1 gate remains open until the Vercel staging environment variable is updated and redeployed.
- Rotation behavior passed live: first old-token replay returned `200`; second replay returned `401`.
### Phase 1 live verification follow-up

- After the staging API redeploy, a fresh live login still returned `Max-Age=1209600` (14 days), proving the running deployment has not received the required 30-day environment value.
- Rotation and replay-grace behavior continued to pass: login `200`, refresh `200`, first old-token replay `200`, second old-token replay `401`.
- Phase 1 remains gated pending correction of the Vercel environment scope used by `staging-api.friink.com`.
## 2026-09-03 — Auth/session Phase 2 identity foundation in progress

- Added canonical `username_key` storage while preserving display casing.
- Added permanent email and username history tables and database-backed reserved usernames.
- Added hashed, single-use OTP storage with four-minute expiry and five-attempt limits for future delivery-backed flows.
- Added progressive failed-login throttling: third failure 30 minutes, fourth 1 hour, fifth 24 hours.
- Verification: Phase 2 foundation migration applied; 14 focused tests pass. Email delivery and user-facing signup OTP remain pending because no provider is integrated.
## 2026-09-03 — Auth/session Phase 2 implementation handoff

- Confirmed Phase 1 staging gate completion using the live 30-day refresh-cookie, CORS, rotation, and one-use replay-grace evidence recorded in `docs/auth-and-session-progress.md`.
- Began Phase 2 identity work: canonical case-insensitive username keys with preserved display casing, reserved usernames, permanent identity history, progressive failed-login throttling, and hashed OTP storage with four-minute expiry/five-attempt limits.
- Applied migrations `20260903_0019_identity_foundation` and `20260903_0020_harden_otp_storage` locally.
- Added and passed Phase 2 foundation tests; signup privacy, delivery-independent OTP endpoint wiring, email/username-change verification, UUID exposure review, and the Phase 2 verification gate remain outstanding.

## 2026-09-04

### Changed
- [web] Added a shared reference-style password checklist to signup and Settings > Account, covering 8–16 characters, mixed letters/numbers/symbols, and no spaces.
- [web/api] Added the 16-character maximum to new-password controls and server-side password validation while preserving the existing complexity rules.

### Verified
- [web] TypeScript check passed.
- [api] Password validation tests passed (`6 passed`).
- [repo] `git diff --check` passed.

## 2026-09-04

### Changed
- [api] Wired signup ownership OTP delivery through Resend using server-only `RESEND_API_KEY`, configurable sender values, and safe delivery-failure handling.
- [web] Connected signup to the existing `/auth/signup/start` and `/auth/signup/verify` endpoints and added the six-character email verification step.

### Verified
- [api] Resend provider and password validation tests passed (`8 passed`).
- [api] Python compilation passed.
- [web] TypeScript check passed.

## 2026-09-04

### Changed
- [docs] Synchronized the auth audit with the staging Resend signup-OTP implementation and its still-open live verification gate.
- [docs] Updated the design contract for the signup verification step and the shared 8–16 password checklist.
- [docs] Updated auth rules to describe conditional signup OTP, server-only Resend delivery, and the 8–16 password range.

### Verified
- [repo] Documentation diff reviewed; live staging OTP evidence remains pending deployment, API DNS resolution, and provider delivery checks.

## 2026-09-05

### Changed
- [api] Added email-first signup OTP challenge and completion routes, keeping password/profile data out of the pre-verification reservation.
- [api] Added additive migration `20260905_0025_email_first_signup_otp` for email-only pre-verification reservations.
- [web] Signup now requests OTP immediately after the email step, then collects password and profile details after successful verification.
- [docs] Updated the source auth document, audit, design contract, and rules to match the email → OTP → password/profile flow.

### Verified
- [api] Python compilation passed.
- [web] TypeScript check passed.
- [repo] Documentation and code diff review pending focused database-backed verification.

## 2026-09-05

### Fixed / Diagnosed
- [staging] Confirmed the email-first signup frontend and API route are deployed and reachable.
- [staging] Identified the remaining failure as `HTTP 500` from `POST /auth/signup/email/start`, caused by the staging database not yet being upgraded for migration `20260905_0025`; the browser surfaces this as `Failed to fetch` because the error response lacks CORS headers.

### Pending
- [staging] Run `python -m alembic upgrade head` against the staging database, redeploy the API if required, and capture the successful OTP delivery/verification trace.

## 2026-09-05

### Fixed
- [staging] Applied migration `20260905_0025` to the staging Neon database; Alembic now reports `20260905_0025 (head)`.
- [staging] Verified the email-first signup request returns `202` with `verification_required: true` for the authorized test recipient.
- [staging/web] Confirmed the live browser transitions directly from the email step to the OTP screen (`Step 2 of 4`).

### Verified
- [staging] Database health and signup CORS preflight return `200`.
- [staging] Synthetic recipient delivery failure returns the intended safe `503`; authorized delivery returns `202`.
- [staging] Final OTP entry and account creation remain pending the recipient's code.

## 2026-09-05

### Planned
- [docs] Added the confirmed multiple-account requirement for web and mobile: side-drawer `Add account`, design-system login/signup modal, account addition after successful authentication, and conditional `Change account` when at least two accounts are authenticated.
- [docs] Left same-email reuse explicitly unresolved; no identity uniqueness policy was changed.

## 2026-09-05

### Planned
- [docs] Completed the auth/session architecture for the approved multiple-account flow, including account/device/session data boundaries, web/mobile secure credential handling, server-authoritative switch/add/remove behavior, account isolation, compatibility rollout, and impact on the existing auth foundation.
- [docs] Broke the implemented Phase 1 session foundation into six verification/release subphases and synchronized the staging audit with the planned Phase 4e multiple-account gate.
- [docs] Added the planned multiple-account rule to `RULES.md` and the Add account/Change account modal contract to `packages/design/design.md`.
- [docs] No runtime implementation or database migration was made; same-email reuse remains unresolved.
- [docs] Clarified that multiple-account support keeps every account fully independent; device session slots are operational only and do not link accounts.
- [docs] Renamed the auth/session audit file to `docs/auth-and-session-progress.md` and updated repository references.
- [docs] Filled the remaining auth/session design gaps, including a five-account device-local limit, absolute session lifetime, password recovery, logout/removal semantics, reservation cleanup, explicit CSRF behavior, concrete web slot-cookie handling, and expanded verification criteria.
- [docs] Added founder-friendly defaults for the account switcher: five remembered accounts per device, predictable fallback after logout, safe account-summary fields, and exact password-reset OTP behavior.
- [docs] Made the remembered-account limit server-configurable through `MAX_REMEMBERED_ACCOUNTS_PER_DEVICE`, defaulting to `5` with validated `2–10` bounds.
- [docs] Expanded the planned setting to validated `1–16` bounds so 16 remembered accounts are supported; `1` disables switching while retaining single-account login.

## 2026-09-05

### Fixed
- [auth] Login now accepts either an email address or username, case-insensitively, while preserving the same generic failure, lockout, device-recognition, and future OTP behavior.
- [web] Replaced the login field's email-only label and validation with `Email or username` and the password-manager-compatible username autocomplete contract.

### Tests
- [auth] Added regression coverage for canonical identifier parsing, legacy `email` request compatibility, case-insensitive username lookup, and username password authentication.

### Docs
- [docs] Synchronized the auth/session architecture, active rules, and login/signup design contract with username login behavior.

## 2026-09-05

### Fixed
- [production/api] Upgraded the production database from Alembic revision `20260904_0024` to `20260906_0031 (head)`, including the email-first signup OTP reservation migration `20260905_0025` and all subsequent additive migrations.
- [production/web] Verified that signup email submission no longer fails as a browser-level `Failed to fetch`; it now reaches the API and surfaces the safe email-delivery `503` response.

### Pending
- [production/email] Resend delivery is still failing after the schema upgrade. Verify the API project's Production-scope `RESEND_API_KEY` and a Resend-verified `RESEND_FROM_EMAIL`, then redeploy the API if either value changed.
- Fixed account discovery to backfill the active account's device slot before listing accounts, preserving the in-app account switcher for legacy sessions.
- Surfaced account-list and account-switch failures in the drawer instead of silently falling back to a single-account view.
- Isolated Add account authentication from the active account's generic refresh cookie so adding or switching accounts no longer replaces the older account session.
- Fixed chat scrolling so the participant profile/separator stays pinned below navigation and the final message clears the floating composer.
- Added a shared public-route session guard so authenticated users are redirected to `/home` from the landing page, subscriptions, and direct `/login` navigation.
- Made chat participant identity clickable and restored end-of-conversation scroll on reopen; chat retains bottom clearance for the floating composer.

## 2026-09-12

### Docs
- Added `docs/2026-09-12-capture.md`, auditing every document under `docs/`
  against `RULES.md` and checking each material drift against the current
  implementation.
- Captured the latest progressive-auth, session, reaction, nested-reply,
  profile-reply, visibility, lifecycle, and verification requirements.
- Recorded that `RULES.md` and all existing contracts were intentionally left
  unchanged for later review.

### Verification
- TypeScript compilation and the production webpack build pass.
- The full API suite and web lint remain non-clean; Windows SQLite cleanup and
  local Next dev startup (`spawn EPERM`) prevent a clean end-to-end claim.

### Audit scope
- Updated the documentation capture to exclude archival `docs/session/`
  references from active conflicts and use `docs/auth-and-session.md` as the
  current authentication/session authority.
- Corrected the capture’s recency precedence: later focused progressive-login
  and failed-login contracts supersede only their respective auth slices.

### Rules
- Promoted the latest Posts/Replies/Quotes contract into `RULES.md`, including
  nested reply presentation, focused reply views, author-scoped profile
  replies, and the `Post hidden` placeholder for newly-private quoted content.
- Left progressive-login beta and verification/development status outside the
  active business rules.
- Synchronized the selected read-receipt, blocking, media-upload,
  Like/Save, and account-lifecycle business rules into `RULES.md`; recorded
  the remaining Like/Save implementation mismatch in the capture.
- Added `docs/2026-09-21-notes.md` documenting MIME types, the current media
  upload limitation, and safer validation/delivery follow-up options.
- Synchronized business rules from `login.md`, `forget-password.md`, and
  `auth-incident-response.md` into `RULES.md`; recorded the reset-email
  delivery conflict for follow-up.
- Added the complete authentication conflict list to
  `docs/2026-09-21-notes.md`.
- Added `rules-staging.md`, an exact local snapshot of `staging:RULES.md`.
- Synchronized business rules from `account-switcher.md`, `subscriptions.md`,
  and `failed-login-policy.md` into `RULES.md`.
- Recorded the remaining account-switcher loading-copy, subscription
  expiry-audit, and password-reset delivery conflicts for follow-up.
- Synchronized active business rules from `updated-account-info.md`,
  `notifications.md`, and `chat-behavior.md`; kept beta progressive login out
  of active rules.
- Aligned `RULES.md` with the implementation for account-switcher logout,
  Like/Save reactions, and inaccessible private quoted posts.
- Normalized all `RULES.md` `Since` fields to `YYYY-MM-DDTHH:MM:SSZ`, using
  `00:00:00Z` where the original entry had no time.
- Audited implementation-change entries in `AGENTLOG.md` against `RULES.md`;
  no missing active rules were found, and four implementation conflicts were
  flagged for review.
- Updated `RULES.md` so those four rules now describe the current
  implementation, including the known browser-state isolation limitation.

## 2026-09-15T20:07:54Z

- [maintenance] Removed 165 empty `api/pytest-cache-files-*` temporary
  folders left by local test tooling or synchronization artifacts. No API
  source, tests, or runtime environment files were changed.

## 2026-09-15T20:21:17Z

- [docs] Rewrote the root README as a concise developer entry point covering
  repository layout, prerequisites, local setup, common commands, deployment,
  documentation, and development conventions. Moved detailed architecture,
  product behavior, and operational guidance behind links to their canonical
  documents.

## 2026-09-15T20:25:35Z

- [docs] Removed the duplicated technology-stack section from the legacy block
  in `AGENTS.md`; stack details remain owned by `docs/stack.md`.

## 2026-09-15T20:31:18Z

- [docs] Replaced the duplicated legacy project-documentation inventory in
  `AGENTS.md` with a pointer to `docs/README.md` and `docs/AGENTS.md`.

## 2026-09-15T20:36:05Z

- [docs] Replaced the duplicated web-architecture details in `AGENTS.md` with
  a pointer to `docs/architecture.md`, preserving the agent-facing styling
  and code-boundary rules at the top of the file.

## 2026-09-15T20:37:17Z

- [docs] Removed references to the deleted `localhost/localhost.ps1` helper
  from `AGENTS.md`, `README.md`, and `docs/stack.md`.

## 2026-09-15T20:40:42Z

- [docs] Moved the unit-document template from `docs/template.md` to
  `docs/units/template.md` and updated active documentation references.

## 2026-09-15T20:45:45Z

- [docs] Removed only the redundant duplicated agent-guidance section from
  the old block in `AGENTS.md`; the remaining old-block content was preserved.

## 2026-09-15T20:49:06Z

- [docs] Removed the old `Local Development` and `Deployment` sections from
  `AGENTS.md`. Kept the branch workflow in the top verification guidance and
  confirmed setup/release details remain in the README and canonical docs.

## 2026-09-15T20:53:53Z

- [docs] Reformatted `AGENTS.md` into a consistent Markdown structure,
  normalized line wrapping and spacing, and clarified the retained legacy
  auth/session note without changing its intended guidance.

## 2026-09-15T20:55:50Z

- [docs] Moved the retained auth/session note to `docs/notes.md`, removed it
  from `AGENTS.md`, and added it to the documentation map and viewer registry.

## 2026-09-15T20:59:15Z

- [docs] Updated the embedded documentation home copy in `docs/index.html`
  so the fallback and rendered home views describe the current documentation
  structure, including Notes, and use the current edit timestamp.

## 2026-09-15T21:02:52Z

- [docs] Moved the documentation Home content into `docs/home.md` and updated
  the viewer to load it as Markdown through the normal document route.

## 2026-09-15T21:04:10Z

- [docs] Removed Home from the documentation viewer sidebar and search while
  retaining `docs/home.md` as the content loaded by the header Home button.

## 2026-09-15T21:09:43Z

- [docs] Removed the obsolete one-time documentation-migration rule from
  `AGENTS.md`.

## 2026-09-15T21:13:59Z

- [docs] Expanded `AGENTS.md` with concise routing guidance for the full set
  of canonical product, engineering, testing, design, unit, and archive docs.

## 2026-09-15T21:34:35Z

- [docs] Removed the nonexistent `localhost/` directory from the README
  layout and updated the documented Alembic head in `docs/stack.md` from
  `20260911_0046` to `20260911_0047`.

## 2026-09-15T21:39:37Z

- [maintenance] Force-synchronized the experimental `development` branch
  with `staging`; local and remote development now point to the staging tip.
## 2026-09-16T02:55:00Z

- [web] Added accent-color hover, focus, and press feedback to all post action
  controls, including the Share and More header utilities, and updated the
  shared design/feed contracts.

## 2026-09-23T23:19:08Z
- [design/surfaces] Unified signed-in app canvas and shared shell surfaces: white in light mode and #161616 in dark mode. Updated dark avatar-border alignment and the design contracts.

## 2026-09-23T23:26:09Z
- [design/navigation] Replaced the oversized signed-in drawer identity card and duplicate Profile link with one standard-height Profile row. The row retains the user's avatar and a separate account dropdown control.

## 2026-09-23T23:34:40Z
- [design/navigation] Enlarged side-drawer navigation icons and labels to 22px and changed signed-in app surfaces to coordinated light and dark gray shades. Updated the design contracts.

## 2026-09-23T23:37:39Z
- [design/navigation] Reduced drawer icons and labels from 22px to 20px and doubled the icon-label and drawer-row/footer-action gaps. Updated Navigation and design contracts.

## 2026-09-23T23:41:12Z
- [design/navigation] Increased the drawer Profile avatar to 32px and centered the circular account-menu chevron, placing it at the lower-right of the avatar when collapsed.

## 2026-09-23T23:43:07Z
- [design/navigation] Changed the active drawer row to a neutral gray fill with black foreground in light theme and white foreground in dark theme.

## 2026-09-23T23:45:10Z
- [design/navigation] Tightened spacing and centered icon cells only in the collapsed drawer; expanded drawer spacing remains unchanged.

## 2026-09-23T23:49:20Z
- [design/navigation] Restored the collapsed Profile avatar to 44px and its lower-right circular account caret to 24px, with a subtly lighter background.
## 2026-09-23T23:51:27Z
- [design/theme] Set the signed-in app's shared dark surface and avatar border to `#161616`.

## 2026-09-23T23:51:27Z
- [design/theme] Set the signed-in app shared dark surface and avatar border to `#161616`.

## 2026-09-23T23:56:14Z
- [design/navigation] Set drawer icon cells to 28px with 20px glyphs and 8px edge spacing in expanded and collapsed layouts; set active icon colors to #111111 light and #f0f0f0 dark.

## 2026-09-24T00:13:25Z
- [design/navigation] Kept drawer glyphs at 20px in 28px cells with an 8px gap between buttons in both modes; enlarged the expanded Profile avatar, moved its smaller caret inside the row, and aligned the collapsed caret to the avatar corner.

## 2026-09-24T00:15:21Z
- [design/navigation] Set the Profile control 16px from the drawer top and 16px above the first navigation button in expanded and collapsed layouts.
## 2026-10-02T00:41:49Z

- Fixed the account-switcher refresh icon so its nested glyph inherits the white resting color and uses the accent color only for hover, focus, and active states without a background.
## 2026-10-02T00:45:35Z

- Updated the staging landing page development indicator to display and expose 80%, with the visual bar filled to the same value.
## 2026-10-02T01:01:03Z

- Added the first session-management migration seam and moved the app shell onto it. Cross-tab session updates now rehydrate a tab through its own slot cookie instead of leaving the app with a cleared in-memory session; legacy auth remains the credential fallback.
## 2026-10-02T01:12:00Z

- Added a repository rule limiting code files to 512 lines, excluding `web/app/globals.css`, documentation, changelogs, and agent logs.
## 2026-10-02T01:14:33Z

- Split the session-manager migration seam into dedicated session storage and cross-tab coordination modules while retaining `auth.ts` as the legacy credential and refresh adapter.
## 2026-10-02T01:23:03Z

- Added the incremental code-organization plan and placeholder module folders inside the existing `api/` and `web/` boundaries.
## 2026-10-02

- Corrected the session-manager rule identifier in `docs/rules.md` so the active rules registry contains no duplicate `AUTH-R-032` entry.

## 2026-10-02T22:14:06Z
- [documentation] Clarified in AUTH-R-008 that successful sign-in clears
  the web-only failed-restore marker. Started the documentation viewer for
  browsing; no application behavior changed.
## 2026-10-18T01:07:30Z

- Fixed the Better Auth Next.js build output path so Vercel finds the generated
  `.next` directory at the `auth/` project root.

## 2026-10-18T01:14:30Z

- Aligned the standalone Better Auth surface with Friink's canonical webapp
  authentication design, including typography, theme tokens, controls,
  responsive layout, dark mode, and a branded not-found state.

## 2026-10-18T01:26:00Z

- Added Better Auth's username plugin to the standalone auth service, including
  unique normalized username support, username signup, and username login.
- Migrated the dedicated Better Auth database with `username` and
  `displayUsername` user columns and documented the standalone auth boundary
  and current web/API migration status.

## 2026-10-18T01:31:00Z

- Configured Better Auth to generate UUID identifiers and converted the empty
  dedicated auth schema's primary and user-reference columns from text to
  PostgreSQL UUID types.

## 2026-10-18T11:24:00Z

- Documented the planned Better Auth cutover contract: Better Auth will own
  UUID identity and sessions, while Friink userdata stores the same user IDs;
  the legacy FastAPI auth remains until staged integration acceptance passes.
- Fixed the Better Auth `advanced` configuration so UUID ID generation and
  cross-subdomain cookies are enabled together.

## 2026-10-18T11:40:00Z

- Configured Better Auth Email OTP delivery through Resend with hashed OTP
  storage, expiry, attempt limits, resend limits, and generated sender aliases.

## 2026-10-18T22:42:33Z

- Matched the standalone Friink auth UI to the shared Friink design system:
  canonical logos and favicon, Friink colors, Inter/Nunito typography, layout
  spacing, controls, responsive behavior, dark theme, and shared onboarding
  and account-switcher styling. Authentication routes and JavaScript flows were
  unchanged.

## 2026-10-18T22:58:19Z

- Fixed UUID-backed Better Auth account creation by adding PostgreSQL
  `gen_random_uuid()` defaults to the `user`, `session`, and `account` IDs and
  applying the migration to the live auth database.
- Added authenticated `/me`, which displays the selected account's current
  identity and status while retaining account switching and session actions.

## 2026-10-18T23:16:45Z

- Fixed the auth app's account-switcher integration by making the shared
  `@friink/account-switcher` package use the Auth app's direct `/api/auth`
  endpoint through its package API-base attribute.
- Matched login, signup, forgot-password, and reset-password presentation to
  the Friink webapp's centered form, wordmark, input, button, password-guidance,
  and responsive/dark-theme patterns without changing flow behavior.
- Added password-reset email delivery and documented that
  `AUTH_EMAIL_DOMAIN` is a domain-only setting; the auth app chooses the
  sender alias.

## 2026-10-18T23:33:49Z

- Replaced the auth pages' text password visibility controls with inline Friink
  eye and eye-off icons and aligned the controls inside password fields.
- Switched the auth app to its canonical Friink `/icon.svg` favicon and removed
  the unrelated legacy auth favicon asset.
- Updated the package-owned account switcher styling with a Friink-aligned
  trigger, CSS chevron, menu alignment, focus states, and action feedback.
- Reworded sign-in email lookup errors to remain neutral about whether an
  account exists.
- Matched the username setup screen to the Friink wordmark, typography, form,
  inputs, buttons, and responsive layout without changing authentication flow.

## 2026-10-18T23:42:58Z

- Added Forgot password and Sign up links to both the main email entry screen
  and `/start`.
- Updated the shared account switcher's Add account action to open `/start`.
- Added dark-theme styling for the account switcher's trigger, menu, account
  rows, actions, avatars, and toast.

## 2026-10-18T23:49:00Z

- Ensured the Active Sessions page explicitly includes the authenticated
  current session when Better Auth's device-session list omits it.
- Added a visible `Current session` label to the matching session row while
  preserving individual session revocation behavior.

## 2026-10-19T00:01:18Z

- Added authenticated email-change flow at `/email`: verify the current email,
  verify the new email, then update the account email.
- Added a Change email entry to `/me` and enabled Better Auth's OTP-backed
  email-change support with current-email confirmation.
- Removed the public identity-lookup route and changed `/start` and the main
  email entry flow to use explicit sign-in/signup entry instead of exposing
  account existence through a lookup response.
- Account deletion remains intentionally deferred.

## 2026-10-19T00:39:50Z

- Added the first Better Auth session bridge for the API.
- Added protected Auth session introspection and `GET /auth/better-session`,
  returning the Better Auth user UUID and session expiry without changing
  legacy authentication behavior.
- Documented `AUTH_SERVICE_URL` and `AUTH_INTERNAL_TOKEN` configuration.

## 2026-10-19T00:54:17Z

- Started the Web App Better Auth cutover.
- Web `/login` now redirects to the hosted Auth `/start` flow with a return
  URL, and Web requests can use the shared Auth cookie.
- API authenticated requests now fall back to Better Auth session
  introspection when no legacy bearer token is present, resolving the Auth
  UUID against an existing product user row.
- Profile provisioning and full Web session hydration remain intentionally
  incomplete; the legacy login implementation remains in source as fallback.

## 2026-10-19T00:57:30Z

- Reset the Better Auth database configured in `auth/.env` for the empty-user
  development cutover.
- Truncated the `account`, `session`, `user`, and `verification` tables in the
  `auth` database and verified all four tables contain zero rows.

## 2026-10-19T01:01:00Z

- Applied the complete API Alembic schema to the new database configured in
  `api/.env`.
- Verified the database is at migration head `20261002_0062` and
  `alembic check` reports no schema drift.

## 2026-10-19T01:08:00Z

- Added the Better Auth onboarding data flow for username and date of birth.
- Added trusted Auth-to-API profile provisioning using the Better Auth UUID,
  with age, username, identity, and duplicate checks.
- Added the Auth onboarding fields and API bridge contract without generating
  a second identity ID.
- Added the `dateOfBirth` column to the freshly reset Better Auth `user` table.

## 2026-10-19T01:15:00Z

- Added Web session hydration from the Better Auth cookie through the API's
  `/auth/me` endpoint before falling back to legacy account restoration.
- The Web App now keeps only the safe app session shape and does not copy a
  Better Auth bearer credential into browser storage.

## 2026-10-19T01:20:00Z

- Configured the shared Auth/API internal token across local production,
  staging, and development environment files.
- Added Auth service and product API URLs to Auth environments and added
  `NEXT_PUBLIC_AUTH_BASE_URL` to Web environments.

## 2026-10-19T01:24:00Z

- Verified the Auth database schema used by `auth/.env` contains the required
  `user.dateOfBirth` column; no additional schema change was needed.

## 2026-10-19T01:32:00Z

- Fixed Web session hydration to use the Better Auth-aware restore path from
  the app shell's session manager.
- Made onboarding profile provisioning retryable after a transient API failure
  by returning the Auth account to pending onboarding state when provisioning
  fails.

## 2026-10-19T01:38:00Z

- Updated the shared Auth onboarding Web Component with a dark-theme treatment
  for its surface, typography, fields, focus states, button, and error notice.

## 2026-10-19T01:44:00Z

- Added an existing-session guard to Auth login.
- Signed-in users now see Continue, Use another account, and Sign out instead
  of being able to silently start a duplicate same-account login flow.

## 2026-10-19T04:00:00Z

- Added Font Awesome Free to the Auth app shell.
- Replaced shell rail and logout Unicode placeholders with consistent,
  accessible Font Awesome icons, including a busy-state spinner.

## 2026-10-19T04:10:00Z

- Unified the Auth account shell geometry with a shared 42px dimension for the
  top bar height, sidebar width, and related content calculations.

## 2026-10-19T04:20:00Z

- Added `icon`, `compact`, and `full` presentation variants to the shared
  account switcher.
- Configured the Auth shell top bar to use the icon-only variant.

## 2026-10-19T04:30:00Z

- Updated the active rules and Account Access unit contract for the shared
  account-switcher package and its `icon`, `compact`, and `full` variants.
- Aligned the product design system, implementation design contract, and Auth
  maturity plan with the new presentation-only switcher behavior.
- Superseded the former Web-only account-switcher presentation rule.

## 2026-10-19T04:45:00Z

- Refined Auth shell chrome with 4px top-bar and rail padding, right-aligned
  in-bar account switching, circular icon-mode avatars, aligned branding, no
  logo hover surface, and transient rather than persistent active rail styling.
- Updated the corresponding rules, Account Access, design-system, and shared
  design contracts.

## 2026-10-19T05:00:00Z

- Moved Account Status out of the primary Auth rail; Settings remains its
  navigation entry while `/account-status` is preserved for lifecycle and
  recovery redirects.

## 2026-10-19T05:15:00Z

- Documented Auth-domain entry routing: valid sessions open the current
  account shell, incomplete onboarding opens onboarding, and explicit login,
  recovery, signup, and Add-account flows remain reachable.

## 2026-10-19T05:30:00Z

- Expanded the shared account switcher to `button`, `picture`, `compact`, and
  `full` modes.
- Configured Auth to use `picture` and Web to use `button`.

## 2026-10-19T05:45:00Z

- Sized the Auth shell top bar and rail to 48px with 6px chrome padding.
- Standardized shell icon cells to 32px with 20px icons while keeping the
  picture-mode account switcher at 32px.

## 2026-10-19T06:00:00Z

- Aligned the Auth shell Friink brand mark with the icon contract: a 32px cell
  containing a 20px mark.

## 2026-10-19T06:15:00Z

- Fixed the Auth API route's credentialed CORS boundary so allowlisted Web
  origins can load Better Auth device sessions for the shared account switcher.
- Added explicit preflight handling and origin allowlisting; Auth typecheck
  passes.

## 2026-10-19T06:55:00Z

- Reverted the host-styled/light-DOM account-switcher experiment. The prior
  shared component presentation and styling remain active while switcher UX is
  reconsidered.

## 2026-10-19T07:10:00Z

- Made the Web account switcher's `button` variant a bare dropdown trigger with
  no border, padding, background, radius, or shadow.

## 2026-10-20T01:15:00Z

- Resized the Auth shell top bar and rail to 64px with 8px padding.
- Standardized shell icon cells to 48px with 32px icons, including the logo,
  and resized the picture switcher to a 48px circular control.
- Made the switcher dropdown right-anchored and viewport-constrained.


## 2026-11-30T21:13:05Z

- [Saved posts restored] Re-enabled post Save/Unsave with the star action and
  restored the Saved navigation/route as a posts-only collection. Profile
  saving remains unavailable in the Web UI. Updated Saved, Posts, rules, and
  product/implementation design docs.

## 2026-11-30T21:17:27Z

- [Directory implementation audit] Reconciled Discovery documentation with the
  current Web and API code. Recorded the sample-data UI, two tabs, placeholder
  actions, existing listing/eligibility APIs, and remaining integration gaps.
## 2026-11-30T21:51:23Z

- [use official Friink logos on landing concept] Replaced the mock wordmark and
  decorative glyph with the official full lockup and ii mark, using black
  and white variants for light and dark surfaces.
## 2026-11-30T21:53:16Z

- [align temporary landing calls to action] Matched /temp primary and
  secondary CTA sizing, colors, hover/focus states, and arrow motion to the
  existing public landing page. Aligned text links with its plan-link behavior.
## 2026-11-30T21:54:44Z

- [reuse public vision image in live section] Added the current public site's
  landscape photo to the /temp closing section beside the account CTA, with a
  responsive two-column layout that stacks on narrow screens.
## 2026-11-30T21:55:33Z

- [remove decorative hero dot] Removed the green circular accent beside the
  /temp hero label, leaving the label as plain text.
## 2026-11-30T21:57:30Z

- [promote reviewed landing page] Moved the reviewed landing page from /temp
  to / and preserved the former homepage at /retired, updating relative
  imports and the navigation unit documentation.
## 2026-11-30T21:59:23Z

- [carry retired homepage metadata to root] Set / to use the prior homepage's
  absolute document title while keeping page-level metadata inherited from the
  app layout; updated the navigation unit.
## 2026-11-30T22:14:31Z

- [refocus landing page on wellbeing and support] Reworked the homepage around
  speaking freely, community through posts/connections/chat, and optional
  professional support. Removed plan cards, retained existing brand and photo
  assets, and updated the header navigation.
## 2026-11-30T22:17:10Z

- [match live section and footer to theme] Restored light surfaces for the
  closing section and footer, added corresponding dark-theme styles, and made
  the footer mark switch between official black and white variants.
## 2026-11-30T22:20:01Z

- [separate hero strip captions] Added a fixed flex gap and wrapping to the
  hero's bottom caption strip so its two labels cannot run together on narrow
  screens.

## 2026-11-30T22:23:29Z

- [unify landing close and footer themes] Used shared theme variables for
  the closing live section and footer so their surfaces, borders, and footer
  text stay aligned in light and dark modes.

## 2026-11-30T22:25:23Z

- [remove landing hero caption strip] Removed the caption bar below the
  hero content, including both the START WITH WHAT IS ON YOUR MIND label
  and the scroll cue. Removed its responsive and theme-specific styles.

## 2026-11-30T22:27:27Z

- [restore previous landing treatment] Reverted the two latest landing-page
  edits: restored the hero caption strip and returned the closing section and
  footer to their prior independent light/dark styles.

## 2026-11-30T22:30:30Z

- [remove hero caption line] Removed the hero caption strip and its desktop,
  mobile, and dark-theme styling so the hero leads directly into the next
  section.

## 2026-11-30T22:36:18Z

- [verify homepage production build] Confirmed the updated homepage compiles
  with Webpack, passes TypeScript, and generates all static pages. The default
  Turbopack build is unavailable in this Windows environment because the
  installed native SWC binary is invalid; no deployment was performed.
