# Design Style: Open Secret Box - Chưa Mở

**Frame ID**: `1466:7676`
**Frame Name**: `Open secret box- chưa mở`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Extracted At**: 2026-03-20

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| `--color-modal-bg` | `#00101A` | 100% | Modal background |
| `--color-gold-accent` | `#FFEA9E` | 100% | Title text, count number |
| `--color-text-primary` | `#FFFFFF` | 100% | Instruction text, count label |
| `--color-divider` | `#2E3940` | 100% | Horizontal dividers |
| `--color-overlay` | `rgba(0, 0, 0, 0.7)` | 70% | Page overlay behind modal |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing | Color |
|------------|-------------|------|--------|-------------|----------------|-------|
| `--text-modal-title` | Montserrat | 25.46px | 700 | 31.82px | 0px | `#FFEA9E` |
| `--text-instruction` | Montserrat | 12.73px | 700 | 19.09px | 0.40px | `#FFFFFF` |
| `--text-count-value` | Montserrat | 28.64px | 700 | 35.00px | 0px | `#FFEA9E` |
| `--text-count-label` | Montserrat | 12.73px | 700 | 19.09px | 0.40px | `#FFFFFF` |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| `--modal-padding-x` | 12.73px | Modal horizontal padding |
| `--modal-padding-y` | 23.87px | Modal vertical padding |
| `--modal-gap` | 22.28px | Gap between sections |
| `--count-gap` | 6.36px | Gap between count value and label |
| `--instruction-gap` | 7.96px | Gap inside instruction frame |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| `--radius-modal` | 12.73px | Modal container |
| `--divider-height` | 1px | Section dividers |

---

## Layout Specifications

### Modal Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 651.55px | Fixed design width |
| height | 822.59px | Fixed design height |
| background | `#00101A` | Dark navy |
| border-radius | 12.73px | Rounded corners |
| padding | 23.87px 12.73px | Top/bottom × Left/right |
| gap | 22.28px | Between flex children |
| display | flex | Column layout |
| flex-direction | column | Vertical stack |
| align-items | center | Center children |
| justify-content | center | Center vertically |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────┐
│  Modal (651.55px × 822.59px, bg: #00101A, radius: 12.73px)   │
│  padding: 23.87px 12.73px, gap: 22.28px                      │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐    │
│  │  A - Header (626px × 31px)                           │    │
│  │  ┌────────────────────────────────────┐  ┌────────┐  │    │
│  │  │ Title: "KHÁM PHÁ SECRET BOX CỦA   │  │  [X]   │  │    │
│  │  │ BẠN" (25.46px, 700, #FFEA9E,      │  │ 19×19  │  │    │
│  │  │ center, uppercase)                 │  │        │  │    │
│  │  └────────────────────────────────────┘  └────────┘  │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                               │
│  ───────────── Divider 626×1px #2E3940 ─────────────────     │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐    │
│  │  B - Instruction (142px × 20px, centered)            │    │
│  │  "Click vào box để mở" (12.73px, 700, #FFF)          │    │
│  │  [HIDDEN when count = 0]                              │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐    │
│  │  C - Box Image (557×557px, clickable)                │    │
│  │                                                       │    │
│  │  ┌─────────────────────────────────────────────────┐ │    │
│  │  │  Gift Box Image (558.47×558.47px)               │ │    │
│  │  │  [MM_MEDIA_box quà chưa mở]                     │ │    │
│  │  └─────────────────────────────────────────────────┘ │    │
│  │  ┌─────────────────────────────────────────────────┐ │    │
│  │  │  Sparkle Effect (546.54×546.54px, overlay)      │ │    │
│  │  │  [MM_MEDIA_hiệu ứng box quà]                    │ │    │
│  │  └─────────────────────────────────────────────────┘ │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                               │
│  ───────────── Divider 626×1px #2E3940 ─────────────────     │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐    │
│  │  D - Unopened Count (174px × 35px, row, gap: 6.36px) │    │
│  │  ┌──────────┐  ┌──────────────────────────────────┐  │    │
│  │  │  "05"    │  │  "Secretbox chưa mở"             │  │    │
│  │  │ 28.64px  │  │  12.73px, 700, #FFF              │  │    │
│  │  │ 700      │  └──────────────────────────────────┘  │    │
│  │  │ #FFEA9E  │                                         │    │
│  │  └──────────┘                                         │    │
│  └──────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### A - Modal Header (Frame 551)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `1466:7677` | - |
| width | 626px | `width: 626px` |
| height | 31px | `height: 31px` |
| layout | absolute positioned, relative to modal | `position: absolute` |

#### A.1 - Title Text

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `1466:7678` | - |
| width | 626px | `width: 100%` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 25.46px (~25px) | `font-size: 25px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 31.82px (~32px) | `line-height: 32px` |
| letter-spacing | 0px | `letter-spacing: 0` |
| color | `#FFEA9E` | `color: #FFEA9E` |
| text-align | center | `text-align: center` |
| text-transform | uppercase | `text-transform: uppercase` |
| content | `KHÁM PHÁ SECRET BOX CỦA BẠN` | i18n key |

#### A.2 - Close Button (X)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `1466:7679` | - |
| visual width | 19px | `width: 19px` |
| visual height | 19px | `height: 19px` |
| **touch target** | **44×44px minimum** | `padding: 12px 12px` (or use `min-w-[44px] min-h-[44px]`) |
| position | absolute, top-right of header | `position: absolute; top: -12px; right: -12px` (with padding offset) |
| icon | MM_MEDIA_Close (componentId: 214:3851) | Icon component |
| aria-label | `"Đóng"` | Required (icon-only button) |

**States:**
| State | Changes |
|-------|---------|
| Default | White/light icon |
| Hover | `opacity: 0.7` |
| Focus-visible | `outline: 2px solid #FFEA9E; outline-offset: 2px` |
| Active | `opacity: 0.5` |

---

### B - Instruction Text (B_Group 396)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `1466:7681` | - |
| width | 142px | `width: 142px` |
| height | 20px | `height: 20px` |
| display | flex, row | `display: flex; flex-direction: row` |
| justify-content | center | `justify-content: center` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 12.73px (~13px) | `font-size: 13px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 19.09px (~19px) | `line-height: 19px` |
| letter-spacing | 0.40px | `letter-spacing: 0.4px` |
| color | `#FFFFFF` | `color: #FFFFFF` |
| content | `Click vào box để mở` | i18n key |
| visibility | hidden when count = 0 | conditional render |

---

### C - Box Image (C_Box image)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `1466:7684` | - |
| width | 557px | `width: 557px` |
| height | 557px | `height: 557px` |
| cursor | pointer (when enabled) | `cursor: pointer` |
| cursor (disabled) | default | `cursor: default` |
| position | relative | `position: relative` |

#### C.1 - Gift Box Image

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `1466:7686` | - |
| width | 558.47px | `width: 100%` |
| height | 558.47px | `height: 100%` |
| aspect-ratio | 1/1 | `aspect-ratio: 1/1` |
| object-fit | cover | `object-fit: cover` |
| asset | `MM_MEDIA_box quà chưa mở` | `next/image` or `<img>` |

#### C.2 - Sparkle Effect

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `1466:7685` | - |
| width | 546.54px | ~`width: 98%` |
| height | 546.54px | ~`height: 98%` |
| position | absolute, centered overlay | `position: absolute; inset: 0; margin: auto` |
| aspect-ratio | 1/1 | `aspect-ratio: 1/1` |
| asset | `MM_MEDIA_hiệu ứng box quà` | Sparkle overlay image |

**States:**
| State | Changes |
|-------|---------|
| Default | Subtle sparkle animation (glow pulse) |
| Hover (enabled) | Slightly brighter glow |
| Disabled (count=0) | `opacity: 0.5`, no animation, cursor default |
| Loading | `opacity: 0.7`, loading spinner overlay |

---

### D - Unopened Count (D_Số box chưa mở)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `1466:7689` | - |
| width | 174px | `width: 174px` |
| height | 35px | `height: 35px` |
| display | flex, row | `display: flex; flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 6.36px (~6px) | `gap: 6px` |

#### D.1 - Count Value

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `1466:7693` | - |
| width | 37px | auto |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 28.64px (~29px) | `font-size: 29px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 35.00px | `line-height: 35px` |
| letter-spacing | 0px | `letter-spacing: 0` |
| color | `#FFEA9E` | `color: #FFEA9E` |
| format | 2-digit zero-padded | `String(count).padStart(2, '0')` |
| example | `05`, `00`, `12` | dynamic |

#### D.2 - Count Label

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `1466:7692` | - |
| width | 136px | auto |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 12.73px (~13px) | `font-size: 13px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 19.09px (~19px) | `line-height: 19px` |
| letter-spacing | 0.40px | `letter-spacing: 0.4px` |
| color | `#FFFFFF` | `color: #FFFFFF` |
| content | `Secretbox chưa mở` | i18n key |

---

### Horizontal Dividers

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `1466:7680` (top), `1466:7688` (bottom) | - |
| width | 626px | `width: 100%` |
| height | 1px | `height: 1px` |
| background | `rgba(46, 57, 64, 1)` = `#2E3940` | `background-color: #2E3940` |

---

## Component Hierarchy with Styles

```
Modal Overlay (bg: rgba(0,0,0,0.7), fixed inset-0, flex center)
└── Modal Container (651px × 823px, bg: #00101A, radius: 12.73px)
    ├── A - Header (626px × 31px, relative)
    │   ├── A.1 - Title (Montserrat 700 25px #FFEA9E, center, uppercase)
    │   └── A.2 - Close Button (19×19px, absolute top-right)
    │
    ├── Divider (626×1px, bg: #2E3940)
    │
    ├── B - Instruction (text: Montserrat 700 13px #FFF, hidden when count=0)
    │
    ├── C - Box Image Area (557×557px, relative, clickable)
    │   ├── C.1 - Gift Box Image (558px, fill)
    │   └── C.2 - Sparkle Effect (546px, absolute overlay, animated)
    │
    ├── Divider (626×1px, bg: #2E3940)
    │
    └── D - Count Row (174×35px, flex row, gap: 6px, center)
        ├── D.1 - Count Value (29px 700 #FFEA9E, zero-padded 2 digits)
        └── D.2 - Count Label (13px 700 #FFF)
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | ∞ |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Modal | `width: 95vw`, `max-width: 420px` |
| Box Image | Scale proportionally to modal width |
| Title | Reduce font-size to ~18px |

#### Tablet / Desktop (≥ 768px)

| Component | Changes |
|-----------|---------|
| Modal | Fixed width 651px, centered |
| All elements | As designed |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Modal | opacity + scale | 200ms | ease-out | Open |
| Modal | opacity + scale | 150ms | ease-in | Close |
| Close Button | opacity | 150ms | ease | Hover |
| Box Image | scale | 200ms | ease-out | Hover (enabled) |
| Sparkle Effect | opacity + brightness | 1500ms | ease-in-out | Loop (ambient glow) |

---

## Icon Specifications

| Icon Name | Node ID | Size | Usage |
|-----------|---------|------|-------|
| Close (X) | `1466:7679` (component `214:3851`, set `178:1020`) | 19×19px | Close modal |

---

## Implementation Mapping

| Design Element | Figma Node ID | React Component | Notes |
|----------------|---------------|-----------------|-------|
| Modal Overlay | - | `<dialog>` or custom overlay div | Fixed, centers modal |
| Modal Container | `1466:7676` | `<SecretBoxModal>` | Main wrapper |
| Header + Title | `1466:7677` | `<ModalHeader>` | Title + close btn |
| Close Button | `1466:7679` | `<IconButton>` | Use Icon component |
| Dividers | `1466:7680`, `1466:7688` | `<hr>` or `<div>` | 1px #2E3940 |
| Instruction Text | `1466:7681` | `<p>` conditional | Hidden when count=0 |
| Box Image Area | `1466:7684` | `<button>` | Semantic button; `disabled` attr when count=0 |
| Gift Box Image | `1466:7686` | `<Image>` (next/image) | Unopened box art |
| Sparkle Effect | `1466:7685` | `<Image>` absolute overlay | Ambient animation |
| Count Row | `1466:7689` | `<div>` flex row | Footer counter |
| Count Value | `1466:7693` | `<span>` | Zero-padded |
| Count Label | `1466:7692` | `<span>` | "Secretbox chưa mở" |

---

## Notes

- Font sizes from Figma are at a non-standard scale (12.73, 25.46, 28.64) — these appear to be at ~0.7857× scale. Round to nearest standard values: 13px, 25px, 29px
- Border-radius 12.729px → use `12px` or `0.75rem`
- The badge images are referenced as media assets (`MM_MEDIA_*`) — need actual asset files from design handoff
- Instruction text `text-align: right` in Figma (from style data) but appears visually centered — use `text-align: center` in implementation
- The sparkle effect should have a subtle looping CSS animation (keyframes: opacity 0.6 → 1.0 → 0.6, scale 0.98 → 1.0 → 0.98) to simulate ambient glow
- **Overlay color** `rgba(0,0,0,0.7)` — confirmed, dùng giá trị này
- **Unknown node**: `1466:7687` named `about link` (457×14px, inside `C_Box image`) is present in the Figma node tree but not visible in the frame screenshot. Purpose unknown — do not implement until clarified (see Clarification Needed in spec.md)
- **Touch target**: Close button must have padding to reach 44×44px tap area (WCAG 2.5.5 / Constitution §9)
