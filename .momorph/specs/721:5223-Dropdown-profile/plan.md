# Implementation Plan: Dropdown Profile Menu

**Frame**: `721:5223-Dropdown-profile`
**Date**: 2026-03-16
**Spec**: `specs/721:5223-Dropdown-profile/spec.md`

---

## Summary

Refactor the existing `UserAvatarMenu` component to match the Figma design exactly. The current implementation uses wrong colors, wrong labels, a generic `<ul>/<li>` structure, and is missing icons and visual effects (gold glow text-shadow). This is a **UI-only change** — no new API endpoints, no database changes, no new dependencies. The sign-out logic already works via Supabase Auth and will be preserved.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, Tailwind CSS v4, Supabase Auth
**Database**: N/A (no schema changes)
**Testing**: Vitest (unit)
**State Management**: Local `useState` (dropdown open/close)
**API Style**: N/A (client-side Supabase Auth for sign-out only)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase component, camelCase functions)
- [x] Uses approved libraries and patterns (React, Supabase client, Icon component)
- [x] Adheres to folder structure guidelines (`src/components/layout/UserAvatarMenu.tsx`)
- [x] Meets security requirements (sign-out via Supabase, no secrets exposed)
- [x] Follows testing standards (existing test file can be updated)

**Violations**: None. This is a visual refactor of an existing component.

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Modify existing `UserAvatarMenu.tsx` in place. No new components needed — the dropdown is a single self-contained widget.
- **Styling Strategy**: Inline styles (matching existing project pattern for header components) + Tailwind hover/focus classes.
- **Data Fetching**: None. User data is already passed as props from `AppHeader`.

### Key Design Changes

| Aspect | Current | Target (Figma) |
|--------|---------|----------------|
| Container bg | `#0B0F12` | `#00070C` |
| Container border | `1px solid #2E3940` | `1px solid #998C5F` |
| Container padding | `0` (overflow: hidden) | `6px` |
| Container structure | `<ul>/<li>/<a>` + `<button>` | `<div>` with `<a>` and `<button>`, `role="menu"` |
| Item height | auto | `56px` |
| Item padding | `12px 16px` | `16px` |
| Item border-radius | 0 | `4px` |
| Profile label | "Hồ sơ" | "Profile" |
| Profile bg | transparent | `rgba(255,234,158,0.1)` |
| Profile text effect | plain white | Gold glow `text-shadow` |
| Profile icon | none | User icon 24×24 (right of label) |
| Logout label | "Đăng xuất" | "Logout" |
| Logout icon | none | Chevron-right icon 24×24 (right of label) |
| Admin item | Present for admin role | **Removed** (not in Figma) |
| Min-width | `180px` | auto (content-driven) |

### Icon Requirements

Two icons are needed in the dropdown menu items:
1. **User icon** (Profile item) — the existing `UserAvatar` Icon at 24×24 may work, or may need a new variant. Check if `UserAvatar` renders correctly at 24px in the dropdown context.
2. **Chevron-right icon** (Logout item) — check if an existing icon can be used. If not, add a `ChevronRight` icon to the Icon component.

### Integration Points

- **Existing**: `AppHeader.tsx` → `UserAvatarMenu` (no prop changes needed)
- **Existing**: `Icon` component (`src/components/ui/Icon.tsx`) — may need a new `ChevronRight` icon
- **Existing**: Supabase Auth `signOut()` — preserved as-is

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/721:5223-Dropdown-profile/
├── spec.md              # Feature specification ✅
├── design-style.md      # Design specifications ✅
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
src/
├── components/
│   ├── layout/
│   │   └── UserAvatarMenu.tsx    # MODIFY — main target (refactor to match Figma)
│   └── ui/
│       └── Icon.tsx              # MODIFY — add ChevronRight icon if missing
└── (no other files affected)

public/
└── assets/
    └── icons/                    # ADD — chevron-right.svg if needed
```

### Modified Files

| File | Changes |
|------|---------|
| `src/components/layout/UserAvatarMenu.tsx` | Refactor dropdown structure, colors, labels, add icons, remove Admin item |
| `src/components/ui/Icon.tsx` | Add `ChevronRight` to `IconName` type and `ICON_MAP` (if not exists) |

### New Files

| File | Purpose |
|------|---------|
| `public/assets/icons/chevron-right.svg` | Chevron-right icon SVG (if not already available) |

### Dependencies

No new package dependencies required.

---

## Implementation Strategy

### Phase Breakdown

#### Phase 1: Asset Preparation
- Check existing icons in `Icon.tsx` — identify if `ChevronRight` exists
- If missing, create `chevron-right.svg` and add to Icon component
- Verify `UserAvatar` icon renders well at 24×24

#### Phase 2: Refactor UserAvatarMenu (US1 + US2 — P1)
- Replace `<ul>/<li>` structure with flex container `<div role="menu">`
- Update container styles: bg `#00070C`, border `1px solid #998C5F`, padding `6px`, radius `8px`
- Refactor Profile item:
  - Change to `<a role="menuitem">` with flex row layout
  - Label "Profile" (not "Hồ sơ")
  - Add gold glow `text-shadow: 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287`
  - Background `rgba(255,234,158,0.1)`, radius `4px`
  - Add `UserAvatar` icon 24×24 to the right
  - Size: height `56px`, padding `16px`, gap `4px`
- Refactor Logout item:
  - Change to `<button role="menuitem">` with flex row layout
  - Label "Logout" (not "Đăng xuất")
  - White text, transparent bg, radius `4px`
  - Add `ChevronRight` icon 24×24 to the right
  - Size: height `56px`, padding `16px`, gap `4px`
- Remove Admin Dashboard item entirely
- Preserve existing sign-out logic (`supabase.auth.signOut()`)
- Preserve outside-click close behavior

#### Phase 3: Dismiss Behaviors (US3 — P2)
- Verify outside click closes dropdown (already implemented)
- Add Escape key handler if not present
- Verify toggle behavior on avatar re-click (already implemented)

#### Phase 4: Polish & Accessibility
- Verify `aria-expanded`, `role="menu"`, `role="menuitem"` attributes
- Add hover states: Profile → `rgba(255,234,158,0.2)`, Logout → `rgba(255,234,158,0.1)`
- Add `focus-visible` outlines: `2px solid #FFEA9E, offset 2px`
- Add transition: `background 150ms ease-in-out`
- Run `tsc --noEmit` to verify types

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Missing ChevronRight icon | Medium | Low | Create simple SVG, add to Icon component |
| Removing Admin Dashboard breaks admin flows | Low | Medium | Admin can still access `/admin` via URL; consider re-adding later if Figma updates |
| Gold glow text-shadow performance | Low | Low | CSS text-shadow is well-supported; no perf concern |

### Estimated Complexity

- **Frontend**: Low (single component refactor, ~170 lines)
- **Backend**: None
- **Testing**: Low (update existing test or add snapshot)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: Avatar button ↔ Dropdown open/close
- [ ] **External dependencies**: Supabase signOut (mock in tests)
- [ ] **Data layer**: N/A
- [x] **User workflows**: Open → Profile click → navigation; Open → Logout click → sign-out

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Dropdown toggle, menu item clicks, dismiss behaviors |
| App ↔ External API | Yes | Supabase signOut call on Logout click |
| Cross-platform | Yes | Desktop only (mobile uses MobileNav) |

### Test Environment

- **Environment type**: Local (Vitest + jsdom/happy-dom)
- **Test data strategy**: Mock user object passed as props
- **Isolation approach**: Component-level rendering with mocked Supabase

### Test Scenarios Outline

1. **Happy Path**
   - [ ] Click avatar → dropdown appears with "Profile" and "Logout"
   - [ ] Click "Profile" → navigates to `/profile`, dropdown closes
   - [ ] Click "Logout" → calls `supabase.auth.signOut()`, redirects to `/login`

2. **Dismiss Behavior**
   - [ ] Click outside dropdown → closes
   - [ ] Press Escape → closes
   - [ ] Click avatar again → toggles closed

3. **Visual Verification**
   - [ ] Profile item has gold glow text and highlighted background
   - [ ] Logout item has white text and transparent background
   - [ ] Hover states change backgrounds correctly

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Core interactions (open/close/navigate/signout) | 90%+ | High |
| Dismiss behaviors | 85%+ | Medium |
| Visual states | Manual verification | Low |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` created
- [x] `design-style.md` created
- [ ] Verify which icons exist in Icon.tsx (UserAvatar, ChevronRight)

### External Dependencies

- Supabase Auth (already configured and working)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order

---

## Notes

- The Admin Dashboard menu item is being **removed** per the Figma design. If this is needed later, it can be re-added when a Figma frame for the admin dropdown variant is provided.
- The labels change from Vietnamese ("Hồ sơ" / "Đăng xuất") to English ("Profile" / "Logout") per the Figma design. If i18n is needed, this should be addressed in a separate task using the language selector system.
- The existing `UserAvatarMenu.tsx` test file (`AppHeader.test.tsx`) may need updates to reflect the new structure and labels.
- The dropdown positioning (absolute, top: 100%, right: 0, margin-top: 8px) should be preserved from the current implementation as it correctly anchors below the avatar button.
