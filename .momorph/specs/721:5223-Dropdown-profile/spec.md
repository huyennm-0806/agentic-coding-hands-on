# Feature Specification: Dropdown Profile Menu

**Frame ID**: `721:5223`
**Frame Name**: `Dropdown-profile`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-16
**Status**: Draft

---

## Overview

The Dropdown Profile Menu is a compact dropdown that appears when an authenticated user clicks their avatar button in the sticky header. It provides two actions: navigating to the user's Profile page and logging out. The dropdown uses the SAA dark theme with gold accents and appears anchored below the avatar button, aligned to the right edge.

This component is part of the Header (AppHeader) and replaces the current generic dropdown implementation with the exact Figma-specified design.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Open Profile Dropdown and Navigate to Profile (Priority: P1)

A logged-in Sunner wants to access their profile page from any location on the site by clicking their avatar in the header.

**Why this priority**: Profile access is the primary user action for this dropdown — it's the most common reason to open the menu.

**Independent Test**: Log in, click the avatar button, verify the dropdown appears with "Profile" and "Logout" items, click "Profile", verify navigation to `/profile`.

**Acceptance Scenarios**:

1. **Given** the user is logged in and on any page, **When** they click the avatar button in the header, **Then** the dropdown menu appears below the avatar button with two items: "Profile" (with user icon) and "Logout" (with chevron-right icon).
2. **Given** the dropdown is open, **When** the user clicks "Profile", **Then** the dropdown closes and the user is navigated to the Profile page.
3. **Given** the dropdown is open, **When** the user hovers over the "Profile" item, **Then** the item shows a highlighted background state.

---

### User Story 2 - Logout from Dropdown (Priority: P1)

A logged-in Sunner wants to sign out of their account.

**Why this priority**: Logout is a critical security/session function that must always be accessible.

**Independent Test**: Log in, open the dropdown, click "Logout", verify the user is signed out and redirected to the login page.

**Acceptance Scenarios**:

1. **Given** the dropdown is open, **When** the user clicks "Logout", **Then** the user's session is terminated, the dropdown closes, and the user is redirected to the login page.
2. **Given** the dropdown is open, **When** the user hovers over the "Logout" item, **Then** the item shows a highlighted background state.

---

### User Story 3 - Close Dropdown Without Action (Priority: P2)

A Sunner opens the dropdown but decides not to take any action.

**Why this priority**: Standard UX expectation — users must be able to dismiss the dropdown without committing to an action.

**Independent Test**: Open the dropdown, click outside it, verify it closes. Open again, press Escape, verify it closes.

**Acceptance Scenarios**:

1. **Given** the dropdown is open, **When** the user clicks anywhere outside the dropdown, **Then** the dropdown closes.
2. **Given** the dropdown is open, **When** the user presses the Escape key, **Then** the dropdown closes.
3. **Given** the dropdown is open, **When** the user clicks the avatar button again, **Then** the dropdown toggles closed.

---

### Edge Cases

- What happens when the user is not logged in? → The avatar button is not rendered; a login link is shown instead. The dropdown never appears.
- What happens if the sign-out API call fails? → Display a toast error and keep the user on the current page. Do not close the dropdown silently.
- What happens on mobile viewports? → The avatar button and dropdown are hidden on mobile (< 768px); user actions are accessible through the mobile hamburger menu instead.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| Dropdown Container | `666:9601` | Dark dropdown panel with gold border, 8px radius | Appears on avatar click; closes on outside click/Escape |
| Profile Item | `I666:9601;563:7844` | Menu item with "Profile" label + user icon, active/glow state | Click → navigate to /profile; Hover → highlight |
| Logout Item | `I666:9601;563:7868` | Menu item with "Logout" label + chevron-right icon | Click → sign out + redirect; Hover → highlight |

### Navigation Flow

- **From**: Avatar button click in Header (any page)
- **To**:
  - Profile page (`/profile`): via "Profile" menu item
  - Login page (`/login`): via "Logout" menu item (after sign-out)
- **Triggers**: Click on avatar button opens dropdown; click on menu items triggers navigation/action

### Visual Requirements

- The dropdown appears anchored below the avatar button, right-aligned
- Animation: fade-in 150ms ease-out on open
- See `design-style.md` for full pixel-level style specifications
- Accessibility: WCAG AA, keyboard navigable, proper ARIA roles

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a dropdown menu with "Profile" and "Logout" items when an authenticated user clicks the avatar button.
- **FR-002**: Clicking "Profile" MUST navigate the user to the `/profile` page and close the dropdown.
- **FR-003**: Clicking "Logout" MUST sign the user out via Supabase Auth, close the dropdown, and redirect to `/login`.
- **FR-004**: The dropdown MUST close when the user clicks outside of it, presses Escape, or clicks the avatar button again.
- **FR-005**: The dropdown MUST NOT appear for unauthenticated users (the avatar button is replaced by a login link).
- **FR-006**: The "Profile" item MUST display with a user icon (right side) and gold glow text effect matching the Figma design.
- **FR-007**: The "Logout" item MUST display with a chevron-right icon (right side) and white text.

### Technical Requirements

- **TR-001**: The dropdown MUST use proper ARIA attributes: `role="menu"` on the container, `role="menuitem"` on each item, `aria-expanded` on the trigger button.
- **TR-002**: The dropdown MUST support keyboard navigation: Tab/Shift+Tab between items, Enter/Space to activate, Escape to close.
- **TR-003**: The dropdown MUST close on outside click using a `mousedown` event listener on the document.
- **TR-004**: All styling MUST match the Figma design specification exactly (see `design-style.md`).

### Key Entities

- **User**: Authenticated user with `id`, `avatarUrl`, `role`, `email`.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| Supabase Auth `signOut()` | POST | Terminate user session | Exists |
| `/profile` | Page | User profile page | Exists/Predicted |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Dropdown visually matches the Figma frame `721:5223` — dark bg (#00070C), gold border (#998C5F), 8px radius, correct item dimensions and spacing.
- **SC-002**: Profile navigation and Logout action work correctly for all authenticated users.
- **SC-003**: Dropdown is accessible via keyboard (Tab, Enter, Escape) and screen readers (proper ARIA roles).
- **SC-004**: Dropdown closes correctly on all dismissal triggers (outside click, Escape, toggle).

---

## Out of Scope

- Admin Dashboard link (not shown in this Figma frame; may be added separately if needed)
- Notification dropdown (separate component)
- Language selector (separate component)
- Mobile viewport avatar menu (handled by MobileNav)

---

## Dependencies

- [x] Figma design available (Frame ID: `721:5223`, File Key: `9ypp4enmFmdK3YAFJLIu6C`)
- [x] Constitution document exists (`.momorph/constitution.md`)
- [x] Header component exists (`src/components/layout/AppHeader.tsx`)
- [x] UserAvatarMenu component exists (`src/components/layout/UserAvatarMenu.tsx`) — needs updating to match design
- [x] Supabase Auth configured

---

## Notes

- The current `UserAvatarMenu.tsx` implementation does NOT match the Figma design:
  - Uses `<ul>/<li>` structure instead of button-style items with icons
  - Wrong background color (`#0B0F12` vs `#00070C`)
  - Wrong border color (`#2E3940` vs `#998C5F`)
  - Uses Vietnamese labels ("Hồ sơ", "Đăng xuất") instead of design labels ("Profile", "Logout")
  - Missing icon placements (user icon for Profile, chevron-right for Logout)
  - Missing gold glow text-shadow effect on Profile item
  - Has Admin Dashboard item which is NOT in this Figma frame
- The dropdown should be refactored to match the Figma design exactly.
- The "Profile" item has a special active/selected state with gold glow `text-shadow: 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287` and semi-transparent gold background `rgba(255,234,158,0.1)`.
