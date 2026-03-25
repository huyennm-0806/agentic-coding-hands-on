# Feature Specification: Hệ thống giải thưởng SAA 2025

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-12
**Status**: Draft

---

## Overview

The Awards Information page (`/awards-information`) is a standalone page that provides a comprehensive catalogue of all 6 award categories in the Sun* Annual Awards (SAA) 2025 programme. It shares the same dark, premium aesthetic (dark navy background, gold accents) as the Homepage.

The page consists of five major sections:
1. **Header** — Sticky top navigation bar (shared with Homepage; same component, "Awards Information" tab is active)
2. **Keyvisual / Hero Banner** — Full-width artwork banner with "ROOT FURTHER" and "Sun* Annual Award 2025" branding
3. **Awards Section** — Page title + two-column layout: left sticky navigation panel (216px) and right scrollable award detail cards (856px, 6 categories)
4. **Sun* Kudos Section** — Promotional block for the peer recognition programme (shared with Homepage)
5. **Footer** — Navigation links and copyright (shared with Homepage, "Awards Information" link in active state)

**Page route:** `/awards-information` → `src/app/awards-information/page.tsx`
**Feature directory:** `src/features/awards-information/`

### Award Categories (6 total)

| # | Slug | Name | Count | Type | Value |
|---|------|------|-------|------|-------|
| 1 | `top-talent` | Top Talent | 10 | Đơn vị | 7.000.000 VNĐ / giải |
| 2 | `top-project` | Top Project | 02 | Tập thể | 15.000.000 VNĐ / giải |
| 3 | `top-project-leader` | Top Project Leader | 03 | Cá nhân | 7.000.000 VNĐ / giải |
| 4 | `best-manager` | Best Manager | 01 | Cá nhân | 10.000.000 VNĐ |
| 5 | `signature-2025-creator` | Signature 2025 - Creator | 01 | Cá nhân / Tập thể | 5.000.000 VNĐ (cá nhân) / 8.000.000 VNĐ (tập thể) |
| 6 | `mvp` | MVP (Most Valuable Person) | 01 | Cá nhân | 15.000.000 VNĐ |

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Browse All Award Categories (Priority: P1)

A Sunner wants to view the full list of award categories, understand what each award recognises, and learn the prize count and value.

**Why this priority**: This is the core purpose of the page — the complete award catalogue is the primary reason users navigate here.

**Independent Test**: Render the page with static award data. Verify all 6 award cards display with their correct name, description, count, and value fields.

**Acceptance Scenarios**:

1. **Given** the user opens `/awards-information`, **When** the page loads, **Then** all 6 award category detail blocks are visible in order: Top Talent → Top Project → Top Project Leader → Best Manager → Signature 2025 - Creator → MVP.
2. **Given** any award detail block is visible, **When** the user reads it, **Then** they can see: award image, title, description text, "Số lượng giải thưởng" with count and unit label, and "Giá trị giải thưởng" with prize amount.
3. **Given** the user arrives via an anchor link (e.g. `/awards-information#top-talent`), **When** the page loads, **Then** the browser scrolls to the corresponding award detail block.
4. **Given** award data is loading, **When** the fetch is in progress, **Then** a loading skeleton or spinner is displayed in the awards section.
5. **Given** award data fetch fails, **When** an error occurs, **Then** an appropriate error message is shown and the page does not crash.

---

### User Story 2 — Navigate via Left Menu (Priority: P1)

A Sunner wants to jump directly to a specific award category without manual scrolling.

**Why this priority**: There are 6 award sections and the page is long (~6410px). The left navigation panel is the key interaction pattern for this page.

**Independent Test**: Click each of the 6 menu items. Verify the page scrolls to the correct award detail block and the active state highlights the clicked item.

**Acceptance Scenarios**:

1. **Given** the user is on the page, **When** they click a menu item (e.g. "MVP"), **Then** the page scrolls smoothly to the "MVP" award detail block.
2. **Given** the user clicks a menu item, **When** the scroll completes, **Then** the clicked item in the left nav shows the active state (gold colour + underline indicator).
3. **Given** the user scrolls through award sections manually, **When** a section enters the viewport, **Then** the corresponding left nav item automatically highlights (scroll-spy behaviour).
4. **Given** the user hovers over a non-active nav item, **When** hovering, **Then** the item shows the hover highlight state (gold text + gold transparent background).
5. **Given** the left nav is visible on desktop, **When** the user scrolls past the section title, **Then** the left nav remains sticky within the content area.
6. **Given** the user is navigating with keyboard only, **When** they Tab to a nav item and press Enter, **Then** the page scrolls to the corresponding award detail block.

---

### User Story 3 — Sticky Header Navigation (Priority: P1)

A Sunner scrolling through the long page wants to navigate to other pages at any point.

**Why this priority**: The page is ~6410px tall. Persistent navigation is essential for usability throughout the full scroll.

**Independent Test**: Load the page, scroll down past the keyvisual. Verify the header remains visible and the "Awards Information" nav link is highlighted as active.

**Acceptance Scenarios**:

1. **Given** the user is on the Awards Information page, **When** the header renders, **Then** the "Awards Information" nav link is in the selected/active state (gold text + underline), matching the current page.
2. **Given** the user scrolls down the page, **When** scrolling, **Then** the header remains sticky at the top of the viewport.
3. **Given** the user clicks "About SAA 2025" nav link, **When** clicked, **Then** they navigate to the Homepage.
4. **Given** the user clicks "Sun* Kudos" nav link, **When** clicked, **Then** they navigate to the Sun* Kudos page.

---

### User Story 4 — Sun* Kudos Discovery (Priority: P2)

A Sunner wants to discover or revisit the Sun* Kudos recognition programme.

**Why this priority**: The Kudos section exposes a related feature. Its presence here reinforces the SAA 2025 ecosystem but is secondary to the award catalogue itself.

**Independent Test**: Render the Kudos section with static content. Verify all content displays and the "Chi tiết" button navigates to the Kudos page.

**Acceptance Scenarios**:

1. **Given** the user scrolls to the Kudos section, **When** it renders, **Then** they see: "Phong trào ghi nhận" label, "Sun* Kudos" title (gold), description text, KUDOS logo wordmark, and the "Chi tiết" button.
2. **Given** the user clicks "Chi tiết" in the Kudos section, **When** clicked, **Then** they navigate to the Sun* Kudos detail page.

---

### Edge Cases

- What happens when an anchor link points to a non-existent award slug? → Scroll to top of page; no error thrown.
- What happens if award data API returns an empty list? → Show a "no awards available" placeholder message; do not render broken layout.
- What happens if an award image fails to load? → Display the `AwardCardImage` fallback: badge-bg frame with award name as centred text — same as Homepage cards.
- What happens on mobile viewport where left nav and detail content cannot fit side by side? → Left nav collapses to a horizontal scrollable tab bar above the content area. (No dedicated Figma mobile frame exists — implement using standard SAA design system patterns and validate visually.)
- What happens if JavaScript is disabled? → Page renders with SSR — anchor links work natively; scroll-spy (IntersectionObserver) degrades gracefully (no active highlight, but links still work).
- What happens to the "Signature 2025 - Creator" dual prize values when only one value is available in the data? → Display only the available value without showing an empty second value line.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| Header | `313:8440` | Sticky nav bar — shared component, "Awards Information" link is active state | Same as Homepage; active link = gold + underline |
| Keyvisual Banner | `313:8437` | Full-width hero banner (~627px) with keyvisual artwork (cover crop), "ROOT FURTHER" wordmark, "Sun* Annual Award 2025" subtitle | Static display |
| Cover Gradient Overlay | `313:8439` | `linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0.00) 52.79%)` | Static display |
| Section Title Header | `313:8453` | Two-line title: "Sun* annual awards 2025" (24px white) + divider + "Hệ thống giải thưởng SAA 2025" (57px gold) | Static display |
| Awards Content Section | `313:8458` | Two-column flex-row: left sticky nav (216px) + right award blocks (856px) | Scroll-spy + anchor navigation |
| Left Navigation Menu | `313:8459` | Sticky vertical list of 6 award names with icon prefix and active indicator | Click → smooth scroll; Hover → highlight; Scroll-spy → auto-highlight |
| Nav Item — Top Talent | `313:8460` | Left nav item with icon | Active: gold text + underline; Default: white |
| Nav Item — Top Project | `313:8461` | Left nav item | Same states |
| Nav Item — Top Project Leader | `313:8462` | Left nav item | Same states |
| Nav Item — Best Manager | `313:8463` | Left nav item | Same states |
| Nav Item — Signature 2025 | `313:8464` | Left nav item | Same states |
| Nav Item — MVP | `313:8465` | Left nav item | Same states |
| Award Detail Block — Top Talent | `313:8467` | Horizontal card: 336×336 image (left, flex-shrink:0) + 480px content area (right) | Static display; anchor target `id="top-talent"` |
| Award Detail Block — Top Project | `313:8468` | Same layout structure | Anchor target `id="top-project"` |
| Award Detail Block — Top Project Leader | `313:8469` | Same layout structure | Anchor target `id="top-project-leader"` |
| Award Detail Block — Best Manager | `313:8470` | Same layout structure | Anchor target `id="best-manager"` |
| Award Detail Block — Signature 2025 Creator | `313:8471` | Same layout; dual prize values (individual + team) | Anchor target `id="signature-2025-creator"` |
| Award Detail Block — MVP | `313:8510` | Same layout structure | Anchor target `id="mvp"` |
| Sun* Kudos Section | `335:12023` | Shared promo section — identical to Homepage | Click "Chi tiết" → Kudos page |
| Footer | `354:4323` | Shared footer; "Awards Information" link in active/gold state | Click links → navigate |

### Navigation Flow

- **Entry points**:
  - Homepage "ABOUT AWARDS" CTA button
  - Homepage award card "Chi tiết" link (with `#slug` anchor)
  - Any page header "Awards Information" nav link
  - Direct URL `/awards-information` or `/awards-information#[slug]`

- **On this page**:
  - Left nav items → `<a href="#slug">` with smooth scroll
  - Scroll-spy (IntersectionObserver) → auto-highlights active nav item

- **Exit points**:
  - Homepage: header logo or "About SAA 2025" nav link
  - Sun* Kudos page: header nav, Kudos section "Chi tiết", footer link
  - General criteria page (TBD): footer "Tiêu chuẩn chung" link

### Visual Requirements

- Responsive breakpoints: Mobile (< 768px), Tablet (768–1023px), Desktop (≥ 1024px)
- Desktop: two-column layout (left sticky nav 216px + 80px gap + right award content 856px)
- Tablet: left nav collapses to horizontal scrollable tab bar above content
- Mobile: horizontal tab bar wraps; award detail blocks stack vertically (image 100% width on top, content below)
- Hover transitions on nav items: 150–200ms ease-in-out
- Smooth scroll on nav click: `scroll-behavior: smooth`
- Accessibility: WCAG AA (4.5:1 contrast) — see Accessibility Requirements below
- See `design-style.md` for full pixel-level visual specifications

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a hero keyvisual banner at the top of the page with the campaign artwork image (cropped), "ROOT FURTHER" wordmark, and "Sun* Annual Award 2025" subtitle.
- **FR-002**: System MUST display the section title "Hệ thống giải thưởng SAA 2025" (57px gold) with "Sun* annual awards 2025" caption and a divider above it.
- **FR-003**: System MUST display all 6 award category detail blocks in order, each containing: award image (336×336 composite), title (gold), description (justified), "Số lượng giải thưởng" (count + unit), and "Giá trị giải thưởng" (amount in gold).
- **FR-004**: System MUST provide a left navigation panel listing all 6 award category names, with active state indicator (gold text + underline) for the currently visible section.
- **FR-005**: Clicking a left nav item MUST smoothly scroll the page to the corresponding award detail block.
- **FR-006**: As the user scrolls, the left nav MUST automatically highlight the item corresponding to the award detail block currently in view (scroll-spy via `IntersectionObserver`).
- **FR-007**: Each award detail block MUST be reachable via a URL anchor matching its slug (e.g. `/awards-information#top-talent`).
- **FR-008**: The left navigation panel MUST remain sticky within the content area as the user scrolls.
- **FR-009**: System MUST display the Sun* Kudos promotional section below the awards content.
- **FR-010**: System MUST display the shared sticky header with "Awards Information" in the active/selected state.
- **FR-011**: System MUST display the shared footer with "Awards Information" link in active/gold state.
- **FR-012**: System MUST show a loading state (skeleton or spinner) while award data is being fetched.
- **FR-013**: System MUST show a user-friendly error message if the award data fetch fails, without crashing the page.
- **FR-014**: The "Signature 2025 - Creator" award block MUST support displaying two prize values: one for individual recipients and one for team recipients.

### Technical Requirements

- **TR-001**: The page MUST be implemented using Next.js 15 (App Router), React 19, Tailwind CSS v4, TypeScript strict mode per project constitution.
- **TR-002**: Anchor-based navigation MUST work with Next.js App Router — use `id` attributes on award section `<section>` elements matching each award's slug (e.g. `id="top-talent"`).
- **TR-003**: Left nav scroll-spy MUST use `IntersectionObserver` API (requires `'use client'` directive) — do not use `window.scroll` event listeners.
- **TR-004**: All images MUST use `next/image` with `alt`, `width`, and `height` per constitution. Award images use the same two-layer composite as Homepage (`AwardCardImage` component).
- **TR-005**: Award data MUST be sourced from the same service as the Homepage (`fetchAwardCategories()` in `src/features/homepage/services/award-service.ts`). **The existing `AwardCategory` type must be extended** to add: `count`, `countUnit`, `prizeValue`, and optionally `prizeValueTeam` — see Key Entities.
- **TR-006**: The page MUST export a Next.js `metadata` object: `title: "Hệ thống giải thưởng | SAA 2025"`, `description`, and Open Graph tags.
- **TR-007**: All shared sections (Header, KudosSection, HomepageFooter) MUST reuse the same components as the Homepage — no duplication.
- **TR-008**: The left nav scroll links MUST use `<a href="#slug">` anchor tags (SSR-compatible, works without JS).
- **TR-009**: The left nav scroll-spy component (`AwardsNavMenu`) MUST be a Client Component (`'use client'`). The rest of the page (keyvisual, award blocks, kudos) MUST remain Server Components.
- **TR-010**: The `AwardCardImage` component MUST be moved to `src/components/ui/AwardCardImage.tsx` (shared UI component). Update the Homepage import accordingly. This avoids a cross-feature import from `awards-information` into `features/homepage`.

### Key Entities *(data)*

**`AwardCategory`** — Extends the existing type in `src/features/homepage/types.ts`:
```ts
export type AwardCategory = {
  id: string;
  slug: string;           // Used as URL anchor id (e.g. "top-talent")
  name: string;           // Display name (e.g. "Top Talent")
  description: string;    // Full description paragraph(s)
  imageUrl: string;       // URL to award-specific text artwork image
  order: number;          // Display order (1–6)
  count: number;          // Number of awards given (e.g. 10)
  countUnit: string;      // Unit label (e.g. "Đơn vị", "Tập thể", "Cá nhân")
  prizeValue: string;     // Formatted prize string (e.g. "7.000.000 VNĐ")
  prizeValueTeam?: string; // Second prize value for dual-value awards (e.g. Signature 2025 team value)
};
```

> Note: `count`, `countUnit`, `prizeValue`, `prizeValueTeam` are **new fields** not present in the current type. They must be added and mock data updated in `award-service.ts`.

**`KudosPromo`** — Shared with Homepage (unchanged).

**`User`** — Shared with Homepage (unchanged).

---

## API Dependencies

| Endpoint | Method | Purpose | Response Fields | Status |
|----------|--------|---------|-----------------|--------|
| `/api/awards/categories` | GET | Fetch all 6 award categories with full detail | `id, slug, name, description, imageUrl, order, count, countUnit, prizeValue, prizeValueTeam?` | Predicted/New |
| `/api/kudos/promo` | GET | Fetch Kudos promotional content | Shared with Homepage | Predicted/New |
| `/api/auth/session` | GET | Get current user session | Shared with Homepage | Predicted/Exists |
| `/api/notifications` | GET | Unread notification count | Shared with Homepage | Predicted/Exists |

---

## State Management

| State | Type | Scope | Description |
|-------|------|-------|-------------|
| `activeAwardSlug` | `string` | Client Component (AwardsNavMenu) | Slug of the award section currently in viewport; drives nav highlight |
| `isLoading` | `boolean` | Server Component (page) | Whether award data is being fetched — handled via Next.js Suspense |
| `hasError` | `boolean` | Server Component (page) | Whether award data fetch failed — handled via Next.js error boundary |
| `userSession` | `User \| null` | Global/Context | Shared with all pages |
| `unreadNotificationCount` | `number` | Global/Context | Shared with all pages |

---

## Accessibility Requirements

- All interactive elements (nav items, buttons, links) MUST have a minimum touch target of 44×44px.
- Left nav items MUST be implemented as `<a>` or `<button>` elements with visible focus outlines (2px solid `#FFEA9E`).
- Left nav keyboard navigation: Tab through items, Enter to activate scroll, visible focus ring on each item.
- Left navigation menu MUST be wrapped in a `<nav>` element with `aria-label="Danh mục giải thưởng"`.
- Award detail blocks MUST be wrapped in `<section>` elements with `aria-labelledby` referencing the award title heading.
- Award images MUST have descriptive `alt` text (e.g. `"Hình ảnh giải thưởng Top Talent"`).
- The page heading hierarchy: `<h1>` for "Hệ thống giải thưởng SAA 2025", `<h2>` for each award title.
- Color contrast for all text against backgrounds MUST meet WCAG AA (4.5:1).
- Active state for nav items MUST NOT rely solely on colour — underline provides a second visual cue.
- Scroll behaviour MUST be `smooth` but MUST respect `prefers-reduced-motion: reduce` (fall back to instant scroll).

---

## Success Criteria *(mandatory)*

- **SC-001**: All 6 award category detail blocks render with correct data (name, description, count, unit, prize value).
- **SC-002**: Clicking any left nav item scrolls to the corresponding section smoothly.
- **SC-003**: Scroll-spy correctly highlights the left nav item matching the award section in the viewport.
- **SC-004**: Navigating to `/awards-information#top-talent` scrolls to the Top Talent block on page load.
- **SC-005**: Page renders correctly on Chrome, Firefox, Safari (latest 2 versions) at 375px, 768px, and 1440px viewports.
- **SC-006**: The header shows "Awards Information" as the active nav link (gold + underline).
- **SC-007**: Page exports valid SEO metadata verifiable via page source inspection.
- **SC-008**: Left nav items are keyboard-accessible with visible focus rings.
- **SC-009**: With JavaScript disabled, anchor links (`#slug`) still navigate to the correct award section via native browser behaviour.

---

## Out of Scope

- Voting / nomination for award categories (this page is information-only)
- Admin management of award category data (separate admin feature)
- Winners announcement (separate post-event feature)
- Filtering or searching award categories
- Pagination of awards (6 items, no pagination needed)

---

## Dependencies

- [x] Figma design available (Frame ID: `313:8436`, File Key: `9ypp4enmFmdK3YAFJLIu6C`)
- [x] Constitution document exists (`.momorph/guidelines/constitution.md`)
- [x] Homepage spec and design-style available for cross-reference (`.momorph/specs/2167:9026-Homepage SAA/`)
- [x] Existing `AwardCategory` type in `src/features/homepage/types.ts` (needs extension)
- [x] Existing `fetchAwardCategories()` in `src/features/homepage/services/award-service.ts` (needs data update)
- [ ] `AwardCardImage` component moved to `src/components/ui/AwardCardImage.tsx` (must be done before implementation)
- [ ] `count`, `countUnit`, `prizeValue`, `prizeValueTeam` fields added to mock data in `award-service.ts`
- [ ] API specifications available (`.momorph/contexts/api-docs.yaml`)
- [ ] Screen flow documented (`.momorph/SCREENFLOW.md`)

---

## Notes

- The frame design is 1440px wide (vs Homepage 1512px). Inner content area: 1440 - 2×144 = 1152px. Left nav = 216px, gap = 80px, right column = 856px (216 + 80 + 856 = 1152 ✓).
- The award detail blocks are **horizontal** (image left + content right), unlike the Homepage award **cards** (image top + content below). This is the key layout difference.
- Each award image uses the same two-layer composite (badge-bg + text artwork) as Homepage. Reuse `AwardCardImage` directly.
- "Signature 2025 - Creator" is the only award with two prize values. Its `prizeValueTeam` field must be defined and the UI must render both values.
- The `prizeValue` field is a **pre-formatted display string** (e.g. `"7.000.000 VNĐ"`) — no frontend formatting logic needed. Render directly.
- Keyvisual image crop: Figma offset `-0.163px -858.967px` at scale `101.245% 367.889%`. Use `object-position: center 23%` as a CSS approximation; fine-tune visually against the design screenshot.
- Left nav active indicator: gold text + underline (same token as header nav selected state).
- `prefers-reduced-motion` must disable smooth scroll per accessibility requirements.

---

### Resolved Clarifications

- **prizeValue format**: String — pre-formatted display string (e.g. `"7.000.000 VNĐ"`). No frontend formatting needed.
- **Mobile design**: No dedicated Figma mobile frame. Implement using standard SAA design system patterns (horizontal scrollable tab bar). Validate visually.
- **Award block hover/focus states**: No hover/focus effects on award detail blocks — this page is strictly read-only.
- **AwardCardImage location**: Move to `src/components/ui/AwardCardImage.tsx` (shared). Update Homepage import. See TR-010.
