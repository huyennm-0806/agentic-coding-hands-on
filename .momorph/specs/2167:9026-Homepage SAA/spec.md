# Feature Specification: Homepage SAA

**Frame ID**: `2167:9026`
**Frame Name**: `Homepage SAA`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-10
**Status**: Draft

---

## Overview

The Homepage SAA is the landing page for the Sun* Annual Awards (SAA) 2025 platform. It introduces the event theme "ROOT FURTHER", provides a real-time countdown to the event, displays all award categories with navigation to detail pages, and promotes the new Sun* Kudos recognition movement. The page is built around a dark, premium aesthetic with gold (#FFEA9E) as the primary accent color.

The page consists of six major sections in order:
1. **Header** — Sticky top navigation with logo, links, language switcher, notifications, and user menu
2. **Hero / Keyvisual** — Full-width event banner with ROOT FURTHER branding, countdown timer, event info, and CTA buttons
3. **ROOT FURTHER Content** — Extended narrative text block explaining the event's philosophy
4. **Award System Section** — 6 award category cards in a 3×2 grid with navigation to details
5. **Sun* Kudos Section** — Promotional block for the peer recognition program
6. **Footer** — Navigation links and copyright

A floating **Widget Button** provides quick access to write Kudos and view SAA regulations.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Event Overview and Navigate to Award Details (Priority: P1)

A Sunner visits the homepage to learn about SAA 2025, understand the event date and theme, and navigate to explore specific award categories.

**Why this priority**: This is the primary user journey — understanding the event and discovering award categories is the core value of the homepage. All other features support or enhance this journey.

**Independent Test**: Deploy the page with static data. Verify hero content renders, award cards are visible, and clicking "Chi tiết" navigates to the correct Awards Information page section.

**Acceptance Scenarios**:

1. **Given** the user opens the homepage, **When** the page loads, **Then** the ROOT FURTHER logo image, hero background, "Coming soon" text (if before event date), and event info (date/time/venue) are all visible.
2. **Given** the user sees the award section, **When** they click the "Chi tiết" link on any award card (or click the card image/title), **Then** they are navigated to the Awards Information page at the anchor (`#[award-slug]`) corresponding to that award category.
3. **Given** the user sees the award section, **When** they hover over an award card, **Then** the card shows a subtle lift effect with enhanced gold glow border.
4. **Given** the user is on the page, **When** they click "ABOUT AWARDS" CTA button, **Then** they are navigated to the Awards Information page.
5. **Given** the user is on the page, **When** they click "ABOUT KUDOS" CTA button, **Then** they are navigated to the Sun* Kudos page.

---

### User Story 2 - Real-Time Countdown to Event (Priority: P1)

A Sunner wants to know how much time remains before the SAA 2025 event starts.

**Why this priority**: The countdown timer is a key engagement element on the homepage that creates anticipation. It directly reflects a live data requirement (real-time countdown) critical for the event marketing experience.

**Independent Test**: Set the event target datetime to 5 minutes in the future. Verify the countdown updates in real-time and hides "Coming soon" when the time is reached.

**Acceptance Scenarios**:

1. **Given** the event has not yet started, **When** the page loads, **Then** the countdown displays DAYS, HOURS, MINUTES remaining with zero-padded 2-digit numbers using the "Digital Numbers" font inside gold-bordered tiles.
2. **Given** the countdown is running, **When** time passes, **Then** the display updates automatically (at minimum every minute) without requiring a page refresh.
3. **Given** the countdown reaches zero (event has started), **When** that moment occurs, **Then** the "Coming soon" subtitle label is hidden and the countdown tiles display "00" and remain static.
4. **Given** the event target datetime is configured via environment variable in ISO-8601 format, **When** the environment variable is updated, **Then** the countdown recalculates from the new target without code changes.

---

### User Story 3 - Sticky Header Navigation (Priority: P1)

A Sunner scrolling through the long homepage wants to navigate to other sections or pages at any point without scrolling back to the top.

**Why this priority**: The page is ~4480px tall. Persistent navigation is essential for usability across all sections.

**Independent Test**: Load the homepage and scroll down. Verify the header remains visible, the active link is highlighted, and clicking links navigate correctly.

**Acceptance Scenarios**:

1. **Given** the user is on the homepage (About SAA 2025 tab), **When** the header renders, **Then** the "About SAA 2025" nav link is in the selected state (gold text + underline), other links are in normal state (white).
2. **Given** the user scrolls down the page, **When** they scroll past the hero section, **Then** the header remains sticky at the top of the viewport.
3. **Given** the user hovers over a non-active nav link, **When** they move their cursor over it, **Then** the link shows the hover state (semi-transparent gold background).
4. **Given** the user clicks "Awards Information", **When** the click occurs, **Then** they are navigated to the Awards Information page.
5. **Given** the user clicks "Sun* Kudos", **When** the click occurs, **Then** they are navigated to the Sun* Kudos page.
6. **Given** the user clicks the logo, **When** the click occurs, **Then** the page scrolls to the top.
7. **Given** the user is already on "About SAA 2025" (selected), **When** they click the selected link again, **Then** the page scrolls to the top.
8. **Given** the user is on a mobile viewport (< 768px), **When** the page loads, **Then** the header navigation links are hidden and a hamburger menu icon is visible.
9. **Given** the user is on a mobile viewport, **When** they click the hamburger menu icon, **Then** a full-screen navigation overlay opens displaying all nav links (About SAA 2025, Awards Information, Sun* Kudos).
10. **Given** the mobile navigation overlay is open, **When** the user clicks any nav link, **Then** the overlay closes and the user is navigated to the selected destination.

---

### User Story 4 - Sun* Kudos Section Discovery (Priority: P2)

A Sunner wants to learn about the new Sun* Kudos peer recognition feature and navigate to its details.

**Why this priority**: Sun* Kudos is a new feature for SAA 2025. The homepage serves as the primary discovery point. It has lower priority than the core award navigation but is still important for feature adoption.

**Independent Test**: Render only the Kudos section with static content. Verify all text, image, and button render correctly and clicking "Chi tiết" navigates to the Kudos page.

**Acceptance Scenarios**:

1. **Given** the user scrolls to the Kudos section, **When** it renders, **Then** they see: "Phong trào ghi nhận" caption, "Sun* Kudos" title (gold), description text, background image, the KUDOS logo wordmark, and the "Chi tiết" button.
2. **Given** the user sees the "Chi tiết" button in the Kudos section, **When** they click it, **Then** they are navigated to the Sun* Kudos detail page.

---

### User Story 5 - Language Switching (Priority: P2)

A Sunner wants to view the page in their preferred language (Vietnamese or English).

**Why this priority**: The header shows "VN" as the current language selector with EN/VN options. Multi-language support is a noted requirement but does not block the core content experience.

**Independent Test**: Click the VN/EN toggle in the header. Verify the interface text changes to the selected language.

**Acceptance Scenarios**:

1. **Given** the page loads, **When** the user sees the header, **Then** the language selector shows the current language (e.g., "VN" with Vietnam flag).
2. **Given** the user clicks the language selector, **When** the dropdown opens, **Then** they see options for VN and EN.
3. **Given** the user selects EN, **When** the selection is made, **Then** the page content switches to English and the selector updates to show "EN".

---

### User Story 6 - Notifications (Priority: P2)

A logged-in Sunner wants to check their notifications from any page section.

**Why this priority**: Notification access is important for engagement but is a header utility feature, not the primary homepage purpose.

**Independent Test**: Log in as a user with unread notifications. Verify the badge appears on the bell icon and clicking opens the notification panel.

**Acceptance Scenarios**:

1. **Given** the user has unread notifications, **When** they view the header, **Then** a red badge/dot is visible on the notification bell icon.
2. **Given** the user has no unread notifications, **When** they view the header, **Then** no badge is visible on the notification bell.
3. **Given** the user clicks the notification bell, **When** the click occurs, **Then** the notification panel opens showing their notifications.

---

### User Story 7 - User Account Menu (Priority: P2)

A logged-in Sunner wants to access their profile or sign out from the header avatar dropdown.

**Why this priority**: Account management is a supporting utility. Authentication state is required before this feature is testable.

**Independent Test**: Log in as a regular user. Click the avatar button. Verify the dropdown shows "Profile" (with user icon, gold glow text, highlighted bg) and "Logout" (with chevron-right icon, white text). Click each item and verify correct behavior.

**Acceptance Scenarios**:

1. **Given** the user is logged in, **When** they click the user avatar button (top right), **Then** a dropdown menu opens with dark background (#00070C), gold border (#998C5F), 8px radius, containing two items: "Profile" (with user icon) and "Logout" (with chevron-right icon).
2. **Given** the dropdown is open, **When** the user clicks "Profile", **Then** the dropdown closes and the user is navigated to the Profile page.
3. **Given** the dropdown is open, **When** the user clicks "Logout", **Then** the user is signed out and redirected to the login page.
4. **Given** the dropdown is open, **When** the user clicks outside it or presses Escape, **Then** the dropdown closes.
5. **Given** the dropdown is open, **When** the user hovers over the "Profile" item, **Then** the item background changes to rgba(255,234,158,0.2).
6. **Given** the dropdown is open, **When** the user hovers over the "Logout" item, **Then** the item background changes to rgba(255,234,158,0.1).

> **Design reference**: See `.momorph/specs/721:5223-Dropdown-profile/` for full design-style and spec details.

---

### User Story 8 - Floating Widget Button Quick Access (Priority: P3)

A Sunner wants quick access to write a Kudos or view SAA regulations without navigating through the menu.

**Why this priority**: This is an enhancement widget for power users. It provides convenience but is not essential for the core experience.

**Independent Test**: Render the homepage and verify the floating widget button is visible in the lower-right area. Click it and verify the action menu opens.

**Acceptance Scenarios**:

1. **Given** the user is on the homepage, **When** they see the lower-right area of the screen, **Then** a gold pill-shaped floating button (106×64px) is visible with a pen icon and SAA logo icon.
2. **Given** the user clicks the widget button, **When** the click occurs, **Then** a menu of quick-action options appears (write Kudos / view SAA regulations).

---

### Edge Cases

- What happens when the countdown target datetime environment variable is missing or invalid? → Display a fallback state (zeros or hide countdown section) without crashing.
- What happens if award card image assets fail to load? → Display a placeholder/fallback image with appropriate alt text.
- What happens when the user's network is slow and images load progressively? → Show skeleton/loading states for images; text content displays immediately.
- What happens when the award category data API returns an empty list? → Display a "no categories available" placeholder in the Awards section; do not render broken card grids.
- What happens when a user navigates to the page while logged out? → The header renders without the user avatar dropdown and notification bell; the page content remains fully accessible (unauthenticated state).
- How does the page handle very long award descriptions? → Description text must truncate after 2 lines with an ellipsis (`...`).
- What happens to the countdown when the user's device clock is wrong? → The server-side target datetime should be the source of truth; client-side rendering should sync from the API.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| Header | `2167:9091` | Sticky navigation bar with logo, links, language, notifications, user menu | Click logo → scroll top; Click nav links → navigate; Hover links → highlight |
| Logo (Header) | `I2167:9091;178:1033` | SAA brand logo 52×48px | Click → homepage top |
| Nav Link (Selected) | `I2167:9091;186:1579` | "About SAA 2025" — gold text + underline | If selected → scroll to top |
| Nav Link (Hover) | `I2167:9091;186:1587` | "Awards Information" — hover state | Click → Awards Information page |
| Nav Link (Normal) | `I2167:9091;186:1593` | "Sun* Kudos" — normal white text | Click → Sun* Kudos page; Hover → highlight |
| Language Selector | `I2167:9091;186:1696` | VN/EN toggle with flag icon | Click → open language dropdown |
| Notification Button | `I2167:9091;186:2101` | Bell icon with red badge when unread | Click → open notification panel |
| User Avatar Button | `I2167:9091;186:1597` | User icon with gold border | Click → open Dropdown-profile (see `721:5223-Dropdown-profile/`) with "Profile" + "Logout" items |
| Hero Keyvisual | `2167:9027` | Full-width background image with organic root/line art | Static display |
| Gradient Overlay | `2167:9029` | CSS gradient overlay on hero for text readability | Static display |
| ROOT FURTHER Logo | `2788:12911` | Event title logo image (451×200px) | Static display |
| Coming soon Label | `2167:9036` | "Coming soon" text, hidden when event starts | Conditional display; auto-hide |
| Countdown Timer | `2167:9037` | 3 units: Days / Hours / Minutes with Digital Numbers font | Real-time auto-update per minute |
| Event Info Block | `2167:9053` | Date + Venue + Livestream note | Static display |
| CTA About Awards | `2167:9063` | Gold filled button "ABOUT AWARDS ↗" | Click → Awards Information page |
| CTA About Kudos | `2167:9064` | Outlined button "ABOUT KUDOS ↗" | Click → Sun* Kudos page |
| Root Further Content | `5001:14827` | Multi-paragraph event narrative text block | Static display; scroll |
| Awards Section Header | `2167:9069` | Caption ("Sun* annual awards 2025") + divider + gold heading "Hệ thống giải thưởng" + subtitle ("Các hạng mục sẽ được trao giải theo TOP những người xuất sắc nhất.") | Static display |
| Award Card (×6) | `2167:9075`–`2167:9081` | Gold-bordered 336×336 image + title (gold) + desc + "Chi tiết" link | Click image/title/link → Awards Info page #anchor |
| Sun* Kudos Card | `3390:10349` | Dark card (1120×500px) with content + KUDOS logo + "Chi tiết" button | Click "Chi tiết" → Kudos page |
| Floating Widget Button | `5022:15169` | Gold pill button fixed bottom-right with pen + SAA icons | Click → quick-action menu |
| Footer Logo | `I5001:14800;342:1408` | SAA logo 69×64px | Click → scroll to homepage top |
| Footer Nav "Tiêu chuẩn chung" | `I5001:14800;1161:9487` | Fourth footer nav link for general criteria/regulations page | Click → navigate to general criteria page |
| Footer | `5001:14800` | Logo + 4 nav links ("About SAA 2025", "Awards Information", "Sun* Kudos", "Tiêu chuẩn chung") + copyright | Click links → navigate; Click logo → homepage top |

### Navigation Flow

- **From**: External / direct URL `/`
- **To**:
  - Awards Information page: via "ABOUT AWARDS" CTA, "Chi tiết" on any award card, nav link "Awards Information", footer nav link "Awards Information"
  - Sun* Kudos page: via "ABOUT KUDOS" CTA, "Chi tiết" in Kudos section, nav link "Sun* Kudos", footer nav link "Sun* Kudos"
  - Awards Information with anchor: Award card clicks navigate to `/awards-information#[award-slug]`
  - Top of page: clicking header logo, footer logo, or the selected nav link "About SAA 2025"
  - General criteria / regulations page (separate page, route TBD): footer nav link "Tiêu chuẩn chung" (Node ID: `I5001:14800;1161:9487`)
  - Profile/Admin: user avatar dropdown
  - Notification panel: bell icon
  - Quick actions (Kudos write / SAA regulations): widget button
- **Triggers**:
  - Click interactions on all buttons and links
  - Scroll (header stays sticky)
  - Time-based (countdown auto-updates, "Coming soon" hides at event time)

### Visual Requirements

- Responsive breakpoints: Mobile (< 768px), Tablet (768–1023px), Desktop (≥ 1024px)
- Award card grid: Desktop = 3 columns, Tablet & Mobile = 2 columns
- Animations: hover transitions 150–200ms ease-in-out on cards, buttons, nav links
- Accessibility: WCAG AA minimum (4.5:1 contrast ratio for text)
- See `design-style.md` for full pixel-level style specifications

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a real-time countdown timer (Days, Hours, Minutes) calculated from a configurable ISO-8601 event target datetime (via environment variable).
- **FR-002**: System MUST automatically hide the "Coming soon" label when the countdown reaches zero (event has started) and freeze the timer at "00".
- **FR-003**: Users MUST be able to navigate to the Awards Information page section for a specific award by clicking the award card image, title, or "Chi tiết" link (URL format: `/awards-information#[award-slug]`).
- **FR-004**: Users MUST be able to navigate to the Sun* Kudos page by clicking the "ABOUT KUDOS" CTA or the "Chi tiết" button in the Kudos section.
- **FR-005**: System MUST display a sticky header that persists throughout the full scroll of the page.
- **FR-006**: The header MUST reflect the currently active page by highlighting the corresponding nav link (gold text + underline for "About SAA 2025" on homepage).
- **FR-007**: System MUST display all 6 award categories (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP) in a 3-column grid (2 rows of 3 cards) on desktop, and a 2-column grid on mobile/tablet.
- **FR-008**: Award card description text MUST be truncated to a maximum of 2 lines with ellipsis.
- **FR-009**: The floating widget button MUST be visible and accessible from all scroll positions on the page.
- **FR-010**: Users MUST be able to switch between Vietnamese (VN) and English (EN) languages from the header language selector.
- **FR-011**: Authenticated users MUST be able to access "Profile" and "Logout" from the user avatar dropdown, matching the Figma design (`721:5223`): dark bg (#00070C), gold border (#998C5F), 8px radius, with Profile item showing user icon + gold glow text and Logout item showing chevron-right icon + white text.
- **FR-012**: ~~Admin users MUST additionally see an "Admin Dashboard" option~~ — **Removed**: The Figma design frame `721:5223` only shows "Profile" and "Logout". Admin Dashboard link is not part of this dropdown design.
- **FR-013**: The footer MUST include a "Tiêu chuẩn chung" (General Criteria) navigation link that navigates to a **separate page** (route TBD — to be defined by the back-end team; NOT a scroll anchor on the current page).
- **FR-014**: On mobile viewports (< 768px), the header navigation links MUST collapse into a hamburger menu; clicking it opens a mobile navigation overlay containing all nav links. **Note: No Figma design frame exists for this state — design is TBD. Implement based on standard mobile navigation overlay pattern.**

### Technical Requirements

- **TR-001**: The countdown timer MUST update on the client-side without full page reload; update interval: every 60 seconds. Note: the design shows Days/Hours/Minutes only (no seconds display); per Out of Scope, countdown-to-seconds is explicitly excluded.
- **TR-002**: The event target datetime MUST be sourced from a server-side environment variable (ISO-8601 format) to prevent client-side clock manipulation. The Cloudflare binding name is `SAA_EVENT_TARGET_DATETIME` and MUST be declared in `wrangler.jsonc`. Per project constitution, this binding MUST be accessed via `getCloudflareContext()` from `@opennextjs/cloudflare` — never via `process.env`.
- **TR-003**: Page MUST achieve Core Web Vitals: LCP < 2.5s, CLS < 0.1, FID < 100ms on desktop.
- **TR-004**: All images (hero background, award card images, logos) MUST have appropriate `alt` text for accessibility.
- **TR-005**: The page MUST be implemented using Next.js 15 (App Router), React 19, Tailwind CSS v4, and TypeScript strict mode per project constitution.
- **TR-006**: All icon instances MUST use the shared Icon Component (not raw SVG files or `<img>` tags).
- **TR-007**: Color values MUST reference CSS variables defined in `design-style.md` to support theming.
- **TR-008**: The page MUST render server-side (SSR or SSG) for SEO and initial load performance.
- **TR-009**: The page MUST export a Next.js `metadata` object (or `generateMetadata` function) with at minimum: `title`, `description`, and Open Graph tags (`og:title`, `og:description`, `og:image`) per project constitution.

### Key Entities *(if feature involves data)*

- **AwardCategory**: Represents a single award category. Key attributes: id, slug, name (vi/en), description (vi/en), imageUrl, order.
- **EventConfig**: System configuration for the event. Key attributes: targetDatetime (ISO-8601), eventDate (display string), eventTime (display string), eventVenue (vi/en), livestreamNote (vi/en).
- **KudosPromo**: Content for the Sun* Kudos promotional block. Key attributes: caption, title, description, backgroundImageUrl, ctaLink.
- **RootFurtherContent**: Editorial text content for the Root Further narrative section. Key attributes: paragraphs[], quote.
- **User**: Authenticated user. Key attributes: id, name, avatarUrl, role (admin | regular), unreadNotificationCount.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/awards/categories` | GET | Fetch list of all 6 award categories with name, description, image, slug | Predicted/New |
| `/api/event/config` | GET | Fetch event configuration: target datetime, venue, date/time display strings | Predicted/New |
| `/api/kudos/promo` | GET | Fetch Sun* Kudos promotional section content | Predicted/New |
| `/api/content/homepage` | GET | Fetch Root Further narrative text content (multi-paragraph) | Predicted/New |
| `/api/notifications` | GET | Fetch unread notification count for current user | Predicted/Exists |
| `/api/auth/session` | GET | Get current user session (role, profile) | Predicted/Exists |

---

## State Management

| State | Type | Scope | Description |
|-------|------|-------|-------------|
| `countdown` | `{ days: number, hours: number, minutes: number }` | Component | Computed from event target datetime; updated by interval timer |
| `isEventStarted` | `boolean` | Component | True when countdown reaches zero; triggers hiding "Coming soon" |
| `activeNavLink` | `string` | Global/Context | Currently active nav link identifier |
| `currentLanguage` | `'vi' | 'en'` | Global/Context | Current UI language; persisted in cookie/localStorage |
| `userSession` | `User | null` | Global/Context | Authenticated user data from server session |
| `unreadNotificationCount` | `number` | Global/Context | Count of unread notifications for bell badge |
| `isNotificationPanelOpen` | `boolean` | Component | Whether notification panel is open |
| `isUserMenuOpen` | `boolean` | Component | Whether user account dropdown is open |
| `isWidgetMenuOpen` | `boolean` | Component | Whether widget quick-action menu is open |

---

## Accessibility Requirements

- All interactive elements (buttons, links) MUST have a minimum touch target of 44×44px
- Navigation links MUST be wrapped in a `<nav>` element with `aria-label`
- The countdown timer MUST use `aria-live="polite"` to announce updates to screen readers
- Award card "Chi tiết" buttons MUST have descriptive `aria-label` (e.g., "Xem chi tiết giải Top Talent")
- All images MUST have descriptive `alt` text (or `alt=""` for decorative images)
- Color contrast ratio for all text MUST meet WCAG AA (4.5:1 for normal text, 3:1 for large text)
- The floating widget button MUST have `aria-label` describing its function
- Focus states MUST be visible for keyboard navigation (2px solid #FFEA9E outline)
- The page MUST be navigable using keyboard only
- Language switcher MUST announce the new language to screen readers via `aria-live`

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The countdown timer updates accurately within ±1 minute of real-time.
- **SC-002**: Clicking any award card or "Chi tiết" link navigates the user to the correct section on the Awards Information page (verified by URL hash matching award slug).
- **SC-003**: The "Coming soon" label is hidden within 60 seconds of the event start time being reached.
- **SC-004**: Page achieves LCP < 2.5s on a standard 4G connection (measured by Lighthouse).
- **SC-005**: All text elements achieve WCAG AA contrast ratio (4.5:1 minimum) against their backgrounds.
- **SC-006**: The page renders correctly on Chrome, Firefox, Safari (latest 2 versions) and is responsive on mobile (375px), tablet (768px), and desktop (1440px) viewports.
- **SC-007**: All 6 award categories are displayed with correct names, descriptions, and images loaded from the API.
- **SC-008**: On mobile viewport (375px), the header hamburger menu opens and closes correctly, and all nav links are accessible and functional.
- **SC-009**: The page exports valid SEO metadata (title, description, og:title, og:description, og:image) verifiable via page source inspection.

---

## Out of Scope

- Award voting/nomination functionality (links only navigate to information pages)
- Actual countdown to seconds (design shows Days/Hours/Minutes only)
- Push notification delivery mechanism (only notification badge/panel display is in scope)
- Admin dashboard content (only the navigation link is in scope for this screen)
- User profile editing
- Sun* Kudos writing form (widget button opens the menu; the Kudos write form itself is a separate feature)
- Search functionality
- Personalized homepage content based on user role

---

## Dependencies

- [x] Figma design available (Frame ID: `2167:9026`, File Key: `9ypp4enmFmdK3YAFJLIu6C`)
- [x] Constitution document exists (`.momorph/guidelines/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`)
- [ ] Database design completed (`.momorph/database.sql`)
- [ ] Screen flow documented (`.momorph/SCREENFLOW.md`)
- [x] Design style document created (`.momorph/specs/2167:9026-Homepage SAA/design-style.md`)
- [ ] Font files or Google Fonts configuration for: Montserrat, Montserrat Alternates, Digital Numbers, SVN-Gotham
- [ ] Media assets: Hero background image, ROOT FURTHER logo, 6 award category images, Sun* Kudos background image, brand logo

---

## Notes

- The frame design was captured at 1512px wide (desktop breakpoint). The inner content area is 1224px (1512 - 2×144px padding).
- "ROOT FURTHER" is the event theme for SAA 2025 — it appears as both an image asset (logo) and in the narrative text section.
- The event information shown in the design (date: 26/12/2025, time: 18h30) may differ from final production values — these should be sourced from the `EventConfig` API. The Figma frame image renders the venue as "Âu Cơ Art Center" while a Figma node description references "Nhà hát nghệ thuật quân đội"; this discrepancy confirms the final value must come from the API, never hardcoded.
- "Comming soon" is the node name in Figma (typo preserved); the displayed text should be "Coming soon" (corrected).
- The Kudos section description references "tháng 11/2025" as the launch date — verify current date context for display logic.
- The design shows "Tường thuật trực tiếp tại Group Facebook Sun* Family" as the livestream note (different from design description which says "qua sóng Livestream") — use the API content field.
- Award card image containers use `mix-blend-mode: screen` for the golden glow effect to work correctly against the dark background.
- The floating widget button appears at `top: 830px, right: 19px` in the design but should likely be `position: fixed` in implementation for persistent visibility.