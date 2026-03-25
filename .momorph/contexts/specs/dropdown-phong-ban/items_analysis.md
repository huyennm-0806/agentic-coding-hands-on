# Items Analysis - Dropdown-Phong-Ban

## Screen Context
- **Screen Purpose:** Dropdown cho phép người dùng lọc danh sách Kudos theo phòng ban của người nhận. Hiển thị danh sách các phòng ban trong tổ chức.
- **Target User Type:** Tất cả người dùng đã đăng nhập vào hệ thống SAA 2025 (IT / Digital service).

## ⚠️ CRITICAL: Department Data Mismatch

**Design Figma** liệt kê **50 phòng ban** với tên viết tắt nội bộ Sun* (CTO, SPD, FCOV, CEVC1, CEVC2, STVC, OPD, ...).

**Codebase (DB seed)** chỉ có **6 phòng ban** placeholder bằng tiếng Anh:
| ID | Name | Slug |
|----|------|------|
| 1 | Engineering | engineering |
| 2 | Design | design |
| 3 | Product | product |
| 4 | Quality Assurance | quality-assurance |
| 5 | Human Resources | human-resources |
| 6 | Marketing | marketing |

**DB Schema:** Bảng `departments` (id, name, slug, created_at) đã tồn tại. Bảng `users` có FK `department_id` → `departments(id)` với index.

**Quyết định (CONFIRMED):** Lấy dynamic từ DB. Seed data đã được cập nhật với 50 phòng ban thật từ design Figma vào `supabase/seeds/common/001_seed_users.sql`. Dropdown query trực tiếp từ bảng `departments`.

**Khác với Hashtag filter:** Phòng ban lấy từ DB (không hardcode) vì:
- Danh sách lớn (50 items) và có thể thay đổi
- Đã có bảng `departments` trong schema
- User đã có FK `department_id`

---

### Item A: Dropdown-List (`563:8027`)

- hasChildren: true
- Name JP: 部門フィルタードロップダウン
- Name Trans: Department Filter Dropdown List
- Item Type: dropdown
- Item Subtype:
- Button Type:
- Data Type: integer
- Format: none
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action: on_click
- Transition Note: Mở/đóng danh sách phòng ban để lọc; không chuyển trang
- Database Table: departments
- Database Column: id, name
- Database Note: Danh sách lấy từ bảng departments. Lọc Kudos qua users.department_id của người nhận.

Validation Note:

Description:
Purpose and Context
Dropdown panel hiển thị danh sách phòng ban trong tổ chức. Chế độ single-select — người dùng chọn một phòng ban để lọc Kudos theo phòng ban của người nhận. Danh sách phòng ban được lấy từ bảng `departments` trong DB.

Display Elements:
  - Container: Khung dropdown với viền vàng gold; nền tối; bo góc 8px; padding 6px (cùng design system với Hashtag filter và Language dropdown)
  - Children: Danh sách các item phòng ban; mỗi item hiển thị tên viết tắt phòng ban (ví dụ: "CEVC2"; "OPD"; "Infra")
  - Trigger button (khi đóng): Hiển thị phòng ban đang chọn hoặc placeholder mặc định + icon chevron
  - Scrollable: Danh sách có thể cuộn (cần thiết vì có nhiều phòng ban; design hiển thị 50 items)

Function & Logic:
  - Chế độ chọn: Single-select — chỉ chọn 1 phòng ban tại một thời điểm
  - Click trigger button: Mở dropdown panel hiển thị toàn bộ danh sách phòng ban
  - Click bên ngoài dropdown: Đóng dropdown
  - Phím Escape: Đóng dropdown
  - Click một item phòng ban: Chọn phòng ban đó làm bộ lọc; đóng dropdown; gọi API với query param `department_id` để lấy Kudos đã lọc
  - Lọc server-side: Gọi API GET /api/kudos?department_id={id} — server join kudos → users (receiver) → filter by department_id; trả về Kudos đã lọc
  - Deselect: Click lại vào item đang chọn để bỏ lọc; gọi API không có department_id để lấy toàn bộ Kudos
  - Empty state: Khi không có Kudos nào của phòng ban đã chọn; hiển thị "Không có Kudos nào trong phòng ban này." (EN: "No Kudos found for this department.")
  - Không có search/tìm kiếm trong dropdown
  - State: Item đang được chọn có nền highlight gold tint và hiệu ứng text-shadow glow
  - Nguồn dữ liệu: Danh sách phòng ban được lấy từ DB (bảng departments); không hardcode

Candidate QA (đã giải đáp):
- [RESOLVED] Danh sách 50 phòng ban là chính thức — đã seed vào DB.
- [RESOLVED] Lấy dynamic từ DB; query bảng departments.

Candidate QA (đã giải đáp tất cả):
- [RESOLVED] Lọc server-side (API call với query param department_id) — tối ưu hơn vì 50 phòng ban + nhiều Kudos.
- [RESOLVED] Không cần search trong dropdown.

---

### Item A.1: Phòng ban 1 (`I563:8027;563:7956`)

- hasChildren: false
- Name JP: 選択済み部門項目
- Name Trans: Selected Department Item
- Item Type: button
- Item Subtype:
- Button Type: text_only
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action: on_click
- Transition Note: Deselect phòng ban; bỏ bộ lọc; hiển thị lại toàn bộ Kudos
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Item phòng ban trong trạng thái đang được chọn (selected). Hiển thị "CEVC2" với hiệu ứng glow.

Display Elements:
  - Label: Text tên phòng ban (ví dụ: "CEVC2"); font Montserrat; weight 700; size 16px; line-height 24px; letter-spacing 0.5px
  - Layout: Flex row; gap 4px; padding 16px; height 56px
  - State visual: Nền gold tint rgba(255; 234; 158; 0.1); border-radius 4px; text có text-shadow glow vàng

Function & Logic:
  - Click: Deselect phòng ban này; bỏ bộ lọc; hiển thị lại toàn bộ Kudos
  - Hover: Hiển thị nền highlight nhẹ
  - State selected: Nền gold tint + text glow — phân biệt rõ với item chưa chọn

Candidate QA:

---

### Item A.2: Phòng ban 2 (`I563:8027;563:7957`)

- hasChildren: false
- Name JP: 未選択部門項目
- Name Trans: Unselected Department Item
- Item Type: others
- Item Subtype: list_item
- Button Type:
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action: on_click
- Transition Note: Chọn phòng ban này làm bộ lọc; đóng dropdown; lọc danh sách Kudos
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Item phòng ban trong trạng thái chưa được chọn (unselected). Hiển thị "CEVC3" trên nền tối.

Display Elements:
  - Label: Text tên phòng ban (ví dụ: "CEVC3"); font Montserrat; weight 700; size 16px; line-height 24px; letter-spacing 0.5px; màu trắng
  - Layout: Flex row; gap 4px; padding 16px; height 56px; nền transparent

Function & Logic:
  - Click: Chọn phòng ban làm bộ lọc; đóng dropdown; lọc Kudos theo department_id của người nhận
  - Hover: Hiển thị nền highlight nhẹ
  - State unselected: Nền transparent; text trắng không glow
  - State selected: Chuyển sang nền gold tint + text glow (giống item A.1)

Candidate QA:

---

### Item A.3: Phòng ban 3 (`I563:8027;563:7958`)

- hasChildren: false
- Name JP: 部門項目（例）
- Name Trans: Department Item (Example)
- Item Type: others
- Item Subtype: list_item
- Button Type:
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action: on_click
- Transition Note: Chọn phòng ban này làm bộ lọc; đóng dropdown; lọc danh sách Kudos
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Item phòng ban trong trạng thái chưa được chọn. Hiển thị "CEVC4". Đây là ví dụ mẫu — trong thực tế mỗi item sẽ hiển thị tên phòng ban khác nhau từ bảng departments trong DB.

Display Elements:
  - Label: Text tên phòng ban; font Montserrat; weight 700; size 16px; line-height 24px; letter-spacing 0.5px; màu trắng
  - Layout: Flex row; gap 4px; padding 16px; height 56px; nền transparent

Function & Logic:
  - Click: Chọn phòng ban làm bộ lọc; đóng dropdown; lọc Kudos theo department_id
  - Hover: Hiển thị nền highlight nhẹ
  - State: Giống A.2 (unselected mặc định; selected khi được chọn)

Candidate QA:
