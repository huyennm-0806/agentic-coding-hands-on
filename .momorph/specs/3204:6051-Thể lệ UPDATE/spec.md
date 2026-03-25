# Feature Specification: Thể lệ (Award Rules Panel)

**Frame ID**: `3204:6051`
**Frame Name**: `Thể lệ UPDATE`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-13
**Status**: Draft

---

## Overview

The "Thể lệ" (Award Rules) screen is a side panel/modal that displays the rules and rewards of the SAA KUDOS program. It is accessed from the Floating Action Button's "Thể lệ" button. The panel shows:
- Award rules for KUDOS recipients (Hero badge tiers)
- Rules for KUDOS senders (6 collectible icons, Secret Box mechanic)
- "Kudos Quốc Dân" special award information
- Footer with "Đóng" (Close) and "Viết KUDOS" (Write KUDOS) action buttons

The panel appears as a right-aligned side panel (553px) overlaying the dark page background (rgba(0, 16, 26, 1)).

> **Architecture Decision**: This screen is a **modal/overlay panel** component, NOT a separate route. It is rendered on top of the current page when the user clicks the FAB "Thể lệ" button. The FAB's "Thể lệ" button must be changed from `<Link href="/awards-information">` to an `onClick` handler that opens this panel via shared state (e.g., React context or a lifted state in `HomepageClientShell`).

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Award Rules (Priority: P1)

As a user who clicked "Thể lệ" from the FAB, I want to read the full award rules including Hero badge tiers and icon collection mechanics, so that I understand how the KUDOS program works.

**Why this priority**: This is the primary purpose of the screen — displaying informational content.

**Independent Test**: Navigate to the Thể lệ panel and verify all content sections render correctly with proper typography and layout.

**Acceptance Scenarios**:

1. **Given** the user clicks "Thể lệ" from the FAB, **When** the panel opens, **Then** the panel displays with the title "Thể lệ" in gold (45px Montserrat Bold), and all content sections are visible.
2. **Given** the panel is open, **When** the user scrolls within the panel, **Then** the content scrolls vertically while the panel remains fixed, and the footer buttons stay visible at the bottom.
3. **Given** the panel is open, **When** the user views the "Người nhận KUDOS" section, **Then** four Hero badge tiers are displayed: New Hero (1-4), Rising Hero (5-9), Super Hero (10-20), Legend Hero (20+), each with a badge image, count text, and description.
4. **Given** the panel is open, **When** the user views the "Người gửi KUDOS" section, **Then** the 6 collectible icons are displayed in a 3×2 grid: REVIVAL, TOUCH OF LIGHT, STAY GOLD, FLOW TO HORIZON, BEYOND THE BOUNDARY, ROOT FURTHER.

---

### User Story 2 - Close the Panel (Priority: P1)

As a user viewing the award rules, I want to close the panel to return to the previous screen.

**Why this priority**: Essential navigation — users must be able to dismiss the panel.

**Independent Test**: Open the panel, click "Đóng", verify the panel closes.

**Acceptance Scenarios**:

1. **Given** the Thể lệ panel is open, **When** the user clicks the "Đóng" button in the footer, **Then** the panel closes and the user returns to the previous view.

---

### User Story 3 - Navigate to Viết KUDOS (Priority: P1)

As a user who has read the rules, I want to navigate to the KUDOS writing form directly from this panel.

**Why this priority**: Key conversion action — after reading rules, users should be able to act immediately.

**Independent Test**: Open the panel, click "Viết KUDOS", verify navigation to the KUDOS form.

**Acceptance Scenarios**:

1. **Given** the Thể lệ panel is open, **When** the user clicks "Viết KUDOS" button in the footer, **Then** the user is navigated to the KUDOS writing page (Figma frame: "Viết Kudo" — 520:11602).

---

### Edge Cases

- What happens when the content is too long for the viewport? The content area should scroll while the footer remains sticky at the bottom.
- What happens on mobile devices? The panel should take full width or near-full width with adapted padding.
- What happens if the user navigates directly to this page via URL? The panel content should still render correctly as a standalone page.
- What happens when the user presses Escape while the panel is open? The panel should close (same as clicking "Đóng").
- What happens when the panel opens? Focus should move to the panel. When closed, focus should return to the FAB trigger button.
- What happens with the page backdrop when the panel is open? A semi-transparent overlay should cover the rest of the page (recommended: rgba(0,0,0,0.5)).

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Panel Container | Right-aligned side panel (553px wide), dark bg (#00070C) | Scrollable content area |
| Title "Thể lệ" | Gold heading, 45px Montserrat Bold | Static display |
| Section "Người nhận KUDOS" | Heading (22px gold) + intro text + 4 Hero tier rows | Static display |
| Hero Badge Row | Badge image + tier count text + description text | Static display |
| Section "Người gửi KUDOS" | Heading (22px gold) + description + 6 icon grid | Static display |
| Icon Badge Grid | 3×2 grid of circular badge images with labels | Static display |
| Section "KUDOS QUỐC DÂN" | Heading (24px gold) + description text | Static display |
| Footer Buttons | "Đóng" (secondary/outlined) + "Viết KUDOS" (primary/gold) | Click actions |

### Navigation Flow

- From: Any page → FAB "Thể lệ" button click
- To (Đóng): Close panel / return to previous view
- To (Viết KUDOS): KUDOS writing form (frame 520:11602)
- Triggers: Button clicks in footer

### Visual Requirements

- Panel position: Right-aligned, full height
- Panel background: #00070C (near-black)
- Content padding: 24px top, 40px left/right/bottom
- Scrollable content with sticky footer
- Accessibility: All text readable with sufficient contrast, buttons keyboard-focusable, Escape key closes panel, focus trap within panel when open

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display the Thể lệ panel when triggered from the FAB "Thể lệ" button.
- **FR-002**: System MUST render all content sections: title, Người nhận KUDOS (with 4 Hero tiers), Người gửi KUDOS (with 6 icon badges), and KUDOS QUỐC DÂN.
- **FR-003**: System MUST display 4 Hero badge tiers with badge images, tier names, count ranges, and descriptions.
- **FR-004**: System MUST display 6 collectible icon badges in a 3×2 grid with circular images and labels.
- **FR-005**: System MUST provide a "Đóng" button that closes/dismisses the panel.
- **FR-006**: System MUST provide a "Viết KUDOS" button that navigates to the KUDOS writing page.
- **FR-007**: Content area MUST be scrollable when content exceeds viewport height, with footer buttons remaining visible.
- **FR-008**: System MUST close the panel when the user presses the Escape key.
- **FR-009**: System MUST trap focus within the panel when open and return focus to the trigger element when closed.

### Technical Requirements

- **TR-001**: Panel must be a Client Component (uses event handlers for close action).
- **TR-002**: Panel must use the project's `Icon` component for Close and Pen icons.
- **TR-003**: Navigation must use Next.js `Link` or `useRouter` for client-side routing.
- **TR-004**: Badge images must use `next/image` with proper `alt` text for accessibility.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| N/A | N/A | Panel content is static — no API calls needed | N/A |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All content sections render correctly matching the Figma design.
- **SC-002**: "Đóng" button successfully closes/dismisses the panel.
- **SC-003**: "Viết KUDOS" button navigates to the correct page.
- **SC-004**: Panel content scrolls correctly with sticky footer on all viewports.

---

## Out of Scope

- Animation/motion design for panel open/close transitions (can be added in polish phase)
- Dynamic content loading from API (content is static for now)
- Badge collection progress tracking for the current user
- Secret Box opening mechanic

---

## Dependencies

- [x] Constitution document exists (`.momorph/guidelines/constitution.md`)
- [x] FAB implementation exists (navigates to this panel)
- [ ] KUDOS writing page exists (target for "Viết KUDOS" navigation — frame 520:11602)
- [ ] Hero badge image assets available
- [ ] Collectible icon badge image assets available

---

## Notes

- The panel layout is 553px wide at desktop (1440px frame), positioned on the right side of the screen.
- Content gap between sections is 24px (within content area) and 16px (within sub-sections).
- The footer has two buttons: "Đóng" (secondary/outlined style with border #998C5F) and "Viết KUDOS" (primary gold #FFEA9E with dark text #00101A).
- Hero badge images (New Hero, Rising Hero, Super Hero, Legend Hero) are media assets that need to be fetched from Figma or provided as static assets.
- The 6 collectible icon badges (REVIVAL, TOUCH OF LIGHT, STAY GOLD, FLOW TO HORIZON, BEYOND THE BOUNDARY, ROOT FURTHER) are circular images with white borders and labels.
- All text uses Montserrat font family with varying sizes and weights as documented in design-style.md.
