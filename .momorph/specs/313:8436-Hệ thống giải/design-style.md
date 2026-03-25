# Design Style: Hệ thống giải thưởng SAA 2025

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**Figma Link**: https://www.figma.com/file/9ypp4enmFmdK3YAFJLIu6C?node-id=313:8436
**Extracted At**: 2026-03-12

---

## Design Tokens

> Most tokens are **shared with the Homepage** — this page uses the same dark navy + gold design system.
> Only page-specific additions are noted.

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| `--color-bg-page` | `#00101A` | 100% | Page background (shared) |
| `--color-bg-header` | `rgba(0, 0, 0, 0.8)` | 80% | Sticky header background (shared) |
| `--color-bg-kudos-card` | `#0F0F0F` | 100% | Kudos section card background (shared) |
| `--color-primary-gold` | `#FFEA9E` | 100% | Active nav item text, section heading, award value text |
| `--color-primary-gold-glow` | `#FAE287` | 100% | Award card image glow shadow |
| `--color-text-white` | `#FFFFFF` | 100% | Body text, default nav items, meta labels |
| `--color-text-on-btn` | `#00101A` | 100% | Text on primary gold buttons |
| `--color-border-gold` | `#998C5F` | 100% | Secondary button border |
| `--color-border-award-card` | `#FFEA9E` | 100% | Award image frame border (0.955px) |
| `--color-border-divider` | `#2E3940` | 100% | Horizontal divider lines |
| `--color-notification-badge` | `#D4271D` | 100% | Notification red badge (`rgba(212, 39, 29, 1)`) |
| `--color-cover-gradient` | `linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0.00) 52.79%)` | — | Keyvisual cover overlay |
| `--color-btn-gold-transparent` | `rgba(255,234,158,0.1)` | 10% | Nav item hover background / secondary button |
| `--color-nav-item-focus` | `#FFEA9E` | 100% | Focus ring colour on left nav items |

### Typography

> All text uses **Montserrat** unless noted.

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing | Color | Usage |
|------------|-------------|------|--------|-------------|----------------|-------|-------|
| `--text-section-heading` | Montserrat | 57px | 700 | 64px | -0.25px | `#FFEA9E` | "Hệ thống giải thưởng SAA 2025" |
| `--text-section-caption` | Montserrat | 24px | 700 | 32px | 0px | `#FFFFFF` | "Sun* annual awards 2025" caption |
| `--text-award-value` | Montserrat | 36px | 700 | 44px | 0px | `#FFEA9E` | Prize value amounts |
| `--text-award-meta-label` | Montserrat | 24px | 700 | 32px | 0px | `#FFFFFF` | "Số lượng giải thưởng:", "Giá trị giải thưởng:" |
| `--text-award-meta-count` | Montserrat | 36px | 700 | 44px | 0px | `#FFFFFF` | Count values ("10", "02", "01") |
| `--text-award-unit` | Montserrat | 14px | 700 | 20px | 0.1px | `#FFFFFF` | Unit labels ("Đơn vị", "Tập thể", "Cá nhân") |
| `--text-award-title` | Montserrat | 24px | 400 | 32px | 0px | `#FFEA9E` | Award title in detail block |
| `--text-award-desc` | Montserrat | 16px | 700 | 24px | 0.5px | `#FFFFFF` | Award description (text-align: justify) |
| `--text-nav-item` | Montserrat | 14px | 700 | 20px | 0.25px | `#FFFFFF` (default) / `#FFEA9E` (active) | Left nav menu items |
| `--text-nav-link` | Montserrat | 14px | 700 | 20px | 0px | `#FFFFFF` | Header nav links (shared) |
| `--text-detail-link` | Montserrat | 16px | 500 | 24px | 0.15px | `#FFFFFF` | "Chi tiết" link in Kudos section |
| `--text-footer-nav` | Montserrat | 16px | 700 | 24px | 0.15px | `#FFFFFF` / `#FFEA9E` (active) | Footer nav links |
| `--text-footer-copyright` | Montserrat Alternates | 16px | 700 | 24px | 0% | `#FFFFFF` | Footer copyright |
| `--text-kudos-logo` | SVN-Gotham | 96px | 400 | 24px | -13% | `rgba(219,209,193,1)` | KUDOS logo wordmark |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| `--spacing-page-x` | 144px | Page horizontal padding |
| `--spacing-page-y` | 96px | Page vertical padding (top/bottom of main content) |
| `--spacing-section-gap` | 120px | Gap between major page sections (title → awards, awards → kudos) |
| `--spacing-awards-col-gap` | 80px | Gap between left nav column and award blocks column |
| `--spacing-award-blocks-gap` | 80px | Vertical gap between individual award detail blocks |
| `--spacing-award-image-content-gap` | 32px | Horizontal gap between image and content within each award block |
| `--spacing-award-content-gap` | 16px | Vertical gap between content elements inside an award block |
| `--spacing-award-metadata-gap` | 8px | Vertical gap between the two metadata rows (count row and value row) |
| `--spacing-nav-item-padding` | 16px | Padding for each left nav item |
| `--spacing-nav-item-gap` | 4px | Gap between items in left nav |
| `--spacing-section-header-gap` | 16px | Gap within section title (caption → divider → heading) |
| `--spacing-kudos-content-gap` | 32px | Gap within Kudos content block (shared) |
| `--spacing-footer-x` | 90px | Footer horizontal padding (shared) |
| `--spacing-footer-y` | 40px | Footer vertical padding (shared) |
| `--spacing-footer-logo-nav-gap` | 80px | Footer logo-to-nav gap (shared) |
| `--spacing-footer-nav-gap` | 48px | Footer nav items gap (shared) |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| `--radius-award-card` | 24px | Award image container border radius |
| `--radius-nav-item` | 4px | Left nav item hover/active/focus background |
| `--radius-kudos-card` | 16px | Kudos section card (shared) |
| `--radius-kudos-btn` | 4px | "Chi tiết" button in Kudos section (shared) |
| `--border-award-card` | `0.955px solid #FFEA9E` | Award image golden border |
| `--border-divider` | `1px solid #2E3940` | Section divider lines |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| `--shadow-award-card` | `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` | Award image frame glow |
| `--focus-ring-nav` | `outline: 2px solid #FFEA9E; outline-offset: 2px` | Focus ring on left nav items (keyboard nav) |

---

## Layout Specifications

### Page Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1440px | Design frame width |
| background | `#00101A` | Dark navy |

### Bìa FRAME (Main Content)

| Property | Value | Notes |
|----------|-------|-------|
| padding | 96px 144px | `py:96 px:144` |
| display | flex | Vertical stack |
| flex-direction | column | |
| gap | 120px | Between section title and awards content |

### Two-Column Awards Layout

Inner content width: 1440 - 2×144 = **1152px**

| Property | Value | Notes |
|----------|-------|-------|
| display | flex | Row layout |
| flex-direction | row | Left nav + right content |
| gap | 80px | Between left nav and award content |
| align-items | flex-start | Top-aligned columns |

**Left Column (Navigation):**
| Property | Value | Notes |
|----------|-------|-------|
| width | **216px** | 1152 - 80 - 856 = 216px |
| position | sticky | Remains visible while scrolling through award blocks |
| top | 96px | Below 80px header + 16px clearance |
| align-self | flex-start | Required for sticky to work with flex |

**Right Column (Award Blocks):**
| Property | Value | Notes |
|----------|-------|-------|
| width | 856px | |
| display | flex | Vertical stack |
| flex-direction | column | |
| gap | 80px | Between award detail blocks |

### Award Detail Block (Horizontal Card)

| Property | Value | Notes |
|----------|-------|-------|
| width | 856px | Matches right column width |
| display | flex | |
| flex-direction | row | Image left, content right |
| gap | 32px | Between image and content |
| align-items | flex-start | |

**Image side:** `width: 336px; height: 336px; flex-shrink: 0`
**Content side:** `width: 480px; flex-direction: column; gap: 16px`

> Note: 336 + 32 + 480 = 848px. The 8px difference from 856px may be due to the container having slight internal padding or the image having an outer border. The right column container is 856px; children are sized as above.

---

## Layout Structure (ASCII)

```
┌──────────────────────────────────────────── 1440px ──┐
│  Header (sticky, 80px, px:144, bg rgba(0,0,0,0.8))   │
│  ┌──────────────────────────────────────────────────┐ │
│  │ Logo(52×48) │ Nav(gap:24px) │ Lang│Bell│UserAvtar│ │
│  └──────────────────────────────────────────────────┘ │
│                                                       │
│  Keyvisual (~627px tall, full-width)                  │
│  ┌──────────────────────────────────────────────────┐ │
│  │ artwork image (cover, object-position:center 23%)│ │
│  │ Cover gradient overlay (0deg, #00101A → transp.) │ │
│  │ "ROOT FURTHER" + "Sun* Annual Award 2025"        │ │
│  └──────────────────────────────────────────────────┘ │
│                                                       │
│  Bìa FRAME (px:144, py:96, flex-col, gap:120)        │
│  ┌──────────────────────────────────────────────────┐ │
│  │ A_Title (313:8453)                               │ │
│  │  "Sun* annual awards 2025" (24px 700 white)      │ │
│  │  ────── divider (1px #2E3940, w:480px) ───────── │ │
│  │  "Hệ thống giải thưởng SAA 2025" (57px 700 gold) │ │
│  └──────────────────────────────────────────────────┘ │
│                                                       │
│  ┌────────────────────────────────────────────────┐   │
│  │ Awards 2-col (flex-row, gap:80px, w:1152px)    │   │
│  │ ┌──────────┐    ┌────────── 856px ───────────┐ │   │
│  │ │Left Nav  │    │ #top-talent               │ │   │
│  │ │ 216px    │    │ ┌────────┐ ┌────────────┐ │ │   │
│  │ │ sticky   │    │ │336×336 │ │480px       │ │ │   │
│  │ │ top:96px │    │ │ Image  │ │ Title(24px)│ │ │   │
│  │ │          │    │ └────────┘ │ Desc(16px) │ │ │   │
│  │ │ Top      │    │            │ ─divider─  │ │ │   │
│  │ │ Talent◀  │    │            │ Count row  │ │ │   │
│  │ │ Top      │    │            │ Value row  │ │ │   │
│  │ │ Project  │    │            └────────────┘ │ │   │
│  │ │ Top Proj │    │ ──────── gap:80px ───────  │ │   │
│  │ │ Leader   │    │ #top-project ...           │ │   │
│  │ │ Best     │    │ (5 more blocks)            │ │   │
│  │ │ Manager  │    └────────────────────────────┘ │   │
│  │ │ Signature│                                   │   │
│  │ │ 2025     │                                   │   │
│  │ │ MVP      │                                   │   │
│  │ └──────────┘                                   │   │
│  └────────────────────────────────────────────────┘   │
│                                                       │
│  Sun* Kudos (px:144, py:0) [shared]                  │
│  Footer (px:90, py:40)     [shared]                  │
└───────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Keyvisual Banner — Node ID: `313:8437`

| Property | Value | CSS |
|----------|-------|-----|
| width | 100% | `width: 100%` |
| height | 627px | `height: 627px` |
| position | relative | `position: relative` |
| overflow | hidden | `overflow: hidden` |

**Background image (`next/image` fill):**
- `objectFit: 'cover'`
- `objectPosition: 'center 23%'` — approximation of Figma offset `-0.163px -858.967px / 101.245% 367.889%`

**Cover Gradient — Node ID: `313:8439`:**
- ⚠️ **Important**: In Figma the Cover gradient sits **behind** the keyvisual (z-order: Cover first, then Keyvisual). This means the gradient does **NOT** overlay the keyvisual image on this page — unlike the Homepage where the gradient is on top of the hero image.
- The banner image should appear **vivid without a darkening overlay**.
- The Cover gradient (`linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0.00) 52.79%)`) only affects the page background area **below** the keyvisual image, providing a smooth transition from the image edge to the `#00101A` page background.
- **Implementation**: Do NOT place a gradient overlay inside the KeyvisualBanner component. Instead, the gradient can be placed as a background behind the banner container if needed for the transition effect.

**Text content (over keyvisual):**
- "ROOT FURTHER": image asset, centered or top-left (match design screenshot)
- "Sun* Annual Award 2025": Montserrat 24px 700, white, below ROOT FURTHER

---

### Section Title Header — Node ID: `313:8453`

| Property | Value | CSS |
|----------|-------|-----|
| display | flex, col | `display: flex; flex-direction: column` |
| gap | 16px | `gap: 16px` |
| width | 100% | `width: 100%` |

**Sub-caption "Sun* annual awards 2025":**
| Property | Value |
|----------|-------|
| font-size | 24px |
| font-weight | 700 |
| line-height | 32px |
| color | `#FFFFFF` |

**Divider:**
| Property | Value |
|----------|-------|
| height | 1px |
| background | `#2E3940` |
| width | 480px |

**Main Heading "Hệ thống giải thưởng SAA 2025":**
| Property | Value |
|----------|-------|
| font-size | 57px |
| font-weight | 700 |
| line-height | 64px |
| letter-spacing | -0.25px |
| color | `#FFEA9E` |

---

### Left Navigation Menu — Node ID: `313:8459`
> ⚠️ **Client Component** (`'use client'`) — requires `IntersectionObserver` for scroll-spy.

| Property | Value | CSS |
|----------|-------|-----|
| width | 216px | `width: 216px` |
| position | sticky | `position: sticky; top: 96px; align-self: flex-start` |
| display | flex, col | `flex-direction: column` |
| gap | 4px | `gap: 4px` |

**Nav Item — Default:**
| Property | Value |
|----------|-------|
| padding | 16px |
| font-size | 14px |
| font-weight | 700 |
| line-height | 20px |
| letter-spacing | 0.25px |
| color | `#FFFFFF` |
| border-radius | 4px |
| cursor | pointer |

**Nav Item States:**
| State | Changes |
|-------|---------|
| Default | `color: #FFFFFF; background: transparent` |
| Hover | `background: rgba(255,234,158,0.1); color: #FFEA9E` |
| Active | `color: #FFEA9E; text-decoration: underline` |
| Focus (keyboard) | `outline: 2px solid #FFEA9E; outline-offset: 2px; border-radius: 4px` |

> Note: `active` state is set programmatically by the scroll-spy (`IntersectionObserver`). When a user clicks a nav item, it becomes active immediately; scroll-spy takes over as the user scrolls.

---

### Award Detail Block — Node IDs: `313:8467` – `313:8510`

All 6 award detail blocks share this structure. Each is wrapped in `<section id="[slug]" aria-labelledby="award-title-[slug]">`.

**Container:**
| Property | Value | CSS |
|----------|-------|-----|
| width | 856px | `width: 100%` (fills right column) |
| display | flex, row | `display: flex` |
| gap | 32px | `gap: 32px` |
| align-items | flex-start | `align-items: flex-start` |

**Award Image (left) — reuses `AwardCardImage` component:**
| Property | Value | CSS |
|----------|-------|-----|
| width | 336px | `width: 336px; flex-shrink: 0` |
| height | 336px | `height: 336px` |
| border | 0.955px solid #FFEA9E | |
| border-radius | 24px | |
| overflow | hidden | |
| box-shadow | `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` | |

**Award Content (right):**
| Property | Value | CSS |
|----------|-------|-----|
| width | 480px | `width: 480px` |
| display | flex, col | `flex-direction: column` |
| gap | 16px | `gap: 16px` |

**Award Title** (`<h2 id="award-title-[slug]">`):
| Property | Value |
|----------|-------|
| font-size | 24px |
| font-weight | 400 |
| line-height | 32px |
| color | `#FFEA9E` |
| margin | 0 |

**Award Description:**
| Property | Value |
|----------|-------|
| font-size | 16px |
| font-weight | 700 |
| line-height | 24px |
| letter-spacing | 0.5px |
| color | `#FFFFFF` |
| text-align | justify |
| margin | 0 |

**Inner Divider (between description and metadata):**
| Property | Value |
|----------|-------|
| height | 1px |
| background | `#2E3940` |
| width | 100% |

**Metadata Section (count row + value row, gap: 8px):**

*Count Row:*
| Sub-element | Font Size | Weight | Color | Notes |
|-------------|-----------|--------|-------|-------|
| Label "Số lượng giải thưởng:" | 24px | 700 | `#FFFFFF` | |
| Count value ("10", "01") | 36px | 700 | `#FFFFFF` | |
| Unit label ("Đơn vị", "Cá nhân") | 14px | 700 | `#FFFFFF` | Inline after count |

*Value Row:*
| Sub-element | Font Size | Weight | Color | Notes |
|-------------|-----------|--------|-------|-------|
| Label "Giá trị giải thưởng:" | 24px | 700 | `#FFFFFF` | |
| Prize value ("7.000.000 VNĐ") | 36px | 700 | `#FFEA9E` | Gold colour |
| Suffix "cho mỗi giải thưởng" | 14px | 700 | `#FFFFFF` | Optional, inline after value |
| Second prize value (Signature 2025 only) | 36px | 700 | `#FFEA9E` | `prizeValueTeam` field |

---

### Award Data Reference

| Award | Slug | Count | Unit | prizeValue | prizeValueTeam |
|-------|------|-------|------|------------|----------------|
| Top Talent | `top-talent` | 10 | Đơn vị | 7.000.000 VNĐ | — |
| Top Project | `top-project` | 02 | Tập thể | 15.000.000 VNĐ | — |
| Top Project Leader | `top-project-leader` | 03 | Cá nhân | 7.000.000 VNĐ | — |
| Best Manager | `best-manager` | 01 | Cá nhân | 10.000.000 VNĐ | — |
| Signature 2025 - Creator | `signature-2025-creator` | 01 | Cá nhân / Tập thể | 5.000.000 VNĐ | 8.000.000 VNĐ |
| MVP (Most Valuable Person) | `mvp` | 01 | Cá nhân | 15.000.000 VNĐ | — |

---

## Component Hierarchy with Styles

```
Hệ thống giải (bg: #00101A, 1440px)
├── Header INSTANCE (1440×80px, sticky, px:144, bg:rgba(0,0,0,0.8)) [shared]
│   └── "Awards Information" nav link → active state (gold + underline)
│
├── 3_Keyvisual (313:8437) — full-width, ~627px
│   ├── Image (fill, cover, objectPosition:center 23%)
│   └── Cover (313:8439) — gradient overlay (absolute, inset:0, zIndex:1)
│
├── Bìa FRAME (px:144, py:96, flex-col, gap:120)
│   ├── A_Title (313:8453) — flex-col, gap:16px
│   │   ├── "Sun* annual awards 2025" (24px 700 white)
│   │   ├── divider (1px #2E3940, w:480px)
│   │   └── "Hệ thống giải thưởng SAA 2025" (57px 700 #FFEA9E ls:-0.25px)
│   │
│   └── B_Hệ thống giải thưởng (313:8458) — flex-row, gap:80px
│       ├── C_Menu list (313:8459) — [CLIENT COMPONENT]
│       │   width:216px, sticky top:96px, flex-col, gap:4px
│       │   ├── C.1 Top Talent (313:8460) — 14px 700 white p:16px r:4px
│       │   │   [Active: gold + underline | Hover: rgba(255,234,158,0.1) bg]
│       │   │   [Focus: outline 2px #FFEA9E offset:2px]
│       │   ├── C.2 Top Project (313:8461)
│       │   ├── C.3 Top Project Leader (313:8462)
│       │   ├── C.4 Best Manager (313:8463)
│       │   ├── C.5 Signature 2025 (313:8464)
│       │   └── C.6 MVP (313:8465)
│       │
│       └── D_Award list — flex-col, gap:80px, w:856px
│           ├── D.1 <section id="top-talent"> (313:8467) — flex-row, gap:32px
│           │   ├── AwardCardImage [src/components/ui/] (336×336, border 0.955px #FFEA9E, r:24px, glow)
│           │   └── Content (480px, flex-col, gap:16px)
│           │       ├── <h2> "Top Talent" (24px 400 #FFEA9E)
│           │       ├── <p> description (16px 700 white justified)
│           │       ├── divider (1px #2E3940)
│           │       ├── Metadata block (flex-col, gap:8px)
│           │       │   ├── Count row: "Số lượng giải thưởng:" + "10" (36px) + "Đơn vị" (14px)
│           │       │   └── Value row: "Giá trị giải thưởng:" + "7.000.000 VNĐ" (36px gold)
│           ├── D.2 <section id="top-project"> (313:8468) — same structure
│           ├── D.3 <section id="top-project-leader"> (313:8469)
│           ├── D.4 <section id="best-manager"> (313:8470)
│           ├── D.5 <section id="signature-2025-creator"> (313:8471)
│           │   └── Value row shows BOTH prizeValue + prizeValueTeam
│           └── D.6 <section id="mvp"> (313:8510)
│
├── D1_Sunkudos INSTANCE (335:12023) [shared]
└── Footer INSTANCE (354:4323) [shared]
    └── "Awards Information" link → active (gold)
```

---

## Responsive Specifications

### Breakpoints (Tailwind defaults per constitution)

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 767px |
| Tablet | 768px (md) | 1023px |
| Desktop | 1024px (lg) | ∞ |

### Responsive Changes

#### Mobile (< 768px)

| Component | Desktop value | Mobile value |
|-----------|---------------|--------------|
| Page padding-x | 144px | 16px–24px |
| Left nav | Sticky 216px column | Horizontal scrollable tab bar, full width, above content |
| Award detail block | flex-row (image left) | flex-col (image 100% on top, content below) |
| Award image | 336×336px | 100% width, aspect-ratio: 1/1 |
| Section heading | 57px | 32px |
| Award prize value | 36px | 28px |
| Award meta label | 24px | 18px |

#### Tablet (768px – 1023px)

| Component | Desktop value | Tablet value |
|-----------|---------------|--------------|
| Page padding-x | 144px | 48px |
| Left nav | Sticky 216px column | Horizontal scrollable tab bar |
| Award detail block | flex-row | flex-row (image 240×240px; content fills remaining) |

#### Desktop (≥ 1024px)

Full two-column layout as designed. Page max-width: 1440px.

> **Note:** No dedicated Figma mobile frame exists for this screen. Mobile/tablet nav (horizontal tab bar) uses standard SAA design system patterns — implement and validate visually.

---

## Icon Specifications

| Icon | Size | Color | Usage |
|------|------|-------|-------|
| Nav item prefix icon | 16×16px | `#FFEA9E` (active) / `#FFFFFF` (default) | Left nav items — decorative indicator |
| ArrowUpRight | 24×24px | `#00101A` (on gold bg) / `#FFFFFF` (on dark) | Kudos "Chi tiết" button |
| LogoSAA | 52×48px | — | Header logo |
| Bell / Notification | 20×20px | `#FFFFFF` | Header notification |
| UserAvatar | 20×20px | `#FFFFFF` | Header user (logged out state) |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Left nav item background | background-color, color | 150ms | ease-in-out | Hover |
| Left nav active indicator | color, text-decoration | instant | — | Scroll-spy or click |
| Page scroll | scroll-position | 300ms | smooth | Nav item click |
| Page scroll (reduced-motion) | scroll-position | instant | — | `prefers-reduced-motion: reduce` |

---

## Implementation Mapping

| Design Element | Figma Node ID | React Component | File Path | Notes |
|----------------|---------------|-----------------|-----------|-------|
| Page | `313:8436` | `AwardsInformationPage` | `src/app/awards-information/page.tsx` | Server Component |
| Keyvisual Banner | `313:8437` | `<KeyvisualBanner />` | `src/features/awards-information/components/KeyvisualBanner.tsx` | Server Component |
| Section Title Header | `313:8453` | `<AwardsSectionTitle />` | `src/features/awards-information/components/AwardsSectionTitle.tsx` | Server Component |
| Awards Two-Column Layout | `313:8458` | `<AwardsLayout />` | `src/features/awards-information/components/AwardsLayout.tsx` | Server Component |
| Left Navigation Menu | `313:8459` | `<AwardsNavMenu />` | `src/features/awards-information/components/AwardsNavMenu.tsx` | **Client Component** (`'use client'`) — IntersectionObserver |
| Nav Item | `313:8460`–`313:8465` | inside `<AwardsNavMenu />` | — | Rendered by AwardsNavMenu |
| Award Detail Block (×6) | `313:8467`–`313:8510` | `<AwardDetailBlock />` | `src/features/awards-information/components/AwardDetailBlock.tsx` | Server Component |
| Award Image | `I313:8467;214:2525` | `<AwardCardImage />` | `src/components/ui/AwardCardImage.tsx` | Shared UI component — move from `features/homepage/` before use |
| Award Metadata | — | inside `<AwardDetailBlock />` | — | |
| Sun* Kudos Section | `335:12023` | `<KudosSection />` | `src/features/homepage/components/KudosSection.tsx` | Shared — reuse |
| Footer | `354:4323` | `<HomepageFooter />` | `src/components/layout/HomepageFooter.tsx` | Shared — needs `activePage` prop |

**Tailwind reference classes:**
| Element | Key classes |
|---------|------------|
| Left nav container | `flex flex-col gap-1 sticky top-24 self-start w-[216px]` |
| Nav item (default) | `px-4 py-4 text-sm font-bold text-white rounded hover:bg-[rgba(255,234,158,0.1)] hover:text-[#FFEA9E] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2` |
| Nav item (active) | `text-[#FFEA9E] underline` |
| Award detail block | `flex flex-row gap-8 items-start` |
| Award content area | `flex flex-col gap-4 w-[480px]` |
| Award title | `text-[24px] font-normal leading-8 text-[#FFEA9E]` |
| Award description | `text-base font-bold leading-6 tracking-[0.5px] text-white text-justify` |
| Prize value | `text-[36px] font-bold leading-[44px] text-[#FFEA9E]` |
| Prize label | `text-[24px] font-bold leading-8 text-white` |
| Unit label | `text-sm font-bold leading-5 tracking-[0.1px] text-white` |

---

## Notes

- All shared components (Header, KudosSection, HomepageFooter) are identical to the Homepage — do not duplicate.
- `AwardCardImage` MUST be moved to `src/components/ui/AwardCardImage.tsx` before implementation. Update the Homepage import (`src/features/homepage/components/AwardsSection.tsx` or wherever it's used) to the new path.
- `HomepageFooter` may need an `activePage?: 'homepage' | 'awards-information'` prop to control which link is highlighted gold. Check current implementation before adding prop.
- `AppHeader` may need an `activePage` prop to control which nav link is highlighted. Check current implementation.
- Left nav sticky `top` value: header is 80px. Use `top: 96px` (80px header + 16px clearance) in CSS. Tailwind: `top-24` = 96px ✓.
- The `align-self: flex-start` on the left nav column is **required** for `position: sticky` to work correctly inside a flex container — without it, the sticky element stretches to full height and never triggers.
- Scroll-spy threshold: `IntersectionObserver` with `threshold: 0.4` (activate when section is 40% in viewport). Use `rootMargin: '-80px 0px 0px 0px'` to account for the sticky header height.
