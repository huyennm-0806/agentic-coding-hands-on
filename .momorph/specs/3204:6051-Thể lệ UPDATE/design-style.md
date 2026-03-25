# Design Style: Thể lệ (Award Rules Panel)

**Frame ID**: `3204:6051`
**Frame Name**: `Thể lệ UPDATE`
**Figma Link**: Figma file `9ypp4enmFmdK3YAFJLIu6C`, frame `3204:6051`
**Extracted At**: 2026-03-13

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --thele-page-bg | #00101A | 100% | Full page background |
| --thele-panel-bg | #00070C | 100% | Side panel background |
| --thele-text-gold | #FFEA9E | 100% | Title, section headings |
| --thele-text-white | #FFFFFF | 100% | Body text, descriptions |
| --thele-text-dark | #00101A | 100% | Text on gold buttons |
| --thele-btn-primary-bg | #FFEA9E | 100% | "Viết KUDOS" button background |
| --thele-btn-secondary-bg | rgba(255, 234, 158, 0.10) | 10% | "Đóng" button background |
| --thele-btn-secondary-border | #998C5F | 100% | "Đóng" button border |
| --thele-badge-border | #FFFFFF | 100% | Badge image borders |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --thele-title | Montserrat | 45px | 700 | 52px | 0 |
| --thele-section-heading | Montserrat | 22px | 700 | 28px | 0 |
| --thele-sub-heading | Montserrat | 24px | 700 | 32px | 0 |
| --thele-body | Montserrat | 16px | 700 | 24px | 0.5px |
| --thele-body-sm | Montserrat | 14px | 700 | 20px | 0.1px |
| --thele-badge-label | Montserrat | 12px | 700 | 16px | 0.5px |
| --thele-badge-label-sm | Montserrat | 11px | 700 | 16px | 0.5px |
| --thele-btn-text | Montserrat | 16px | 700 | 24px | 0.5px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --thele-panel-padding-top | 24px | Top padding of panel |
| --thele-panel-padding-sides | 40px | Left/right/bottom padding of panel |
| --thele-content-gap | 24px | Gap between major content sections |
| --thele-section-gap | 16px | Gap within sections (between heading and content) |
| --thele-badge-grid-gap-row | 16px | Vertical gap in badge grid |
| --thele-badge-grid-gap-col | 16px | Horizontal gap between badge items (space-between in 377px) |
| --thele-footer-gap | 16px | Gap between footer buttons |
| --thele-panel-content-gap | 40px | Gap between content area and footer |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --thele-btn-radius | 4px | Button border radius |
| --thele-badge-radius | 100px | Circular badge images |
| --thele-hero-badge-pill-radius | 55.579px | Hero tier badge pill shape |
| --thele-btn-secondary-border | 1px solid #998C5F | "Đóng" button border |
| --thele-badge-img-border | 2px solid #FFFFFF | Badge image border |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --thele-hero-text-shadow | 0 0.447px 1.787px #000 | Hero tier badge text shadow (Rising, Super) |
| --thele-legend-text-shadow | 0 0 1.505px #FFF | Legend Hero badge glow text shadow |

---

## Layout Specifications

### Panel Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 553px | Fixed width at desktop |
| height | 100% / auto (1410px in Figma) | Full viewport height, scrollable |
| padding | 24px 40px 40px 40px | top right bottom left |
| background | #00070C | Near-black panel |
| display | flex | Flex container |
| flex-direction | column | Vertical stack |
| align-items | flex-end | Right-aligned children |
| justify-content | space-between | Content top, buttons bottom |
| gap | 40px | Between content and footer |
| position | fixed / absolute | Right-aligned on screen |
| right | 0 | Pinned to right edge |
| top | 0 | Full height |

### Content Area (A_Nội dung thể lệ)

| Property | Value | Notes |
|----------|-------|-------|
| width | 473px | Content width |
| display | flex | |
| flex-direction | column | |
| gap | 24px | Between sections |
| overflow-y | auto | Scrollable when content overflows |

### Footer (B_Button)

| Property | Value | Notes |
|----------|-------|-------|
| width | 473px | Same as content |
| height | 56px | Button height |
| display | flex | |
| flex-direction | row | Horizontal layout |
| gap | 16px | Between buttons |

### Layout Structure (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Page Background (#00101A, 1440×1796)                                   │
│                                                                         │
│                              ┌──────────────────────────────────────┐   │
│                              │  Panel (#00070C, 553px, p: 24 40 40) │   │
│                              │  flex-col, justify: space-between    │   │
│                              │                                      │   │
│                              │  ┌──────────────────────────────┐    │   │
│                              │  │  Content Area (473px, gap:24) │    │   │
│                              │  │                               │    │   │
│                              │  │  "Thể lệ" (45px, gold, bold) │    │   │
│                              │  │                               │    │   │
│                              │  │  ── Người nhận KUDOS ──       │    │   │
│                              │  │  Section heading (22px gold)  │    │   │
│                              │  │  Intro text (16px white)      │    │   │
│                              │  │  [NewHero]  Có 1-4 người...   │    │   │
│                              │  │  Description (14px white)     │    │   │
│                              │  │  [RisingHero] Có 5-9 người... │    │   │
│                              │  │  Description (14px white)     │    │   │
│                              │  │  [SuperHero] Có 10-20 người...│    │   │
│                              │  │  Description (14px white)     │    │   │
│                              │  │  [LegendHero] Có hơn 20...    │    │   │
│                              │  │  Description (14px white)     │    │   │
│                              │  │                               │    │   │
│                              │  │  ── Người gửi KUDOS ──        │    │   │
│                              │  │  Section heading (22px gold)  │    │   │
│                              │  │  Body text (16px white)       │    │   │
│                              │  │  ┌──────┐ ┌──────┐ ┌──────┐  │    │   │
│                              │  │  │REVIVL│ │TOUCH │ │STAY  │  │    │   │
│                              │  │  │ 64px │ │OF LT │ │GOLD  │  │    │   │
│                              │  │  └──────┘ └──────┘ └──────┘  │    │   │
│                              │  │  ┌──────┐ ┌──────┐ ┌──────┐  │    │   │
│                              │  │  │FLOW  │ │BEYND │ │ROOT  │  │    │   │
│                              │  │  │HORZN │ │BNDRY │ │FRTHR │  │    │   │
│                              │  │  └──────┘ └──────┘ └──────┘  │    │   │
│                              │  │  Body text (16px white)       │    │   │
│                              │  │                               │    │   │
│                              │  │  ── KUDOS QUỐC DÂN ──        │    │   │
│                              │  │  Sub-heading (24px gold)      │    │   │
│                              │  │  Body text (16px white)       │    │   │
│                              │  └──────────────────────────────┘    │   │
│                              │                                      │   │
│                              │  ┌──────────────────────────────┐    │   │
│                              │  │  Footer (473px, flex-row)     │    │   │
│                              │  │  ┌─────────┐ ┌────────────┐  │    │   │
│                              │  │  │ ✕ Đóng  │ │ ✎ Viết    │  │    │   │
│                              │  │  │ 94×56   │ │  KUDOS     │  │    │   │
│                              │  │  │secondary│ │ 363×56     │  │    │   │
│                              │  │  └─────────┘ │ primary    │  │    │   │
│                              │  │              └────────────┘  │    │   │
│                              │  └──────────────────────────────┘    │   │
│                              └──────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Title "Thể lệ"

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6055 | - |
| width | 473px | `width: 473px` |
| height | 52px | `height: auto` |
| font-family | Montserrat | `font-family: var(--font-montserrat), Montserrat, sans-serif` |
| font-size | 45px | `font-size: 45px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 52px | `line-height: 52px` |
| color | #FFEA9E | `color: #FFEA9E` |
| text-align | left | `text-align: left` |

---

### Section Heading (Người nhận / Người gửi)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6132 (Người nhận), 3204:6077 (Người gửi) | - |
| width | 473px | `width: 100%` |
| font-family | Montserrat | `font-family: var(--font-montserrat), Montserrat, sans-serif` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #FFEA9E | `color: #FFEA9E` |
| text-transform | uppercase | (content is uppercase in design) |

---

### Sub-heading "KUDOS QUỐC DÂN"

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6090 | - |
| width | 473px | `width: 100%` |
| font-family | Montserrat | `font-family: var(--font-montserrat), Montserrat, sans-serif` |
| font-size | 24px | `font-size: 24px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 32px | `line-height: 32px` |
| color | #FFEA9E | `color: #FFEA9E` |

---

### Body Text (Intro / Descriptions)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6133, 3204:6078, 3204:6089, 3204:6091 | - |
| width | 473px | `width: 100%` |
| font-family | Montserrat | `font-family: var(--font-montserrat), Montserrat, sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| color | #FFFFFF | `color: #FFFFFF` |
| text-align | justified | `text-align: justify` |

---

### Hero Tier Count Text (e.g. "Có 1-4 người gửi Kudos cho bạn")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6162, 3204:6171, 3204:6180, 3204:6189 | - |
| font-family | Montserrat | `font-family: var(--font-montserrat), Montserrat, sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| color | #FFFFFF | `color: #FFFFFF` |

---

### Hero Tier Description Text (smaller text)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6168, 3204:6173, 3204:6182, 3204:6191 | - |
| font-family | Montserrat | `font-family: var(--font-montserrat), Montserrat, sans-serif` |
| font-size | 14px | `font-size: 14px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 20px | `line-height: 20px` |
| letter-spacing | 0.1px | `letter-spacing: 0.1px` |
| color | #FFFFFF | `color: #FFFFFF` |
| text-align | justified | `text-align: justify` |

---

### Hero Badge Pill (e.g. "New Hero", "Rising Hero")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6163 (New Hero), 3204:6172 (Rising), 3204:6181 (Super), 3204:6190 (Legend) | - |
| width | ~126px | `width: 126px` |
| height | 22px | `height: 22px` |
| border | 0.579px solid #FFEA9E | `border: 1px solid #FFEA9E` |
| border-radius | 55.579px | `border-radius: 56px` |
| background | gradient overlay on image | Complex — use media assets |
| text font-size | ~13px | `font-size: 13px` |
| text font-weight | 700 | `font-weight: 700` |
| text color | #FFFFFF | `color: #FFFFFF` |

**Note**: Hero badge pills are media-heavy components with layered background images. They should be rendered as image assets from Figma rather than recreated in CSS.

---

### Hero Tier Row (Internal Layout)

Each Hero tier (New Hero, Rising Hero, Super Hero, Legend Hero) is a content frame:

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6161, 3204:6170, 3204:6179, 3204:6188 | - |
| width | 400px | `width: 100%` |
| height | auto (~72px) | `height: auto` |

**Internal structure:**
```
┌─ Hero Tier Row (400px wide) ────────────────────────────┐
│  [Badge Pill 126×22]    [Count text "Có X-Y người..."]  │
│  [Description text spanning full width (400-450px)]      │
└─────────────────────────────────────────────────────────┘
```

- Badge pill and count text are on the same horizontal line (badge left, count text right with gap)
- Description text below, full width (400–450px)
- Count text: 16px/700, Description: 14px/700 (see respective specs)

---

### Collectible Icon Badge

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6082 (REVIVAL), 3204:6087 (TOUCH OF LIGHT), 3204:6086 (STAY GOLD), 3204:6083 (FLOW TO HORIZON), 3204:6084 (BEYOND THE BOUNDARY), 3204:6088 (ROOT FURTHER) | - |
| container width | 80px | `width: 80px` |
| container display | flex | `display: flex` |
| container flex-direction | column | `flex-direction: column` |
| container align-items | center | `align-items: center` |
| container gap | 8px | `gap: 8px` |
| image width | 64px | `width: 64px` |
| image height | 64px | `height: 64px` |
| image border | 2px solid #FFFFFF | `border: 2px solid #FFFFFF` |
| image border-radius | 100px | `border-radius: 100px` |
| label font-size | 12px (REVIVAL, STAY GOLD) / 11px (others) | `font-size: 12px` or `font-size: 11px` |
| label font-weight | 700 | `font-weight: 700` |
| label line-height | 16px | `line-height: 16px` |
| label letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| label color | #FFFFFF | `color: #FFFFFF` |
| label text-align | center | `text-align: center` |

---

### Badge Grid Layout

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6080 | - |
| width | 425px (with 24px horizontal padding) | `width: 100%` |
| padding | 0 24px | `padding: 0 24px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |

### Badge Row (3 items)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6081 (row 1), 3204:6085 (row 2) | - |
| width | 377px | `width: 100%` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| justify-content | space-between | `justify-content: space-between` |
| gap | 16px | `gap: 16px` |

---

### Button "Đóng" (Secondary / Outlined)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6093 | - |
| width | auto (hug) | `width: auto` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| background | rgba(255, 234, 158, 0.10) | `background-color: rgba(255, 234, 158, 0.10)` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**Content**: Close icon (24×24px) + "Đóng" text

**Text style**:
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 16px |
| font-weight | 700 |
| line-height | 24px |
| letter-spacing | 0.5px |
| color | #FFFFFF |

**States:**
| State | Changes |
|-------|---------|
| Hover | background: rgba(255, 234, 158, 0.20) (recommended) |
| Active | background: rgba(255, 234, 158, 0.15) (recommended) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Button "Viết KUDOS" (Primary / Gold)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:6094 | - |
| width | 363px | `width: 363px` / `flex: 1` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border | none | `border: none` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**Content**: Pen icon (24×24px) + "Viết KUDOS" text

**Text style**:
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 16px |
| font-weight | 700 |
| line-height | 24px |
| letter-spacing | 0.5px |
| color | #00101A |

**States:**
| State | Changes |
|-------|---------|
| Hover | opacity: 0.9 (recommended) |
| Active | opacity: 0.8 (recommended) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

## Component Hierarchy with Styles

```
Page (bg: #00101A, 1440×viewport)
└── Panel (w: 553px, bg: #00070C, p: 24px 40px 40px, flex-col, justify: space-between, gap: 40px)
    │
    ├── Content Area (w: 473px, flex-col, gap: 24px, overflow-y: auto)
    │   │
    │   ├── Title Frame (gap: 16px)
    │   │   └── "Thể lệ" (Montserrat 45px/700, #FFEA9E)
    │   │
    │   └── Body Sections (gap: 16px)
    │       │
    │       ├── Người nhận Section (gap: 16px)
    │       │   ├── Heading "NGƯỜI NHẬN KUDOS..." (Montserrat 22px/700, #FFEA9E)
    │       │   ├── Intro text (Montserrat 16px/700, #FFF, justify)
    │       │   ├── Hero Tier Row: [Badge pill] + count text + description
    │       │   │   ├── Badge pill (126×22px, border: 1px #FFEA9E, radius: 56px, bg: image)
    │       │   │   ├── Count text (Montserrat 16px/700, #FFF)
    │       │   │   └── Description (Montserrat 14px/700, #FFF, 0.1px spacing)
    │       │   ├── Hero Tier Row (Rising Hero — same structure)
    │       │   ├── Hero Tier Row (Super Hero — same structure)
    │       │   └── Hero Tier Row (Legend Hero — same structure)
    │       │
    │       ├── Heading "NGƯỜI GỬI KUDOS..." (Montserrat 22px/700, #FFEA9E)
    │       ├── Body text (Montserrat 16px/700, #FFF, justify)
    │       │
    │       ├── Badge Grid (p: 0 24px, gap: 16px)
    │       │   ├── Row 1 (flex-row, space-between)
    │       │   │   ├── Badge (80px, flex-col, center, gap: 8px)
    │       │   │   │   ├── Image (64×64, border: 2px #FFF, radius: 100px)
    │       │   │   │   └── Label "REVIVAL" (12px/700, #FFF, center)
    │       │   │   ├── Badge "TOUCH OF LIGHT" (same, label 11px)
    │       │   │   └── Badge "STAY GOLD" (same, label 12px)
    │       │   └── Row 2 (flex-row, space-between)
    │       │       ├── Badge "FLOW TO HORIZON" (label 11px)
    │       │       ├── Badge "BEYOND THE BOUNDARY" (label 11px)
    │       │       └── Badge "ROOT FURTHER" (label 11px)
    │       │
    │       ├── Summary text (Montserrat 16px/700, #FFF, justify)
    │       │
    │       ├── Heading "KUDOS QUỐC DÂN" (Montserrat 24px/700, #FFEA9E)
    │       └── Body text (Montserrat 16px/700, #FFF, justify)
    │
    └── Footer (w: 473px, flex-row, gap: 16px)
        ├── "Đóng" Button (auto×56, bg: rgba(255,234,158,0.1), border: 1px #998C5F, radius: 4px)
        │   ├── Close Icon (24×24)
        │   └── "Đóng" (Montserrat 16px/700, #FFF)
        └── "Viết KUDOS" Button (363×56, bg: #FFEA9E, radius: 4px)
            ├── Pen Icon (24×24)
            └── "Viết KUDOS" (Montserrat 16px/700, #00101A)
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | - |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Panel width | 100% (full width) |
| Panel padding | 16px |
| Content width | 100% |
| Title font-size | 32px |
| Footer buttons | Stack vertically or adjust widths |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Panel width | 80% or 480px |
| Panel padding | 24px |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| Panel width | 553px (as designed) |
| No changes | All sizes remain as designed |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| Close (MM_MEDIA_Close) | 24×24 | #FFFFFF | "Đóng" button icon |
| WidgetPen (MM_MEDIA_Pen) | 24×24 | inherited (#00101A on gold bg) | "Viết KUDOS" button icon |

All icons MUST use the centralized `Icon` component from `src/components/ui/Icon.tsx`.

**Close icon color note**: The Close icon SVG uses black stroke. To render it white on the "Đóng" button, apply CSS filter: `className="brightness-0 invert"` (same technique used in the FAB close button).

---

## Media Assets Required

| Asset | Type | Dimensions | Node ID | Usage |
|-------|------|-----------|---------|-------|
| New Hero badge | Image | 126×22px | 3204:6163 | Hero tier indicator |
| Rising Hero badge | Image | 126×22px | 3204:6172 | Hero tier indicator |
| Super Hero badge | Image | 126×22px | 3204:6181 | Hero tier indicator |
| Legend Hero badge | Image | 126×22px | 3204:6190 | Hero tier indicator |
| REVIVAL icon | Image | 64×64px | I3204:6082;737:20341 | Collectible badge |
| TOUCH OF LIGHT icon | Image | 64×64px | I3204:6087;737:20360 | Collectible badge |
| STAY GOLD icon | Image | 64×64px | I3204:6086;737:20354 | Collectible badge |
| FLOW TO HORIZON icon | Image | 64×64px | I3204:6083;737:20661 | Collectible badge |
| BEYOND THE BOUNDARY icon | Image | 64×64px | I3204:6084;737:20348 | Collectible badge |
| ROOT FURTHER icon | Image | 64×64px | I3204:6088;737:20387 | Collectible badge |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Panel open | opacity, transform (translateX) | 300ms | ease-out | Route navigation |
| Panel close | opacity, transform (translateX) | 200ms | ease-in | "Đóng" click |
| Button hover | background-color, opacity | 150ms | ease-in-out | Hover |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Panel Container | 3204:6052 | `fixed right-0 top-0 h-full w-[553px] bg-[#00070C] p-[24px_40px_40px] flex flex-col justify-between gap-10` | `<TheLePage />` or `<TheLePanel />` |
| Content Area | 3204:6053 | `w-[473px] flex flex-col gap-6 overflow-y-auto` | Part of panel |
| Title | 3204:6055 | `text-[45px] font-bold leading-[52px] text-[#FFEA9E]` | `<h1>` |
| Section Heading | 3204:6132 | `text-[22px] font-bold leading-7 text-[#FFEA9E]` | `<h2>` |
| Body Text | 3204:6133 | `text-base font-bold leading-6 tracking-[0.5px] text-white text-justify` | `<p>` |
| Badge Grid | 3204:6080 | `flex flex-col gap-4 px-6` | Grid container |
| Badge Item | 3204:6082 | `flex flex-col items-center gap-2 w-20` | `<BadgeIcon />` |
| "Đóng" Button | 3204:6093 | `flex items-center gap-2 px-4 py-4 rounded bg-[rgba(255,234,158,0.1)] border border-[#998C5F]` | `<button>` |
| "Viết KUDOS" Button | 3204:6094 | `flex-1 flex items-center justify-center gap-2 px-4 py-4 rounded bg-[#FFEA9E]` | `<Link>` |

---

## Notes

- All text in this panel uses Montserrat Bold (weight 700) — there is no regular weight text.
- The Hero badge pills (New Hero, Rising Hero, Super Hero, Legend Hero) are complex layered image components. They should be exported as image assets from Figma rather than recreated in CSS.
- The 6 collectible icon badges are circular images with white borders — these also need to be exported as image assets.
- Colors should use inline styles or Tailwind arbitrary values to match exact Figma hex values.
- The panel uses `justify-content: space-between` to keep content at top and footer at bottom.
- Font should use the project's `--font-montserrat` CSS variable.
