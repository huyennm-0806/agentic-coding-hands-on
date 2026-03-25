# Tasks: Open Secret Box - Chưa Mở

**Frame**: `1466_7676-open-secret-box-chua-mo`
**Prerequisites**: plan.md ✅, spec.md ✅, design-style.md ✅

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4)
- **|**: File path affected by this task

---

## Phase 1: Setup (Assets & Shared Infrastructure)

**Purpose**: Download assets and prepare shared resources required by all phases.

- [x] T001 Download Figma asset `MM_MEDIA_box quà chưa mở` → `public/assets/kudos/secret-box-unopened.jpg` ⚠️ placeholder — replace with real asset when Figma auth restored
- [x] T002 [P] Download Figma asset `MM_MEDIA_hiệu ứng box quà` → `public/assets/kudos/secret-box-sparkle.png` ⚠️ placeholder — replace with real asset when Figma auth restored

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: i18n keys and shared types required by the modal component.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T003 Add `secretBox` i18n keys (title, instruction, countLabel, close, openBox, errorOpen) to both locale files | `src/libs/i18n/locales/vi.json` + `src/libs/i18n/locales/en.json`
- [x] T004 Add `SecretBoxView` type (`'unopened' | 'opened'`) export alongside existing `SecretBoxResult` type | `src/features/kudos/types/live-board.ts`

**Checkpoint**: i18n and types ready — component implementation can begin.

---

## Phase 3: User Story 1 — Mở Secret Box để nhận Badge (Priority: P1) 🎯 MVP

**Goal**: User clicks the gift box, API is called, success transitions view to `'opened'` and calls `onSuccess` callback.

**Independent Test**: Render `<SecretBoxModal unopenedCount={3} onClose={vi.fn()} onSuccess={vi.fn()} />`, click the box button, mock `POST /api/kudos/secret-box/open` returning a badge → assert `onSuccess` was called with result data and view is `'opened'`.

### Component Core (US1)

- [x] T005 [US1] Create `SecretBoxModal` component scaffold with overlay, dialog, header, dividers, box area, count row | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T006 [US1] Implement modal overlay: fixed inset-0, `rgba(0,0,0,0.7)` background, click-outside closes (`onClose`) | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T007 [US1] Implement Section A — header with title (Montserrat 700 25px `#FFEA9E`, centered, uppercase) and close button (visual 19×19px, touch-target 44×44px via padding, `aria-label="Đóng"`) | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T008 [US1] Implement Section C — box image area as `<button>` with `next/image` for gift box (`secret-box-unopened.jpg`) and sparkle overlay (`secret-box-sparkle.png`, absolute, ambient glow CSS animation) | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T009 [US1] Implement `handleOpen` — call `POST /api/kudos/secret-box/open`, on success set `result` state, set `view = 'opened'`, call `onSuccess(result)` | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T010 [US1] Implement Section D — count row with zero-padded number (29px 700 `#FFEA9E`) and label "Secretbox chưa mở" (13px 700 `#FFF`) | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T011 [US1] Add sparkle CSS keyframe animation (opacity 0.6→1.0→0.6, scale 0.98→1.0→0.98, 1500ms loop) and modal enter/exit transition (opacity + scale, 200ms/150ms) | `src/features/kudos/components/SecretBoxModal.tsx`

### Integration (US1)

- [x] T012 [US1] Refactor `KudosSidebar` — add `isModalOpen` state, update `handleOpenSecretBox` to set `isModalOpen = true` (remove direct API call + toast), add `handleModalSuccess` that calls `refetch()` | `src/features/kudos/components/KudosSidebar.tsx`
- [x] T013 [US1] Render `<SecretBoxModal>` conditionally in `KudosSidebar` when `isModalOpen = true`, pass `unopenedCount={stats.secret_boxes_unopened}`, `onClose`, `onSuccess` | `src/features/kudos/components/KudosSidebar.tsx`

### Tests (US1)

- [x] T014 [P] [US1] Write unit tests: modal renders with count > 0, box clickable, API called on click, `onSuccess` called with result, view transitions to `'opened'` | `src/__tests__/features/kudos/SecretBoxModal.test.tsx`

**Checkpoint**: US1 complete — core open flow works end-to-end and is independently testable.

---

## Phase 4: User Story 2 — Trạng thái hết box (0 box chưa mở) (Priority: P2)

**Goal**: When `unopenedCount = 0`, instruction text is hidden, box is disabled (opacity 0.5, cursor default), count shows "00", click has no effect.

**Independent Test**: Render with `unopenedCount={0}` → assert instruction text not in DOM, box button has `disabled` attribute, mock `fetch` is NOT called on click, count displays "00".

- [x] T015 [US2] Hide Section B instruction text when `unopenedCount === 0` (conditional render) | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T016 [US2] Disable box button when `unopenedCount === 0` — add `disabled` attribute, `aria-disabled="true"`, opacity 0.5, cursor default, no focus | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T017 [P] [US2] Write unit tests: count=0 → instruction hidden, box disabled, click triggers no API call, count shows "00" | `src/__tests__/features/kudos/SecretBoxModal.test.tsx`

**Checkpoint**: US1 + US2 complete — zero-box edge case handled.

---

## Phase 5: User Story 3 — Đóng modal (Priority: P2)

**Goal**: User can close the modal via X button, Escape key, or overlay click.

**Independent Test**: Render modal → (a) click X → `onClose` called; (b) press Escape → `onClose` called; (c) click overlay backdrop → `onClose` called.

- [x] T018 [US3] Add Escape key listener (`keydown` → `onClose`) and body scroll lock on mount/unmount | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T019 [US3] Add focus trap (Tab/Shift+Tab stays within modal, first focusable element receives focus on open) | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T020 [P] [US3] Write unit tests: X button click → `onClose`, Escape key → `onClose`, overlay click → `onClose`, content click → does NOT call `onClose` | `src/__tests__/features/kudos/SecretBoxModal.test.tsx`

**Checkpoint**: US1 + US2 + US3 complete — all close flows work.

---

## Phase 6: User Story 4 — Loading state khi mở box (Priority: P2)

**Goal**: While API is pending, box shows loading indicator, is not clickable (prevents double-open). On error, toast shown and box re-enabled.

**Independent Test**: Mock `fetch` with 500ms delay → assert box disabled during pending; mock error response → assert Sonner toast shown, box re-enabled, view stays `'unopened'`.

- [x] T021 [US4] Implement `isOpening` state — disable box button and show spinner overlay on box during API call | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T022 [US4] Implement error handling in `handleOpen` — set `openError`, fire Sonner `toast.error(t('secretBox.modal.errorOpen'))`, re-enable box | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T023 [P] [US4] Write unit tests: loading state disables box, double-click prevented; API error → toast shown + box re-enabled + view stays `'unopened'` | `src/__tests__/features/kudos/SecretBoxModal.test.tsx`

**Checkpoint**: All 4 user stories complete.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, responsiveness, and final quality checks.

- [x] T024 [P] Add `prefers-reduced-motion` CSS media query — disable sparkle animation | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T025 [P] Add `will-change: opacity, transform` to animated elements for GPU compositing | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T026 [P] Verify ARIA: `role="dialog"`, `aria-modal="true"`, `aria-labelledby="secret-box-title"` on modal, `id="secret-box-title"` on title element | `src/features/kudos/components/SecretBoxModal.tsx`
- [x] T027 [P] Verify responsive: modal 95vw/max-width:420px on mobile, title ~18px on mobile | `src/features/kudos/components/SecretBoxModal.tsx`
- [ ] T028 Visual check at 375px, 768px, 1440px viewport widths using Playwright screenshot

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Assets)
    ↓
Phase 2 (i18n + Types)
    ↓
Phase 3 (US1 — Core Open Flow)  ← MVP
    ↓
Phase 4 (US2 — Zero State) ──┐
Phase 5 (US3 — Close Modal) ─┤  (can be parallel after Phase 3)
Phase 6 (US4 — Loading)     ─┘
    ↓
Phase 7 (Polish)
```

### Within Each Phase

- Tests can be written in parallel with implementation
- `SecretBoxModal.tsx` tasks within a phase are sequential (same file)
- `KudosSidebar.tsx` tasks (T012, T013) can start once component scaffold exists (after T005)

### Parallel Opportunities

- T001 + T002 (asset downloads) — parallel
- T003 + T004 (i18n + types) — parallel
- T014, T017, T020, T023 (test files) — parallel with implementation tasks in same phase
- T024, T025, T026, T027 (polish) — all parallel (different concerns, same file)
- US2, US3, US4 phases — can be worked on in parallel by different developers after US1 completes

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (assets + foundation)
2. Complete Phase 3 (US1 only — core open flow)
3. **STOP and VALIDATE**: Open `/kudos`, click "Mở Secret Box", verify modal opens, box clickable, API called, view transitions
4. Continue with Phase 4–6 in priority order

### Incremental Delivery

1. Phase 1 + 2 → Foundation ready
2. Phase 3 → US1 (core flow) → Test → Demo
3. Phase 4–6 → US2+US3+US4 (edge cases + UX polish) → Test
4. Phase 7 → Polish + visual QA

---

## Notes

- `POST /api/kudos/secret-box/open` Route Handler **already exists** — no backend work needed
- `SecretBoxResult` type **already exists** in `src/features/kudos/types/live-board.ts` — only add `SecretBoxView`
- Badge images at `public/assets/the-le/badge-*.png` — available if `icon_url` from API is null
- `WriteKudoModal` (`src/features/kudos/components/WriteKudoModal.tsx`) is the reference implementation for focus trap, scroll lock, Escape key, and backdrop click patterns
- Mock `next/image` in Vitest tests to avoid SSR issues
- Commit after each phase or logical group of tasks
- Mark tasks complete as you go: `[x]`
