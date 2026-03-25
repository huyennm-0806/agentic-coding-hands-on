# Tasks: Thể lệ (Award Rules Panel)

**Frame**: `3204:6051-Thể lệ UPDATE`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3)
- **|**: File path affected by this task

---

## Phase 1: Setup (Asset Preparation)

**Purpose**: Download media assets from Figma and prepare project structure

- [x] T001 [P] Download 4 Hero badge images from Figma (New Hero, Rising Hero, Super Hero, Legend Hero) and save to | public/assets/the-le/hero-new.png, hero-rising.png, hero-super.png, hero-legend.png
- [x] T002 [P] Download 6 collectible icon images from Figma (REVIVAL, TOUCH OF LIGHT, STAY GOLD, FLOW TO HORIZON, BEYOND THE BOUNDARY, ROOT FURTHER) and save to | public/assets/the-le/badge-revival.png, badge-touch-of-light.png, badge-stay-gold.png, badge-flow-to-horizon.png, badge-beyond-the-boundary.png, badge-root-further.png

**Checkpoint**: All 10 media assets available in `public/assets/the-le/`

---

## Phase 2: Foundation (State Wiring)

**Purpose**: Wire up state management between HomepageClientShell, FloatingWidget, and TheLePanel

**CRITICAL**: Panel component cannot function without this state wiring

- [x] T003 Add `isTheLePanelOpen` state and `setIsTheLePanelOpen` handler to HomepageClientShell. Pass `onOpenTheLePanel` callback to FloatingWidget and `isOpen`/`onClose` props to TheLePanel (import TheLePanel placeholder) | src/app/HomepageClientShell.tsx
- [x] T004 Accept `onOpenTheLePanel` prop in FloatingWidget. Change "Thể lệ" item from `<Link href="/awards-information">` to `<button onClick={onOpenTheLePanel}>` with same styling | src/features/homepage/components/FloatingWidget.tsx

**Checkpoint**: FAB "Thể lệ" button triggers state change, HomepageClientShell ready to render panel

---

## Phase 3: User Story 1 - View Award Rules (Priority: P1) MVP

**Goal**: Display the Thể lệ panel with all static content sections (title, Hero tiers, collectible icons, KUDOS QUỐC DÂN)

**Independent Test**: Click FAB "Thể lệ" → panel opens with all content sections visible, scrollable content, sticky footer

### Frontend (US1)

- [x] T005 [US1] Create TheLePanel component skeleton: fixed overlay backdrop (rgba(0,0,0,0.5)), right-aligned panel container (553px, #00070C, padding 24px 40px 40px, flex-col justify-between gap-40px, z-index 60). Accepts `isOpen: boolean` and `onClose: () => void` props. Returns null when not open | src/features/homepage/components/TheLePanel.tsx
- [x] T006 [US1] Add title section: "Thể lệ" heading (45px Montserrat Bold, #FFEA9E) inside content area (473px wide, flex-col gap-24px, overflow-y auto) | src/features/homepage/components/TheLePanel.tsx
- [x] T007 [US1] Add "Người nhận KUDOS" section: section heading (22px Montserrat Bold, #FFEA9E), intro text (16px/700, #FFF, justify, 0.5px spacing), and 4 Hero tier rows. Each row has: badge pill image (126×22px via next/image from public/assets/the-le/), count text (16px/700, #FFF), and description text (14px/700, #FFF, justify, 0.1px spacing) | src/features/homepage/components/TheLePanel.tsx
- [x] T008 [US1] Add "Người gửi KUDOS" section: section heading (22px Montserrat Bold, #FFEA9E), body text (16px/700, #FFF, justify), badge grid (3×2, padding 0 24px, gap 16px, flex-row space-between per row). Each badge: 80px container, 64×64 circular image (border 2px #FFF, radius 100px) via next/image, label text (12px or 11px/700, #FFF, center) | src/features/homepage/components/TheLePanel.tsx
- [x] T009 [US1] Add "KUDOS QUỐC DÂN" section: sub-heading (24px Montserrat Bold, #FFEA9E), body text (16px/700, #FFF, justify) | src/features/homepage/components/TheLePanel.tsx

**Checkpoint**: Panel opens from FAB with all content sections rendered, content scrolls, matches Figma design

---

## Phase 4: User Story 2 - Close the Panel (Priority: P1)

**Goal**: User can close the panel via "Đóng" button and Escape key

**Independent Test**: Open panel → click "Đóng" → panel closes. Open panel → press Escape → panel closes

### Frontend (US2)

- [x] T010 [US2] Add footer section with "Đóng" button: secondary/outlined style (auto×56px, bg rgba(255,234,158,0.1), border 1px #998C5F, radius 4px, gap 8px). Contains Close icon (24px, brightness-0 invert) + "Đóng" text (16px/700, #FFF, 0.5px spacing). onClick calls `onClose` prop | src/features/homepage/components/TheLePanel.tsx
- [x] T011 [US2] Add Escape key handler: useEffect with keydown listener that calls `onClose` when Escape is pressed (only when panel is open). Add ARIA attributes: role="dialog", aria-modal="true", aria-labelledby pointing to title | src/features/homepage/components/TheLePanel.tsx

**Checkpoint**: Panel can be closed via "Đóng" button and Escape key

---

## Phase 5: User Story 3 - Navigate to Viết KUDOS (Priority: P1)

**Goal**: User can navigate to KUDOS writing page from the panel footer

**Independent Test**: Open panel → click "Viết KUDOS" → navigates to /kudos/write

### Frontend (US3)

- [x] T012 [US3] Add "Viết KUDOS" button in footer: primary gold style (flex-1×56px, bg #FFEA9E, radius 4px, gap 8px). Contains WidgetPen icon (24px) + "Viết KUDOS" text (16px/700, #00101A, 0.5px spacing). Implemented as `<Link href="/kudos/write">` with button styling. Add hover/focus states | src/features/homepage/components/TheLePanel.tsx

**Checkpoint**: "Viết KUDOS" button navigates to /kudos/write

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, focus management, and final refinements

- [x] T013 [P] Add focus trap: focus panel container on open, return focus to FAB trigger button on close. Ensure tab key stays within panel when open | src/features/homepage/components/TheLePanel.tsx
- [x] T014 [P] Add hover/active/focus-visible states to both footer buttons per design-style.md. "Đóng": hover bg rgba(255,234,158,0.2), focus outline 2px #FFEA9E. "Viết KUDOS": hover opacity 0.9, focus outline 2px #FFEA9E | src/features/homepage/components/TheLePanel.tsx
- [x] T015 Verify panel z-index (60) does not conflict with header or FAB (50). Verify backdrop click closes panel. Final visual comparison with Figma screenshot | src/features/homepage/components/TheLePanel.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Assets)**: No dependencies — can start immediately
- **Phase 2 (Foundation)**: No dependency on Phase 1 (can use placeholder images) — but ideally after assets
- **Phase 3 (US1)**: Depends on Phase 2 (state wiring) and Phase 1 (media assets)
- **Phase 4 (US2)**: Depends on Phase 3 (panel must exist to add close button)
- **Phase 5 (US3)**: Depends on Phase 3 (panel must exist to add navigate button). Can run in parallel with Phase 4
- **Phase 6 (Polish)**: Depends on Phases 3, 4, 5

### Within Each Phase

- T001 and T002 can run in parallel (different asset groups)
- T003 must complete before T004 (FloatingWidget needs prop type from shell)
- T005 must complete before T006–T009 (skeleton before content)
- T006–T009 are sequential (building up the same file)
- T010 and T011 are sequential (footer then keyboard handler)
- T013 and T014 can run in parallel (different concerns)

### Parallel Opportunities

- Phase 1: T001 ∥ T002
- Phase 4 ∥ Phase 5 (both add to footer, but T010 creates footer structure, so T012 depends on T010)
- Phase 6: T013 ∥ T014

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (assets + wiring)
2. Complete Phase 3 (US1 — view content)
3. **STOP and VALIDATE**: Panel opens with all content visible
4. Complete Phases 4 + 5 (close + navigate)
5. Complete Phase 6 (polish)

### Incremental Delivery

1. Assets + Foundation → FAB triggers panel open
2. Add US1 content → Panel shows all rules
3. Add US2 close + US3 navigate → Panel fully interactive
4. Polish → Accessibility and visual refinement

---

## Notes

- All content text is static/hardcoded — copy from design-style.md and spec.md
- All text uses Montserrat Bold (700) — no regular weight text in this panel
- Hero badge pills are image assets (not CSS-recreated) — use next/image
- Use inline styles for pixel-exact Figma values, Tailwind for hover/focus utilities
- Icon component for Close and WidgetPen icons (existing in project)
- Panel uses `font-family: var(--font-montserrat, Montserrat, sans-serif)` throughout
