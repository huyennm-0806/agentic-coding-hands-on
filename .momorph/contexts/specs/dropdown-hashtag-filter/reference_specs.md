# Reference Specs

Source: Dropdown-ngôn ngữ (721:4942) — same Figma file, same dropdown component set.

## Item: Dropdown-List (Type: dropdown)
**Description:**
Purpose and Context
Dropdown chọn ngôn ngữ hiển thị trên Header. Cho phép người dùng chuyển đổi giữa Tiếng Việt (VN) và English (EN). Giá trị được lưu vào localStorage và áp dụng ngay lập tức cho toàn bộ giao diện.

Display Elements:
  - Container: Khung dropdown với viền vàng gold (#998C5F); nền tối (#00070C); bo góc 8px; padding 6px
  - Children: Gồm 2 item con — A.1 (tiếng Việt) và A.2 (tiếng Anh)
  - Trigger button (khi đóng): Hiển thị cờ quốc gia + mã ngôn ngữ (VN/EN) của ngôn ngữ đang chọn + icon chevron

Function & Logic:
  - Click trigger button: Mở dropdown panel hiển thị danh sách tùy chọn
  - Click bên ngoài dropdown: Đóng dropdown
  - Phím Escape: Đóng dropdown
  - State: Item đang được chọn có nền highlight rgba(255, 234, 158, 0.2) với border-radius 2px

**Validation:**
(none)

## Item: tiếng Việt (Type: others / list_item)
**Description:**
Purpose and Context
Item tùy chọn ngôn ngữ "Tiếng Việt" trong dropdown ngôn ngữ.

Display Elements:
  - Icon: Cờ Việt Nam; kích thước 24x24px
  - Label: Text "VN"; font Montserrat; weight 700; size 16px

Function & Logic:
  - Click: Chọn giá trị; đóng dropdown; cập nhật giao diện
  - Hover: Hiển thị nền highlight
  - State selected: Nền gold tint; border-radius 2px

**Validation:**
(none)
