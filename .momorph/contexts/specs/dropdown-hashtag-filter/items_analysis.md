# Items Analysis - Dropdown-Hashtag-Filter

## Screen Context
- **Screen Purpose:** Dropdown panel hiển thị danh sách các hashtag để lọc nội dung Kudos trên trang chủ hoặc trang Kudos. Người dùng chọn một hashtag để xem các Kudos có gắn hashtag đó.
- **Target User Type:** Tất cả người dùng đã đăng nhập vào hệ thống SAA 2025 (IT / Digital service).

---

### Item A: Dropdown-List (`563:8026`)

- hasChildren: true
- Name JP: ハッシュタグフィルタードロップダウン
- Name Trans: Hashtag Filter Dropdown List
- Item Type: dropdown
- Item Subtype:
- Button Type:
- Data Type: string
- Format: none
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action: on_click
- Transition Note: Mở/đóng danh sách hashtag để lọc; không chuyển trang
- Database Table: -
- Database Column: -
- Database Note: Danh sách hashtag được hardcode. Giá trị chọn được dùng để lọc danh sách Kudos phía client-side.

Validation Note:

Description:
Purpose and Context
Dropdown panel hiển thị danh sách các hashtag hardcode trong hệ thống. Chế độ single-select — người dùng chọn một hashtag để lọc danh sách Kudos phía client-side theo chủ đề tương ứng.

Display Elements:
  - Container: Khung dropdown với viền vàng gold; nền tối; bo góc 8px; padding 6px
  - Children: Danh sách các item hashtag (A.1 Tag1; A.2 Tag2; A.3 Tag3; ...). Mỗi item hiển thị text hashtag (ví dụ: "#Dedicated"; "#Inspring")
  - Trigger button (khi đóng): Hiển thị hashtag đang chọn hoặc placeholder mặc định + icon chevron
  - Scrollable: Danh sách có thể cuộn khi số lượng hashtag vượt quá chiều cao hiển thị

Function & Logic:
  - Chế độ chọn: Single-select — chỉ được chọn 1 hashtag tại một thời điểm
  - Click trigger button: Mở dropdown panel hiển thị toàn bộ danh sách hashtag
  - Click bên ngoài dropdown: Đóng dropdown
  - Phím Escape: Đóng dropdown
  - Click một item hashtag: Chọn hashtag đó làm bộ lọc; đóng dropdown; danh sách Kudos được lọc ngay lập tức phía client-side
  - Lọc client-side: Danh sách Kudos hiện tại được filter trực tiếp trên client theo hashtag đã chọn; không gọi API
  - Empty state: Khi không có Kudos nào khớp với hashtag đã chọn; hiển thị thông báo "Không có Kudos nào với hashtag này." (EN: "No Kudos found for this hashtag.")
  - Không có nút "Xóa bộ lọc" / "Tất cả" — để bỏ lọc; người dùng click lại vào hashtag đang chọn (deselect)
  - State: Item đang được chọn có nền highlight gold tint và hiệu ứng text-shadow glow để phân biệt với các item chưa chọn
  - Nguồn dữ liệu: Danh sách 13 hashtag được hardcode (không lấy từ API/DB)

Danh sách 8 hashtag (hardcoded — dùng chung với HashtagSelector khi tạo Kudos):
⚠️ REVIEW FIX: Design Figma liệt kê 13 hashtag tiếng Việt nhưng codebase chỉ có 8 hashtag tiếng Anh.
Filter PHẢI dùng cùng HASHTAG_LIST từ src/features/kudos/constants.ts để đảm bảo match được Kudos.

1. #High-performing (ID: 1)
2. #BE PROFESSIONAL (ID: 2)
3. #BE OPTIMISTIC (ID: 3)
4. #BE A TEAM (ID: 4)
5. #THINK OUTSIDE THE BOX (ID: 5)
6. #GET RISKY (ID: 6)
7. #GO FAST (ID: 7)
8. #WASSHOI (ID: 8)

Candidate QA (đã giải đáp):
- [RESOLVED] Single-select
- [RESOLVED] Lọc client-side
- [RESOLVED] Có empty state khi không có Kudos khớp
- [RESOLVED] Không có nút "Xóa bộ lọc" — deselect bằng click lại item đang chọn
- [RESOLVED] Danh sách hashtag hardcoded

Candidate QA (còn lại):
(Không còn câu hỏi mở)

---

### Item A.1: Tag1 (`I563:8026;525:13508`)

- hasChildren: false
- Name JP: 選択済みハッシュタグ項目
- Name Trans: Selected Hashtag Item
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
- Transition Note: Chọn hashtag này làm bộ lọc; đóng dropdown; lọc danh sách Kudos
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Item hashtag trong trạng thái đang được chọn (selected). Hiển thị "#Dedicated" với hiệu ứng glow để phân biệt là mục đang active.

Display Elements:
  - Label: Text "#Dedicated"; font Montserrat; weight 700; size 16px; line-height 24px; letter-spacing 0.5px
  - Layout: Flex row; gap 4px; padding 16px; height 56px
  - State visual: Nền gold tint rgba(255; 234; 158; 0.1); border-radius 4px; text có text-shadow glow vàng

Function & Logic:
  - Click: Click vào item đang selected sẽ deselect (bỏ chọn); bỏ bộ lọc hashtag; hiển thị lại toàn bộ Kudos
  - Hover: Hiển thị nền highlight nhẹ
  - State selected: Nền gold tint + text glow — phân biệt rõ với các item chưa chọn

Candidate QA:

---

### Item A.2: Tag2 (`I563:8026;525:14864`)

- hasChildren: false
- Name JP: 未選択ハッシュタグ項目
- Name Trans: Unselected Hashtag Item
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
- Transition Note: Chọn hashtag này làm bộ lọc; đóng dropdown; lọc danh sách Kudos
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Item hashtag trong trạng thái chưa được chọn (unselected). Hiển thị "#Inspring" trên nền tối không có hiệu ứng glow.

Display Elements:
  - Label: Text "#Inspring"; font Montserrat; weight 700; size 16px; line-height 24px; letter-spacing 0.5px; màu trắng
  - Layout: Flex row; gap 4px; padding 16px; height 56px; nền transparent

Function & Logic:
  - Click: Chọn hashtag "#Inspring" làm bộ lọc; đóng dropdown; cập nhật danh sách Kudos
  - Hover: Hiển thị nền highlight nhẹ
  - State unselected: Nền transparent; text trắng không glow
  - State selected: Chuyển sang nền gold tint + text glow (giống item A.1)

Candidate QA:

---

### Item A.3: Tag3 (`I563:8026;525:14791`)

- hasChildren: false
- Name JP: ハッシュタグ項目（重複例）
- Name Trans: Hashtag Item (Duplicate Example)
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
- Transition Note: Chọn hashtag này làm bộ lọc; đóng dropdown; lọc danh sách Kudos
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Item hashtag trong trạng thái chưa được chọn. Hiển thị "#Dedicated" trên nền tối. Đây là ví dụ mẫu trong design — trong thực tế mỗi item sẽ hiển thị một hashtag khác nhau từ danh sách 13 hashtag.

Display Elements:
  - Label: Text "#Dedicated"; font Montserrat; weight 700; size 16px; line-height 24px; letter-spacing 0.5px; màu trắng
  - Layout: Flex row; gap 4px; padding 16px; height 56px; nền transparent

Function & Logic:
  - Click: Chọn hashtag làm bộ lọc; đóng dropdown; cập nhật danh sách Kudos
  - Hover: Hiển thị nền highlight nhẹ
  - State: Giống A.2 (unselected mặc định; selected khi được chọn)

Candidate QA:
