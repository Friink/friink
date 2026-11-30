# Discovery

Discovery owns the professional directory and related public discovery
surfaces. Cross-surface search belongs to [Search](./search.md).

**Status:** Partial — the directory shell and listing API exist, but the Web
screen still uses sample data and placeholder actions.
**Tier:** Standard
**Last edited:** 2026-11-30T22:14:31Z
**Platforms:** Web and API
**Canonical sources:** [Rule index](../rules.md),
`web/components/screens.tsx`, `web/components/app-shell.tsx`,
`api/app/routers/professional_registration.py`, and
`api/app/services/professional_registration.py`.

## Canonical ownership

This document owns the professional directory, listing eligibility, and
directory presentation. Cross-surface search belongs to [Search](./search.md).
Profile badge and credential presentation belongs to [Profiles](./profiles.md),
subscription entitlements belong to [Subscriptions](./subscriptions.md), and
staff registration decisions belong to [Staff Admin](./staff-admin.md).

## Related units

- [Profiles](./profiles.md) — owns the profile shown after discovery.
- [Search](./search.md) — owns cross-surface search, suggestions, and search permissions.
- [Posts](./posts.md) — owns content shown in discovery results.
- [Connections](./connections.md) — owns follow relationships and their mutations.
- [Subscriptions](./subscriptions.md) — owns plan state used by directory eligibility.
- [Navigation](./navigation.md) — owns the public landing entry point that
  presents professional support as an optional path.
- [Staff Admin](./staff-admin.md) — owns registration review decisions consumed by the directory.
- [Design System](../design-system.md) — owns shared directory-row and surface contracts.

## 1. Product definition

### Purpose

The professional directory lets people discover eligible professionals and
Friink-registered members who have explicitly opted into directory listing.

### Goals

- Show server-authorized directory listings with clear professional and
  registration status.
- Keep eligibility, registration, and listing preferences under their
  authoritative API and subscription contracts.
- Provide useful, accessible profile navigation and relationship actions.

### Scope

The current Web directory is a partial presentation. It does not yet consume
the real listing endpoint. The API already exposes a directory listing and
server-side eligibility checks. Registration review and listing preferences
are separate API-backed workflows.

The public landing page describes professional support as optional and
available at the visitor's pace. It links visitors to account creation; it
does not claim that the current directory screen provides live therapist
listings or a therapy booking flow.

## 2. Domain model

- **Directory listing:** An active account with `show_in_directory = true` and
  current directory eligibility.
- **Eligibility:** An effective Pro or Pro+ `professional_directory`
  entitlement, plus either professional use intent or active Friink
  registration.
- **Professional status:** A self-declared profile intent; it does not imply
  staff verification.
- **Friink Registered:** A staff-approved, active registration state. It is
  distinct from the self-declared Professional status.
- **Listing preference:** An explicit opt-in. Eligibility does not publish a
  profile automatically.

## 3. Subunits

### Professional directory

**Purpose:** Present explicitly listed, currently eligible profiles.
**Status:** Partial.

#### Current implemented behavior

- `/directory` opens the authenticated shell's Directory screen.
- The shell renders two tabs: `All` and `Friink Registered`; selected tab is
  represented by the `tab` query parameter (`all` or `registered`).
- The presentational screen currently renders three hard-coded sample
  profiles. Its registered tab filters those sample records locally.
- Each sample row uses the shared `ListRow`/`ProfileCard` patterns and displays
  About text and status badges. Selecting the row navigates to the profile.
- Chat navigates to the username chat route.
- Follow only changes local React state; it does not call the Connections API
  or reflect the signed-in user's actual relationship.
- The More menu's Share profile, Copy profile link, and Report profile entries
  currently only close the menu; they do not perform those actions.
- The Web screen does not request `GET /directory`, so production listings,
  empty results, and API errors are not represented by the current sample UI.

#### Planned Web behavior

- Replace sample records with the API-backed directory response and implement
  loading, empty, recoverable error, and retry states.
- Keep the existing `All` and `Friink Registered` tabs. A three-tab proposal
  (`All`, `Professionals`, `Friink Registered`) appears in older documentation,
  but is not the current shell behavior and is not implemented.
- Wire Follow/Unfollow to the Connections contract and ensure displayed state
  reflects actual relationship status, including pending requests where
  relevant.
- Give each More action real behavior or remove it until its workflow exists.
- Confirm directory results disappear after listing is disabled or eligibility
  ends by refreshing or reconciling the server-authoritative collection.

### Professional registration and listing preferences

**Purpose:** Let eligible product flows manage directory listing while staff
review registration credentials.
**Status:** API workflows implemented; directory-screen integration remains
partial.

Registration can be submitted without a subscription. Staff can approve,
reject, or revoke a request through privileged API workflows. Authenticated
users can read registration state and update `show_in_directory` and
`show_registered_badge` preferences. Enabling listing is rejected unless the
user is eligible; registration revocation clears the listing preference.
The settings/profile UI ownership for these preferences remains in the
[Settings](./settings.md), [Profiles](./profiles.md), and [Staff Admin](./staff-admin.md)
units respectively.

## 4. Business rules and limitations

### Implemented rules

- **DISCOVERY-R-003:** Directory eligibility requires effective Pro or Pro+
  access with the `professional_directory` entitlement and either professional
  use intent or active Friink registration. Registration application itself
  does not require a subscription.
- **DISCOVERY-R-004:** Friink registration and credential review are staff-owned
  API workflows. The client must not infer or approve verification.
- **DISCOVERY-R-005:** Eligibility and listing are separate. Directory
  visibility requires the explicit `show_in_directory` preference as well as
  current eligibility; the default is off.
- **DISCOVERY-R-006:** `GET /directory` returns active opted-in users who pass
  server-side eligibility checks, ordered by username. The response includes
  response includes public ID, username, display name, About, profile picture,
  professional and registration indicators, and institute/credential values;
  it does not include email. It accepts `limit` from 1 to 100 and defaults to
  20.
- **DISCOVERY-R-007:** The Web Directory currently exposes `All` and
  `Friink Registered` tabs and sample rows. This describes the shipped shell
  and prototype presentation, not a completed API-backed discovery flow.

### Known limitations

- The Web list is hard-coded and does not call the implemented directory API.
- The API endpoint applies its SQL limit before eligibility checks. If some
  selected rows fail eligibility, a response may contain fewer than the
  requested limit even when more eligible users exist.
- The endpoint has a bounded limit but no cursor or page token; the Web UI has
  no pagination or refresh behavior.
- The API orders by username; randomized or location-aware ordering is not
  implemented.
- The current tabs can only be meaningfully filtered after real API data is
  connected. There is no dedicated API filter for tab selection.
- Follow state and More-menu actions are placeholders in the Web screen.
- End-to-end behavior after preference changes, subscription expiry, or
  registration revocation has not been verified through the Directory UI.

## 5. Cross-subunit behavior

Directory visibility combines subscription entitlement, professional intent
or active registration, and an explicit listing preference. Staff registration
decisions may change registration status and listing visibility. Relationship
actions belong to Connections and must use that unit's server-authoritative
state once the Directory UI is wired.

## 6. Cross-unit dependencies

- [Subscriptions](./subscriptions.md) supplies current entitlement state.
- [Profiles](./profiles.md) supplies identity, profile links, and profile
  badges.
- [Staff Admin](./staff-admin.md) supplies registration decisions.
- [Connections](./connections.md) supplies follow/request behavior.
- [Search](./search.md) remains the separate cross-surface search experience.

## 7. Technical architecture

### Components and ownership

- `web/app/directory/page.tsx` mounts the app shell with Directory selected.
- `web/components/app-shell.tsx` owns the `All` and `Friink Registered` tabs
  and route query state.
- `web/components/screens.tsx` owns the current `DirectoryScreen`, sample
  records, row interactions, and placeholder menu handlers.
- `api/app/routers/professional_registration.py` owns registration routes,
  preference updates, and `GET /directory`.
- `api/app/services/professional_registration.py` owns eligibility and
  registration transitions.
- `api/app/services/subscriptions.py` resolves effective plan entitlements.

### Storage and persistence

The directory uses the existing user listing preference and professional
intent, effective subscription assignments, and professional registration
records. It does not have a separate directory table. See [Subscriptions](./subscriptions.md)
and [Staff Admin](./staff-admin.md) for canonical persistence rules.

### Performance and reliability

`GET /directory` has a default limit of 20 and a maximum of 100. It currently
checks eligibility per candidate after selecting the bounded user query; this
can underfill results and should be addressed alongside pagination before
large directory growth.

## 8. Testing and verification

### Traceability matrix

| ID | Requirement or rule | Test or verification | Status |
|---|---|---|---|
| DISCOVERY-R-003 | Effective plan plus professional or registered status gates eligibility | Service/API tests | Implemented; test coverage not assessed in this documentation pass |
| DISCOVERY-R-004 | Registration decisions are staff-authorized | Staff registration API tests | Implemented; test coverage not assessed in this documentation pass |
| DISCOVERY-R-005 | Listing is explicit and eligibility-gated | Preference endpoint tests | Implemented; test coverage not assessed in this documentation pass |
| DISCOVERY-R-006 | Directory response is filtered and bounded | API request/response test | Implemented; no live request run in this documentation pass |
| DISCOVERY-AC-001 | Directory route and two-tab shell render | Browser | Implemented; visual acceptance not run in this documentation pass |
| DISCOVERY-AC-002 | Web renders server listings with loading, empty, error, and retry states | Browser/API integration | Planned |
| DISCOVERY-AC-003 | Follow and More actions perform their named workflows | Browser/API integration | Planned |

### Release gates

- Connect the screen to `GET /directory` and verify actual response handling.
- Verify eligibility, explicit opt-in, and removal behavior through real API
  requests and the user-facing screen.
- Verify follow relationship states and actionable menu items against their
  canonical units.

### Manual verification

1. Open `/directory` and check the All and Friink Registered tabs and query
   parameter behavior.
2. Verify real listed users render from the API, and that loading, empty,
   failure, and retry states are clear.
3. Toggle a user's listing preference and verify eligibility failures are
   surfaced without publishing an ineligible profile.
4. Verify Follow/Unfollow and every More action changes or navigates as
   labeled, with server state reflected after refresh.

## 9. Deployment and migration

No Directory-specific database migration is required for the current API
contract. Changes to listing fields, registration records, or subscription
entitlements must follow the owning unit's deployment and migration gates.

## 10. Current implementation status

The shell route, two tabs, row presentation, public listing endpoint,
server-side eligibility checks, explicit listing preference, and staff
registration API workflows exist. The Web surface remains a prototype: its
records are hard-coded; its Follow state is local only; More actions are
placeholders; and it does not consume the directory API. Directory feature
readiness is therefore **partial**, with data integration and working user
actions still required.

## 11. Rebuild checklist

- [x] Directory route and shell navigation implemented
- [x] Server eligibility and explicit listing preference implemented
- [x] Registration review API workflow implemented
- [ ] API-backed Web list and loading/error/empty/retry states
- [ ] Functional Follow/Unfollow state
- [ ] Functional or removed More actions
- [ ] Pagination and result refresh/reconciliation
- [ ] Automated tests and live API request verification for the integrated UI
- [ ] Manual browser acceptance

## Changelog

- 2026-11-30 — Audited Directory UI and API implementation; corrected tab,
  data-source, and action status; documented remaining integration gaps.
