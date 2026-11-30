# Friink Account Switcher

`@friink/account-switcher` is the shared, framework-neutral account switcher for Friink products.

Auth maintains the component and remains authoritative for identity, sessions, account activation, account-level logout, and account APIs. The package lives in the repository-level `packages/` directory so current and future applications can consume it without depending on the Accounts app.

## Runtime

The component uses browser-native HTML, CSS, and JavaScript. It has no React, Next.js, or framework runtime dependency.

```html
<account-switcher auth-url="https://auth.example.com" api-base="/auth-api"></account-switcher>
```

Set `variant` to control the presentation without changing the component's
behavior: `button` shows only a bare dropdown button without visual chrome, `picture` shows the avatar
with a dropdown arrow, `compact` shows the avatar and username, and `full`
shows the name, email, username, and arrow. The default is `full`.

The trigger exposes a neutral `part="trigger"` styling hook. The host reflects
the expanded state with an `open` attribute so consuming apps can style the
trigger for their own visual system without imposing product-specific colors
inside the shared component.

All avatar variants use a square flex basis, a `1:1` aspect ratio, and circular
clipping. The `picture` and `icon` variants use a `2.5rem` avatar; account rows
use a `2rem` avatar. The current account summaries render safe initials in
these circles; profile-picture fields are not currently part of the Auth
summary contract and are therefore not rendered by this package.

The `auth-url` attribute is the configured Auth origin. `api-base` selects the
same-origin API prefix used by the host application; consuming applications
normally use `/auth-api`, while the Auth app uses its direct `/api/auth` route.

## JavaScript usage

Framework applications import the package to register the custom element:

```js
import "@friink/account-switcher";
```

The package also exports `publishSessionEvent` for consumers that need to notify other open tabs after an Auth-owned session change.

## Supported behavior

- Loads the current Auth session and available account sessions.
- Activates another account through Auth.
- Starts the add-account login flow with explicit `intent=add-account` context
  and a validated return target, preserving the current session while the new
  account authenticates.
- Revokes only the selected account session when logging out through the switcher.
- Notifies same-origin tabs through `BroadcastChannel` with a `localStorage` fallback.
- Revalidates the Auth session when a tab becomes visible, receives focus, or returns from the browser back/forward cache.
- Shows an accessible account-change toast and dispatches `friink:active-account-changed` so consuming apps can soft-refresh their own data.

The component does not store credentials, own session state, access the Auth database, or implement product-specific account settings.

## Local package consumption

The current monorepo applications use a file dependency:

```json
"@friink/account-switcher": "file:../packages/account-switcher"
```

The consuming app must include `@friink/account-switcher` in its framework transpilation configuration when required by the framework. Next.js consumers use `transpilePackages`.

The account menu is positioned against the viewport and tracks its trigger
during scrolling and resizing. Consumers may place the component inside a
scrolling drawer without clipping the open menu.

## Ownership boundary

Changes to session semantics, Auth endpoints, account activation, logout behavior, or security rules must be made in Auth first. This package should remain a presentation and browser-integration layer over those authoritative APIs.
