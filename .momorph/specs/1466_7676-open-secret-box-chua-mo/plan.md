# Implementation Plan: Open Secret Box - Chưa Mở

**Frame**: `1466_7676-open-secret-box-chua-mo`
**Date**: 2026-03-20
**Spec**: `specs/1466_7676-open-secret-box-chua-mo/spec.md`

---

## Summary

Build `SecretBoxModal` — modal gamification component cho phép Sunner click hộp quà để nhận Badge ngẫu nhiên. Modal dùng internal `view` state để switch từ `'unopened'` → `'opened'` mà không đóng/mở lại.

**Key insight from codebase research**:
- Backend `POST /api/kudos/secret-box/open` **đã tồn tại** (`src/app/api/kudos/secret-box/open/route.ts`) — không cần tạo mới
- `SecretBoxResult` type **đã tồn tại** trong `types/live-board.ts`
- Badge images **đã có sẵn** tại `public/assets/the-le/badge-*.png`
- `KudosSidebar` đã có `handleOpenSecretBox` nhưng chỉ fire toast — cần refactor để mở modal
- `WriteKudoModal` là modal shell hiện có — `SecretBoxModal` sẽ là standalone component (không dùng lại shell vì `aria-labelledby` hardcoded)

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router, React 19)
**Primary Dependencies**: React 19, TailwindCSS 4, Sonner (toast)
**Database**: PostgreSQL via Supabase (schema exists: `secret_boxes`, `badges`, `user_badges`)
**Testing**: Vitest + @testing-library/react
**State Management**: Local React hooks (existing pattern)
**API Style**: REST Route Handler (existing `POST /api/kudos/secret-box/open`)

> **Note on Server Actions**: Constitution §6 recommends Server Actions for mutations. However, the existing codebase already uses a Route Handler for this operation. To avoid refactoring existing, working backend code, we **keep the Route Handler** and call it via `fetch` from the client component — consistent with existing `KudosSidebar.handleOpenSecretBox` pattern.

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] TypeScript strict mode — tất cả types explicit, không dùng `any`
- [x] Feature-based architecture — component trong `src/features/kudos/components/`
- [x] `'use client'` chỉ dùng khi cần browser APIs / hooks
- [x] Không fetch data trong Server Component trực tiếp — Client Component dùng `fetch`
- [x] `next/image` cho tất cả images (box image, sparkle, badge icons)
- [x] Sonner toast cho feedback (existing pattern trong KudosSidebar)
- [x] Accessibility: ARIA labels, focus trap, keyboard nav (touch target 44×44px)
- [x] i18n via `useI18n()` — không hardcode text
- [x] Naming: PascalCase component, camelCase functions, kebab-case files

**Violations**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Dùng Route Handler thay Server Action | Backend đã implement sẵn, hoạt động đúng, không có lý do refactor | Server Action mới: sẽ duplicate logic |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: `SecretBoxModal` là self-contained modal (không dùng lại `WriteKudoModal` vì `aria-labelledby` hardcoded). Bao gồm cả overlay + content.
- **View State**: Internal `view: 'unopened' | 'opened'` — khi open success → set `view = 'opened'` + store badge result. "Opened" view implement ở spec riêng (out of scope here).
- **Styling**: Inline styles (consistent với existing components KudoCard, SpotlightBoard)
- **Animation**: CSS keyframe cho sparkle ambient glow, CSS transition cho modal enter/exit

### Backend Approach

- **Existing Route Handler**: `POST /api/kudos/secret-box/open` → không sửa
- **Response shape** (existing): `{ icon_name, icon_url, is_new, collected_count, total_types }`
- **Count source**: `stats.secret_boxes_unopened` từ `useKudosStats` (đã có trong `KudosSidebar`) — không cần endpoint riêng

### Integration Points

| Existing | Role |
|----------|------|
| `KudosSidebar` | Parent — mở/đóng modal, pass count, callback on success |
| `useKudosStats` + `refetch` | Re-fetch sau khi mở box thành công để cập nhật count |
| `POST /api/kudos/secret-box/open` | API call khi click hộp quà |
| `SecretBoxResult` type | Response type (đã có) |
| Sonner `toast` | Error feedback |
| `WriteKudoModal` pattern | Reference cho modal shell implementation |
| `var(--color-overlay)` CSS var | Overlay background (đã dùng trong WriteKudoModal) |

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/1466_7676-open-secret-box-chua-mo/
├── spec.md              ✅ Done
├── design-style.md      ✅ Done
├── plan.md              ← This file
└── tasks.md             (next step)
```

### Source Code

```text
# New files
src/features/kudos/components/SecretBoxModal.tsx   ← Main modal component

# Modified files
src/features/kudos/components/KudosSidebar.tsx     ← Mở modal thay vì fire toast
src/libs/i18n/locales/vi.json                       ← Thêm secretBox i18n keys (tiếng Việt)
src/libs/i18n/locales/en.json                       ← Thêm secretBox i18n keys (tiếng Anh)

# New assets needed
public/assets/kudos/secret-box-unopened.jpg        ← Hộp quà đóng (từ Figma)
public/assets/kudos/secret-box-sparkle.png         ← Sparkle effect (từ Figma)
```

### No New Dependencies Required

Tất cả dependencies đều đã có: React, next/image, Sonner, useI18n.

---

## Implementation Strategy

### Phase 0: Asset Preparation

Download 2 media assets từ Figma (Momorph `get_media_files`):
- `MM_MEDIA_box quà chưa mở` → `public/assets/kudos/secret-box-unopened.jpg`
- `MM_MEDIA_hiệu ứng box quà` → `public/assets/kudos/secret-box-sparkle.png`

> **Note**: Badge images (`badge-stay-gold.png`, etc.) đã có sẵn tại `public/assets/the-le/`.

### Phase 1: Foundation

1. **i18n keys** — Thêm vào `src/libs/i18n/locales/vi.json` (bản tiếng Việt) và `src/libs/i18n/locales/en.json` (bản tiếng Anh). `index.ts` chỉ là re-export, không chứa translation strings.
   ```
   secretBox.modal.title       → "KHÁM PHÁ SECRET BOX CỦA BẠN"
   secretBox.modal.instruction → "Click vào box để mở"
   secretBox.modal.countLabel  → "Secretbox chưa mở"
   secretBox.modal.close       → "Đóng"
   secretBox.modal.openBox     → "Mở Secret Box"
   secretBox.modal.errorOpen   → "Không thể mở Secret Box. Vui lòng thử lại."
   ```

2. **Type update** (nếu cần) — `SecretBoxResult` đã đủ fields. Thêm `SecretBoxView` type:
   ```ts
   export type SecretBoxView = 'unopened' | 'opened';
   ```

### Phase 2: Core Component — `SecretBoxModal`

File: `src/features/kudos/components/SecretBoxModal.tsx`

**Props**:
```ts
type SecretBoxModalProps = {
  unopenedCount: number;
  onClose: () => void;
  onSuccess: (result: SecretBoxResult) => void;
};
```

**Internal state**:
- `view: SecretBoxView` = `'unopened'`
- `isOpening: boolean` = `false`
- `openError: string | null` = `null`
- `result: SecretBoxResult | null` = `null`

**Structure**:
```
<div role="dialog" aria-modal aria-labelledby="secret-box-title">  ← Overlay + modal wrapper
  Header: Title + Close button (44×44px touch target)
  Divider
  B: Instruction text (hidden when count=0)
  C: Box image button (disabled when count=0 or isOpening)
      C.1: next/image gift box
      C.2: next/image sparkle (absolute overlay, CSS animation)
  Divider
  D: Count row (zero-padded 2 digits)
</div>
```

**Behavior**:
- Click overlay backdrop → `onClose()`
- Escape key → `onClose()`
- Focus trap (Tab/Shift+Tab)
- Body scroll lock
- Click box (enabled) → `handleOpen()`:
  - set `isOpening = true`
  - `POST /api/kudos/secret-box/open`
  - on success: set `result = data`, set `view = 'opened'` (slot for Phase 2 opened spec), call `onSuccess(data)`
  - on error: show `openError`, Sonner toast
  - finally: `isOpening = false`

### Phase 3: Integration — Update `KudosSidebar`

Refactor `KudosSidebar.tsx`:
- Add `isModalOpen: boolean` state
- Update `handleOpenSecretBox` → set `isModalOpen = true` (remove direct API call + toast)
- Add `handleModalSuccess` → calls `refetch()` to update count in sidebar
- Render `<SecretBoxModal>` conditionally when `isModalOpen = true`
- Pass `unopenedCount = stats.secret_boxes_unopened`

### Phase 4: Polish

- CSS keyframes for sparkle ambient glow animation
- Modal enter/exit transition (opacity + scale)
- Visual regression check at 375px, 768px, 1440px breakpoints

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: `SecretBoxModal` ↔ `KudosSidebar` (modal open/close/success flow)
- [x] **External dependencies**: `POST /api/kudos/secret-box/open` (mock in unit tests, real in integration)
- [x] **User workflows**: click box → API call → view transition → sidebar count updates

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Click box fires API; disabled when count=0; loading state prevents double-click |
| App ↔ External API | Yes | Mock `fetch` for `/api/kudos/secret-box/open`; test success + error responses |
| App ↔ Data Layer | No | Backend already tested |

### Mocking Strategy

| Dependency | Strategy | Rationale |
|------------|----------|-----------|
| `fetch /api/kudos/secret-box/open` | Mock (vi.fn) | Route Handler tested separately |
| `useI18n` | Real | Lightweight, no side effects |
| `next/image` | Mock | Avoid SSR issues in Vitest |

### Test Scenarios Outline

1. **Happy Path**
   - [ ] Modal renders với count > 0: instruction visible, box clickable
   - [ ] Click box → loading state aktif → API called → `view = 'opened'` on success
   - [ ] `onSuccess` callback called with result data
   - [ ] `onClose` called when click overlay/X/Escape

2. **Error Handling**
   - [ ] API error → toast shown, box re-enabled, view stays `'unopened'`
   - [ ] Double-click prevented while `isOpening = true`

3. **Edge Cases**
   - [ ] count=0: instruction hidden, box disabled, click has no effect
   - [ ] count number zero-padded: 1 → "01", 5 → "05"

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| SecretBoxModal component | 80%+ | High |
| KudosSidebar integration | 70%+ | Medium |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Figma assets not downloadable via Momorph | Medium | Medium | Use placeholder image; request from designer |
| `icon_url` from API returns null (badge has no image yet) | Medium | Low | Fallback to badge name text or `public/assets/the-le/badge-*.png` mapping by slug |
| CSS animation causes performance issues | Low | Low | Use `will-change: opacity, transform`; disable for `prefers-reduced-motion` |
| `KudosSidebar` refactor breaks existing open flow | Low | Medium | Keep `handleOpenSecretBox` signature — only change body |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed
- [x] `spec.md` reviewed and clarifications resolved
- [x] Backend `POST /api/kudos/secret-box/open` working (verified in codebase)
- [x] Badge images present in `public/assets/the-le/`
- [ ] Figma assets downloaded: `secret-box-unopened.jpg`, `secret-box-sparkle.png`

### External Dependencies

- None (no new packages needed)

---

## Open Questions

- [ ] `icon_url` trong API response: server trả về URL tuyệt đối hay relative path? Cần verify để biết cách render `<Image src={icon_url}>` (cần `unoptimized` hay không)
- [ ] `opened` view (Phase 2 spec): sau khi set `view = 'opened'`, render badge reveal UI từ frame nào? → cần spec "Open secret box - đã mở" trước khi implement view transition

---

## Next Steps

After plan approval:
1. **Run** `/momorph.tasks` to generate task breakdown
2. **Begin Phase 0** — download assets
3. **Implement** following phase order: 0 → 1 → 2 → 3 → 4

---

## Notes

- `WriteKudoModal` (`src/features/kudos/components/WriteKudoModal.tsx`) là reference implementation tốt cho modal pattern (focus trap, scroll lock, Escape, backdrop click) — `SecretBoxModal` sẽ dùng cùng approach nhưng tự chứa header + content
- CSS variable `var(--color-overlay)` đã được define và dùng trong `WriteKudoModal` — dùng lại cho overlay của `SecretBoxModal`
- Font sizes từ Figma (~0.7857× scale) đã được quy về giá trị chuẩn trong `design-style.md`: 13px, 25px, 29px
