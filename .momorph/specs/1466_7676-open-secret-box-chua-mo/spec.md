# Feature Specification: Open Secret Box - Chưa Mở (Unopened State)

**Frame ID**: `1466:7676`
**Frame Name**: `Open secret box- chưa mở`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-20
**Status**: Reviewed

---

## Overview

Modal "Khám Phá Secret Box" là tính năng gamification trong SAA 2025 cho phép Sunner mở các hộp quà bí ẩn (Secret Box) để nhận huy hiệu (Badge) ngẫu nhiên. Màn hình này hiển thị trạng thái **chưa mở**: user thấy hộp quà đóng và có thể click để mở.

Secret Box được tích lũy khi:
- Nhận Kudos từ người khác (`source = 'kudo_received'`)
- Gửi Kudos cho người khác (`source = 'kudo_sent'`)
- Bonus từ admin (`source = 'bonus'`)

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Mở Secret Box để nhận Badge (Priority: P1)

User có ít nhất 1 Secret Box chưa mở. Họ mở modal, thấy hộp quà với hướng dẫn "Click vào box để mở", click vào box và nhận 1 badge ngẫu nhiên.

**Why this priority**: Đây là luồng chính của tính năng — không có luồng này thì tính năng không có giá trị.

**Independent Test**: Mock `secret_boxes` table với 1 bản ghi `is_opened = false`. Kiểm tra rằng modal hiển thị, click box gọi API open, nhận badge response.

**Acceptance Scenarios**:

1. **Given** user có ≥1 secret box chưa mở, **When** modal mở, **Then** hiển thị hộp quà đóng, text "Click vào box để mở", số box chưa mở ở footer
2. **Given** modal đang hiển thị hộp quà chưa mở, **When** user click vào ảnh hộp quà, **Then** gọi Server Action `openSecretBoxAction`, nhận badge ngẫu nhiên và **modal chuyển nội dung** sang trạng thái "đã mở" (cùng 1 modal component, không đóng/mở lại)
3. **Given** API mở box thành công, **When** response trả về, **Then** số "Secretbox chưa mở" giảm đi 1
4. **Given** box image visible, **When** user hover lên box, **Then** cursor chuyển thành `pointer` để gợi ý có thể click

---

### User Story 2 - Trạng thái hết box (0 box chưa mở) (Priority: P2)

User mở modal nhưng không còn secret box nào chưa mở. Modal hiển thị hộp quà bị disabled, text hướng dẫn ẩn, số "00" ở footer.

**Why this priority**: Edge case quan trọng — tránh bug khi user cố click box rỗng.

**Independent Test**: Mock `secret_boxes` table với `count = 0` cho user. Kiểm tra box disabled, không gọi API khi click.

**Acceptance Scenarios**:

1. **Given** user có 0 secret box chưa mở, **When** modal mở, **Then** text "Click vào box để mở" bị ẩn, số đếm hiển thị "00"
2. **Given** user có 0 secret box, **When** user click vào ảnh hộp quà, **Then** không xảy ra action (box disabled, không gọi API)
3. **Given** box bị disabled, **When** hover lên box, **Then** cursor là `default` (không phải `pointer`)

---

### User Story 3 - Đóng modal (Priority: P2)

User có thể đóng modal bất kỳ lúc nào bằng nút X ở góc trên phải.

**Why this priority**: Standard UX requirement cho mọi modal.

**Independent Test**: Render modal, click nút X, kiểm tra modal unmount/hidden.

**Acceptance Scenarios**:

1. **Given** modal đang mở, **When** user click nút X, **Then** modal đóng lại
2. **Given** modal đang mở, **When** user nhấn Escape, **Then** modal đóng lại
3. **Given** modal đang mở, **When** user click overlay bên ngoài, **Then** modal đóng lại

---

### User Story 4 - Loading state khi mở box (Priority: P2)

Trong khi API đang xử lý, box không thể click nhiều lần liên tiếp.

**Why this priority**: Tránh duplicate API calls.

**Independent Test**: Mock API với delay 500ms, kiểm tra box disabled trong khi loading.

**Acceptance Scenarios**:

1. **Given** user đã click box, **When** API đang pending, **Then** box hiển thị loading indicator và không thể click lại
2. **Given** API thất bại, **When** error response trả về, **Then** toast error hiển thị và box trở lại trạng thái có thể click

---

### Edge Cases

- Nếu user có nhiều tab mở cùng lúc và mở box trên tab khác → số đếm cần cập nhật đúng (refetch sau khi mở)
- Nếu API trả về lỗi do hết box (race condition) → hiển thị error toast, refresh count
- Badge probability tổng = 100%: Stay Gold 30%, Flow to Horizon 25%, Touch of Light 20%, Beyond the Boundary 10%, Revival 10%, Root Further 5%
- Số đếm hiển thị 2 chữ số (zero-padded): "01", "05", "12"

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| **A - Modal Header** | `1466:7677` | Title "KHÁM PHÁ SECRET BOX CỦA BẠN" + nút X đóng | Nút X: đóng modal |
| **A.1 - Title Text** | `1466:7678` | Gold bold uppercase text | Static display |
| **A.2 - Close Button** | `1466:7679` | Icon X 19×19px góc trên phải | Click: đóng modal |
| **Divider Top** | `1466:7680` | Đường kẻ ngang 626×1px `#2E3940` | Static |
| **B - Instruction** | `1466:7681` | Text "Click vào box để mở" căn giữa | Ẩn khi count=0 |
| **C - Box Image** | `1466:7684` | Ảnh hộp quà đóng + hiệu ứng sparkle | Click: gọi API mở box; disabled khi count=0 |
| **C.1 - Gift Box** | `1466:7686` | Ảnh hộp quà chưa mở (558×558px) | - |
| **C.2 - Sparkle Effect** | `1466:7685` | Hiệu ứng ánh sáng vàng (546×546px) | Animation sparkle |
| **Divider Bottom** | `1466:7688` | Đường kẻ ngang 626×1px `#2E3940` | Static |
| **D - Unopened Count** | `1466:7689` | Số box chưa mở: số lớn vàng + label trắng | Cập nhật sau mỗi lần mở |

### Navigation Flow

- **From**: `KudosSidebar` component → `StatsOverview` section → nút "Mở Secret Box" (`OpenSecretBoxButton`, node `2940:13497`) trên trang `/kudos`
- **To**: Open Secret Box - Đã Mở (sau khi click box thành công → chuyển sang màn kết quả)
- **Triggers**:
  - Click "Mở Secret Box" button → mở modal này
  - Click hộp quà → gọi API → chuyển sang màn đã mở
  - Click X / Escape / overlay → đóng modal

### Visual Requirements

- Modal là dialog overlay trên trang hiện tại (không navigate route mới)
- Background overlay: `rgba(0, 0, 0, 0.7)` che phủ nội dung phía sau
- Modal căn giữa màn hình (horizontally + vertically)
- Hiệu ứng sparkle trên hộp quà: subtle animation (glow/pulse)
- Responsive: modal có max-width, co lại trên mobile
- Accessibility:
  - Focus trap trong modal (Tab/Shift+Tab không ra ngoài)
  - `role="dialog"`, `aria-modal="true"`, `aria-labelledby` trỏ đến title
  - Close button phải có `aria-label="Đóng"` (icon-only button)
  - Close button: visual 19×19px nhưng **touch target tối thiểu 44×44px** (WCAG 2.5.5) — dùng padding hoặc pseudo-element
  - Box image khi disabled: `aria-disabled="true"`, không nhận focus
  - Box image khi enabled: `role="button"`, `aria-label="Mở Secret Box"`, nhận focus bằng Tab, kích hoạt bằng Enter/Space

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST hiển thị số Secret Box chưa mở chính xác từ database
- **FR-002**: System MUST disable click và ẩn text hướng dẫn khi user có 0 box chưa mở
- **FR-003**: Users MUST be able to mở 1 Secret Box bằng cách click vào ảnh hộp quà
- **FR-004**: System MUST xử lý badge probability: Stay Gold 30%, Flow to Horizon 25%, Touch of Light 20%, Beyond the Boundary 10%, Revival 10%, Root Further 5%
- **FR-005**: System MUST cập nhật số đếm sau khi mở box thành công
- **FR-006**: System MUST hiển thị loading state khi API đang xử lý (prevent double-click)
- **FR-007**: Users MUST be able to đóng modal bằng nút X, Escape, hoặc click overlay

### Technical Requirements

- **TR-001**: `openSecretBoxAction` phải atomic — nếu DB fail, không ghi nhận badge đã nhận (Supabase transaction)
- **TR-002**: Badge được assign server-side (không client-side random) để đảm bảo probability đúng
- **TR-003**: Server Action phải validate input với Zod trước khi truy cập DB
- **TR-004**: Response thời gian < 2s trong điều kiện bình thường
- **TR-005**: Close button touch target ≥ 44×44px (WCAG 2.5.5) — visual 19×19px, tap area expanded bằng padding

### Key Entities *(data)*

- **`secret_boxes`**: `id`, `user_id`, `source` (`kudo_received`|`kudo_sent`|`bonus`), `source_kudo_id`, `is_opened`, `opened_at`, `badge_id`, `created_at`
- **`badges`**: `id`, `name`, `slug`, `description`, `image_url`, `probability`
- **`user_badges`**: `id`, `user_id`, `badge_id`, `opened_at`

---

## State Management

### Local Component State (`SecretBoxModal`)

| State | Type | Initial | Description |
|-------|------|---------|-------------|
| `unopenedCount` | `number` | fetched on mount | Số box chưa mở, cập nhật sau khi mở |
| `isLoadingCount` | `boolean` | `true` | Loading khi fetch count lần đầu |
| `isOpening` | `boolean` | `false` | True khi Server Action đang chạy (prevent double-click) |
| `openError` | `string \| null` | `null` | Error message từ Server Action |

### Loading & Error States

| State | UI Behavior |
|-------|-------------|
| `isLoadingCount = true` | Hiển thị skeleton/spinner ở vị trí count, box chưa clickable |
| `isOpening = true` | Box disabled, spinner overlay trên box image |
| `openError != null` | Toast error hiển thị (Sonner), box re-enabled |
| `unopenedCount = 0` | Box disabled, instruction text ẩn |

### Modal View State

| `view` value | UI hiển thị |
|-------------|-------------|
| `'unopened'` | Frame này (hộp quà đóng) |
| `'opened'` | Frame "đã mở" (badge reveal) — spec riêng |

Thêm state `view: 'unopened' \| 'opened'` vào component. Khi Server Action thành công → set `view = 'opened'` + lưu badge data để render màn tiếp theo.

### No Global State Needed
- Count không cần cache global — chỉ dùng trong modal
- Sau khi mở thành công, parent component (`KudosSidebar`) cần re-fetch count để cập nhật nút "Open Secret Box" ngoài modal → dùng callback `onSuccess(badge)` truyền từ parent

---

## API Dependencies

> **Note (Constitution)**: Mutations phải dùng **Server Actions** (`features/kudos/actions.ts`), không phải REST Route Handlers. Reads (GET) có thể dùng Route Handler hoặc Server Component fetch.

| Operation | Type | Path | Purpose | Status |
|-----------|------|------|---------|--------|
| Lấy số box chưa mở | Route Handler `GET` | `/api/secret-boxes/count` | Initial count khi modal mở | New |
| Mở 1 secret box | **Server Action** | `features/kudos/actions.ts → openSecretBoxAction` | Atomic: mark opened + assign badge | New |

**Server Action** `openSecretBoxAction()`:
- Input: none (user lấy từ session server-side)
- Validation: Zod schema xác nhận user đã login, có box chưa mở
- DB: transaction — `UPDATE secret_boxes SET is_opened=true, badge_id=X, opened_at=NOW()` + `INSERT INTO user_badges`
- Return type:
```ts
type OpenSecretBoxResult =
  | { success: true; badge: Badge; remaining_count: number }
  | { success: false; error: string }
```

**Route Handler** `GET /api/secret-boxes/count`:
- Auth: session required
- Response: `{ count: number }`
- Supabase query: `select count(*) from secret_boxes where user_id = auth.uid() and is_opened = false`

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: User có thể mở box và nhận badge trong < 3s từ lúc click
- **SC-002**: Số đếm hiển thị chính xác sau mỗi lần mở (không cần refresh trang)
- **SC-003**: Badge distribution theo đúng probability sau 1000 lần mở (tolerance ±5%)
- **SC-004**: 0 double-open: mỗi box chỉ được mở 1 lần duy nhất

---

## Out of Scope

- Màn hiển thị kết quả sau khi mở box (→ "Open secret box - đã mở" là frame riêng)
- Lịch sử các badge đã nhận
- Animation chi tiết khi mở box (chỉ transition sang màn kết quả)
- Admin flow tạo/quản lý secret boxes

---

---

## Clarification — Đã giải quyết

- ~~Q1~~: Modal **chuyển nội dung** trong cùng component (`view: 'unopened' → 'opened'`). ✅
- ~~Q2~~: Node `about link` (1466:7687) không visible → bỏ qua, không implement. ✅
- ~~Q3~~: Overlay color `rgba(0,0,0,0.7)` — giữ nguyên. ✅

---

## Dependencies

- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)
- [x] Constitution document exists (`.momorph/guidelines/constitution.md`)
- [ ] API specifications available (`.momorph/contexts/api-docs.yaml`)
- [x] Database design completed (`supabase/migrations/20260316070748_init_schema.sql`)

---

## Notes

- Modal này hiển thị **trạng thái chưa mở**. Sau khi mở thành công, **cùng 1 modal component chuyển nội dung** sang trạng thái "đã mở" (không close + open modal mới). Trạng thái "đã mở" được define trong frame Figma riêng.
- Badge probability được implement server-side bằng weighted random selection
- File ảnh hộp quà: `MM_MEDIA_box quà chưa mở` (cần asset từ thiết kế — xem `.momorph/specs/1466_7676-open-secret-box-chua-mo/assets/`)
- File ảnh sparkle effect: `MM_MEDIA_hiệu ứng box quà` (cần asset từ thiết kế)
- Figma node `1466:7687` tên `about link` (457×14px) trong `C_Box image` — không visible, không được nhận dạng → bỏ qua, không implement
- Close button visual 19×19px — implementation phải expand touch area lên 44×44px để đáp ứng WCAG 2.5.5
