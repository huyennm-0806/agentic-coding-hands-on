# Implementation Plan: Floating Action Button (FAB) — Fix to Match Design

**Frame**: `313:9139-Floating Action Button - phim nổi chức năng 2`
**Date**: 2026-03-13
**Spec**: `specs/313:9139-Floating Action Button - phim nổi chức năng 2/spec.md`

---

## Summary

The FAB already exists at `src/features/homepage/components/FloatingWidget.tsx` and is rendered via `src/app/HomepageClientShell.tsx`. However, the current implementation diverges significantly from the Figma design. This plan covers **rewriting** the component to match the design spec exactly — fixing layout, text, icons, dimensions, the toggle behavior, and adding the missing close button.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, Tailwind CSS v4
**Database**: N/A (pure client-side UI)
**Testing**: Vitest + React Testing Library
**State Management**: Local `useState` (component-level)
**API Style**: N/A

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (Client Component with `'use client'`)
- [x] Uses approved libraries and patterns (Icon component, inline styles + Tailwind)
- [x] Adheres to folder structure guidelines (feature component in `src/features/homepage/components/`)
- [x] Meets security requirements (no user input, no API calls)
- [x] Follows testing standards (Vitest unit tests)

**Violations**: None

---

## Current vs Design: Discrepancy Analysis

| Aspect | Current Implementation | Design Spec | Fix Required |
|--------|----------------------|-------------|--------------|
| **Position** | `bottom: 32, right: 19` | `bottom: 24, right: 24` | Yes |
| **Collapsed size** | `106×64px` | `auto × 56px` (hug contents) | Yes |
| **Collapsed radius** | `100px` (full pill) | `16px` (rounded rectangle) | Yes |
| **Collapsed gap** | `4px` | `8px` | Yes |
| **WidgetSAA icon size** | `20px` | `24px` | Yes |
| **Expanded layout** | Absolute menu above pill (pill stays visible) | Pill replaced by flex-col stack with close button | Yes — full rewrite |
| **Menu gap** | `8px` | `20px` | Yes |
| **Menu item text** | "Gửi Kudos", "Xem giải thưởng SAA" | "Viết KUDOS", "Thể lệ" | Yes |
| **Menu item font** | `14px` | `24px` | Yes |
| **Menu item radius** | `8px` | `4px` | Yes |
| **Menu item padding** | `12px 16px` | `16px 20px` | Yes |
| **Menu item dimensions** | `minWidth: 200` | `149×64` ("Thể lệ"), `214×64` ("Viết KUDOS") | Yes |
| **Menu item icons** | None | WidgetSAA (Thể lệ), KudosLogo (Viết KUDOS) | Yes |
| **Close button** | Missing | `56×56px`, `bg: #D4271D`, circular | Yes — add |
| **Expand alignment** | Left-aligned dropdown | `align-items: flex-end` (right-aligned) | Yes |
| **Navigation targets** | `/kudos/write`, `/awards-information` | Same (acceptable, routes exist) | No change |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Single Client Component (`FloatingWidget.tsx`) managing collapsed/expanded state via `useState<boolean>`.
- **Styling Strategy**: Inline styles for pixel-exact values from design spec. Tailwind for hover/focus utility states.
- **Toggle Behavior**: Collapsed state shows pill button; expanded state replaces pill with vertical stack (Thể lệ + Viết KUDOS + Close). Only one state is visible at a time.

### Integration Points

- **Existing**: `HomepageClientShell.tsx` already renders `<FloatingWidget />` — no changes needed here.
- **Shared Components**: `Icon` component (`src/components/ui/Icon.tsx`) — already has all needed icons: `WidgetPen`, `WidgetSAA`, `KudosLogo`, `Close`.
- **Routing**: Uses `<a href="...">` for navigation (Next.js will handle client-side via `<Link>` if desired, but `<a>` works).

---

## Project Structure

### Modified Files

| File | Changes |
|------|---------|
| `src/features/homepage/components/FloatingWidget.tsx` | **Full rewrite** — fix all 14 discrepancies listed above |

### New Files

None — only modifying the existing component.

### Dependencies

None — no new packages needed.

---

## Implementation Approach

### Phase 1: Rewrite FloatingWidget.tsx (All User Stories — P1)

Since all 3 user stories (toggle, navigate Thể lệ, navigate Viết KUDOS) are tightly coupled in a single component, implement them together in one rewrite.

**Collapsed State** (default):
- Fixed position: `bottom: 24px, right: 24px, z-index: 50`
- Rounded-rectangle button: `auto × 56px`, `bg: #FFEA9E`, `border-radius: 16px`, `padding: 16px`, `gap: 8px`
- Contents: `WidgetPen` (24px) + "/" divider + `WidgetSAA` (24px)
- Click → set `isOpen = true`

**Expanded State**:
- Same fixed position wrapper
- Flex column container: `gap: 20px`, `align-items: flex-end`
- "Thể lệ" button: `149×64px`, `bg: #FFEA9E`, `radius: 4px`, `padding: 16px 20px`, WidgetSAA icon + "Thể lệ" text (Montserrat 24px/700, #00101A)
- "Viết KUDOS" button: `214×64px`, `bg: #FFEA9E`, `radius: 4px`, `padding: 16px 20px`, KudosLogo icon + "Viết KUDOS" text (Montserrat 24px/700, #00101A)
- Close button: `56×56px`, `bg: #D4271D`, `radius: 100px`, Close icon (24px, white)
- Close click → set `isOpen = false`

**Accessibility**:
- Keep existing ARIA attributes (`aria-label`, `aria-expanded`, `aria-haspopup`, `role="menu"`, `role="menuitem"`)
- Keep `focus-visible` outlines
- Keyboard accessible (all buttons focusable)

### Phase 2: Verify & Test

- Run existing tests to ensure nothing breaks
- Visual verification against Figma screenshots in `assets/frame-expanded.png` and `assets/frame-collapsed.png`

---

## Testing Strategy

| Type | Focus | Coverage |
|------|-------|----------|
| Unit | FloatingWidget toggle state, render collapsed/expanded, button presence | 80% |
| Visual | Compare against Figma screenshots | Manual |

### Test Scenarios

1. **Happy Path**
   - [ ] FAB renders in collapsed state by default
   - [ ] Clicking collapsed button shows expanded menu
   - [ ] Expanded menu shows "Thể lệ" and "Viết KUDOS" buttons with correct icons
   - [ ] Close button collapses back to pill
   - [ ] "Thể lệ" link navigates correctly
   - [ ] "Viết KUDOS" link navigates correctly

2. **Edge Cases**
   - [ ] FAB stays fixed during scroll
   - [ ] All buttons are keyboard accessible

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Existing tests depend on old menu text | Medium | Low | Update test assertions to match new text |
| KudosLogo icon renders at wrong size | Low | Low | Use explicit `size={24}` prop |

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Begin** implementation — rewrite `FloatingWidget.tsx`
3. **Verify** visually against Figma screenshots
