# Account Access

Account Access establishes, maintains, and ends a person's authenticated
access to Friink. It covers signup, login, verification, password recovery,
sessions, refresh, logout, device recognition, and switching between
independent accounts remembered on one web device.

**Status:** Active  
**Tier:** Full  
**Last edited:** 2026-11-30T19:12:01Z
**Platforms:** Web and API; mobile requirements are deferred  
**Canonical sources:** [`docs/rules.md`](../rules.md), `auth/packages/account-switcher/src/account-switcher.js`, `auth/packages/account-switcher/README.md`, `auth/app/src/components/auth/account-shell.tsx`, `api/app/routers/better_auth.py`, `api/app/services/better_auth.py`, `api/app/dependencies/current_user.py`, `web/lib/auth.ts`, `web/lib/public-session-probe.ts`

**Migration status:** Better Auth is now the Web App's hosted credential and
browser-session entry point. The API accepts a Better Auth cookie when it can
resolve the Better Auth UUID to an existing Friink product user row. Legacy
FastAPI bearer-token behavior remains in source for transition analysis, but its
legacy route group is no longer mounted. Product API authorization now uses the
Better Auth cookie bridge.

**Better Auth cutover status:** The first integration slice is active: Web
login redirects to the hosted Auth app, and the API can validate a Better Auth
cookie for an existing product user with the same UUID. Web-side session
hydration and profile provisioning are active. Web account switching now uses
the shared `@friink/account-switcher` package and Better Auth's multi-session
endpoints; the legacy Web account-slot switcher has been removed. Product
routers now resolve their required current user through the Better Auth bridge
dependency instead of importing `get_current_user` or origin validation from
the legacy auth router. The legacy FastAPI auth, refresh, diagnostics,
operations, and progressive-auth routes are unmounted, so legacy `/auth/*`
clients are expected to fail until repaired. The old credential/session source
remains only as transition code; expiry, password recovery, account lifecycle
ownership, full request-contract verification, and staging acceptance remain
to be repaired or removed one feature at a time. Web session restoration now
uses the API's `/auth/better-me` bridge endpoint, which validates the Better
Auth cookie and returns the matching product profile.

While that validation is pending, the cached app shell remains inert and uses
its quiet content placeholder without a bottom-right session-status toast. A
status message is reserved for an actionable recovery state after the bounded
retry cycle reports an ambiguous failure.

Direct entry to `auth.friink.com` now follows the active-session entry contract:
the Auth app checks the Better Auth session and routes an authenticated,
onboarded user to the current `/<username>` account shell. A user whose setup
is incomplete goes to `/onboarding`; a signed-out visitor remains in the Auth
entry flow. Explicit `/login`, `/start`, signup, recovery, and Add-account
flows remain available and are not permanently redirected to the shell.

The active onboarding screen is an Auth-owned surface and follows the shared
Auth visual contract: full Friink lockup, Nunito display heading, left-aligned
field labels, standard bordered inputs, shared button hierarchy, consistent
feedback treatment, and the same light/dark semantic structure as the other
Auth screens. Onboarding is implemented as a standalone shadow-DOM package, so
the package carries the contract locally rather than depending on the Auth
app's document stylesheet.

Onboarding profile provisioning reports product username conflicts as a `409`
with the server message instead of masking them as a `502`. The controlled
bootstrap identity `admin@friink.com` with username `admin` is the only
exception to the product API's reserved-username registry during the internal
Better Auth profile bridge. This permits normal Auth identity creation; staff
and role promotion remain a separate API-database operation.

Auth field labels remain accessible without changing the visual form geometry:
the shared label utility visually hides labels that are represented by the
input's accessible name, visible helper/error copy stays left-aligned, and
password visibility controls remain vertically centered against the input box.

The authenticated Auth account shell uses `24px` Home, Settings, Security, and
logout glyphs inside unchanged `48px` interaction areas.

---

## Canonical ownership

This document owns how Friink establishes and maintains authenticated account
access, including ordinary sessions and web account switching.

It does not own account deactivation, deletion, reactivation, or pending
deletion; those belong to [Account Lifecycle](./account-lifecycle.md). It does
not own the settings presentation; [Settings](./settings.md) owns that surface
while this document owns the underlying access and session semantics.

## Related units

- [Account Lifecycle](./account-lifecycle.md) — owns deactivation, deletion,
  pending deletion, and reactivation; this unit records their effects on
  authentication and session restoration.
- [Navigation](./navigation.md) — owns the shared TopBar and drawer surfaces
  that expose navigation and account-switcher entry points.
- [Settings](./settings.md) — exposes password, email, and active-session
  controls.
- [Notifications](./notifications.md) — receives login-security and failed-login
  events without controlling the authentication result.
- [Staff Admin](./staff-admin.md) — privileged access builds on ordinary access
  but has a separate step-up boundary.
- [Design System](../design-system.md) — shared form, modal, loading, error,
  and recovery presentation patterns.
- [Error Handling](./error-handling.md) — planned cross-product error
  presentation requirements; this unit remains authoritative for session
  validity and recovery semantics.
- [Business Rules](../rules.md) — cross-unit rules are referenced rather than
  duplicated here.

---

## 1. Product definition

### Planned migration contract

The migration will proceed without a user-data migration because the Better
Auth database currently has no users. The target contract is:

1. Better Auth creates and owns identity UUIDs, credentials, and sessions.
2. The web app sends the Better Auth HttpOnly cookie with authenticated calls.
3. The API validates the Better Auth session and derives the user ID server-side.
4. Friink product tables reference that UUID without generating a second user ID.
5. The legacy JWT, refresh-token, and DIY session paths are removed from the
   active runtime before the remaining Web account-management callers are
   migrated; staging acceptance and production smoke checks remain required.

Email signup verification and password-plus-OTP login are planned auth-service
flows. They must issue a Better Auth session only after their final successful
verification step.

### Current hard-cutover override

The legacy endpoint contracts described later in this document are retained as
migration history, but the FastAPI auth router is no longer mounted. The active
browser path is hosted Better Auth: Web `/login` and `/start` hand off to the
Auth service, API `/auth/better-session` validates identity, API
`/auth/better-me` returns the matching product profile, and Web logout calls
the same-origin `/api/auth/sign-out` proxy, which forwards the browser cookie
and origin context to the Auth service and relays its cookie-clearing response.
The Web session boundary marks restored sessions by authority so the AppShell
sidebar logout never routes a Better Auth session through legacy account-slot
fallback. Product routers authorize through the Better Auth cookie
bridge. The authenticated profile setup wizard persists its optional-step
progress through `PATCH /auth/better-me/setup` using that same cookie-backed
current-user boundary. Legacy `/auth/session`, `/auth/me`, `/auth/refresh`,
`/auth/logout`, account-slot, session-management, password, and lifecycle
callers in `web/lib/auth.ts` remain incomplete transition callers and must not
be treated as active contracts.

The API's reserved-username registry includes `admin`, `staff`, `media`, and
`friink`. The exact controlled `admin@friink.com` / `admin` identity is
permitted only through the internal Better Auth profile bridge so the normal
Auth onboarding path can provision the bootstrap identity; ordinary signup and
username changes continue to reject reserved values.

The configured auth email boundary uses Resend. `AUTH_EMAIL_DOMAIN` supplies
the verified domain only; application code selects aliases and display names.
OTP, verification, password-reset, and security messages use
`Friink Auth <noreply@<domain>>`; the onboarding welcome message uses
`Friink <hello@<domain>>`. The browser never supplies the sender address.

Active subjects are purpose-specific: `Your Friink sign-in code`, `Verify your
Friink email`, `Reset your Friink password`, and `Welcome to Friink`. OTP
messages include the configured expiry duration and a neutral ignore-if-not-
requested instruction. Signup email verification, sign-in OTP, and email
change verification reuse the OTP delivery mechanism; password reset and
onboarding completion use their dedicated message bodies.
Future Auth email types follow [`AUTH-R-051`](../rules.md#auth-r-051--transactional-auth-emails-use-the-friink-copy-contract)
before implementation.

The active delivery inventory is sign-in OTP, signup verification OTP, email-
change verification OTP, password reset, and onboarding welcome. Signup's
manual pre-account OTP and Better Auth's `sendVerificationOnSignUp` callback
are both present in the implementation, so the provider-level signup email
count remains an open verification item until a real signup request confirms
whether both paths deliver. This is intentionally not documented as a fixed
one-email guarantee.

Cross-origin Auth API calls from consuming Friink products use credentialed
CORS only for origins listed in `AUTH_TRUSTED_ORIGINS`. The Auth route echoes
the exact allowlisted origin, allows credentials, and handles preflight for the
session and multi-session requests used by the shared account switcher. The
configuration must include every deployed product origin expected to call Auth
directly.

### Purpose

Allow people to create or access Friink accounts safely, remain signed in
through ordinary use, recover access when needed, and manage authenticated
devices and remembered accounts without exposing credentials or account
existence.

### Scope

- Signup and email ownership verification.
- Login by email or username.
- Login challenges, OTP, and existing-session approval.
- Password validation, password changes, and password recovery.
- Access JWTs, refresh-token cookies, rotation, and reuse detection.
- Device recognition and device-scoped remembered-account slots.
- Active-session listing and revocation.
- Logout and terminal-versus-recoverable failure handling.
- Add-account, account switching, remembered-account removal, and fallback.

### Non-goals

- Account lifecycle transitions; see [Account Lifecycle](./account-lifecycle.md).
- Account linking, merged identities, or shared security state.
- Billing, subscription entitlement, or professional registration.
- Public display of IP addresses, device fingerprints, tokens, hashes, or UUIDs.
- Mobile secure-storage implementation before a mobile client exists.

## 2. Actors, permissions, and security

### Actors

- **Signed-out visitor:** may start signup, login, or password recovery.
- **Authenticated user:** may use the active account and manage its sessions.
- **Existing signed-in session:** may approve or deny an eligible new-device
  login challenge.
- **API:** is authoritative for identity, credentials, risk, sessions, device
  slots, and authorization.
- **Email/outbox system:** may deliver security messages but must not determine
  the primary authentication result.

### Permissions and privacy

- Users may list and revoke only their own active sessions.
- The current session cannot be revoked through the other-session control.
- Account switching validates an opaque device slot server-side.
- Add-account authentication must not disturb the current account before the
  new authentication and session succeed.
- Unknown identifiers, wrong passwords, and existing-email signup recovery use
  neutral responses that do not reveal account existence.
- Passwords, refresh tokens, token hashes, signing secrets, UUIDs, IP
  addresses, and device secrets must not appear in UI, logs, URLs, ordinary
  responses, or email content. One-time codes are the deliberate exception:
  they are delivered only in the intended security email and are never logged
  or exposed in ordinary API responses.

## 3. Domain model

### Entities

- **Account:** independent identity with normalized email, username, password
  hash, lifecycle state, and profile data.
- **Access token:** short-lived bearer JWT for authenticated API calls.
- **Refresh token:** opaque credential stored server-side by hash and rotated
  within a refresh-token family.
- **Auth session:** server-managed account session with device, refresh family,
  timestamps, and best-effort device metadata.
- **Recognized device:** server record associated with an opaque device cookie
  and coarse signals, separate from tokens and sessions.
- **Account session slot:** device-scoped remembered-account record with an
  opaque slot identifier, account association, recency, and active state.
- **Signup reservation, login challenge, password-reset token, and security
  event:** temporary or durable records supporting their respective flows.

### Relationships and states

- One account may have many active sessions.
- One device may remember multiple independent accounts up to the configured
  slot limit.
- A slot never grants access to another account; slot, device, session, and
  lifecycle state are validated together.

```text
Signed out → credentials accepted → verification required or session issued
Session issued → authenticated → refreshed or ended
Authenticated → logged out, revoked, expired, locked, or lifecycle-blocked
```

Login challenges are pending until exactly one of OTP verified, approved,
denied, or expired wins. Late responses cannot replace a terminal result.

## 4. Subunits

### 4.0 Auth domain entry

#### Purpose

Make the Auth domain a useful account home for authenticated users while
preserving explicit authentication and Add-account entry points.

#### Business rules

- **ACCESS-R-037:** Direct Auth-domain entry uses the authoritative Better Auth
  session to route an onboarded user to `/<username>` and an incomplete user to
  `/onboarding`; no valid session leaves the user in the entry flow.
- **ACCESS-R-038:** Explicit login, signup, recovery, and Add-account routes
  remain reachable and may render authentication UI even when another session
  exists.

#### Acceptance criteria

- [ ] **ACCESS-AC-059** A valid onboarded session entering the Auth domain lands
      in the current account shell.
- [ ] **ACCESS-AC-060** An incomplete session enters onboarding.
- [ ] **ACCESS-AC-061** A signed-out visitor sees the Auth entry flow.
- [ ] **ACCESS-AC-062** Explicit login and Add-account flows remain reachable.

### 4.1 Signup and email ownership

#### UX and flows

With verification enabled, signup is email → six-character code → password and
profile details → account completion and authenticated setup. Resending a code
invalidates the previous code. Invalid, expired, or over-attempt codes show
recoverable feedback without creating an account.

The password step shows a left-aligned checklist whose satisfied requirements
use the accent color. The profile step presents username guidance with the same
left alignment and accent feedback when the 2–32 character allowed-character
rule is satisfied; server validation remains authoritative.

If the email already belongs to an account, the browser remains on the email
step with neutral copy. No signup reservation or signup OTP is created; a
separate single-use sign-in link may be sent to the registered address.

#### Business rules

- **ACCESS-R-001:** Email ownership is the signup verification boundary.
- **ACCESS-R-002:** Completed signup creates a normalized unique email,
  case-insensitive username identity, hashed password, public default
  visibility, and verified state.
- **ACCESS-R-003:** API and database constraints are authoritative for identity
  uniqueness and age validation.
- **ACCESS-R-004:** OTP configuration is API-owned; production keeps the master
  switch enabled.

#### Technical contract

- `POST /auth/signup` supports the direct path only when policy permits it.
- `POST /auth/signup/email/start` starts an email reservation.
- `POST /auth/signup/email/verify` verifies the code.
- `POST /auth/signup/complete` creates the verified account and session.
- `GET /auth/username-availability` is a pre-submit hint only.
- Signup codes are hashed, single-use, attempt-limited, short-lived, and
  invalidated when a newer code is issued.

#### Acceptance criteria

- [ ] **ACCESS-AC-001** Required signup verification cannot be bypassed.
- [ ] **ACCESS-AC-002** Existing-email signup remains neutral in the browser.
- [ ] **ACCESS-AC-003** Duplicate identity races are rejected authoritatively.
- [ ] **ACCESS-AC-004** Successful signup creates one authenticated session.
- [ ] **ACCESS-AC-005** Credentials and internal identifiers are not exposed.

### 4.2 Password and username login

#### UX and flows

The login field is labeled `Email or username`. A normal successful login
creates a session and opens the authenticated app. Unknown identifiers and
incorrect passwords use the same generic result. Progressive cooldowns preserve
the identifier, clear the password, disable submission, and show server-
provided remaining time. A full lock uses exactly `Your account is locked.
Contact support.` Network-level request failures use the friendly copy,
“We couldn’t reach Friink just now. Please try again.” The form does not show
raw browser fetch errors or present a network failure as a password rejection.

#### Business rules

- **ACCESS-R-006:** Email and username matching is case-insensitive; a leading
  `@` may be stripped for username lookup.
- **ACCESS-R-007:** Passwords require at least eight characters, upper/lowercase
  letters, a number, a special character, no whitespace, and the current bcrypt
  byte limit.
- **ACCESS-R-008:** Failed-login behavior follows the active schedule in
  [`rules.md`](../rules.md) without exposing attempts, tiers, IPs, or device data.
- **ACCESS-R-009:** Ordinary account locking blocks password login and refresh;
  already-issued short-lived access JWTs are not force-invalidated solely by it.

#### Technical contract

`POST /auth/login` accepts the identifier contract and returns a session
response or verification/lifecycle challenge. A successful fresh login creates
one durable security event and one login-security notification idempotently;
delivery failure cannot change the authentication result.

#### Acceptance criteria

- [ ] **ACCESS-AC-006** Email and username login share identity and lockout rules.
- [ ] **ACCESS-AC-007** Unknown identifiers do not reveal account existence.
- [ ] **ACCESS-AC-008** Cooldown and full-lock copy remain distinct.
- [ ] **ACCESS-AC-009** Security-event failure cannot fail a successful login.
- [ ] **ACCESS-AC-046** Network-level auth failures use friendly retry copy and
      do not expose raw browser fetch errors.

### 4.3 Risk verification and login approval

#### UX and flows

Credentials are submitted once. A new-device login completes through one path:
an emailed OTP or approval from an existing signed-in session. Approval shows
only coarse device details and Approve/Deny actions. Once one path begins, the
other cannot overwrite it.

#### Business rules and contract

- **ACCESS-R-010:** Risk is server-authoritative; recognized devices may proceed
  without OTP while new or suspicious devices may require it.
- **ACCESS-R-011:** OTP and approval cannot both complete one challenge.
- **ACCESS-R-012:** Existing sessions never display plaintext OTP or sensitive
  device metadata.
- Login pending, approval, denial, status, and completion operations are
  exposed through `api/app/routers/auth.py`.
- Challenge completion is serialized, single-use, short-lived, and bound to the
  intended login and device.

#### Acceptance criteria

- [ ] **ACCESS-AC-010** Recognized normal login does not show unnecessary OTP.
- [ ] **ACCESS-AC-011** Required new-device verification cannot be bypassed.
- [ ] **ACCESS-AC-012** Late responses cannot overwrite terminal results.
- [ ] **ACCESS-AC-013** Add-account failures preserve the active account.

### 4.4 Sessions, tokens, refresh, and logout

#### UX and flows

Browser authentication is slot-only. Each remembered account has its own
`friink_refresh_{account_slot}` and `friink_access_{account_slot}` cookie, and
authenticated browser requests identify that slot with
`X-Friink-Account-Slot`. The former generic `friink_refresh_token` and
`friink_access_token` cookies are never issued or read for authentication;
login responses expire them so existing browsers migrate without a database
change. A login must receive a valid device-bound slot; when the device is at
the remembered-account limit, the login is rejected until a slot is removed.
The shared `friink_device_id` cookie remains the device binding for slot
validation. A slot is a transient view over an active `auth_sessions` row
linked to a `recognized_devices` row; the slot value is the existing
auth-session ID. The retired `account_session_slots` table is removed by
migration `20261002_0062`, with no replacement table, field, or column and no
legacy-account data migration requirement.

The web client keeps its access JWT in memory and the API also sets a
short-lived HttpOnly access cookie for the selected account slot. The JWT is
bound to its server-side session with `sid`. On full document entry, the app
validates `/auth/session` with the slot cookie first; when the returned public
user ID matches the safe cached profile for that slot, the tab restores its
in-memory user without downloading the full profile. A missing or mismatched
cache falls back to `/auth/me`. The status check never rotates the refresh
cookie. Only an expired or absent access cookie causes one slot-captured
refresh exchange and a single retried request.
Network, timeout, CORS, 403, 5xx, malformed-response, and other ambiguous
failures preserve the remembered identity and show retryable in-app recovery.
Cookie-authenticated unsafe API requests enforce allowed-Origin checks.
Access and refresh credentials are HttpOnly; browser-readable storage and
cross-tab messages contain no bearer tokens.

The active account selection is client-wide, not tab-local. Adding an account
or switching accounts updates the shared selected-slot key. Other open tabs
reload when that key changes, then restore and render only the selected slot.
Legacy tab-local slot values do not override the shared selection.

The app shell consumes the staged `web/lib/session-manager.ts` session seam for
session reads, restoration, saving, and cross-tab update handling. Its storage
and browser-event boundaries are split into `web/lib/session-store.ts` and
`web/lib/session-coordination.ts`. Better Auth cookie sessions now use the
hosted `/api/auth/sign-out` endpoint for explicit logout; bearer tokens are
never copied through cross-tab messages. Legacy credential operations remain
in `web/lib/auth.ts` only for stale transitional sessions while the remaining
account-slot features are migrated.

##### Startup experience

On a hard reload, show the
signed-in application frame immediately when a safe cached user summary exists.
Do not show cached protected feed, profile, or conversation data, or enable
account actions, until an authenticated API request succeeds. On Home, once
`/auth/session` validates the selected slot, the first Explore or Following
feed request starts immediately in parallel with user hydration. Session and
current-user readiness control when the shell becomes interactive; the shell
does not wait for the feed request. While the prefetch is pending,
`HomeScreen` owns its loading state. A successful response is passed to
`HomeScreen` so it does not issue a duplicate initial request; if the prefetch
fails, Home falls back to its existing feed load and preserves the normal feed
error behavior. The HttpOnly slot cookie
remains authoritative for API access. A definitive authentication failure
clears the selected in-memory session and returns to the public site after the
coordinated refresh attempt fails. The public route suppresses automatic
session re-entry until a successful sign-in, so stale HttpOnly cookies cannot
send the user back into the failed restore loop. Network, server, and other
ambiguous failures keep private data hidden and retry up to eight times, ten
seconds apart. The recovery state offers **Try again** and **Go to public
site** after those attempts. Routes with no cached summary may show a neutral
app frame while identity is restored. Staff-only surfaces remain gated by a
server-confirmed staff role.

The public root renders immediately and the client makes one non-blocking,
credentialed request to `/auth/better-me`. The API validates the Better Auth
cookie and resolves an active Friink product user; only a successful response
redirects to `/home`. A `401` leaves the visitor on the public site, while an
ambiguous request failure also leaves the page in place without asserting
sign-out or writing recovery state. The explicit `?session_recovery=failed`
route signal suppresses re-entry after terminal recovery. The public guard
accepts a brief public-site flash before redirecting. The app shell owns
restoration and recovery for protected routes. The legacy `/subscriptions` URL
permanently redirects to `/settings/subscription`.

Each API request receives an opaque `X-Friink-Request-Id` response header, which
browser clients can read through CORS. Every refresh request emits a structured
runtime outcome correlated by that ID, including deployment SHA, route, HTTP
status, safe failure class, and booleans for selected-slot-header and expected
refresh-cookie presence. The API also persists a redacted row in
`auth_refresh_attempts` for each refresh request, including request and
operation IDs, hashed tab/slot identifiers, session context when known, result,
status, failure code, deployment, and duration. The record never includes
credentials, cookies, token hashes, raw slot values, or raw tab identifiers;
diagnostic persistence is best-effort and never changes session decisions.

**Implementation update (staging verification pending):** the public root now
validates Better Auth through `/auth/better-me` before redirecting. A stored
web-only terminal-failure marker does not suppress this probe because the
server check distinguishes an active Better Auth identity from stale cookies;
the explicit `session_recovery=failed` URL still suppresses re-entry. The
app-shell recovery contract remains unchanged. This corrects the stale
`/auth/entry-status` probe tracked in
[BUG-AUTH-017](../bugs.md#bug-auth-017--public-site-guard-does-not-recognize-better-auth-sessions).
The related terminal recovery-loop history remains tracked in
[BUG-AUTH-007](../bugs.md#bug-auth-007--terminal-session-recovery-can-loop-between-public-site-and-app).
See ACCESS-AC-049 and MIG-003 for the public-entry acceptance matrix.

#### Session recovery surfaces and route behavior

This section owns the client experience when session restoration fails; the
server's session and lifecycle decisions remain authoritative. A technically
ambiguous error does not mean the session ended. A definitive authentication
failure returns to the public site after one coordinated refresh attempt. A
web-only marker is not used to suppress Better Auth validation at the public
root; the explicit `?session_recovery=failed` route signal prevents immediate
re-entry on that navigation. Lifecycle-owned recovery remains separate.
Available accounts and Add account are shown directly. Selecting a remembered
account validates that slot before continuing. When a usable remembered account
exists, Close and the close icon are hidden; when none exists, Close/X returns
to the public site.
Lifecycle state and the associated reactivation or
deletion-cancellation rules belong to
[Account Lifecycle](./account-lifecycle.md).

Current web entry points do not all present the same recovery surface:

- **Protected app-shell routes** (including Home, Settings, Saved, Directory,
  Notifications, and app-level Chat) replace the app shell with the full-screen
  `SessionRecoveryScreen` while restoration is pending or unavailable. An
  ambiguous failure offers retry and recovery actions. A terminal failure
  opens a `Session ended` modal with the neutral copy “Your session has ended.
  Choose how you’d like to continue.” Available remembered accounts appear
  below the copy. Selecting one validates and restores it; Add account opens
  the existing login/signup modal. When an available account exists, Close and
  the close icon are hidden. When none exists, Close and X clear the session
  hint and return to the public site.
- **Public root (`/`)** renders immediately, where `PublicRouteGuard` calls
  `/auth/better-me` in the background with the Better Auth cookie. A successful
  response redirects to `/home`; `401` and ambiguous failures leave the public
  page visible. A brief public-site flash before redirect is accepted.
- **Profile routes (`/{username}`)** use the standalone recovery screen while
  loading or on ambiguous failure; confirmed terminal session failure routes
  to `/login` with a recovery reason.
- **Post detail routes (`/posts/{postId}` and `/{username}/{postId}`)** route
  to `/login` on terminal session failure. A post lookup that cannot resolve
  its target can instead return to `/`.
- **Username-specific chat (`/{username}/chat`)** routes to `/login` only if
  restoration for that route fails terminally. This is not the behavior for an
  ordinary chat API error. A missing or invalid chat context can return to `/`.
- **Login (`/login`)** attempts restoration on entry. A valid session sends
  the user to `/home`; a failed attempt leaves the login form and an explanatory
  message available for signing in again.

These are current implementation facts, not a shared UX contract. In
particular, several route-specific paths replace the app with a full-screen
recovery surface or navigate to login/public pages instead of keeping recovery
on the originating app route. The public-root check validates the active
Better Auth-backed product session before redirecting. The former
public-entry loop risk from stale hint state is retired;
tracked in [BUG-AUTH-007](../bugs.md#bug-auth-007--terminal-session-recovery-can-loop-between-public-site-and-app).
The exact cookie, remembered-slot, and API state for the reported browser loop
is unknown.

Failure cases are distinct:

1. **Technical/ambiguous failure:** timeout, network or CORS failure, `403`,
   `5xx`, or malformed response does not prove session termination. Entry
   recovery makes eight total attempts, ten seconds apart for network, server,
   and other ambiguous failures, without changing identity. Show the current
   attempt and allow an immediate public-site exit. After exhaustion, offer
   **Try again** and **Return to Friink**. Do not overlap another restore
   request or assert session termination while validation remains ambiguous.
   Public visitors without cached account context remain on the public site.
2. **Confirmed terminal session:** a definitive authentication failure stops
   after the single coordinated refresh attempt, clears the selected in-memory
   session, and returns to the public site. The explicit
   `?session_recovery=failed` route signal prevents immediate re-entry on that
   navigation. The persisted failure marker does not suppress the public
   Better Auth session check. Do not change cookies, refresh handling, or
   backend validation as part of this UX behavior.
3. **Remote logout or security revocation:** return to the public site after
   the terminal authentication failure. Lifecycle reactivation and deletion
   cancellation remain separate flows.
4. **Deactivation or pending deletion:** the initiating client logs out
   immediately after the lifecycle operation succeeds, then restores another
   valid remembered session or returns to `/`. Other clients show the lifecycle
   neutral session-ended modal first, then use the same account choices,
   Add account, or Close or the close icon fallback.
   Lifecycle reactivation or deletion cancellation remains a separate flow.

The session-ended modal is coordinated across the browser client. Other tabs
show a waiting screen with **Continue here**, and can take over recovery through
the shared account-operation lock. All tabs converge on the same restored
account or public-site outcome. Multi-tab browser and staging acceptance remain
pending.

#### Multi-account terminal-session recovery

When a current session is confirmed ended, Friink shows the neutral copy
“Your session has ended. Choose how you’d like to continue.” Available
remembered accounts appear as choices, and Add account opens the existing
login/signup modal. The first modal performs this discovery in place. Close/X
is hidden while a usable remembered account exists and is shown only when none
exists, in which case it returns to `/`. For deactivation/pending deletion, the initiating client immediately
logs out after the successful lifecycle operation; another client uses these
same recovery choices. Friink never renders a candidate's data before that
slot has validated. The recovery flow is:

1. Preserve the device-scoped remembered-account summaries locally, without
   storing or replaying passwords.
2. Coordination keys, state reads/writes, and refresh requests use one captured
   account slot. Ordinary refresh results are checked against the still-active
   slot before persistence.
3. On confirmed terminal failure, clear the in-memory credential for that
   account and keep only safe recovery context. When a pre-existing notice is
   present during route entry, validate the current slot before showing neutral
   session-ended copy or selecting a fallback. Discover remembered accounts
   inside the first recovery modal; Add account reuses login/signup. Hide
   Close/X while a usable account is available and return public with Close/X
   when none is available.
4. A timeout, network/CORS failure, `403`, `5xx`, malformed response, or other
  ambiguous failure does not prove that the session ended. Keep the user in
  retryable recovery without changing identity. With cached identity, keep the
  inert app frame and private content hidden; without cached identity, show the
  standalone recovery state. Retry up to eight times, ten seconds apart, with
  progress and a public-site exit. After exhaustion, offer **Try again** and
  **Return to Friink**. A definitive authentication failure stops after one
  coordinated refresh attempt and returns public.
6. Show the terminal modal in the owner tab. Other tabs show a waiting screen
   with **Continue here**; ownership changes synchronize across tabs, and
   user-triggered takeover shares the account-operation lock with switch/logout.
   All tabs converge on the same restored account or public site.

This flow applies when a session ends remotely, an account is deactivated or
scheduled for deletion, or another terminal session failure is confirmed.
Explicit logout is user-initiated and proceeds through Better Auth's hosted
sign-out endpoint for cookie-backed sessions, then returns to the public site;
removing a slot ends that remembered session. Legacy slot fallback remains only
for transitional sessions that still carry an access token.
The shared app-shell logout path and the profile, post-detail, username-post,
and username-chat drawer controls now use the same server-backed operation.
The shared hook revokes only the selected Better Auth session, then returns
public. A failed logout request
preserves the current local account context and shows retryable feedback. If
logout succeeds but fallback is ambiguous, shared session recovery excludes
the ended slot and lets the user retry or choose another account. The change is
implemented locally; route/failure/cross-tab acceptance remains pending under
ACCESS-AC-048 and MIG-002.
Prior staging testing confirmed refresh-token reuse and observed the earlier
silent-fallback behavior. Its duplicate-request origin remains unknown. Both
defects and local fixes are tracked in
[BUG-AUTH-003](../bugs.md#bug-auth-003--reload-refreshes-can-destabilize-or-change-the-active-session)
and [BUG-AUTH-004](../bugs.md#bug-auth-004--successfully-restored-account-remains-last-in-the-switcher).

#### Refresh coordination and recovery contract

- Use one resolved active-slot value for both refresh coordination and the
  refresh request, and verify it is still active before saving the response.
  Bootstrap and cross-tab races may briefly leave the selected slot unavailable;
  the client waits briefly or uses the most-recent cached slot, and never sends
  a slotless refresh request. An unresolved slot remains a transient client
  error rather than terminal session recovery. This guard is tracked in
  [BUG-AUTH-013](../bugs.md#bug-auth-013--slotless-bootstrap-refresh-is-misclassified-as-terminal).
- Authenticated requests and cookie-backed entry validation treat
  `TOKEN_EXPIRED`, `SESSION_NOT_FOUND`, and `REFRESH_TOKEN_INVALID` as one
  selected-slot coordinated refresh/revalidation opportunity. A failed
  definitive recovery clears the selected in-memory session and returns to the
  public site without changing cookie or API behavior. The public root
  independently validates Better Auth through `/auth/better-me`; a persisted
  failure marker does not suppress a currently valid session.
- Network, 5xx, CORS, malformed-response, and other ambiguous restore failures
  receive at most eight total attempts, ten seconds apart. They preserve
  account identity and keep private content hidden. After the final attempt,
  show **Try again** and **Return to Friink**. Automatic background retries do
  not continue after the bounded attempt sequence.
- A single tab owns the browser-client termination notice. Other tabs wait for
  acknowledgment and converge after the owner switches to a valid account or
  clears the active selection; if the owner tab closes, another tab can take
  over.
- Keep refresh retries idempotent without weakening stale-token detection:
  while its deterministic successor remains active, the original recorded
  operation ID can recover that same child after grace; any operation ID can
  recover that same child within the configured grace window; a different
  operation ID after grace still revokes the family. Legacy rows without a
  deterministic successor retain one-time grace recovery.
- Persist a successful restore's `last_used_at` update in the same transaction
  as the refresh rotation, so the server's account-list order reflects recency.

These decisions are tracked by [BUG-AUTH-003](../bugs.md#bug-auth-003--reload-refreshes-can-destabilize-or-change-the-active-session)
and [BUG-AUTH-004](../bugs.md#bug-auth-004--successfully-restored-account-remains-last-in-the-switcher).

#### Refresh stability and failure handling

[BUG-AUTH-003](../bugs.md#bug-auth-003--reload-refreshes-can-destabilize-or-change-the-active-session)
records the previously reported reload-time refresh rotation and session loss;
the fix is implemented and deployed to staging. A short-lived HTTP-only access
cookie per slot lets a normal reload reuse a valid access credential without
rotating the refresh cookie. Refresh rotation is reactive to access expiry and retains the API's
bounded retry grace and family-reuse detection. Cookie-authenticated unsafe
requests enforce allowed-Origin checks. A tab that observes another tab's
refresh revalidates with its own slot access cookie instead of rotating again.
The browser coordination lease now remains open for 45 seconds and a
successful result remains published for 60 seconds, covering the API's
30-second request timeout and matching the server's configured refresh-reuse
grace window. Followers still continue immediately after observing success;
the longer result lifetime only prevents a second refresh from starting while
the first result is recoverable. The historical cause of the stale-token
replays remains unknown; see the bug record for details.

#### Multi-account session continuity policy

On public entry, when one or more remembered sessions are valid, restore the
most recently used one. After a definitive auth failure, return to the public
site and let the user choose when to sign in again.
A remembered-account row alone is not proof that its session is valid;
validate each candidate's own slot-scoped session before exposing that
account's app state. A session is restorable while its refresh token remains
valid and neither the session nor account has ended. A temporary connection
problem does not invalidate it and must leave retry available.

- Treat the account currently in use as most recent. If accounts were last
  used in the order one, two, three, then three is active and two is next in
  recency order.
- A user-initiated logout proceeds directly to the next most recently used
  valid remembered account. Definitive authentication restore failure returns
  to the public site; lifecycle recovery remains separate. The
  initiating client logs out immediately after the lifecycle operation
  succeeds. Never switch identity on timeout, network failure, or another
  ambiguous/recoverable result.
- Show the terminal modal in the owner tab. Waiting tabs offer **Continue here**
  to take over; all tabs follow the same restored account or public-site result.
- Ambiguous entry recovery makes eight total attempts at 10-second intervals,
  including network and server failures. A cached identity keeps the inert app
  frame and hides private content while showing the attempt count and a public
  exit. Without a cached identity, show the standalone recovery state. After
  exhaustion, offer **Try again** and **Return to Friink**. Do not treat an
  ambiguous failure as proof that the session ended or silently change identity.
- If no remembered session validates after confirmed termination or explicit
  logout, clear the selected account and go to the public site. Preserve each
  account's identity boundary and never show one account's state while another
  account is still being validated.

This continuity policy is implemented and deployed to staging. The resolved
reload-stability change is tracked by
[BUG-AUTH-003](../bugs.md#bug-auth-003--reload-refreshes-can-destabilize-or-change-the-active-session).
The broader multi-account continuity matrix remains a release verification
item.

#### Business rules and contract

- **ACCESS-R-014:** Access tokens use the current 30-minute implementation
  default.
- **ACCESS-R-015:** Refresh tokens are opaque, HttpOnly on web, stored by hash,
  and rotated within a token family.
- **ACCESS-R-016:** Presenting a rotated/revoked token revokes its family and
  records a durable security event, subject to bounded retry grace.
- **ACCESS-R-031:** A definitive authentication failure stops after one
  coordinated refresh attempt, clears the selected in-memory session, and
  returns to the public site. The explicit `?session_recovery=failed` route
  signal prevents immediate re-entry on that navigation; the public guard
  validates Better Auth independently of the persisted failure marker.
  Ambiguous failures never silently switch identity; entry recovery retries up
  to eight times at 10-second intervals for network, server, and other
  transient failures. During retries, private content stays hidden and progress
  plus a public exit remain visible. After exhaustion, show **Try again** and
  **Return to Friink**. Cookie and backend behavior do not change.
- **ACCESS-R-032:** Refresh coordination, request headers, and result state use
  one slot captured at operation start.
- **ACCESS-R-033:** Successful refresh persists slot recency in the same
  transaction as token rotation.
- **ACCESS-R-034:** Adding or switching accounts updates one client-wide
  selected slot; every other open tab reloads and restores that selection.
- **ACCESS-R-043:** Account-switch requests identify the authenticated source
  slot in `X-Friink-Account-Slot` and the destination slot in the request body.
  An unavailable destination must not be reported as termination of the valid
  source session or clear it in the client.
- **ACCESS-R-044:** Account switches are serialized across tabs. A switch reads
  its source session after acquiring the shared lock, commits the selected slot
  before releasing it, and restores retry when the selected slot changes during
  `/auth/me` validation so a stale response cannot reclaim the prior account.
- **ACCESS-R-035:** A confirmed terminated session shows one neutral
  session-ended modal across the browser client. Users can restore a listed
  remembered account or Add account; Close and the close icon validate remaining
  sessions by recency and return to public if none validates. If the owner tab
  closes, another tab can take ownership. Ambiguous failures remain retryable
  and do not switch.
- **ACCESS-R-017:** Refresh is reactive and occurs only after `TOKEN_EXPIRED`
  or a missing/expired access cookie during session restoration.
- **ACCESS-R-018:** Ambiguous refresh failures preserve local access state.
- **ACCESS-R-019:** Logout revokes only the relevant session/family.
- `POST /auth/refresh` exchanges and rotates the refresh credential.
- `POST /auth/logout` revokes the relevant session/family and clears its cookie.
- JWT claims include `sub`, `typ`, `iat`, `exp`, and the active session `sid`,
  with a key identifier in the header. `sid` lets the API reject access after
  server-side session revocation.

The active cross-unit contract is recorded in [`AUTH-R-038`](../rules.md) and
[`AUTH-R-040`](../rules.md). Staging browser acceptance remains open before
the release is considered complete.

#### Acceptance criteria

- [ ] **ACCESS-AC-014** Expired access tokens refresh once and retry once.
- [ ] **ACCESS-AC-015** Recoverable refresh failures preserve the session.
- [x] **ACCESS-AC-016** Confirmed terminal refresh failure clears in-memory
      credentials while retaining only safe recovery context.
- [ ] **ACCESS-AC-017** Rotation and reuse detection are transactional and tested.
- [ ] **ACCESS-AC-018** Logout does not expose or retain raw credentials.
- [ ] **ACCESS-AC-026** Definitive authentication failures stop after one
      coordinated refresh attempt, return to the public site, and do not change
      cookie or backend behavior. Ambiguous failures retry no more than eight
      times, ten seconds apart, then offer **Try again** and **Return to Friink**.
- [x] **ACCESS-AC-027** Refresh coordination and requests use the same captured
      slot and isolate state across remembered slots.
- [x] **ACCESS-AC-028** Explicit slot recovery changes the app only after that
      slot validates successfully.
- [ ] **ACCESS-AC-042** After all remembered slots fail validation, public
      entry remains public and does not route back into terminal recovery;
      stale cached summaries are covered.
- [ ] **ACCESS-AC-043** Session restore failures across protected app, public,
      profile, post, username-chat, and login entry points provide a coherent
      recovery path, including the full-page network state, without confusing
      chat/content failures with session loss.
- [ ] **ACCESS-AC-044** A failed switch to another account keeps the valid
      source account active and reports the destination failure without opening
      terminal session recovery.
- [ ] **ACCESS-AC-047** The session-ended modal uses the same neutral copy with
      zero or more available account rows, reuses the login/signup Add account
      flow, and routes Close or the close icon to the most recent valid account or the
      public site when no candidate restores.
- [x] **ACCESS-AC-029** A valid access cookie survives a full reload without
      refresh-cookie rotation; expired access performs one coordinated,
      slot-correct refresh while replay detection remains active.
- [ ] **ACCESS-AC-030** An interrupted or repeated expiry-time refresh recovers
      idempotently within the reviewed retry condition, without silently
      switching accounts or disabling family-reuse detection.
- [x] **ACCESS-AC-031** A public landing visit with no session renders without
      a blocking restore screen or refresh exchange; protected routes still
      reject unauthenticated requests.
- [ ] **ACCESS-AC-041** The public root renders immediately and performs a
      non-blocking Better Auth-backed `/auth/better-me` check; an active
      product-user response sends `/` to `/home`, while `401` or ambiguous
      failures leave the public page visible. `/subscriptions` redirects to the
      in-app Subscription settings route.
- [ ] **ACCESS-AC-063** A stale terminal-failure marker does not hide a
      currently valid Better Auth session from the public root; the explicit
      `?session_recovery=failed` route signal still prevents re-entry.
- [ ] **ACCESS-AC-032** Ordinary expiry, remote termination, and security
      revocation require explicit restore-or-login choice. Lifecycle recovery
      validates remaining accounts in most-recent-use order after the cause is
      acknowledged; invalid candidates are skipped without crossing account
      data boundaries.
- [ ] **ACCESS-AC-033** An ambiguous entry failure never changes identity,
      retries up to eight times at 10-second intervals, then offers **Try
      again** and **Return to Friink**. Public visitors without remembered
      auth context remain on the public site.
- [ ] **ACCESS-AC-034** If no remembered account is available after ordinary
      expiry, go to Login. If lifecycle fallback has no valid account, return
      to the public site. Explicit logout may proceed directly to its existing
      fallback.
- [ ] **ACCESS-AC-038** A terminal cause is explained to the user, including
      remote termination, deactivation, pending deletion, expiry, or a security
      action; no terminal failure silently changes accounts.

#### Decision record

- **MIG-001 — Refresh-token lifetime:** The current implementation and archived
  session-progress evidence use a 30-day default. Active `docs/rules.md` has
  been aligned to 30 days; no code change was required.

### 4.5 Active-session management

#### UX and flows

Settings > Account lists active sessions with best-effort device, browser,
operating-system, logged-in, and last-active information. The server identifies
the current session from the presented refresh credential. Other sessions may
be revoked individually or through `Log out other sessions`.

#### Business rules and contract

- **ACCESS-R-020:** Users may inspect or revoke only their own sessions.
- **ACCESS-R-021:** The current session is protected and survives revoke-others.
- **ACCESS-R-022:** Missing device metadata renders an explicit fallback.
- **ACCESS-R-023:** Ordinary revocation does not promise retroactive invalidation
  of already-issued access JWTs.
- `GET /auth/sessions` lists sessions; the two revoke endpoints manage them.
- The client never supplies the identity of the current session.

### 4.6 Device-scoped account switching

#### Shared switcher presentation

The account-switcher behavior is implemented once in the framework-neutral
`@friink/account-switcher` package. Hosts choose a presentation variant without
forking its session behavior:

- `button`: bare dropdown trigger with no visual chrome; used by the Web app drawer;
- `picture`: avatar with a dropdown arrow; used by the Auth shell top bar and
  intended for narrow chrome;
- `compact`: avatar and `@username`; intended for an expanded navigation area;
- `full`: display name, email, username, and dropdown arrow; the package
  default for identity-rich surfaces.

The host controls placement and available width. The package must remain
usable without a fixed host width or height, and labels must truncate before
the arrow or other fixed controls. All variants retain the same menu, loading,
error, add-account, switching, logout, and account-change behavior. The
variant is presentation-only and cannot alter Auth ownership, session
validation, slot limits, or lifecycle enforcement.

The current Auth account summaries render safe initials in the circular avatar
surfaces. Profile-picture URLs are not yet included in that Auth summary
contract, so the shared switcher does not render actual profile photos. This
is a known implementation limitation, not a session or account-switching
fallback.

The Auth shell uses a 64px top bar and 64px rail with 8px internal padding in
each. Its rail and top-bar icon cells are 48px with 24px navigation and logout
glyphs; the Friink brand mark retains its own brand sizing. The brand mark
aligns with the rail icon cells and has no hover background. Active rail links
have no persistent fill; hover and focus feedback remain available. The picture
switcher is right-aligned within the top bar and remains a 48px circular
control. Its dropdown is right-anchored and viewport-constrained so it does not
leave the visible browser area. Account Status is reached from Settings rather
than the primary rail, while `/account-status` remains available for lifecycle
and recovery redirects.

#### Presentation contract

- **ACCESS-R-036:** Shared account-switcher variants change presentation only;
  `button`, `picture`, `compact`, and `full` expose the same Auth-authoritative
  account and session operations.

#### Presentation acceptance criteria

- [ ] **ACCESS-AC-055** Auth renders the shared switcher in picture mode and
      Web renders it in button mode.
- [ ] **ACCESS-AC-056** Compact mode shows avatar and `@username` without
      clipping the trigger or arrow.
- [ ] **ACCESS-AC-057** Full mode shows name, email, username, and arrow with
      responsive truncation.
- [ ] **ACCESS-AC-058** Changing variants does not change session or account
      switching behavior.

#### UX and flows

`Add account` opens the hosted Better Auth Add-account flow with explicit
`intent=add-account` context. The flow explains that the current account stays
signed in, preserves the return target through email and signup links, and
allows the new account to authenticate without showing the generic existing
session blocker. If the entered email matches the current account, the flow
offers a current-account continuation or a different email instead. The
current account remains active until new authentication and multi-session
establishment succeed.

When `MAX_REMEMBERED_ACCOUNTS_PER_DEVICE=1`, the web app hides the account
switcher only when one account is available on the device. If multiple accounts
were already remembered before the limit was lowered, the switcher remains
available so the user can move between them; `Add account` is hidden because
the API reports that no additional account can be added. Existing remembered
slots are not silently revoked. Ordinary sign-in and logout remain available.
If the device is at capacity, a normal login is rejected until a remembered
slot is removed. There is no un-slotted browser session or generic
refresh-cookie fallback.

Selecting a remembered account sends a switch request, validates the slot, and
keeps the selector open with a loader on the selected row while the request is
pending. After success, the browser reloads the current URL so the new account
starts with clean account-dependent state; switching does not force `/home`.
The API validates the destination slot's device,
user, active session, and lifecycle state. It reuses the destination slot's
active, unexpired HttpOnly refresh cookie and issues only a new access token.
If that cookie is absent, expired, rotated, revoked, or belongs to another
session, the API repairs it only after locking and validating the destination
session; it does not revoke other refresh families because another tab may be
using one. If switching fails, the current account remains active and a toast
says, “Couldn’t switch accounts. Please try again.” A switch that remains
blocked for 15 seconds aborts with retryable feedback and clears the local busy
state. While switching, competing account rows and logout actions are disabled,
but Add account remains available as an independent flow. Open tabs refresh
their selector state after account-selection events and when they regain focus.
The Add account action opens its modal immediately from the tab-loaded
availability state; it does not perform a second discovery request on click.
When capacity is unavailable, the same modal opens with a limit message, and
the API remains authoritative. The selector remains open behind the modal and
refreshes its cached list after successful authentication. Removing or logging out
the active account selects the most-recent remaining valid account, or returns
to the public site when none remain.

The account switcher header includes an accessible `Beta` badge. This is a
disclosure that the account-switching experience is still being stabilized; it
does not change account limits, authorization, session behavior, or access.
The menu keeps a viewport-safe fixed width, truncates long account labels before
the trailing controls, and contains row hover surfaces within its padded bounds.
Its width is capped at `min(16rem, calc(100vw - 1rem))`; the header status
control remains visible when account labels are long. When idle, that status
slot is an icon-only refresh button; while discovery is running it becomes the
shared spinner. Disabled account actions use a not-allowed cursor so a blocked
click is visually explicit.

#### Business rules and contract

- **ACCESS-R-024:** Remembered accounts are device-scoped slots, not account
  relationships.
- **ACCESS-R-025:** Switching validates opaque slot, device, session, and
  lifecycle state server-side.
- **ACCESS-R-026:** The default slot limit is four; the operational range is
  one through sixteen and limits remembered slots, not account creation. When
  the limit is one, the API disables account addition. The web app hides the
  Add account action when capacity is reached and hides the switcher only when
  there is at most one available account. Existing multiple slots remain
  switchable if the limit is lowered; ordinary sign-in remains available.
- **ACCESS-R-027:** Adding an already remembered account reuses its slot.
- **ACCESS-R-028:** Switching refreshes account-scoped shell, feed,
  notifications, drafts, and active-session state.
- **ACCESS-R-029:** Failed list, add, switch, logout, or slot operations
  preserve the active account and expose retryable feedback. A stalled account
  switch aborts after 15 seconds and clears its local busy state.
- **ACCESS-R-030:** Active logout selects the most-recent remaining valid slot
  or the public site.
- `GET /auth/accounts/available` discovers safe account summaries from usable,
  device-bound slot refresh cookies without rotating or refreshing them. It
  also returns Add-account capacity and switcher visibility in the same
  response. The web app performs this discovery once on app entry, then the
  switcher uses cached summaries and makes no requests merely to open.
- `GET /auth/session` validates the selected slot and returns only the
  authenticated public user ID and slot. It is the lightweight app-entry
  check; it does not rotate refresh cookies or replace the full user response
  required by login and account switching.
- `GET /auth/accounts` remains the access-token-authenticated summary endpoint
  for existing settings consumers.
- `GET /auth/accounts/add-availability` remains available for compatibility;
  the switcher does not call it during normal menu loading.
- `POST /auth/accounts/switch` accepts an opaque slot.
- `DELETE /auth/accounts/{account_slot}` removes a remembered slot.

#### Acceptance criteria

- [ ] **ACCESS-AC-019** Account menus show safe server-provided summaries.
- [ ] **ACCESS-AC-020** Switching validates slot and device server-side.
- [ ] **ACCESS-AC-021** Failed switching preserves the current account.
- [ ] **ACCESS-AC-022** Add-account preserves the existing device identity.
- [ ] **ACCESS-AC-023** The slot limit blocks additions without breaking login.
- [ ] **ACCESS-AC-039** With the configured slot limit set to one and one
      available account, the API reports switching disabled and the web app
      hides the switcher; ordinary sign-in and logout remain available.
- [ ] **ACCESS-AC-040** If the limit is lowered to one while multiple accounts
      are already remembered, switching remains available and Add account is
      hidden; the server continues enforcing the one-account addition limit.
- [ ] **ACCESS-AC-024** Active logout follows the correct fallback.
- [ ] **ACCESS-AC-048** Every in-app logout control uses the shared logout
      operation: successful server logout selects the most-recent valid
      remembered account or returns to the public site; a failed request keeps
      the active session and shows retryable feedback; other remembered
      accounts remain available.
- [ ] **ACCESS-AC-049** A terminal failure restoring the selected slot enters
      shared app recovery. If
      another remembered session validates, the user can continue in the app;
      return to public only after no remembered session can be restored.
      Ambiguous/network failures remain retryable in the app.
- [ ] **ACCESS-AC-050** A hard reload with a cached user summary renders the
      app frame before session restoration completes, without rendering cached
      protected data or enabling authenticated actions. Successful API
      responses reveal their authorized content; terminal results enter the
      existing recovery flow, while ambiguous/network results keep private
      content hidden and expose retry.
- [ ] **ACCESS-AC-051** Staff-only pages do not render staff content or actions
      until the server confirms the current user's staff permission.
- [ ] **ACCESS-AC-025** Reload and cross-tab updates do not leak account state.
- [ ] **ACCESS-AC-035** Adding an account makes it the selected account in all
      tabs after the add succeeds.
- [ ] **ACCESS-AC-036** Switching accounts in one tab updates every open tab;
      tabs reload and no stale tab-local value can select a different account.
- [ ] **ACCESS-AC-045** Simultaneous account switches across tabs serialize;
      after selection changes, tabs converge on the selected account and a
      restore response for the previous slot cannot overwrite it.
- [ ] **ACCESS-AC-037** Across open tabs, only the current owner presents the
      termination modal; waiting tabs offer **Continue here**. Owner changes
      synchronize, takeover shares the account-operation lock, and all tabs
      converge on the same restored account or public site. Transient failures
      preserve recovery.

#### Test scenarios

- New signup, verification, existing-email privacy, password login, username
  login, lockout, password recovery, and challenge completion.
- Expired access, refresh rotation, reuse detection, ambiguous failure, logout,
  session listing, individual revocation, and revoke-others.
- Add, switch, remove, logout, fallback, account limit, reload, two-tab,
  delayed-response, duplicate-click, and wrong-device scenarios.
- Confirm no credential, token, UUID, IP, or device secret appears in UI,
  storage, responses, emails, or logs.
- Planned recovery coverage: terminal refresh failure with a valid second
  slot and direct selection, no alternate slot, all remembered slots invalid,
  Add account from the terminal modal, cancel/close fallback, concurrent tabs
  on different slots, delayed refresh responses, and required OTP/device
  challenge after sign-in.

#### Pending verification

These items have implementation or user-reported progress; they are acceptance
checks, not all new code projects:

1. **Refresh grace replay (BUG-AUTH-006).** The deterministic API retry fix and
   regression coverage are deployed, with staging testing still underway.
   Complete reload interruption, lost-response, same-slot multi-tab, and
   refresh-expiry checks. BUG-AUTH-003 is closed as not reproduced on the latest
   staging behavior; its historical stale-token cause remains unproven.
2. **Multi-tab account switching.** Browser-wide switch serialization and
   shared selected-slot restoration are implemented. One user-reported staging
   smoke check passed ordinary login and switching, but the multi-tab regression
   remains untested and later reports of the switcher becoming disabled or
   intermittent remain unresolved. Verify repeated and simultaneous switches,
   both directions, and convergence across open tabs.
3. **Terminal-session recovery.** The neutral modal, remembered-account
   selection, Add account, cross-tab notice ownership, and fallback flow are
   implemented locally. Complete the route and multi-tab browser/staging
   matrix, including lifecycle failure and recovery.
4. **Remembered-account limit (ACCESS-AC-039/040).** The availability and
   switcher-visibility fix is implemented locally, with regression coverage
   added. The focused test reached its assertions, but pytest exited non-zero
   during Windows SQLite temporary-file cleanup (`WinError 32`), so its run was
   not clean. The earlier mismatch investigation is no longer pending; staging
   acceptance of the one-slot and lowered-limit cases remains open. See
   [`docs/notes.md`](../notes.md#add-account-limit-mismatch-after-refresh).

#### Implemented follow-up patches; acceptance pending

Both changes reuse the existing session/logout and restore operations. They do
not change token format, expiry, rotation, cookie scope, or server-side
session validation. Logout intentionally revokes the selected session when
the user requests logout; the public-entry recovery change only changes
routing after a confirmed terminal restore result.

1. **Shared logout handling (ACCESS-AC-048; MIG-002).**

   **Implementation:**

   - `useAppAccountLogout` is shared by the app shell, profile, post-detail,
     username-post, and username-chat surfaces.
   - It calls the existing server logout endpoint for only the active slot and
     preserves other remembered slots. If the active-account removal control
     already revoked the session through its endpoint, the shared flow skips a
     duplicate logout request and proceeds to fallback.
   - After success, it restores the most-recent valid remembered slot and
     opens Home. If no slot remains usable, it returns to the public site.
   - If the logout request fails or its result is ambiguous, it preserves the
     current local account context and shows retryable feedback. If logout
     succeeded but fallback is ambiguous, it opens shared recovery with the
     ended slot excluded.

   **Acceptance gate:** Exercise logout from all four listed surfaces with
   another valid slot, with no alternate slot, and with server/network failure.
   Also remove the active slot when it is the last account. Confirm each
   selected session is revoked once, other slots remain usable, failures retain
   the current account, and duplicate clicks or another tab cannot trigger
   conflicting fallback.

2. **Public-entry terminal recovery (ACCESS-AC-049; MIG-003).**

   **Implementation:**

   - The public-entry guard distinguishes a confirmed terminal failure from
     valid, ambiguous, and network results.
   - For a terminal result, it preserves the termination reason and hands off
     to shared app-shell recovery. Cookie presence is never treated as proof
     of session validity.
   - Shared recovery validates other remembered slots through the existing
     restore flow in most-recent-use order. Ambiguous/network outcomes remain
     retryable; protected data is not rendered until a slot validates.
   - The user stays in the app if an alternate slot validates. App recovery
     returns public only after all candidates are confirmed unrestorable.

   **Acceptance gate:** Cover a valid selected slot (no handoff), terminal
   selected slot plus valid alternate, no valid candidates, ambiguous/network
   failure, and multiple tabs. Confirm the handoff cannot loop between public
   and app routes, duplicate restore calls do not race, the notice survives the
   handoff, and valid alternatives are never skipped.

**Session-stability impact:** The implementation does not change the
refresh/rotation mechanism or its expiry settings. Logout intentionally ends
the selected session; normal refresh and other remembered sessions are not
changed. Hint-zero recovery changes routing only after a confirmed terminal
result. The remaining risk is route orchestration, fallback, and cross-tab
behavior, so both need the listed browser/staging acceptance before release.

#### Deferred proposals

- Broader isolation of page-owned client state across account switches remains
  a separate follow-up; it is not part of the two approved patches above.
- Client-bound session validation remains a deferred security-design project
  until refresh stability is established. It needs a separate design and
  approval before implementation and is not a current release gate.

Local refresh-token regression coverage exists, but it does not replace the
staging and real-browser acceptance above. No schema change is required by the
two approved route-consistency patches.

#### Newly recorded staging defects — 2026-09-29

The latest multi-tab session-recovery report leaves four related account-access
findings open. These are bug records, not changes to active authentication
rules:

- [BUG-AUTH-009](../bugs.md#bug-auth-009--session-ended-recovery-ownership-can-leave-close-inoperative): implemented locally with synchronized owner state, a serialized recovery action, and a **Continue here** action for waiting tabs. Multi-tab acceptance remains pending.
- [BUG-AUTH-010](../bugs.md#bug-auth-010--account-switches-accumulate-active-refresh-token-families): resolved on the latest staging build after the account-switch API calls changed; ordinary switches reuse the validated destination refresh cookie, and missing or unusable cookies use a locked, session-validated repair path. The historical 13-family staging count and unproven causal link to the recovery incident remain recorded in the bug register.
- [BUG-AUTH-011](../bugs.md#bug-auth-011--refresh-failures-lack-enough-correlated-diagnostics): resolved; redacted runtime and durable refresh-attempt diagnostics are deployed, and correlated staging logs are available. The exact failure from the historical incident remains a separate lookup.
- [BUG-AUTH-008](../bugs.md#bug-auth-008--account-switching-can-race-across-open-tabs) remains reopened for the latest report that the switcher became disabled with multiple tabs. The exact request and UI state were not captured.

The staging DB audit found `@muflahulfurqan`'s session active after the report;
`@muflah`'s old session was replaced by the fresh login that followed. Do not
infer that both server sessions expired. Proposed auth/cookie changes require
multi-tab staging acceptance and must preserve server-side slot/session
validation. The current validity assessments, ordering, and per-bug closure
evidence are maintained in the [bug register triage plan](../bugs.md#current-validity-and-closure-plan).

## 5. Cross-subunit behavior

- Signup, login, Add-account, and switching eventually use the session and
  refresh contract in §4.4.
- Password reset and lifecycle actions may revoke sessions; their product
  meaning remains owned by [Account Lifecycle](./account-lifecycle.md).
- Switching changes active identity but never merges notifications, drafts,
  relationships, permissions, or other account data.
- Security-event and notification delivery failures never roll back committed
  authentication.

## 6. Technical architecture

### Components and ownership

- API boundary: `api/app/routers/auth.py`.
- Services: `auth.py`, `session_service.py`, `session_ops.py`,
  `account_slots.py`, `login_challenges.py`, and `password_reset.py`.
- Persistence: user, auth-session, refresh-token,
  recognized-device, OTP, challenge, password-reset, and security-event models.
- Web access client: `web/lib/auth.ts`.
- Active Auth entry UI: `auth/app/src/app/page.tsx`,
  `auth/app/src/app/start/page.tsx`,
  `auth/app/src/app/forgot-password/page.tsx`,
  `auth/app/src/app/reset-password/page.tsx`, and the shared
  `auth/app/src/components/auth/auth-entry.tsx` primitives.
- Legacy Web auth UI remains outside the active Auth screen contract and is not
  changed by this unit's Auth entry work.
- Account menu and shell: `web/components/side-drawer.tsx`,
  `app-shell.tsx`, `app-shell-route.tsx`, and
  `web/components/use-app-account-logout.ts`.

### Storage and persistence

Protect passwords, refresh tokens, OTPs, and device identifiers as specified by
their contracts. Enforce identity uniqueness, token rotation, challenge
completion, and slot operations server-side and transactionally where required.

The local allauth prototype now has a separate development PostgreSQL database.
Its Django user and allauth email rows own authentication identifiers,
credential hashes, and email-verification state; Django/allauth migrations own
provider, session, and authentication-flow tables. `friink_account_links`
cross-references each imported Django user to the unchanged userdata UUID and
stores a random OIDC subject candidate. The development import copied three
accounts and preserved their bcrypt hashes using a verifier that upgrades a
hash after successful login. Profiles, posts, and existing API session or
refresh-token records remain in userdata and were not copied. The prototype is
not connected to the Friink login/API flow: the API-side issuer/subject lookup
and OIDC subject integration remain prerequisites before it can authenticate
Friink users.

### Events and observability

Security events may cover fresh login, failed login, refresh, logout, challenges,
and refresh-token reuse. Event keys and notification creation are idempotent.
Log only redacted categories and stable event keys; never log secrets,
credentials, cookies, IPs, or internal identifiers.

## 7. Testing and verification

### Traceability matrix

**Staging smoke check — 2026-09-27 (user-reported):** Login and ordinary
account switching passed. The cross-tab account-switch fix is committed on the
staging branch, but its multi-tab regression has not been tested on staging;
multi-tab acceptance remains pending.

| ID | Requirement | Verification | Status |
|---|---|---|---|
| ACCESS-R-017 | Reactive refresh after expiry | Web auth refresh tests | Implemented |
| ACCESS-R-018 | Recoverable refresh preserves access | Token resilience tests | Implemented |
| ACCESS-AC-046 | Auth network errors use friendly copy | Simulated fetch rejection in auth form | Implemented locally |
| ACCESS-R-031 | Cause-specific notice waits for acknowledgment before terminal fallback; ambiguity remains retryable | Account recovery and browser matrix | Implemented locally — staging pending |
| ACCESS-R-032 | Refresh keys and requests use one captured slot | Planned cross-tab isolation verification | Implemented locally — staging pending |
| ACCESS-R-033 | Refresh recency commits with token rotation | Planned account-list ordering verification | Implemented locally — staging pending |
| ACCESS-R-034/035 | Add/switch and acknowledged termination converge client-wide; notice owner can be replaced | Multi-tab browser matrix | Ordinary account switching passed (user-reported); multi-tab staging pending |
| ACCESS-R-026/AC-039/AC-040 | Single-slot limit blocks additions but preserves switching across existing accounts | Single-slot and lowered-limit API tests; browser check | Implemented locally — browser/staging pending |
| ACCESS-R-029 | Failed operations preserve active account | Account isolation tests | Implemented |
| ACCESS-R-030 | Logout fallback | Active-slot logout test | Implemented |
| ACCESS-R-014/015 | Token lifetime and refresh contract | Configuration/token tests | Documented — MIG-001 |
| ACCESS-AC-026/032/034 | Acknowledged terminal failure falls back by recency or returns to public site | Account recovery browser matrix | Implemented locally — staging pending |
| ACCESS-AC-027 | Requests and refresh coordination use the selected slot | Planned cross-tab isolation verification | Implemented locally — staging pending |
| ACCESS-AC-028 | Explicit recovery changes account only after selected-slot success | Planned recovery-flow verification | Implemented locally — staging pending |
| ACCESS-AC-035/036 | Add and switch update the client-wide selected account | Multi-tab browser matrix | Ordinary account switching passed (user-reported); multi-tab staging pending |
| ACCESS-R-044/AC-045 | Concurrent switches serialize and stale restore responses cannot replace the selected slot | Two-tab simultaneous switch and reload matrix | Patch committed; multi-tab staging test pending |
| ACCESS-AC-037/038 | Cause notice, acknowledgment, single-tab presentation, and takeover | Multi-tab terminal-session browser matrix | Implemented locally — staging pending |
| ACCESS-AC-041 | Public root validates Better Auth before redirecting; signed-out and ambiguous states remain public | Staging/browser matrix: valid, signed-out, expired, and unavailable sessions | Patch implemented locally; staging acceptance pending |
| ACCESS-AC-042 | Exhausted terminal recovery reaches public site without re-entry loop | Browser matrix: valid Better Auth session, signed-out response, explicit recovery query, terminal restore | Implemented locally — staging browser pending |
| ACCESS-AC-043 | Recovery behavior is coherent across route entry points | Browser matrix for app shell, public root, profile, post, username-chat, login | Open — current route differences documented |
| ACCESS-AC-044 | A failed target switch preserves the valid source | Two-account staging browser switch in both directions; dead-target failure preserves source | Implemented locally — staging authenticated switch pending |
| ACCESS-AC-047 | Terminal recovery modal offers remembered-account restore and Add account; cancel/close restore fallback or return public when none restores | Single/multiple-account browser matrix; add-account and multi-tab recovery | Implemented locally — staging pending |
| ACCESS-AC-048 | All authenticated-route logout controls share server logout, fallback, and retryable failure behavior | Route matrix for app shell, profile, post detail, username post, and username chat; no-alternate and failed-request cases | Implemented locally — browser/staging acceptance pending |
| ACCESS-AC-049 | Hint-zero terminal recovery enters shared app recovery and keeps a valid alternate session in the app | Public-root matrix: selected valid, selected terminal plus valid alternate, none valid, ambiguous/network fallback, and multi-tab | Implemented locally — browser/staging acceptance pending |
| ACCESS-AC-063 | Persisted terminal-failure marker does not hide valid Better Auth session; explicit recovery query still suppresses redirect | Public-root browser check with marker + active cookie, then with `?session_recovery=failed` | Implemented locally — staging acceptance pending |

### Release gates

- Auth/session tests pass in the target environment.
- Deployed cookie, CORS, API-origin, and refresh behavior is verified.
- Multiple-account flows pass from a clean browser profile.
- Production-parity staging OTP and signing-key configuration are verified.
- The exact staging-verified artifact is promoted to production, followed by
  basic production smoke checks only.
- [x] `MIG-001` is resolved: the active rule and current 30-day implementation
      now agree.

### Manual verification

Verify login, reload, refresh, logout, recovery, new-device verification,
active-session controls, add/switch/remove/fallback, two-tab coordination, and
the absence of secrets or internal identifiers in UI, storage, responses, and
logs.

## 8. Current implementation status

- Signup, login, password recovery, access JWTs, refresh rotation, logout,
  session listing/revocation, device recognition, login approval, and web
  account switching exist in the current web/API implementation.
- Mobile authentication and secure-storage behavior are deferred.
- The default refresh-token lifetime is 30 days in the active rule and current
  implementation; `MIG-001` records the historical documentation mismatch.
- Email delivery and some deployment/release evidence remain environment-
  dependent verification gates.
- Implemented locally: a neutral terminal recovery modal with account restore
  and Add account, one notice owner across tabs with takeover, captured per-slot
  client coordination, and persisted refresh recency. Multi-tab
  browser verification and staging acceptance remain pending.
- The refresh-retry change has local API regression coverage for recovery
  after grace, multiple operation IDs receiving the same child within grace,
  and different-operation replay revocation after grace. API deployment and
  browser verification remain required; no schema change is part of this fix.
- A local API integration check used a test-only one-second access-token
  lifetime and completed three sequential expiry/refresh rotations. This did
  not reproduce refresh reuse; concurrent tabs, interrupted responses, and
  real-browser cookie persistence remain outside that check.
- API code review and isolated SQLite reproductions confirmed two retry defects:
  same-operation recovery after grace revoked the family, while a different
  operation ID inside grace replaced the deterministic child. Both paths are
  fixed locally and regression-tested: the original operation recovers the
  active child after grace, and all retries during grace receive that same
  child. Different operation IDs after grace still trigger reuse revocation.
  Incident records do not include operation IDs, so they cannot prove the exact
  sequence for each historical session loss. The non-atomic localStorage lock
  fallback remains a possible source of competing IDs in browsers without Web
  Locks, but it was not reproduced in a browser.
- Latest disposition: the user reports that the BUG-AUTH-003 session-stability
  symptom is no longer happening. Its historical refresh-reuse evidence and
  unknown browser trigger remain preserved in the bug register; the report is
  closed as not reproduced on the latest staging behavior.
- Earlier staging evidence showed that interrupting page reload during
  session restoration can end the session, and the 2026-09-27 run lost
  `@muflah` in Chrome and Firefox after the API detected stale refresh-token
  reuse in both browsers. Production also has repeated refresh-reuse events
  for this account, including an Android session. Normal web restoration sends
  the account-slot header, so the generic-cookie path is not established as the
  cause. The exact source of the stale presentations remains unknown. The
  local retry implementation and its verification gate are tracked in
  BUG-AUTH-003 and BUG-AUTH-006.
- Open staging verification: Add account previously reported a full
  remembered-account limit while the browser showed only one account; the
  local fix and regression test are recorded in [`docs/notes.md`](../notes.md).
- Logout consistency is implemented locally through a shared hook on the app
  shell, profile, post-detail, username-post, and username-chat surfaces.
  Route/failure/cross-tab browser and staging acceptance remains open under
  ACCESS-AC-048/MIG-002.

## 9. Rebuild checklist

- [ ] Implement identity normalization, validation, uniqueness, and privacy.
- [ ] Implement signup, verification, login, risk challenges, and recovery.
- [ ] Implement access-token validation and refresh rotation.
- [ ] Verify the local refresh-retry recovery without token-family forks under
      reload interruption and concurrent-tab behavior on staging.
- [x] Implement terminal versus ambiguous failure handling locally, including
      neutral recovery choices, fallback/public routing, and cross-tab
      waiting/takeover; staging and browser acceptance remain pending.
- [ ] Implement active-session listing and revocation.
- [ ] Implement device recognition and account slots.
- [ ] Implement switching, isolation, fallback, and account limits.
- [ ] Implement durable security events and notification isolation.
- [ ] Implement permissions, privacy, and secret-redaction boundaries.
- [x] Apply and verify the documented 30-day refresh-token lifetime.
- [ ] Run automated and manual verification for all acceptance criteria.

## Changelog

- 2026-10-03 — Initialized the development auth database and imported the
  existing three development accounts, verified email state, bcrypt hashes,
  and private userdata UUID cross-references. OIDC/API login integration is
  still pending.

- 2026-09-29T22:03:18Z — Added per-request response correlation IDs and
  structured, redacted runtime outcomes for refresh requests. Local endpoint
  verification covers success and invalid-token failure; staging log access
  and retention remain pending.

- 2026-09-29T21:50:21Z — Account switching now reuses a validated active
  destination refresh cookie and only repairs it after locking and validating
  the destination session. Repeated-switch API regression coverage passes;
  staging acceptance remains pending.

- 2026-09-26T13:07:02Z — The account limit now controls additions independently
  from switching: when lowered to one, existing multiple remembered accounts
  remain switchable while Add account is hidden; the switcher is hidden only
  when one account is available.
- 2026-09-27T13:07:53Z — Kept the redirect cookie at `1` while another remembered
  slot remains, refreshed its 30-day expiry on session saves (including token
  refresh), and wrote `0` when clearing the last remembered slot.
- 2026-09-27T14:18:22Z — Consolidated cross-route session recovery behavior,
  public-entry hint semantics, and multi-tab notice handling into this unit;
  recorded route-specific differences and the BUG-AUTH-007 loop risk.
- 2026-09-26T13:44:23Z — Verified both public entry routes return `200` without
  the hint and redirect to `/home` with it; TypeScript check passes.
- 2026-09-26T13:10:43Z — Clarified that switcher availability is based on both
  the configured limit and the number of accounts available on the device.

The repository [`CHANGELOG.md`](../../CHANGELOG.md) is authoritative for
project-wide history. This section records changes specific to this unit.

- 2026-10-18T11:53:25Z — Added the auth-service-side Better Auth multi-session
  foundation modeled on Muflah: bounded device sessions, explicit session
  expiry/update-age policy, and the standard list-device-sessions,
  set-active, and revoke endpoints. Friink webapp/API integration remains
  planned; the existing DIY account-slot/session implementation is unchanged.

- 2026-10-18T12:00:00Z — Added the auth-owned `/me` route. It renders the
  current Better Auth user and non-secret active-session metadata, with a
  signed-out state that links to login. Webapp/API integration remains
  unchanged.
- 2026-10-18T12:10:00Z — Added the auth-only `@friink/account-switcher`
  Web Component modeled on Muflah. It consumes Better Auth's device-session
  endpoints, supports switching/revoking an account session and adding an
  account, and publishes a Friink active-account event. It is mounted on
  `/me`; the existing webapp account-slot implementation remains unchanged.
- 2026-10-18T21:40:38Z — Completed the auth-owned OTP flows modeled on Muflah:
  signup now verifies an email OTP before account creation, and login validates
  the password before issuing an OTP and creating the final session. The
  staged routes use encrypted short-lived pending cookies; the webapp/API
  remain unchanged.
- 2026-10-18T21:42:12Z — Changed password recovery from reset-link-only to
  email OTP verification followed by a new password, using Better Auth's
  Email OTP password-reset endpoints. The auth app continues to own the full
  recovery flow; the webapp/API remain unchanged.
- 2026-10-18T21:48:03Z — Fixed the UUID-backed Better Auth verification table
  for Email OTP signup by adding the required `gen_random_uuid()` default and
  recorded the reproducible SQL migration. Signup OTP provider failures now
  return a controlled error and remove the unusable pending verification.
- 2026-10-18T21:56:56Z — Signup OTP now uses the encrypted pending-auth cookie
  for verification before a user exists, matching the pre-account flow. The
  auth UI no longer displays a misleading `000000` OTP placeholder.
- 2026-10-18T22:04:00Z — Added the unauthenticated `GET /api/health` endpoint,
  returning `{ status: "ok", service: "auth" }` for deployment monitoring.
- 2026-10-18T22:14:58Z — Restored the shared Muflah-style OTP purpose contract
  and actual encrypted pending-auth OTP storage for signup and login. Password
  recovery now keeps the neutral unknown-email response while using Better
  Auth's native hashed OTP reset endpoint for password mutation.
- 2026-10-18T22:19:21Z — Password recovery now shows a neutral “Check your
  email” step before revealing OTP and new-password fields.
- 2026-10-18T22:26:05Z — Friink Auth was aligned with the Muflah Auth
  implementation and UI, including onboarding, identity lookup, session
  management, and the shared auth packages. Friink package scopes and
  environment names remain in use; onboarding fields were added to the auth
  database.
- 2026-10-18T22:28:00Z — Friink keeps Muflah's onboarding username flow but
  explicitly allows usernames to be changed later through Better Auth.
- 2026-10-18T22:31:00Z — Preserved Friink's UUID-backed auth schema while using
  the copied Muflah implementation by enabling Better Auth UUID ID generation.

- 2026-10-18T22:42:33Z — Matched the standalone auth UI to Friink's existing
  visual contract without changing routes, authentication flow, or client
  behavior. The auth app now uses the canonical Friink logos and favicon,
  shared colors, Inter/Nunito typography, responsive layout, dark-theme tokens,
  and aligned onboarding/account-switcher styling.

- 2026-10-18T22:58:19Z — Added PostgreSQL UUID defaults for Better Auth's
  `user`, `session`, and `account` IDs and applied them to the live auth
  database. Added authenticated `/me` as the stable current-account view; it
  shows the selected account identity and onboarding status and exposes the
  shared account switcher and session actions.
- 2026-10-18T23:33:49Z — Polished the Auth app's account-access presentation:
  password visibility controls now use inline Friink SVG icons, the canonical
  Friink favicon is used, the shared account switcher has aligned Friink
  styling and a CSS chevron, sign-in lookup copy is neutral, and username
  setup matches the Friink form design. Authentication flow and session
  behavior are unchanged.
- 2026-10-18T23:42:58Z — Added Forgot password and Sign up links to the main
  email entry screen and `/start`, routed the shared account switcher's Add
  account action to `/start`, and added dark-theme styling for the switcher's
  controls and feedback. Authentication flow and session behavior are
  unchanged.
- 2026-10-18T23:49:00Z — Active Sessions now explicitly includes the current
  authenticated session when it is absent from Better Auth's device-session
  response, and labels that row `Current session`. Individual revocation
  remains unchanged.
- 2026-10-19T00:01:18Z — Added authenticated email change at `/email` with
  current-email OTP confirmation followed by new-email OTP confirmation.
  Removed the public identity lookup endpoint and changed entry routing to
  avoid exposing account existence through a browser-visible lookup response.
  Account deletion remains deferred.

- 2026-10-18T23:16:45Z — The Auth app now mounts the shared
  `@friink/account-switcher` package against its direct `/api/auth` endpoint,
  while consuming applications may continue using their `/auth-api` proxy.
  Login, signup, forgot-password, and reset-password retain their existing
  flow contracts while using the Friink webapp's centered form visual language.

- 2026-09-29T13:58:48Z — Routed all app logout surfaces through the shared
  server-backed logout and fallback operation; serialized it with account
  switching across tabs. Active-account removal reuses fallback without a
  duplicate logout request. Public-root terminal restore now enters shared app
  recovery when the hint is zero. Token and refresh mechanics are unchanged;
  browser/staging acceptance remains pending.
- 2026-09-29T13:22:21Z — Expanded both approved post-stability patches into
  implementation plans, acceptance gates, and a refresh-stability impact
  assessment. No application behavior changed.
- 2026-09-29T13:16:23Z — Reconciled pending work against active rules, the bug
  register, and implementation history. Reclassified the account-limit
  mismatch as locally fixed with staging acceptance pending; separated open
  verification, the two approved post-stability patches, and deferred proposals.
- 2026-09-12 — Migrated account-access behavior from archived documents, active
  rules, and implementation evidence; resolved `MIG-001` by aligning the active
  rule to the existing 30-day implementation.
- 2026-09-21 — Documented the planned multi-account terminal-session recovery
  flow, its credential/challenge boundary, and the expected no-schema-change
  implementation path; active rules remain unchanged until implementation.
- 2026-09-21 — Added the three-workstream implementation plan for the
  add-account limit mismatch, terminal-session recovery, and per-slot client
  state isolation.
- 2026-09-21 — Implemented the stale-slot capacity fix, slot-scoped web
  session coordination, remembered-slot recovery, and recent-account login
  preselection; local tests/build pass and staging acceptance remains open.
- 2026-09-24T21:58:14Z — Replaced automatic terminal-refresh fallback with explicit
  account recovery, scoped refresh coordination to one captured slot, and
  persisted refresh recency in the API transaction; verification pending.
- 2026-09-24T22:14:02Z — Matched recovery action widths into one centered group
  with equal columns and a full-width account-choice action.
- 2026-09-24T22:19:59Z — Moved the remembered-account list into the shared
  modal, ordered the current account first, and kept list scrolling inside the
  dialog.
- 2026-09-24T22:54:37Z — Recorded open reload-time refresh instability and the
  public-route restore gate, with an HTTP-only access-cookie and non-blocking
  public-render plan. No behavior changed.
- 2026-09-24T23:13:58Z — Added the planned multi-account continuity policy:
  retain app access while a valid remembered session exists, fall back by
  most-recent use after confirmed session end, and keep recoverable failures
  inside recovery. No behavior changed.
- 2026-09-25T22:02:29Z — Deferred the add-account mismatch follow-up, broader
  account-state isolation, and client-bound session project while documenting
  the proposed API/web refresh-retry redesign.
- 2026-09-25T22:18:00Z — Added deterministic refresh successors and API support
  for retry operation IDs, retaining only the successor hash plus derivation
  key ID and operation ID in the database. Cookie names and storage contracts
  are unchanged.
- 2026-09-25T22:27:54Z — Persisted per-slot web refresh operation IDs before
  requests, reused them after interrupted or ambiguous attempts, and sent them
  to the API. The focused refresh-token tests, web type-check, and targeted
  lint have since passed locally; staging acceptance remains pending.
- 2026-09-26T11:45:38Z — Made account selection client-wide so add/switch
  reloads other tabs into the selected account. Confirmed termination now
  falls back to the most-recent valid slot or returns to public when none
  validate; transient failures remain in recovery. Staging acceptance pending.
- 2026-09-26T12:44:44Z — Matched terminal session UX to the cross-tab contract:
  terminal causes are explained, fallback waits for acknowledgment, one tab
  owns the notice, and another tab can take over if it closes. Browser and
  staging acceptance remain pending.
- 2026-11-29T00:17:40Z — Removed the unmounted FastAPI progressive-login,
  diagnostics, operations, and refresh-diagnostics surfaces plus the orphaned
  `progressive_auth_flows` and `auth_refresh_attempts` tables. Better Auth
  remains the active browser-session authority; legacy session, OTP, and
  lifecycle tables remain until their active staff/lifecycle consumers are
  migrated.
- 2026-11-29T01:12:00Z — Unified the active Auth onboarding presentation with
  the shared Auth visual contract, preserved light/dark behavior, and changed
  product username conflicts from an opaque `502` to a meaningful `409`.
  The controlled `admin@friink.com` / `admin` pair is accepted only through
  the internal profile bridge.
- 2026-11-29T01:45:00Z — Added `friink` as an active system-reserved username
  in the production API database and documented the reserved-name contract.
