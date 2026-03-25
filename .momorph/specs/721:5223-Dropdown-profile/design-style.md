# Design Style: Dropdown Profile Menu

**Frame ID**: `721:5223`
**Frame Name**: `Dropdown-profile`
**Figma Link**: https://www.figma.com/file/9ypp4enmFmdK3YAFJLIu6C?node-id=721:5223
**Extracted At**: 2026-03-16

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-dropdown-bg | #00070C | 100% | Dropdown container background |
| --color-dropdown-border | #998C5F | 100% | Dropdown container border |
| --color-item-active-bg | #FFEA9E | 10% | Profile item background (active/hover) |
| --color-text-primary | #FFFFFF | 100% | Logout text, default text |
| --color-text-glow | #FFFFFF | 100% | Profile text (with glow effect) |
| --color-glow-shadow | #FAE287 | - | Text glow shadow color |
| --color-frame-bg | #696969 | 100% | Outer frame bg (design context only, not used) |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-menu-item | Montserrat | 16px | 700 | 24px (150%) | 0.15px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --dropdown-padding | 6px | Container inner padding |
| --item-padding | 16px | Menu item padding (all sides) |
| --item-icon-gap | 4px | Gap between label and icon in menu item |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --dropdown-radius | 8px | Dropdown container border-radius |
| --item-radius | 4px | Menu item border-radius |
| --dropdown-border | 1px solid #998C5F | Container border |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --text-glow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Gold glow on Profile text |

---

## Layout Specifications

### Dropdown Container (Node: `666:9601`)

| Property | Value | Notes |
|----------|-------|-------|
| display | flex | Vertical flex |
| flex-direction | column | Items stacked vertically |
| padding | 6px | Inner padding |
| background | #00070C | Dark background |
| border | 1px solid #998C5F | Gold border |
| border-radius | 8px | Rounded corners |
| align-items | flex-start | Items align left |
| position | absolute | Positioned below avatar button |
| z-index | 60 | Above header content |

### Layout Structure (ASCII)

```
Avatar Button (40x40)
        │
        ▼  (margin-top: 8px, right-aligned)
┌─────────────────────────────────┐  ← Dropdown (border: 1px solid #998C5F, radius: 8px)
│  padding: 6px                   │
│  bg: #00070C                    │
│  ┌─────────────────────────────┐│
│  │  Profile  👤                ││  ← 119x56, padding: 16px, bg: rgba(255,234,158,0.1)
│  │  (glow text, user icon)     ││     radius: 4px, gap: 4px
│  └─────────────────────────────┘│
│  ┌─────────────────────────────┐│
│  │  Logout   ›                 ││  ← 121x56, padding: 16px, bg: transparent
│  │  (white text, chevron icon) ││     radius: 4px, gap: 4px
│  └─────────────────────────────┘│
└─────────────────────────────────┘
```

---

## Component Style Details

### Dropdown Container — `A_Dropdown-List`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `666:9601` | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| padding | 6px | `padding: 6px` |
| background | #00070C | `background: var(--color-dropdown-bg, #00070C)` |
| border | 1px solid #998C5F | `border: 1px solid var(--color-dropdown-border, #998C5F)` |
| border-radius | 8px | `border-radius: 8px` |
| align-items | flex-start | `align-items: flex-start` |

---

### Profile Menu Item — `A.1_Profile`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I666:9601;563:7844` | - |
| width | 119px | `width: 119px` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| justify-content | flex-start | `justify-content: flex-start` |
| gap | 4px | `gap: 4px` |
| background | rgba(255, 234, 158, 0.1) | `background: rgba(255, 234, 158, 0.1)` |
| border-radius | 4px | `border-radius: 4px` |
| cursor | pointer | `cursor: pointer` |

**Profile Label:**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I666:9601;563:7844;186:1497` | - |
| font-family | Montserrat | `font-family: var(--font-montserrat, Montserrat, sans-serif)` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px (150%) | `line-height: 24px` |
| letter-spacing | 0.15px | `letter-spacing: 0.15px` |
| color | #FFFFFF | `color: #FFFFFF` |
| text-align | center | `text-align: center` |
| text-shadow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | `text-shadow: 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287` |

**Profile Icon (User):**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I666:9601;563:7844;186:1498` | - |
| width | 24px | `width: 24px` |
| height | 24px | `height: 24px` |
| Component ID | `186:1611` | Icon from component set `178:1020` |

**States:**

| State | Changes |
|-------|---------|
| Default | background: rgba(255, 234, 158, 0.1), glow text |
| Hover | background: rgba(255, 234, 158, 0.2) |
| Active | background: rgba(255, 234, 158, 0.15) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Logout Menu Item — `A.2_Logout`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I666:9601;563:7868` | - |
| width | 121px | `width: 121px` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| justify-content | flex-start | `justify-content: flex-start` |
| gap | 4px | `gap: 4px` |
| background | transparent | `background: transparent` |
| border-radius | 4px | `border-radius: 4px` |
| cursor | pointer | `cursor: pointer` |

**Logout Label:**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I666:9601;563:7868;186:1439` | - |
| font-family | Montserrat | `font-family: var(--font-montserrat, Montserrat, sans-serif)` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 0.15px | `letter-spacing: 0.15px` |
| color | #FFFFFF | `color: #FFFFFF` |
| text-align | center | `text-align: center` |

**Logout Icon (Chevron Right):**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I666:9601;563:7868;186:1441` | - |
| width | 24px | `width: 24px` |
| height | 24px | `height: 24px` |
| Component ID | `335:10890` | Icon from component set `178:1020` |

**States:**

| State | Changes |
|-------|---------|
| Default | background: transparent |
| Hover | background: rgba(255, 234, 158, 0.1) |
| Active | background: rgba(255, 234, 158, 0.15) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

## Component Hierarchy with Styles

```
Avatar Button (40x40, border: 1px solid #998C5F, radius: 4px)
│
└── Dropdown Container (flex, flex-col, p: 6px, bg: #00070C, border: 1px solid #998C5F, radius: 8px)
    ├── Profile Item (119x56, p: 16px, flex, row, gap: 4px, bg: rgba(255,234,158,0.1), radius: 4px)
    │   ├── Label Frame (56x24, flex, row, gap: 4px)
    │   │   └── "Profile" (Montserrat 700 16/24, #FFF, glow: 0 4px 4px rgba(0,0,0,0.25) + 0 0 6px #FAE287)
    │   └── User Icon (24x24)
    │
    └── Logout Item (121x56, p: 16px, flex, row, gap: 4px, bg: transparent, radius: 4px)
        ├── Label Frame (61x24, flex, row, gap: 4px)
        │   └── "Logout" (Montserrat 700 16/24, #FFF)
        └── Chevron Right Icon (24x24)
```

---

## Icon Specifications

| Icon Name | Node ID | Size | Usage | Notes |
|-----------|---------|------|-------|-------|
| User (Profile) | `I666:9601;563:7844;186:1498` | 24x24 | Profile menu item icon | Component `186:1611` from set `178:1020` |
| Chevron Right (Logout) | `I666:9601;563:7868;186:1441` | 24x24 | Logout menu item icon | Component `335:10890` from set `178:1020` |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Dropdown | opacity | 150ms | ease-out | Open/Close |
| Menu Item | background-color | 150ms | ease-in-out | Hover |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS | React Component |
|----------------|---------------|----------------|-----------------|
| Dropdown Container | `666:9601` | inline styles + Tailwind hover | `UserAvatarMenu` dropdown panel |
| Profile Item | `I666:9601;563:7844` | inline styles + hover class | `<a>` or `<button>` role="menuitem" |
| Logout Item | `I666:9601;563:7868` | inline styles + hover class | `<button>` role="menuitem" |
| User Icon | `I666:9601;563:7844;186:1498` | `<Icon name="UserAvatar" size={24}>` | Icon component |
| Chevron Right Icon | `I666:9601;563:7868;186:1441` | `<Icon name="ChevronRight" size={24}>` | Icon component (may need new icon) |

---

## Comparison with Current Implementation

The current `UserAvatarMenu.tsx` differs significantly from the Figma design:

| Aspect | Current Code | Figma Design |
|--------|-------------|--------------|
| Container bg | `#0B0F12` | `#00070C` |
| Container border | `1px solid #2E3940` | `1px solid #998C5F` |
| Container padding | `0` (overflow: hidden) | `6px` |
| Item structure | `<ul>/<li>/<a>` | Button-style flex items |
| Item padding | `12px 16px` | `16px` |
| Item height | auto | `56px` |
| Profile label | "Hồ sơ" | "Profile" |
| Profile icon | none | User icon 24x24 (right side) |
| Profile text effect | plain white | Gold glow text-shadow |
| Profile bg | transparent | `rgba(255,234,158,0.1)` |
| Logout label | "Đăng xuất" | "Logout" |
| Logout icon | none | Chevron-right 24x24 (right side) |
| Admin item | Present (for admin role) | Not in this design frame |
| Item border-radius | 0 | 4px |
| Container min-width | 180px | auto (fits content ~133px) |

---

## Notes

- All colors should use CSS variables for theming support
- Icons MUST use the shared Icon Component (not raw SVG files or `<img>` tags)
- The Profile item appears to be in an "active/selected" state in the design (gold glow + highlighted bg), suggesting it represents the current page state
- Font must be loaded via the existing `--font-montserrat` CSS variable
- Ensure color contrast meets WCAG AA (4.5:1 for normal text)
- The dropdown width is determined by its content (auto), not a fixed min-width
