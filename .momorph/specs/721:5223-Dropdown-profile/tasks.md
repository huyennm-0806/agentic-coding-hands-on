# Tasks: Dropdown Profile Menu

**Frame**: `721:5223-Dropdown-profile`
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

**Purpose**: Ensure required icons exist before component refactor

- [x] T001 Check if `ChevronRight` icon exists in the Icon component. If missing, create `chevron-right.svg` (simple right-pointing chevron, 24×24, stroke #FFFFFF, strokeWidth 2) | `public/assets/icons/chevron-right.svg`
- [x] T002 Add `ChevronRight` to `IconName` type and `ICON_MAP` in Icon component (if not already present). Map it to `/assets/icons/chevron-right.svg` | `src/components/ui/Icon.tsx`

**Checkpoint**: All icons available for use

---

## Phase 2: User Story 1 — Profile Navigation (Priority: P1) 🎯 MVP

**Goal**: Refactor `UserAvatarMenu` dropdown to match Figma design. User can open dropdown and navigate to Profile page.

**Independent Test**: Log in → click avatar → dropdown appears with correct dark bg, gold border, "Profile" item with user icon and gold glow text → click "Profile" → navigates to `/profile`.

### Frontend (US1)

- [x] T003 [US1] Refactor dropdown container structure in `UserAvatarMenu`: replace `<ul role="menu">` with `<div role="menu">`. Update container styles to: `background: #00070C`, `border: 1px solid #998C5F`, `borderRadius: 8px`, `padding: 6px`. Remove `overflow: hidden`, `minWidth: 180px`. Keep `position: absolute`, `top: '100%'`, `right: 0`, `marginTop: 8`, `zIndex: 60` | `src/components/layout/UserAvatarMenu.tsx`
- [x] T004 [US1] Implement "Profile" menu item: replace `<li><a>` with a `<a role="menuitem" href="/profile">` inside the menu div. Apply flex row layout: `width: 119px`, `height: 56px`, `padding: 16px`, `gap: 4px`, `borderRadius: 4px`, `background: rgba(255,234,158,0.1)`. Label text "Profile" with Montserrat 700 16/24px, `letterSpacing: 0.15px`, `color: #FFF`, `textShadow: '0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287'`. Add `<Icon name="UserAvatar" size={24}>` to the right of the label. Add hover class: `hover:bg-[rgba(255,234,158,0.2)]` | `src/components/layout/UserAvatarMenu.tsx`
- [x] T005 [US1] Remove the Admin Dashboard menu item (`user.role === 'admin'` conditional block) entirely from the dropdown | `src/components/layout/UserAvatarMenu.tsx`

**Checkpoint**: Profile item renders correctly, navigation works

---

## Phase 3: User Story 2 — Logout (Priority: P1)

**Goal**: Logout menu item matches Figma design and signs user out correctly.

**Independent Test**: Open dropdown → click "Logout" → user is signed out → redirected to `/login`.

### Frontend (US2)

- [x] T006 [US2] Refactor "Logout" menu item: replace `<li><button>` with a `<button role="menuitem" type="button">` inside the menu div. Apply flex row layout: `height: 56px`, `padding: 16px`, `gap: 4px`, `borderRadius: 4px`, `background: transparent`. Label text "Logout" with Montserrat 700 16/24px, `letterSpacing: 0.15px`, `color: #FFF` (no text-shadow). Add `<Icon name="ChevronRight" size={24}>` to the right of the label. Add hover class: `hover:bg-[rgba(255,234,158,0.1)]`. Remove `borderTop: '1px solid #2E3940'` separator. Preserve existing `handleSignOut` logic | `src/components/layout/UserAvatarMenu.tsx`

**Checkpoint**: Logout item renders correctly, sign-out works

---

## Phase 4: User Story 3 — Dismiss Behaviors (Priority: P2)

**Goal**: Dropdown closes on outside click, Escape key, and avatar re-click.

**Independent Test**: Open dropdown → click outside → closes. Open again → press Escape → closes. Open again → click avatar → toggles closed.

### Frontend (US3)

- [x] T007 [US3] Add Escape key handler: in the existing `useEffect` that handles outside clicks, add a `keydown` listener for Escape that calls `setIsOpen(false)`. Ensure cleanup on unmount | `src/components/layout/UserAvatarMenu.tsx`
- [x] T008 [US3] Verify toggle behavior: ensure the avatar button's `onClick` toggles `isOpen` (already uses `setIsOpen(prev => !prev)` — confirm this works correctly with the new structure) | `src/components/layout/UserAvatarMenu.tsx`

**Checkpoint**: All dismiss behaviors work correctly

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, transitions, and type verification

- [x] T009 [P] Add `focus-visible` outlines to both menu items: `focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2`. Add `transition: background 150ms ease-in-out` to both items. Ensure `cursor: pointer` on both items | `src/components/layout/UserAvatarMenu.tsx`
- [x] T010 [P] Verify ARIA attributes: avatar button has `aria-expanded={isOpen}`, `aria-haspopup="menu"`, `aria-label="Tài khoản người dùng"`. Menu container has `role="menu"`, `aria-label="Tùy chọn tài khoản"`. Each item has `role="menuitem"`. Confirm all are present | `src/components/layout/UserAvatarMenu.tsx`
- [x] T011 Run `npx tsc --noEmit` to verify no TypeScript errors after all changes
- [ ] T012 Visually verify the dropdown in the browser: open the dev server, log in, click avatar, confirm the dropdown matches the Figma design (bg, border, radius, item sizes, labels, icons, glow effect, hover states)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
  - T001 → T002 (sequential: create SVG before adding to Icon component)
- **Phase 2 (US1)**: Depends on Phase 1 (needs ChevronRight icon available)
  - T003 → T004 → T005 (sequential: container first, then Profile item, then remove Admin)
- **Phase 3 (US2)**: Depends on T003 (container structure must be refactored first)
  - T006 can run after T003
- **Phase 4 (US3)**: Depends on T003 (needs the new container structure)
  - T007, T008 can run after T003
- **Phase 5 (Polish)**: Depends on Phases 2–4 completion
  - T009, T010 can run in parallel
  - T011, T012 must run after all code changes

### Parallel Opportunities

Within Phase 2+3 (after T003 container refactor):
- T004 (Profile item) and T006 (Logout item) can run in parallel — they modify different sections of the same file but don't overlap
- T005 (remove Admin) can run in parallel with T006

Within Phase 5:
- T009 (focus/transitions) and T010 (ARIA) can run in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 (icon setup)
2. Complete Phase 2 (Profile item — US1)
3. **STOP and VALIDATE**: Verify Profile renders correctly
4. Complete Phase 3 (Logout item — US2)
5. Complete Phase 4 (dismiss behaviors — US3)
6. Complete Phase 5 (polish)

### Fast Path (Single Pass)

Since this is a small component refactor (~170 lines), all phases can be completed in a single pass:
1. T001–T002: Add ChevronRight icon
2. T003–T006: Rewrite the dropdown in UserAvatarMenu.tsx
3. T007–T008: Verify dismiss behaviors
4. T009–T012: Polish, type check, visual verify

---

## Notes

- All changes are in a single file (`UserAvatarMenu.tsx`) plus potentially `Icon.tsx` for the new icon
- The Admin Dashboard item is being removed — this is intentional per the Figma design
- Labels change from Vietnamese to English per Figma — i18n can be addressed later
- The component is only rendered on desktop (mobile uses MobileNav)
- Commit after completing all phases since this is a small, cohesive change
