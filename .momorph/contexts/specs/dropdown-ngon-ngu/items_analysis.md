# Items Analysis - Dropdown-ngon-ngu

## Screen Context
- **Screen Purpose:** Dropdown cho phép người dùng chuyển đổi ngôn ngữ hiển thị của giao diện (Tiếng Việt / English). Nằm trên Header của trang web.
- **Target User Type:** Tất cả người dùng đã đăng nhập hoặc chưa đăng nhập vào hệ thống SAA 2025 (IT / Digital service).

---

### Item A: Dropdown-List (`525:11713`)

- hasChildren: true
- Name JP: 言語選択ドロップダウン
- Name Trans: Language Dropdown List
- Item Type: dropdown
- Item Subtype:
- Button Type:
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value: VN
- User Action: on_click
- Transition Note: Mở/đóng danh sách tùy chọn ngôn ngữ; không chuyển trang
- Database Table: -
- Database Column: -
- Database Note: Giá trị ngôn ngữ được lưu tại localStorage (key: `saa_lang`), không lưu vào DB.

Validation Note:

Description:
Purpose and Context
Dropdown chọn ngôn ngữ hiển thị trên Header. Cho phép người dùng chuyển đổi giữa Tiếng Việt (VN) và English (EN). Giá trị được lưu vào localStorage và áp dụng ngay lập tức cho toàn bộ giao diện.

Display Elements:
  - Container: Khung dropdown với viền vàng gold (#998C5F); nền tối (#00070C); bo góc 8px; padding 6px
  - Children: Gồm 2 item con — A.1 (tiếng Việt) và A.2 (tiếng Anh)
  - Trigger button (khi đóng): Hiển thị cờ quốc gia + mã ngôn ngữ (VN/EN) của ngôn ngữ đang chọn + icon chevron

Function & Logic:
  - Click trigger button: Mở dropdown panel hiển thị danh sách 2 tùy chọn ngôn ngữ
  - Click bên ngoài dropdown: Đóng dropdown
  - Phím Escape: Đóng dropdown
  - Phím ArrowDown/ArrowUp: Chuyển đổi giữa các tùy chọn
  - State: Item đang được chọn có nền highlight rgba(255, 234, 158, 0.2) với border-radius 2px

Candidate QA:
- Khi người dùng chuyển ngôn ngữ, toàn bộ nội dung trang có cập nhật ngay lập tức hay cần reload?
- Giá trị mặc định khi người dùng truy cập lần đầu (chưa có giá trị trong localStorage) là VN hay EN?

---

### Item A.1: tiếng Việt (`I525:11713;362:6085`)

- hasChildren: false
- Name JP: ベトナム語オプション
- Name Trans: Vietnamese Language Option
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
- Transition Note: Chọn ngôn ngữ Tiếng Việt; đóng dropdown; cập nhật giao diện sang Tiếng Việt
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Item tùy chọn ngôn ngữ "Tiếng Việt" trong dropdown ngôn ngữ. Đại diện cho lựa chọn hiển thị giao diện bằng Tiếng Việt.

Display Elements:
  - Icon: Cờ Việt Nam (lá cờ đỏ sao vàng); kích thước 24x24px (flag 20x15px bên trong)
  - Label: Text "VN"; font Montserrat; weight 700; size 16px; line-height 24px; letter-spacing 0.15px; màu trắng (#FFFFFF)
  - Layout: Flex row; gap 4px giữa icon và label; padding 16px; height 56px

Function & Logic:
  - Click: Chọn ngôn ngữ Tiếng Việt (giá trị "VN"); đóng dropdown; lưu `saa_lang = VN` vào localStorage; cập nhật toàn bộ giao diện sang Tiếng Việt
  - Hover: Hiển thị nền highlight (bg-white/10)
  - State selected: Nền rgba(255, 234, 158, 0.2); border-radius 2px — phân biệt với item chưa chọn

Candidate QA:

---

### Item A.2: tiếng Anh (`I525:11713;362:6128`)

- hasChildren: false
- Name JP: 英語オプション
- Name Trans: English Language Option
- Item Type: button
- Item Subtype:
- Button Type: icon_text
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action: on_click
- Transition Note: Chọn ngôn ngữ English; đóng dropdown; cập nhật giao diện sang tiếng Anh
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Item tùy chọn ngôn ngữ "English" trong dropdown ngôn ngữ. Đại diện cho lựa chọn hiển thị giao diện bằng tiếng Anh.

Display Elements:
  - Icon: Cờ Anh (Union Jack); kích thước 24x24px (flag 20x15px bên trong)
  - Label: Text "EN"; font Montserrat; weight 700; size 16px; line-height 24px; letter-spacing 0.15px; màu trắng (#FFFFFF)
  - Layout: Flex row; gap 4px giữa icon và label; padding 16px; height 56px; nền tối (transparent khi chưa chọn)

Function & Logic:
  - Click: Chọn ngôn ngữ English (giá trị "EN"); đóng dropdown; lưu `saa_lang = EN` vào localStorage; cập nhật toàn bộ giao diện sang tiếng Anh
  - Hover: Hiển thị nền highlight (bg-white/10)
  - State selected: Nền rgba(255, 234, 158, 0.2); border-radius 2px — phân biệt với item chưa chọn
  - State unselected: Nền transparent; border-radius 4px

Candidate QA:
