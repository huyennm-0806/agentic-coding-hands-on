# Feature Specification: Countdown - Prelaunch Page

**Frame ID**: `2268:35127`
**Frame Name**: `Countdown - Prelaunch page`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-13
**Status**: Reviewed

---

## Overview

The Countdown - Prelaunch Page is a full-screen landing page displayed to users before an event begins. It features a visually striking dark background with a decorative artistic image, a gradient overlay for readability, and a prominent countdown timer showing the remaining time (Days, Hours, Minutes) until the event starts. The Vietnamese heading "Sự kiện sẽ bắt đầu sau" ("The event will start in") provides context. The countdown uses a digital LED-style font in glassmorphism-styled cards, creating a premium, event-focused atmosphere.

**Target Users**: All site visitors arriving before the event launch.

**Business Context**: This page serves as a "coming soon" gate, building anticipation for the awards event while preventing access to main site content until the event officially begins.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Countdown Timer (Priority: P1)

A visitor navigates to the site before the event has started and sees a countdown timer showing how much time remains until the event begins.

**Why this priority**: This is the core and only function of the prelaunch page. Without a working countdown, the page has no purpose.

**Independent Test**: Navigate to the prelaunch page URL and verify the countdown displays correct remaining time with Days, Hours, and Minutes.

**Acceptance Scenarios**:

1. **Given** the event start time is configured and is in the future, **When** a user visits the site, **Then** the prelaunch page is displayed with the heading "Sự kiện sẽ bắt đầu sau" and a countdown timer showing the correct remaining days, hours, and minutes.
2. **Given** the countdown is running, **When** one minute passes, **Then** the minutes value decreases by 1 (and hours/days adjust accordingly when rolling over).
3. **Given** the remaining time is less than 1 day, **When** viewing the countdown, **Then** DAYS displays "00" and HOURS and MINUTES show the correct remaining values.

---

### User Story 2 - Real-time Countdown Update (Priority: P1)

The countdown timer updates in real-time without requiring a page refresh, giving users a live sense of the approaching event.

**Why this priority**: A static countdown would be confusing and appear broken. Real-time updates are essential for user trust and engagement.

**Independent Test**: Open the page and observe that the minutes value decrements every 60 seconds without interaction.

**Acceptance Scenarios**:

1. **Given** the prelaunch page is displayed, **When** 60 seconds elapse, **Then** the MINUTES value decreases by 1 with a smooth digit transition.
2. **Given** the MINUTES value is "00" and HOURS is greater than "00", **When** 60 seconds elapse, **Then** MINUTES resets to "59" and HOURS decreases by 1.
3. **Given** HOURS is "00" and DAYS is greater than "00", **When** HOURS needs to roll over, **Then** HOURS resets to "23" and DAYS decreases by 1.

---

### User Story 3 - Event Start Redirect (Priority: P2)

When the countdown reaches zero, the user is automatically redirected to the main event page or the page content transitions to the live event state.

**Why this priority**: Without this, users would be stuck on a "00:00:00" countdown page with no clear next step.

**Independent Test**: Set the event start time to a time that has already passed and verify the user is redirected or the page updates.

**Acceptance Scenarios**:

1. **Given** the countdown reaches 00 Days, 00 Hours, 00 Minutes, **When** the timer expires, **Then** the user is redirected to the main event homepage (or the page transitions to show event content).
2. **Given** a user visits the site after the event has already started, **When** the page loads, **Then** the user is immediately redirected to the main event page without seeing the countdown.

---

### User Story 4 - Responsive Display (Priority: P2)

The prelaunch page displays correctly across mobile, tablet, and desktop viewports with appropriately scaled countdown elements.

**Why this priority**: Users may access the site from any device. The countdown must be readable on all screen sizes.

**Independent Test**: View the page at 375px, 768px, and 1440px widths and verify layout integrity and readability.

**Acceptance Scenarios**:

1. **Given** a user views the page on a mobile device (375px), **When** the page renders, **Then** the countdown is centered, digit cards are appropriately scaled, and all text is readable.
2. **Given** a user views the page on a desktop (1440px+), **When** the page renders, **Then** the full design is displayed with the background image visible on the right side.

---

### Edge Cases

- **Clock sync**: If the user's system clock is out of sync, the countdown MUST use the server-provided event start time (fetched at page load) and compute the difference using `Date.now()` locally. The initial server render provides the baseline.
- **Timezone handling**: The event start time MUST be stored as a UTC timestamp. The countdown computes the difference between now and the target time — no timezone conversion needed since both are absolute moments.
- **Event start time not configured**: If the event config is missing or `is_active` is false, the system MUST redirect users to the Homepage SAA instead of showing a broken countdown.
- **JavaScript disabled**: The page MUST render a static fallback via SSR showing the heading text and a message like "Vui lòng bật JavaScript để xem đếm ngược" (Please enable JavaScript to view the countdown).
- **Maximum days exceeded**: Since the design uses 2-digit cards per unit, the maximum displayable countdown is 99 days, 23 hours, 59 minutes. If the remaining time exceeds 99 days, DAYS MUST display "99" and begin counting down normally once within range.
- **Loading state**: While fetching event configuration, display the page background and gradient with the countdown area showing placeholder "00" values with a subtle pulse/skeleton animation.
- **Error state**: If the event config fetch fails, retry once after 3 seconds. If it fails again, display a centered error message: "Không thể tải thông tin sự kiện" (Cannot load event information) with a "Thử lại" (Retry) button.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Background Image | Full-bleed decorative artistic image (colorful abstract waves) | None (decorative) |
| Gradient Overlay | Dark gradient from bottom-left to transparent upper-right | None (visual layer) |
| Heading Text | "Sự kiện sẽ bắt đầu sau" - centered white bold text | None (informational) |
| Countdown Timer | Row of 3 units: Days, Hours, Minutes | Auto-updates every minute |
| Digit Card | Glassmorphism card (77x123px) with gold border, showing a single digit | Updates on timer tick |
| Unit Label | "DAYS" / "HOURS" / "MINUTES" text below digit cards | None (label) |

> **Visual specs**: See [design-style.md](./design-style.md) for detailed CSS values, colors, typography, and spacing.

### Navigation Flow

- **From**: Any URL on the site (when event hasn't started)
- **To**: Main event homepage (when countdown reaches zero or event has started)
- **Triggers**: Countdown expiration, or direct visit after event start time

### Visual Requirements

- **Responsive breakpoints**: Mobile (< 768px), Tablet (768-1023px), Desktop (>= 1024px)
- **Animations/Transitions**: Digit value change animation (fade/flip transition, ~300ms)
- **Accessibility**:
  - WCAG AA color contrast: white (#FFF) on dark navy (#00101A) = 18.1:1 ratio (passes AAA)
  - Countdown container MUST use `role="timer"` and `aria-live="polite"` for screen reader updates
  - Each countdown unit MUST have an `aria-label` (e.g., `aria-label="0 days"`, `aria-label="5 hours"`)
  - Background image MUST have `aria-hidden="true"` and `role="presentation"` (decorative)
  - No keyboard interactions required (page is display-only, no interactive elements)

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a countdown timer showing remaining days, hours, and minutes until the configured event start time.
- **FR-002**: System MUST update the countdown every second internally (for accuracy on minute rollovers), displaying updated Days, Hours, and Minutes values when they change.
- **FR-003**: System MUST use server-provided event start time as the source of truth (not rely solely on client time).
- **FR-004**: System MUST redirect users to the main event page when the countdown reaches zero.
- **FR-005**: System MUST show the prelaunch page for any route when the event hasn't started yet (via middleware or layout logic).
- **FR-006**: Each countdown unit (Days, Hours, Minutes) MUST display exactly 2 digits with leading zeros (e.g., "05" not "5").
- **FR-007**: System MUST display the heading text "Sự kiện sẽ bắt đầu sau" above the countdown.
- **FR-008**: System MUST NOT require authentication to view the prelaunch page — it is a public page accessible to all visitors.
- **FR-009**: System MUST display a loading state (placeholder "00" values with skeleton animation) while fetching event configuration.
- **FR-010**: System MUST display an error state with a retry option if event configuration fails to load.

### Technical Requirements

- **TR-001**: Countdown timer must be a Client Component (`'use client'`) as it requires `setInterval` and state updates.
- **TR-002**: Event start time should be configurable via environment variable or Supabase configuration table.
- **TR-003**: Background image must be optimized and served via `next/image` for performance.
- **TR-004**: Fonts (Montserrat, Digital Numbers) must be loaded via `next/font` per constitution standards.
- **TR-005**: Page must be fully rendered with SSR (initial countdown values computed server-side) to support SEO and no-JS fallback.

### Key Entities *(if feature involves data)*

- **EventConfig**: Stores the event start datetime. Key attributes: `id`, `event_start_at` (timestamp with timezone), `is_active` (boolean).

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| /api/event/config | GET | Retrieve event start time | Predicted (New) |

> **Note**: The event start time could alternatively be stored as an environment variable (`EVENT_START_TIME`) or fetched from a Supabase `event_config` table. The API endpoint is predicted but may not be needed if a simpler approach (env var or server-side fetch) is used.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Countdown timer displays correctly and updates in real-time on all supported devices (375px, 768px, 1440px).
- **SC-002**: Users are automatically redirected to the event page within 5 seconds of the countdown reaching zero.
- **SC-003**: Page loads within 2 seconds on a standard 4G connection (LCP < 2s).
- **SC-004**: Background image and glassmorphism effects render correctly across Chrome, Firefox, Safari, and Edge.

---

## Out of Scope

- Seconds display in the countdown (design only shows Days, Hours, Minutes)
- Email subscription / notification sign-up form
- Social media sharing buttons
- Multiple event support (single event countdown only)
- Admin UI for configuring the event start time (use env var or direct DB update)

---

## Dependencies

- [x] Constitution document exists (`.momorph/guidelines/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`)
- [ ] Database design completed (`.momorph/database.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)

---

## Notes

- The Vietnamese text "Sự kiện sẽ bắt đầu sau" translates to "The event will start in". This should be stored as a translatable string if i18n is planned.
- The "Digital Numbers" font creates an LED/digital clock aesthetic. Ensure the font is properly licensed or use an open-source alternative (e.g., "DSEG" font family).
- The glassmorphism effect on digit cards requires `backdrop-filter` support. Provide a solid fallback background for browsers that don't support it.
- The background image appears to be an abstract colorful wave artwork. This asset needs to be exported from Figma and stored in `public/assets/`.
- Consider adding seconds to the countdown for a more dynamic feel, even though the Figma design only shows Days/Hours/Minutes (discuss with design team).
