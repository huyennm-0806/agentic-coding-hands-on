# Implementation Plan: Thể lệ (Award Rules Panel)

**Frame**: `3204:6051-Thể lệ UPDATE`
**Date**: 2026-03-13
**Spec**: `specs/3204:6051-Thể lệ UPDATE/spec.md`

---

## Summary

Implement the "Thể lệ" Award Rules panel as a **modal/overlay component** triggered by the FAB's "Thể lệ" button. The panel slides in from the right (553px wide, dark bg #00070C) and displays static informational content about the KUDOS program rules, Hero badge tiers, collectible icons, and KUDOS QUỐC DÂN. Footer has "Đóng" (close) and "Viết KUDOS" (navigate) buttons.

**Key architectural change**: FAB's "Thể lệ" button must change from `<Link href="/awards-information">` to an `onClick` handler that opens this panel. State is lifted to `HomepageClientShell` and passed down to both `FloatingWidget` and the new `TheLePanel`.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, Tailwind CSS v4
**Database**: N/A (pure client-side UI, static content)
**Testing**: Vitest + React Testing Library
**State Management**: Lifted `useState` in `HomepageClientShell`
**API Style**: N/A

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (Client Component with `'use client'`)
- [x] Uses approved libraries and patterns (Icon component, inline styles + Tailwind, next/image)
- [x] Adheres to folder structure guidelines (feature component in `src/features/homepage/components/`)
- [x] Meets security requirements (no user input, no API calls)
- [x] Follows testing standards (Vitest unit tests)

**Violations**: None

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Single new Client Component `TheLePanel` + modifications to `FloatingWidget` and `HomepageClientShell`.
- **State Management**: `isTheLePanelOpen` state lifted to `HomepageClientShell`, passed as props to `FloatingWidget` (open handler) and `TheLePanel` (close handler). This is the simplest approach — no Context needed since both components are siblings in the same shell.
- **Styling Strategy**: Inline styles for pixel-exact Figma values, Tailwind for hover/focus utilities. Matches existing codebase patterns.
- **Data**: All content is static/hardcoded — no API calls needed.
- **Media Assets**: Hero badge images and collectible icon images need to be downloaded from Figma and placed in `public/assets/the-le/`.

### Integration Points

- **`HomepageClientShell`**: Owns the `isTheLePanelOpen` state, renders both `FloatingWidget` and `TheLePanel`.
- **`FloatingWidget`**: Receives `onOpenTheLePanel` callback prop. "Thể lệ" item changes from `<Link>` to `<button onClick>`.
- **`TheLePanel`**: New component, receives `isOpen` and `onClose` props. Renders as a fixed overlay when open.
- **Shared Components**: `Icon` component (Close, WidgetPen icons), `next/image` for media assets, `next/link` for "Viết KUDOS" navigation.

---

## Current vs Target: Discrepancy Analysis

| Aspect | Current | Target | Change |
|--------|---------|--------|--------|
| **FAB "Thể lệ"** | `<Link href="/awards-information">` | `<button onClick={onOpenTheLePanel}>` | Change element + handler |
| **FloatingWidget props** | No props | `onOpenTheLePanel: () => void` | Add prop |
| **HomepageClientShell** | Renders FAB only | Renders FAB + TheLePanel, owns panel state | Add state + new component |
| **TheLePanel** | Does not exist | New overlay panel component | Create |
| **Media assets** | None for Thể lệ | Hero badges + collectible icons | Download from Figma |

---

## Project Structure

### New Files

| File | Purpose |
|------|---------|
| `src/features/homepage/components/TheLePanel.tsx` | Thể lệ overlay panel component |
| `public/assets/the-le/hero-new.png` | New Hero badge image |
| `public/assets/the-le/hero-rising.png` | Rising Hero badge image |
| `public/assets/the-le/hero-super.png` | Super Hero badge image |
| `public/assets/the-le/hero-legend.png` | Legend Hero badge image |
| `public/assets/the-le/badge-revival.png` | REVIVAL collectible icon |
| `public/assets/the-le/badge-touch-of-light.png` | TOUCH OF LIGHT collectible icon |
| `public/assets/the-le/badge-stay-gold.png` | STAY GOLD collectible icon |
| `public/assets/the-le/badge-flow-to-horizon.png` | FLOW TO HORIZON collectible icon |
| `public/assets/the-le/badge-beyond-the-boundary.png` | BEYOND THE BOUNDARY collectible icon |
| `public/assets/the-le/badge-root-further.png` | ROOT FURTHER collectible icon |

### Modified Files

| File | Changes |
|------|---------|
| `src/app/HomepageClientShell.tsx` | Add `isTheLePanelOpen` state, pass props to FloatingWidget and TheLePanel |
| `src/features/homepage/components/FloatingWidget.tsx` | Accept `onOpenTheLePanel` prop, change "Thể lệ" from Link to button with onClick |

### Dependencies

None — no new packages needed.

---

## Implementation Strategy

### Phase 0: Asset Preparation

Download all 10 media assets from Figma (4 Hero badges + 6 collectible icons) using `get_media_files` / `get_media_file` tools. Place in `public/assets/the-le/`.

### Phase 1: State Wiring (FAB → Shell → Panel)

1. **Modify `HomepageClientShell`**: Add `isTheLePanelOpen` state + `setIsTheLePanelOpen` handler. Pass `onOpenTheLePanel` to `FloatingWidget` and `isOpen`/`onClose` to `TheLePanel`.
2. **Modify `FloatingWidget`**: Accept `onOpenTheLePanel` prop. Change "Thể lệ" `<Link>` to `<button>` with `onClick={onOpenTheLePanel}`.

### Phase 2: TheLePanel Component (US1 — View Rules)

Build the `TheLePanel` component matching design-style.md:
1. **Overlay backdrop**: Fixed, full-screen, semi-transparent
2. **Panel container**: Fixed right, 553px wide, #00070C bg, flex-col justify-between
3. **Content area**: Scrollable, 473px wide, all static text sections
4. **Hero tier rows**: Badge image + count text + description
5. **Collectible icon grid**: 3×2 grid with circular images and labels
6. **KUDOS QUỐC DÂN section**: Heading + body text

### Phase 3: Footer Buttons (US2, US3 — Close & Navigate)

1. **"Đóng" button**: Secondary/outlined style, calls `onClose` prop
2. **"Viết KUDOS" button**: Primary gold, `<Link href="/kudos/write">`
3. **Escape key handler**: `useEffect` with `keydown` listener
4. **Focus trap**: Focus panel on open, return focus on close

### Phase 4: Polish

1. Slide-in/slide-out transition animation (optional, per spec Out of Scope)
2. Accessibility: ARIA dialog role, `aria-modal`, `aria-labelledby`
3. Type-check and lint

---

## Testing Strategy

| Type | Focus | Coverage |
|------|-------|----------|
| Unit | TheLePanel render, open/close state, button presence | 80% |
| Unit | FloatingWidget prop handling (onOpenTheLePanel) | Existing + new |
| Visual | Compare against Figma screenshot | Manual |

### Test Scenarios

1. **Happy Path**
   - [ ] Panel renders when `isOpen=true`
   - [ ] Panel hidden when `isOpen=false`
   - [ ] All content sections present (title, headings, Hero tiers, badges, KUDOS QUỐC DÂN)
   - [ ] "Đóng" button calls `onClose`
   - [ ] "Viết KUDOS" link points to `/kudos/write`
   - [ ] Escape key calls `onClose`

2. **Edge Cases**
   - [ ] Content scrolls when overflowing viewport
   - [ ] Footer stays visible at bottom
   - [ ] Panel renders all 10 media images

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Media assets unavailable from Figma export | Medium | High | Use placeholder images, mark for later replacement |
| FloatingWidget prop change breaks existing tests | Low | Low | No existing tests for FloatingWidget |
| Panel z-index conflicts with FAB or header | Low | Medium | Panel uses z-index: 60 (above FAB's 50) |

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Download** media assets from Figma
3. **Begin** implementation following phase order
