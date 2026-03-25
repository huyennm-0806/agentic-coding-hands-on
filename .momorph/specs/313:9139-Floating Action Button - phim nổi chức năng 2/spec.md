# Feature Specification: Floating Action Button (FAB)

**Frame ID**: `313:9139`
**Frame Name**: `Floating Action Button - phim nổi chức năng 2`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-13
**Status**: Draft

---

## Overview

The Floating Action Button (FAB) is a persistent UI element fixed to the bottom-right corner of the screen. It provides quick access to two key actions: viewing award rules ("Thể lệ") and writing a KUDOS nomination ("Viết KUDOS"). The FAB has two states — **collapsed** (a single pill-shaped button with pen + SAA logo icons) and **expanded** (a vertical stack of action buttons with a red close button).

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Toggle FAB open/close (Priority: P1)

As a user viewing any page, I want to tap the floating action button to reveal quick actions, so that I can access key features without navigating away.

**Why this priority**: The toggle interaction is the core mechanic — without it, no actions are accessible.

**Independent Test**: Render the FAB on any page. Click the collapsed button and verify the expanded menu appears. Click the close button and verify it collapses back.

**Acceptance Scenarios**:

1. **Given** the FAB is in collapsed state, **When** the user clicks it, **Then** the FAB expands to show "Thể lệ", "Viết KUDOS", and close buttons stacked vertically with 20px gap, aligned to the right edge.
2. **Given** the FAB is in expanded state, **When** the user clicks the red close button, **Then** the FAB collapses back to the single pill-shaped button.
3. **Given** the FAB is in expanded state, **When** the user clicks outside the FAB area, **Then** the FAB remains expanded (does not auto-close).

---

### User Story 2 - Navigate to Thể lệ (Priority: P1)

As a user, I want to click "Thể lệ" from the FAB to navigate to the award rules page, so that I can review the rules without searching for the link.

**Why this priority**: Core navigation action — one of only two actions the FAB provides.

**Independent Test**: Expand the FAB, click "Thể lệ", and verify navigation to the "Thể lệ UPDATE" screen.

**Acceptance Scenarios**:

1. **Given** the FAB is expanded, **When** the user clicks the "Thể lệ" button, **Then** the user is navigated to the award rules page (Figma frame: "Thể lệ UPDATE" — 3204:6051).

---

### User Story 3 - Navigate to Viết KUDOS (Priority: P1)

As a user, I want to click "Viết KUDOS" from the FAB to open the KUDOS writing form, so that I can quickly submit a nomination.

**Why this priority**: Core navigation action — the other key action the FAB provides.

**Independent Test**: Expand the FAB, click "Viết KUDOS", and verify navigation to the "Viết Kudo" screen.

**Acceptance Scenarios**:

1. **Given** the FAB is expanded, **When** the user clicks the "Viết KUDOS" button, **Then** the user is navigated to the KUDOS writing page (Figma frame: "Viết Kudo" — 520:11602).

---

### Edge Cases

- What happens when the user scrolls while the FAB is expanded? The FAB should remain fixed in the viewport at its bottom-right position.
- What happens on very small screens? The FAB should remain accessible and not overlap critical content.
- What happens if the user navigates while FAB is expanded? The FAB should reset to collapsed state on route change.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| FAB Collapsed Button | Pill-shaped button with WidgetPen icon (left) + WidgetSAA icon (right), no text | Click to expand |
| FAB Expanded Container | Vertical stack of 3 elements aligned right | N/A (layout container) |
| "Thể lệ" Button | Rectangular button with WidgetSAA icon + "Thể lệ" text, gold background | Click to navigate to award rules |
| "Viết KUDOS" Button | Rectangular button with KudosLogo icon + "Viết KUDOS" text, gold background | Click to navigate to KUDOS form |
| Close Button | Circular red button with Close (X) icon | Click to collapse FAB |

### Navigation Flow

- From: Any page (FAB is globally present)
- To (Thể lệ): Award rules page ("Thể lệ UPDATE" — frame 3204:6051)
- To (Viết KUDOS): KUDOS writing form ("Viết Kudo" — frame 520:11602)
- Triggers: Click on respective action buttons

### Visual Requirements

- Position: Fixed, bottom-right corner of viewport
- Z-index: Above all page content
- Animations/Transitions: Smooth expand/collapse transition recommended
- Accessibility: All buttons must be keyboard-focusable, have accessible labels, and support screen readers

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST render the FAB on all authenticated pages as a fixed-position element at the bottom-right corner.
- **FR-002**: System MUST toggle between collapsed and expanded states on user interaction.
- **FR-003**: In collapsed state, the FAB MUST display a rounded-rectangle button with WidgetPen icon, "/" divider, and WidgetSAA icon.
- **FR-004**: In expanded state, the FAB MUST display three stacked buttons: "Thể lệ", "Viết KUDOS", and a close button, aligned to the right edge.
- **FR-005**: "Thể lệ" button MUST navigate to the award rules page.
- **FR-006**: "Viết KUDOS" button MUST navigate to the KUDOS writing page.
- **FR-007**: Close button MUST return the FAB to collapsed state.

### Technical Requirements

- **TR-001**: FAB must be a Client Component (uses `useState` for toggle state).
- **TR-002**: FAB must use `position: fixed` with appropriate z-index to stay above content.
- **TR-003**: FAB must use the project's `Icon` component for all icon rendering.
- **TR-004**: Navigation must use Next.js `Link` or `useRouter` for client-side routing.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| N/A | N/A | No API calls — FAB is purely client-side UI | N/A |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: FAB is visible and functional on all authenticated pages.
- **SC-002**: Toggle between collapsed/expanded works reliably with no state bugs.
- **SC-003**: Navigation actions correctly route to their target pages.

---

## Out of Scope

- Animation/motion design for expand/collapse transitions (can be added in polish phase)
- FAB visibility logic based on authentication state (handled by parent layout)
- Tooltip or label for the collapsed button

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] Award rules page exists (target for "Thể lệ" navigation)
- [ ] KUDOS writing page exists (target for "Viết KUDOS" navigation)

---

## Notes

- The collapsed FAB uses two existing icons: WidgetPen and WidgetSAA (both already in `Icon.tsx`), separated by a "/" divider.
- The expanded "Thể lệ" button uses the WidgetSAA icon (already in `Icon.tsx`).
- The expanded "Viết KUDOS" button uses the KudosLogo icon (already in `Icon.tsx`).
- The close button uses the Close icon (already in `Icon.tsx`).
- All icons are managed centrally via `src/components/ui/Icon.tsx`.
