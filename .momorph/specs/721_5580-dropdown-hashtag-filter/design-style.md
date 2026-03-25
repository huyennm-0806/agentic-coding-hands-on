# Design Style: Dropdown Hashtag Filter

**Frame:** Dropdown Hashtag filter (721:5580)
**Component Set:** Cùng design system với Dropdown-ngôn ngữ (721:4942)

---

## 1. Design Tokens

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| Container Background | `#00070C` | Nền dropdown panel |
| Container Border | `#998C5F` | Viền gold cho dropdown |
| Item Selected BG | `rgba(255, 234, 158, 0.1)` | Nền item đang chọn |
| Item Hover BG | `rgba(255, 255, 255, 0.1)` | Nền hover |
| Text Primary | `#FFFFFF` | Text trong dropdown |
| Glow Shadow | `0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287` | Text-shadow cho selected item |

### Typography
| Element | Font | Weight | Size | Line-Height | Letter-Spacing | Color |
|---------|------|--------|------|-------------|----------------|-------|
| Hashtag Label | Montserrat | 700 | 16px | 24px | 0.5px | #FFFFFF |
| Trigger Text | Montserrat | 700 | 16px | 24px | 0.15px | #FFFFFF |

### Spacing
| Element | Property | Value |
|---------|----------|-------|
| Container | padding | 6px |
| Container | border-radius | 8px |
| Container | border-width | 1px |
| Item | padding | 16px |
| Item | height | 56px |
| Item | border-radius | 4px |
| Item Content | gap | 4px |
| Trigger → Panel | margin-top | 4px |

---

## 2. Component States

### Trigger Button
| State | Description |
|-------|-------------|
| Default (no filter) | Text placeholder + chevron down |
| Active (has filter) | Hashtag name + chevron down |
| Open | Chevron rotated 180°; dropdown panel visible |
| Hover | Background `rgba(255,255,255,0.1)` |
| Focus-visible | Outline ring white/50 |

### Dropdown Panel
| State | Description |
|-------|-------------|
| Open | Visible; positioned below trigger; absolute right-aligned |
| Closed | Hidden (display: none) |

### Hashtag Item — Selected
| State | Background | Text Effect |
|-------|-----------|-------------|
| Default | `rgba(255, 234, 158, 0.1)` | text-shadow glow |
| Hover | `rgba(255, 234, 158, 0.15)` | text-shadow glow |

### Hashtag Item — Unselected
| State | Background | Text Effect |
|-------|-----------|-------------|
| Default | transparent | none |
| Hover | `rgba(255, 255, 255, 0.1)` | none |

---

## 3. Implementation Mapping

| Figma Node | CSS/Tailwind | React Component |
|------------|-------------|-----------------|
| A_Dropdown-List (563:8026) | `border border-[#998C5F] bg-[#00070C] rounded-lg p-1.5 flex flex-col` | `<HashtagFilter />` |
| A.1_Tag1 — selected (I563:8026;525:13508) | `bg-[rgba(255,234,158,0.1)] rounded px-4 h-14 text-white font-bold` + text-shadow | `<HashtagFilterItem selected />` |
| A.2_Tag2 — unselected (I563:8026;525:14864) | `bg-transparent rounded px-4 h-14 text-white font-bold hover:bg-white/10` | `<HashtagFilterItem />` |
| Trigger button | `flex items-center gap-1 px-4 h-14 rounded font-bold text-white` | Part of `<HashtagFilter />` |

---

## 4. Responsive Behavior

- Desktop: Dropdown panel width tự động theo nội dung (min-width theo trigger button)
- Mobile: Dropdown panel full-width nếu cần; cùng behavior
- Breakpoints: Theo project standard (sm: 640px, md: 768px, lg: 1024px)

---

## 5. Comparison with Language Dropdown (721:4942)

Cùng component set (`186:1426`) nên chia sẻ chung design tokens:

| Property | Language Dropdown | Hashtag Filter | Notes |
|----------|------------------|----------------|-------|
| Border | `#998C5F` | `#998C5F` | Giống nhau |
| Background | `#00070C` | `#00070C` | Giống nhau |
| Border-radius | 8px | 8px | Giống nhau |
| Padding | 6px | 6px | Giống nhau |
| Item height | 56px | 56px | Giống nhau |
| Selected BG | `rgba(255,234,158,0.2)` | `rgba(255,234,158,0.1)` | **Khác**: Hashtag nhạt hơn |
| Selected border-radius | 2px | 4px | **Khác**: Hashtag bo tròn hơn |
| Text glow | Không | Có (`text-shadow`) | **Khác**: Hashtag filter có glow |
| Has icons | Có (flags) | Không | **Khác** |
