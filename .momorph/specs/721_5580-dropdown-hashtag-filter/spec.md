# Spec: Dropdown Hashtag Filter

**Frame:** Dropdown Hashtag filter (721:5580)
**Status:** Reviewed
**Language:** Vietnamese / English (i18n)

---

## 1. Overview

Dropdown cho phép người dùng lọc danh sách Kudos trên trang chủ theo hashtag. Sử dụng **cùng danh sách hashtag** đã được dùng khi tạo Kudos (module `src/features/kudos/constants.ts`), đảm bảo tính nhất quán trong toàn bộ hệ thống.

### ⚠️ CRITICAL: Hashtag List Mismatch (Resolved)

**Vấn đề phát hiện khi review:**
- Design Figma liệt kê **13 hashtag** bằng tiếng Việt (#Toàn diện, #Giỏi chuyên môn, #Hiệu suất cao, ...)
- Codebase hiện có **8 hashtag** bằng tiếng Anh (#High-performing, #BE PROFESSIONAL, #BE OPTIMISTIC, ...)
- DB seed data cũng chỉ có 8 hashtag (bảng `hashtags`, IDs 1-8)

**Quyết định:** Dropdown filter **PHẢI sử dụng cùng danh sách `HASHTAG_LIST`** từ `src/features/kudos/constants.ts` (8 hashtag hiện tại) — vì đây là các hashtag thực sự được gắn vào Kudos khi tạo. Nếu filter dùng danh sách khác thì sẽ không match được Kudos nào.

**Danh sách hashtag hiện tại (nguồn chính thức):**

| ID | Name | Slug |
|----|------|------|
| 1 | #High-performing | high-performing |
| 2 | #BE PROFESSIONAL | be-professional |
| 3 | #BE OPTIMISTIC | be-optimistic |
| 4 | #BE A TEAM | be-a-team |
| 5 | #THINK OUTSIDE THE BOX | think-outside-the-box |
| 6 | #GET RISKY | get-risky |
| 7 | #GO FAST | go-fast |
| 8 | #WASSHOI | wasshoi |

---

## 2. User Stories

### US-1: Lọc Kudos theo hashtag

**As a** người dùng đã đăng nhập,
**I want to** chọn một hashtag từ dropdown filter,
**So that** tôi chỉ thấy các Kudos có gắn hashtag đó.

**Acceptance Scenarios:**

**Scenario 1: Chọn hashtag để lọc**
- Given: Trang hiển thị danh sách Kudos và dropdown hashtag filter
- When: Người dùng click trigger button để mở dropdown
- Then: Hiển thị danh sách 8 hashtag trong dropdown panel
- When: Người dùng click vào "#BE PROFESSIONAL"
- Then: Dropdown đóng lại; danh sách Kudos chỉ hiển thị các Kudos có gắn "#BE PROFESSIONAL"; trigger button hiển thị "#BE PROFESSIONAL"

**Scenario 2: Bỏ lọc (deselect)**
- Given: Đang lọc Kudos theo "#WASSHOI"
- When: Người dùng mở dropdown và click lại vào "#WASSHOI" (item đang selected)
- Then: Bỏ lọc; hiển thị lại toàn bộ Kudos; trigger button trở về trạng thái mặc định

**Scenario 3: Chuyển hashtag**
- Given: Đang lọc theo "#GO FAST"
- When: Người dùng mở dropdown và click "#BE A TEAM"
- Then: Lọc chuyển sang "#BE A TEAM"; "#GO FAST" bị bỏ chọn (single-select)

**Scenario 4: Không có Kudos khớp**
- Given: Người dùng chọn hashtag mà không có Kudos nào gắn
- Then: Hiển thị empty state: "Không có Kudos nào với hashtag này." (VI) / "No Kudos found for this hashtag." (EN)

**Scenario 5: Đóng dropdown không chọn**
- Given: Dropdown đang mở
- When: Người dùng click bên ngoài dropdown HOẶC nhấn Escape
- Then: Dropdown đóng; bộ lọc không thay đổi

---

## 3. UI Components

### 3.1 Trigger Button
- Hiển thị khi dropdown đóng
- Nội dung: Hashtag đang chọn (hoặc placeholder mặc định nếu chưa chọn) + icon chevron
- Click: Mở dropdown panel
- Chevron rotate 180° khi dropdown mở

### 3.2 Dropdown Panel
- Container: Viền gold `#998C5F`, nền `#00070C`, border-radius 8px, padding 6px
- Chứa danh sách 8 item hashtag
- Scrollable khi vượt quá chiều cao tối đa
- Đóng khi: click bên ngoài, nhấn Escape, hoặc chọn item

### 3.3 Hashtag Item (Selected)
- Nền: `rgba(255, 234, 158, 0.1)`, border-radius 4px
- Text: Montserrat 700, 16px, white, text-shadow glow vàng (`0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287`)
- Height: 56px, padding: 16px
- Click: Deselect hashtag, bỏ bộ lọc

### 3.4 Hashtag Item (Unselected)
- Nền: transparent, border-radius 4px
- Text: Montserrat 700, 16px, white, không glow
- Height: 56px, padding: 16px
- Hover: nền `rgba(255,255,255,0.1)`
- Click: Chọn hashtag, áp dụng bộ lọc

### 3.5 Empty State
- Hiển thị khi filter không trả về Kudos nào
- Text: `t('kudosFilter.emptyState')` — "Không có Kudos nào với hashtag này." / "No Kudos found for this hashtag."

---

## 4. Data Requirements

### 4.1 Input Data
- **Hashtag list:** Import từ `HASHTAG_LIST` (`src/features/kudos/constants.ts`) — type `HashtagItem[]`
- **Kudos list:** Danh sách Kudos hiện tại đang hiển thị trên trang (cần có `hashtag_ids` hoặc `hashtags` trong mỗi Kudos)

### 4.2 State Management
- `selectedHashtag: HashtagItem | null` — hashtag đang được chọn (null = không lọc)
- `isOpen: boolean` — dropdown đang mở/đóng
- Lọc thực hiện **client-side**: filter array Kudos theo `selectedHashtag.id`

### 4.3 Filter Logic (Client-side)
```
if (selectedHashtag === null) {
  // Hiển thị toàn bộ Kudos
  filteredKudos = allKudos;
} else {
  // Lọc Kudos có chứa hashtag_id đã chọn
  filteredKudos = allKudos.filter(kudo =>
    kudo.hashtag_ids.includes(selectedHashtag.id)
  );
}
```

### 4.4 Shared Data Source
- **CRITICAL:** Dropdown filter và HashtagSelector (khi tạo Kudos) **PHẢI dùng cùng `HASHTAG_LIST`** từ `src/features/kudos/constants.ts`
- Type `HashtagItem` đã có sẵn tại `src/features/kudos/types.ts`
- Không tạo danh sách hashtag riêng cho filter

---

## 5. i18n Keys (Cần thêm)

```json
{
  "kudosFilter.placeholder": "Chọn hashtag" / "Select hashtag",
  "kudosFilter.ariaLabel": "Lọc Kudos theo hashtag" / "Filter Kudos by hashtag",
  "kudosFilter.emptyState": "Không có Kudos nào với hashtag này." / "No Kudos found for this hashtag."
}
```

---

## 6. Navigation & Integration

### Entry Point
- Dropdown nằm trên trang có danh sách Kudos (trang chủ hoặc trang Kudos)
- Không chuyển trang khi filter; chỉ cập nhật danh sách Kudos hiển thị

### Keyboard Navigation
- Tab: Focus trigger button
- Enter/Space: Mở/đóng dropdown
- ArrowDown/ArrowUp: Di chuyển giữa các item trong dropdown
- Escape: Đóng dropdown
- Enter: Chọn item đang focus

### Accessibility
- `role="listbox"` cho dropdown panel
- `role="option"` + `aria-selected` cho mỗi item
- `aria-expanded` trên trigger button
- `aria-label` cho trigger button: `t('kudosFilter.ariaLabel')`

---

## 7. Edge Cases

| Case | Behavior |
|------|----------|
| Kudos chưa load xong | Dropdown vẫn mở được nhưng filter chỉ áp dụng sau khi Kudos load xong |
| Tất cả Kudos khớp hashtag | Hiển thị toàn bộ (không thay đổi gì) |
| Không có Kudos nào khớp | Hiển thị empty state |
| Chỉ có 1 Kudos khớp | Hiển thị 1 Kudos |
| Deselect hashtag | Quay lại hiển thị toàn bộ Kudos |
| Rapid click (chọn liên tục) | Single-select; chỉ giá trị cuối cùng được áp dụng |

---

## 8. File Structure (Đề xuất)

```
src/features/kudos/components/
  HashtagFilter.tsx          ← Component dropdown filter mới
  HashtagFilterItem.tsx      ← (Optional) Item trong dropdown

src/features/kudos/constants.ts  ← HASHTAG_LIST (đã có, dùng chung)
src/features/kudos/types.ts      ← HashtagItem (đã có, dùng chung)

src/libs/i18n/locales/vi.json    ← Thêm keys kudosFilter.*
src/libs/i18n/locales/en.json    ← Thêm keys kudosFilter.*
```
