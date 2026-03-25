# Reference Specs

Source: Dropdown Hashtag filter (721:5580) — same Figma file, same dropdown component set (563:8216 / 186:1426).

## Item: Dropdown-List (Type: dropdown)
**Description:**
Purpose and Context
Dropdown panel hiển thị danh sách hashtag hardcode. Single-select — lọc Kudos phía client-side.

Display Elements:
  - Container: Viền gold #998C5F; nền #00070C; bo góc 8px; padding 6px
  - Children: Danh sách item. Mỗi item height 56px; padding 16px
  - Scrollable khi vượt quá chiều cao

Function & Logic:
  - Single-select; click item chọn và đóng dropdown
  - Click bên ngoài / Escape: đóng
  - Selected: nền gold tint rgba(255;234;158;0.1); text glow
  - Unselected: nền transparent; text trắng
  - Deselect: click lại item đang chọn

**Validation:**
(none)

## Item: Selected Item (Type: button / text_only)
**Description:**
Item đang được chọn. Nền gold tint + text-shadow glow vàng.
Click: deselect; bỏ bộ lọc.

**Validation:**
(none)

## Item: Unselected Item (Type: others / list_item)
**Description:**
Item chưa chọn. Nền transparent; text trắng.
Click: chọn item; đóng dropdown; áp dụng bộ lọc.
Hover: nền highlight nhẹ.

**Validation:**
(none)
