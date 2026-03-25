# Reference Specs

Source: Dropdown Hashtag filter (721:5580) and Dropdown Phòng ban (721:5684) — same Figma file.

## Item: Dropdown Hashtag Filter (Type: dropdown)
**Description:**
Dropdown panel hiển thị danh sách hashtag hardcode (8 items từ HASHTAG_LIST). Single-select; lọc Kudos phía client-side. Container viền gold #998C5F; nền #00070C; bo góc 8px; padding 6px. Selected item có nền gold tint rgba(255;234;158;0.1) + text glow. Click bên ngoài / Escape đóng dropdown. Deselect bằng click lại item đang chọn.

**Validation:** (none)

## Item: Dropdown Phòng ban (Type: dropdown)
**Description:**
Dropdown panel hiển thị danh sách phòng ban từ DB (50 departments). Single-select; lọc Kudos server-side via GET /api/kudos?department_id={id}. Cùng design system với Hashtag filter. Scrollable. Không có search.

**Validation:** (none)

## Item: Kudo Card (Type: others / card)
**Description:**
Card hiển thị một Kudos. Gồm: avatar + tên người gửi; mũi tên; avatar + tên người nhận; thời gian; danh hiệu (IDOL GIỚi TRẺ); nội dung lời cảm ơn; hashtag chips; ảnh đính kèm; nút Hearts (like count); nút Copy Link.

**Validation:** (none)
