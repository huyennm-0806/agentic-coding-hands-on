# Design Style: Homepage SAA

**Frame ID**: `2167:9026`
**Frame Name**: `Homepage SAA`
**Figma Link**: https://www.figma.com/file/9ypp4enmFmdK3YAFJLIu6C?node-id=2167:9026
**Extracted At**: 2026-03-10

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| `--color-bg-page` | `#00101A` | 100% | Page/screen background |
| `--color-bg-header` | `rgba(16, 20, 23, 0.8)` | 80% | Header background (semi-transparent) |
| `--color-bg-kudos-card` | `#0F0F0F` | 100% | Sun* Kudos section card background |
| `--color-primary-gold` | `#FFEA9E` | 100% | Primary accent: headings, selected nav, CTA text, badge borders |
| `--color-primary-gold-glow` | `#FAE287` | 100% | Glow/shadow effect on award cards and widget button |
| `--color-btn-primary-bg` | `rgba(255, 234, 158, 1)` | 100% | Primary button background (About Awards hover, Chi tiết button) |
| `--color-btn-secondary-bg` | `rgba(255, 234, 158, 0.1)` | 10% | Secondary button background (About Kudos normal, footer active nav) |
| `--color-text-white` | `#FFFFFF` | 100% | Body text on dark backgrounds |
| `--color-text-primary-on-btn` | `#00101A` | 100% | Text on primary (gold) buttons |
| `--color-border-gold` | `#998C5F` | 100% | Secondary button border, user avatar button border |
| `--color-border-award-card` | `#FFEA9E` | 100% | Award card image border (border-width: 0.955px) |
| `--color-border-divider` | `#2E3940` | 100% | Horizontal divider line (awards section separator, footer border-top) |
| `--color-kudos-text` | `rgba(219, 209, 193, 1)` | 100% | KUDOS logo text color |
| `--color-notification-badge` | `#FF0000` | 100% | Notification badge dot (8×8px) |
| `--color-countdown-digit-bg` | `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)` | 50% opacity | Countdown digit tile background |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing | Usage |
|------------|-------------|------|--------|-------------|----------------|-------|
| `--text-hero-title` | Montserrat | image asset | - | - | - | "ROOT FURTHER" logo (image) |
| `--text-section-heading` | Montserrat | 57px | 700 | 64px | -0.25px | Section titles ("Hệ thống giải thưởng", "Sun* Kudos") |
| `--text-coming-soon` | Montserrat | 24px | 700 | 32px | 0px | "Coming soon" subtitle |
| `--text-event-value` | Montserrat | 24px | 700 | 32px | 0px | Event time/venue values |
| `--text-event-label` | Montserrat | 16px | 700 | 24px | 0.15px | Event label text ("Thời gian:", "Địa điểm:") |
| `--text-livestream-note` | Montserrat | 16px | 700 | 24px | 0.5px | Livestream note text |
| `--text-nav-link` | Montserrat | 14px | 700 | 20px | 0px | Header navigation links |
| `--text-lang-selector` | Montserrat | 16px | 700 | 24px | 0px | Language selector "VN" text |
| `--text-cta-btn` | Montserrat | 22px | 700 | 28px | 0px | CTA buttons ("ABOUT AWARDS", "ABOUT KUDOS") |
| `--text-body-content` | Montserrat | 24px | 700 | 32px | 0px | Body/description paragraphs |
| `--text-quote` | Montserrat | 20px | 700 | 32px | 0px | Centered quote text |
| `--text-section-caption` | Montserrat | 24px | 700 | 32px | 0px | Section captions ("Sun* annual awards 2025", "Phong trào ghi nhận") |
| `--text-award-title` | Montserrat | 24px | 400 | 32px | 0px | Award card title text |
| `--text-award-desc` | Montserrat | 16px | 400 | 24px | 0.5px | Award card description text (max 2 lines) |
| `--text-detail-link` | Montserrat | 16px | 500 | 24px | 0.15px | "Chi tiết" link text |
| `--text-footer-nav` | Montserrat | 16px | 700 | 24px | 0.15px | Footer navigation links |
| `--text-footer-copyright` | Montserrat Alternates | 16px | 700 | 24px | 0% | Footer copyright text |
| `--text-kudos-logo` | SVN-Gotham | 96px | 400 | 24px | -13% | KUDOS logo wordmark |
| `--text-countdown-digit` | Digital Numbers | ~49px | 400 | - | 0% | Countdown timer digits |
| `--text-countdown-label` | Montserrat | 24px | 700 | 32px | 0px | Countdown unit labels (DAYS, HOURS, MINUTES) |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| `--spacing-page-x` | 144px | Page horizontal padding |
| `--spacing-page-y` | 96px | Page vertical padding |
| `--spacing-section-gap` | 120px | Gap between major page sections |
| `--spacing-awards-gap` | 80px | Gap between awards section rows |
| `--spacing-awards-grid-gap` | 80px | Horizontal gap between award cards |
| `--spacing-hero-col-gap` | 40px | Gap between hero left and right columns |
| `--spacing-countdown-gap` | 40px | Gap between countdown units (Days/Hours/Minutes) |
| `--spacing-countdown-tile-gap` | 14px | Gap between 2 digits within a countdown unit |
| `--spacing-section-header-gap` | 16px | Gap within section header (caption → divider → title) |
| `--spacing-card-info-gap` | 4px | Gap between award card text elements |
| `--spacing-card-gap` | 24px | Gap between award image and card info |
| `--spacing-kudos-content-gap` | 32px | Gap within Kudos content column |
| `--spacing-kudos-text-gap` | 16px | Gap between text elements inside Kudos frame |
| `--spacing-footer-x` | 90px | Footer horizontal padding |
| `--spacing-footer-y` | 40px | Footer vertical padding |
| `--spacing-footer-logo-nav-gap` | 80px | Gap between footer logo and nav links |
| `--spacing-footer-nav-gap` | 48px | Gap between footer nav items |
| `--spacing-btn-px` | 24px | CTA button horizontal padding |
| `--spacing-btn-py` | 16px | CTA button vertical padding |
| `--spacing-header-section-gap` | 238px | Gap between header left group and right controls |
| `--spacing-header-logo-nav-gap` | 64px | Gap between logo and nav links in header |
| `--spacing-header-nav-gap` | 24px | Gap between individual nav links in header |
| `--spacing-header-controls-gap` | 16px | Gap between header control icons |
| `--spacing-content-section-padding` | 120px 104px | Padding for the Root Further content block |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| `--radius-award-card` | 24px | Award card image border radius |
| `--radius-nav-hover` | 4px | Header nav link hover/selected background |
| `--radius-cta-btn` | 8px | CTA buttons ("ABOUT AWARDS", "ABOUT KUDOS") |
| `--radius-kudos-card` | 16px | Sun* Kudos section card |
| `--radius-kudos-btn` | 4px | "Chi tiết" button in Kudos section |
| `--radius-widget-btn` | 100px | Floating widget button (pill shape) |
| `--radius-detail-btn` | 0px | "Chi tiết" link buttons on award cards |
| `--radius-countdown-tile` | 8px | Individual countdown digit tiles |
| `--radius-notification-badge` | 100px | Notification dot badge |
| `--border-award-card` | 0.955px solid #FFEA9E | Award card image golden border |
| `--border-countdown-tile` | 0.5px solid #FFEA9E | Countdown tile golden border (opacity 0.5) |
| `--border-cta-secondary` | 1px solid #998C5F | Secondary CTA button border |
| `--border-user-avatar` | 1px solid #998C5F | User avatar button border |
| `--border-footer-top` | 1px solid #2E3940 | Footer top divider |
| `--border-awards-divider` | 1px | Awards section horizontal divider |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| `--shadow-award-card` | `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` | Award card glow effect |
| `--shadow-widget-btn` | `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` | Floating widget button glow |
| `--shadow-footer-nav-active` | `0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287` | Active footer nav text glow |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| max-width | 1512px | Full design width |
| inner-width | 1224px | Content container width (1512 - 2×144px padding) |
| padding-x | 144px | Horizontal padding on page wrapper |
| padding-y | 96px | Vertical padding on page wrapper |
| background | `#00101A` | Dark navy page background |
| total-height | 4480px | Full page scroll height |

### Grid/Flex Layout

| Section | Layout | Gap | Notes |
|---------|--------|-----|-------|
| Header | `flex, row, justify-between` | 238px | Logo+Nav left, Controls right |
| Hero inner | `flex, col` | 40px | Logo image → Countdown+EventInfo |
| Countdown | `flex, row` | 40px | Days / Hours / Minutes |
| CTA buttons | `flex, row` | 40px | About Awards + About Kudos |
| Awards section | `flex, col` | 80px | Header → Row1 (3 cards) → Row2 (3 cards) |
| Awards row 1 | `flex, row, space-between` | 80px | Top Talent / Top Project / Top Project Leader |
| Awards row 2 | `flex, row, space-between` | 80px | Best Manager / Signature 2025 / MVP |
| Award card | `flex, col` | 24px | Image (336px) → Info block |
| Sun* Kudos | `flex, col, center` | 10px | Card container |
| Kudos inner | Group | - | BG image + Content (left) + Logo (right) |
| Kudos content | `flex, col` | 32px | Text block → Button |
| Footer | `flex, row, justify-between` | 80px | Logo+Nav left, Copyright right |
| Footer nav | `flex, row` | 48px | Navigation links |

### Layout Structure (ASCII)

```
┌────────────────────────────────────────────────────────────────────────┐
│  SCREEN (width: 1512px, bg: #00101A, height: ~4480px)                  │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  HEADER (w: 1512px, h: 80px, py: 12px, px: 144px)               │  │
│  │  bg: rgba(16,20,23,0.8), position: absolute, sticky             │  │
│  │  ┌────────────────────────────┐   ┌──────────────────────────┐  │  │
│  │  │ [LOGO 52×48] [NAV: gap24] │   │ [LANG] [BELL 40] [USER]  │  │
│  │  │  About SAA | Awards | Kudos│   │ gap: 16px               │  │
│  │  └────────────────────────────┘   └──────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  HERO / KEYVISUAL (w: 1512px, h: ~1392px, position: absolute)   │  │
│  │  Background image (cover) with gradient overlay                 │  │
│  │  ┌────────────────────────────────────────────────────────────┐  │  │
│  │  │  CONTENT AREA (w: 1224px, py: 96px, px: 144px)            │  │  │
│  │  │  ┌──────────────────────────────────────────────────────┐  │  │  │
│  │  │  │  ROOT FURTHER LOGO (image: 451×200px)                │  │  │  │
│  │  │  └──────────────────────────────────────────────────────┘  │  │  │
│  │  │  gap: 40px                                                  │  │  │
│  │  │  ┌──────────────────────────────────────────────────────┐  │  │  │
│  │  │  │  COUNTDOWN + EVENT INFO (w: 1224px, flex-col, gap16) │  │  │  │
│  │  │  │  ┌────────────────────────────────────────────────┐  │  │  │  │
│  │  │  │  │  "Coming soon" (24px, Montserrat 700, white)   │  │  │  │  │
│  │  │  │  └────────────────────────────────────────────────┘  │  │  │  │
│  │  │  │  ┌────────────────────────────────────────────────┐  │  │  │  │
│  │  │  │  │  COUNTDOWN (flex-row, gap: 40px)               │  │  │  │  │
│  │  │  │  │  [20][20] DAYS [20][20] HOURS [20][20] MINUTES │  │  │  │  │
│  │  │  │  │  tile: 51×82px, radius: 8px, border: gold      │  │  │  │  │
│  │  │  │  └────────────────────────────────────────────────┘  │  │  │  │
│  │  │  │  ┌────────────────────────────────────────────────┐  │  │  │  │
│  │  │  │  │  EVENT INFO (flex-row, gap: 60px)              │  │  │  │  │
│  │  │  │  │  Thời gian: [value]  |  Địa điểm: [value]     │  │  │  │  │
│  │  │  │  │  Tường thuật trực tiếp...                      │  │  │  │  │
│  │  │  │  └────────────────────────────────────────────────┘  │  │  │  │
│  │  │  └──────────────────────────────────────────────────────┘  │  │  │
│  │  │  gap: section                                               │  │  │
│  │  │  ┌──────────────────────────────────────────────────────┐  │  │  │
│  │  │  │  CTA BUTTONS (flex-row, gap: 40px, w: 570px, h: 60)  │  │  │  │
│  │  │  │  [ABOUT AWARDS ↗ 276×60 gold bg] [ABOUT KUDOS ↗]    │  │  │  │
│  │  │  └──────────────────────────────────────────────────────┘  │  │  │
│  │  └────────────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  ROOT FURTHER CONTENT BLOCK (1152×1219px, px: 104px, py: 120px, │  │
│  │  border-radius: 8px)                                             │  │
│  │  ┌────────────────────────────────────────────────────────────┐  │  │
│  │  │  ROOT FURTHER text logo (290×134px)                        │  │  │
│  │  └────────────────────────────────────────────────────────────┘  │  │
│  │  gap: 32px                                                        │  │
│  │  ┌────────────────────────────────────────────────────────────┐  │  │
│  │  │  BODY CONTENT (Montserrat 24px, justified, white)          │  │  │
│  │  │  Paragraph + Quote + Paragraph (3 text blocks)             │  │  │
│  │  └────────────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  AWARDS SYSTEM SECTION (w: 1224px, flex-col, gap: 80px)          │  │
│  │  ┌────────────────────────────────────────────────────────────┐  │  │
│  │  │  SECTION HEADER (h: 129px, flex-col, gap: 16px)           │  │  │
│  │  │  "Sun* annual awards 2025" (caption 24px, white)          │  │  │
│  │  │  ─── divider (1px, #2E3940) ───────────────────────────── │  │  │
│  │  │  "Hệ thống giải thưởng" (57px, gold, h: 64px)            │  │  │
│  │  └────────────────────────────────────────────────────────────┘  │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐                       │  │
│  │  │ Top      │  │ Top      │  │ Top      │  gap: 80px             │  │
│  │  │ Talent   │  │ Project  │  │ Project  │  each card: 336px wide │  │
│  │  │ [img]    │  │ [img]    │  │ Leader   │                       │  │
│  │  │ Title    │  │ Title    │  │ [img]    │                       │  │
│  │  │ Desc     │  │ Desc     │  │ Title    │                       │  │
│  │  │ Chi tiết │  │ Chi tiết │  │ Desc     │                       │  │
│  │  └──────────┘  └──────────┘  │ Chi tiết │                       │  │
│  │                              └──────────┘                       │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐                       │  │
│  │  │ Best     │  │ Signature│  │ MVP      │  gap: 80px             │  │
│  │  │ Manager  │  │ 2025     │  │ (Most    │                       │  │
│  │  │ [img]    │  │ Creator  │  │ Valuable)│                       │  │
│  │  │ Title    │  │ [img]    │  │ [img]    │                       │  │
│  │  │ Desc     │  │ Title    │  │ Title    │                       │  │
│  │  │ Chi tiết │  │ Desc     │  │ Desc     │                       │  │
│  │  └──────────┘  │ Chi tiết │  │ Chi tiết │                       │  │
│  │                └──────────┘  └──────────┘                       │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  SUN* KUDOS SECTION (w: 1224px, h: 500px)                        │  │
│  │  Card (1120×500px, bg: #0F0F0F, radius: 16px)                   │  │
│  │  ┌─────────────────────────────┐  ┌────────────────────────┐    │  │
│  │  │  CONTENT (w: 457px)         │  │  KUDOS LOGO (right)    │    │  │
│  │  │  "Phong trào ghi nhận" cap. │  │  S* Kudos icon         │    │  │
│  │  │  "Sun* Kudos" (57px, gold)  │  │  "KUDOS" (SVN-Gotham)  │    │  │
│  │  │  Description text (16px)    │  └────────────────────────┘    │  │
│  │  │  [Chi tiết ↗ gold btn]      │                               │  │
│  │  └─────────────────────────────┘                               │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  FOOTER (w: 1512px, px: 90px, py: 40px, border-top: #2E3940)    │  │
│  │  ┌──────────────────────────────────┐  ┌──────────────────────┐ │  │
│  │  │  LOGO (69×64) + NAV (gap: 48px)  │  │  © 2025 (copyright)  │ │  │
│  │  │  About SAA | Awards | Kudos |    │  └──────────────────────┘ │  │
│  │  │  Tiêu chuẩn chung               │                           │  │
│  │  └──────────────────────────────────┘                           │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  ┌─────────────────────┐  FLOATING (position: fixed/absolute)         │
│  │ WIDGET BTN (pill)   │  top: 830px, right: 19px                     │
│  │ 106×64px, gold bg   │  shadow: gold glow                           │
│  │ [pen]/[SAA logo]    │                                              │
│  └─────────────────────┘                                              │
└────────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Header (Navigation Bar) — Node ID: `2167:9091`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9091` | - |
| width | 1512px | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(16, 20, 23, 0.8) | `background-color: rgba(16,20,23,0.8)` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| justify-content | space-between | `justify-content: space-between` |
| align-items | center | `align-items: center` |
| gap | 238px | `gap: 238px` |
| position | absolute / sticky | `position: sticky; top: 0` |
| z-index | 1 | `z-index: 10` |

**States:**
| State | Changes |
|-------|---------|
| Scroll (sticky) | Remains fixed at top with semi-transparent bg |

---

### Header Logo — Node ID: `I2167:9091;178:1033`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;178:1033` | - |
| width | 52px | `width: 52px` |
| height | 48px | `height: 48px` |
| content | SVG/Image media asset | `<Icon name="LogoSAA" />` |

---

### Nav Link (Normal) — Node ID: `I2167:9091;186:1593`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:1593` | - |
| padding | 16px | `padding: 16px` |
| width | 117px | `width: auto` |
| height | 52px | `height: 52px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 14px | `font-size: 14px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 20px | `line-height: 20px` |
| color | #FFFFFF | `color: white` |
| border-radius | 4px | `border-radius: 4px` |
| background | transparent | `background-color: transparent` |

**States:**
| State | Changes |
|-------|---------|
| Normal | color: #FFFFFF, bg: transparent |
| Hover | color: #FFFFFF, bg: rgba(255,234,158,0.1), radius: 4px |
| Selected/Active | color: #FFEA9E, border-bottom: 1px solid #FFEA9E, text-shadow: 0 4px 4px rgba(0,0,0,0.25) 0 0 6px #FAE287 |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Nav Link (Selected) — Node ID: `I2167:9091;186:1579`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:1579` | - |
| padding | 16px | `padding: 16px` |
| color | #FFEA9E | `color: #FFEA9E` |
| border-bottom | 1px solid #FFEA9E | `border-bottom: 1px solid #FFEA9E` |
| font-weight | 700 | `font-weight: 700` |

---

### Nav Link (Hover) — Node ID: `I2167:9091;186:1587`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:1587` | - |
| padding | 16px | `padding: 16px` |
| width | 173px | `width: auto` |
| height | 52px | `height: 52px` |
| border-radius | 4px | `border-radius: 4px` |
| background | semi-transparent highlight | `background-color: rgba(255,234,158,0.1)` |
| font-weight | 700 | `font-weight: 700` |

---

### Language Selector — Node ID: `I2167:9091;186:1696`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:1696` | - |
| width | 108px | `width: 108px` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| gap | 2px | `gap: 2px` |
| border-radius | 4px | `border-radius: 4px` |
| content | Flag icon (20×15px) + "VN" text (Montserrat 16px 700, letter-spacing: 0.15px) + down-chevron (24×24px) | - |

**States (Language Selector):**
| State | Changes |
|-------|----------|
| Normal | bg: transparent |
| Hover | bg: rgba(255,234,158,0.1), radius: 4px |
| Open (dropdown) | dropdown panel visible with VN and EN options |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Notification Button — Node ID: `I2167:9091;186:2101`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:2101` | - |
| width | 40px | `width: 40px` |
| height | 40px | `height: 40px` |
| padding | 10px | `padding: 10px` |
| border-radius | 4px | `border-radius: 4px` |
| badge | 8×8px, radius: 100px, #FF0000 | `position: absolute; top: 0; right: 0` |

**States (Notification Button):**
| State | Changes |
|-------|----------|
| Has unread | Red badge dot visible (8×8px, #FF0000) |
| No unread | Badge hidden |
| Hover | bg: rgba(255,255,255,0.1), radius: 4px |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### User Avatar Button — Node ID: `I2167:9091;186:1597`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:1597` | - |
| width | 40px | `width: 40px` |
| height | 40px | `height: 40px` |
| padding | 10px | `padding: 10px` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| background | CSS variable `--Details-TextButton-Normal` = `rgba(0,0,0,0.00)` (transparent) | `background-color: transparent` |
| border-radius | 4px | `border-radius: 4px` |

**States (User Avatar Button):**
| State | Changes |
|-------|----------|
| Normal | bg: transparent, border: 1px solid #998C5F |
| Hover | bg: rgba(255,234,158,0.1) |
| Active/Open | bg: rgba(255,234,158,0.15), border: 1px solid #FFEA9E |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Hero Section Background — Node ID: `2167:9027`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9027` | - |
| width | 1512px | `width: 100%` |
| height | 1392px | `height: 1392px` |
| background | Media image, cover | `background: url(...) center/cover no-repeat` |
| position | absolute | `position: absolute` |
| z-index | 1 | `z-index: 1` |

**Gradient Overlay (Cover layer):**
```css
background: linear-gradient(12deg, #00101A 23.7%, rgba(0,18,29,0.46) 38.34%, rgba(0,19,32,0.00) 48.92%);
```

---

### Countdown Unit Tile — Node ID: `I2167:9040;186:2616` (Days digit example)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9040;186:2616` | - |
| width | 51.2px | `width: 51px` |
| height | 81.92px | `height: 82px` |
| background | `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)` | see below |
| border | 0.5px solid #FFEA9E | `border: 0.5px solid #FFEA9E` |
| border-radius | 8px | `border-radius: 8px` |
| opacity | 0.5 | `opacity: 0.5` |
| backdrop-filter | blur(16.64px) | `backdrop-filter: blur(16.64px)` |

**Digit text within tile:**
- font-family: Digital Numbers
- font-size: 49.15px (render as `~49px`)
- font-weight: 400
- color: white (#FFFFFF)
- line-height: not set (auto)

**Countdown unit container (e.g., Days)** — Node ID: `2167:9038`:
- width: 116px, height: 128px
- flex-col, gap: 14px, justify: center
- Label text: Montserrat 24px 700, white, line-height: 32px

---

### CTA Button - Primary (About Awards / Hover) — Node ID: `2167:9063`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9063` | - |
| width | 276px | `width: 276px` |
| height | 60px | `height: 60px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | rgba(255, 234, 158, 1) | `background-color: #FFEA9E` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex, row | `display: flex; flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #00101A | `color: #00101A` |
| icon | Arrow-up-right 24×24px | `<Icon name="ArrowUpRight" />` |

**States:**
| State | Changes |
|-------|---------|
| Normal | bg: rgba(255,234,158,0.1), border: 1px solid #998C5F, text: white |
| Hover | bg: #FFEA9E, text: #00101A (dark) |
| Active | bg: #E8C96A, text: #00101A |
| Disabled | bg: rgba(255,234,158,0.3), text: rgba(0,16,26,0.4), cursor: not-allowed |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### CTA Button - Secondary (About Kudos / Normal) — Node ID: `2167:9064`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9064` | - |
| padding | 16px 24px | `padding: 16px 24px` |
| background | rgba(255, 234, 158, 0.1) | `background-color: rgba(255,234,158,0.1)` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 8px | `border-radius: 8px` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| color | #FFFFFF | `color: white` |

**States (CTA Secondary):**
| State | Changes |
|-------|----------|
| Normal | bg: rgba(255,234,158,0.1), border: 1px solid #998C5F, text: white |
| Hover | bg: #FFEA9E, text: #00101A, border: transparent (matches Primary hover) |
| Active | bg: #E8C96A, text: #00101A, border: transparent |
| Disabled | bg: rgba(255,234,158,0.05), border: 1px solid rgba(153,140,95,0.4), text: rgba(255,255,255,0.4), cursor: not-allowed |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Root Further Content Block — Node ID: `5001:14827`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `5001:14827` | - |
| width | 1152px |  |
| height | 1219px |  |
| padding | 120px 104px |  |
| gap | 32px |  |
| background | transparent | inherits page bg  |
| border-radius | 8px |  |
| display | flex, col, center |  |

**Root Further Text Logo Images** (inside `5001:14827`):
- ROOT wordmark: image asset (RECTANGLE within Group434)
- FURTHER wordmark: image asset (RECTANGLE within Group434)
- Rendered together as the 290×134px logo inside the content block

**Content Paragraphs** (inside `5001:14827` / `B4_content` group):
- First paragraph: font: Montserrat 24px 700, justified, white, line-height: 32px
- Centered quote: font: Montserrat 20px 700, center-aligned, white, line-height: 32px, letter-spacing: 0px
- Second paragraph: font: Montserrat 24px 700, justified, white, line-height: 32px

---

### Awards System Section Header — Node ID: `2167:9069`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9069` | - |
| width | 1224px | `width: 100%` |
| height | 129px | `height: 129px` |
| display | flex, col | `display: flex; flex-direction: column` |
| gap | 16px | `gap: 16px` |

**Caption text** ("Sun* annual awards 2025"):
- font-family: Montserrat, font-size: 24px, font-weight: 700, line-height: 32px
- color: #FFFFFF, letter-spacing: 0px

**Divider**:
- width: 1224px, height: 1px, background: #2E3940

**Heading text** ("Hệ thống giải thưởng"):
- font-family: Montserrat, font-size: 57px, font-weight: 700, line-height: 64px
- letter-spacing: -0.25px, color: #FFEA9E

**Subtitle text** ("Các hạng mục sẽ được trao giải theo TOP những người xuất sắc nhất."):
- font-family: Montserrat, font-size: 16px, font-weight: 400, line-height: 24px
- letter-spacing: 0.5px, color: #FFFFFF

---

### Award Card — Node ID: `2167:9075` (Top Talent example; all 6 cards share this structure)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9075` | - |
| width | 336px | `width: 336px` |
| height | ~504–536px | varies by content |
| display | flex, col | `display: flex; flex-direction: column` |
| gap | 24px | `gap: 24px` |
| align-items | flex-start | `align-items: flex-start` |

**Award Card Image** — Node ID: `I2167:9075;214:1019`:
- width: 336px, height: 336px
- border: 0.955px solid #FFEA9E
- border-radius: 24px
- box-shadow: `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287`
- mix-blend-mode: screen
- background: media image cover

**Award Title** — Node ID: `I2167:9075;214:1021`:
- font-size: 24px, font-weight: 400
- line-height: 32px, color: #FFEA9E

**Award Description** — Node ID: `I2167:9075;214:1022`:
- font-size: 16px, font-weight: 400
- line-height: 24px, letter-spacing: 0.5px, color: white
- max 2 lines with ellipsis overflow

**"Chi tiết" Link Button** — Node ID: `I2167:9075;214:1023`:
- padding: 16px 0px
- font-size: 16px, font-weight: 500
- line-height: 24px, letter-spacing: 0.15px, color: white
- icon: Arrow-up-right 24×24px
- no background, no border

**States ("Chi tiết" link):**
| State | Changes |
|-------|----------|
| Normal | color: white, no underline |
| Hover | color: #FFEA9E, text-decoration: underline |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |
| Active | color: #FFEA9E |

**States (Award Card):**
| State | Changes |
|-------|---------|
| Normal | Default display, box-shadow: `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` (subtle) |
| Hover | transform: translateY(-2px), box-shadow: `0 8px 16px 0 rgba(0,0,0,0.4), 0 0 20px 4px #FAE287` (enhanced glow), border: 0.955px solid #FFEA9E |
| Focus (card) | outline: 2px solid #FFEA9E, outline-offset: 4px |

---

### Sun* Kudos Section Card — Node ID: `3390:10349`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `3390:10349` | - |
| width | 1224px (outer D1 frame) | `width: 100%` |
| height | 500px | `height: 500px` |
| background | #0F0F0F + image | - |
| border-radius | 16px | `border-radius: 16px` |
| inner-group-width | 1120px (SunKudos group inside D1) | `max-width: 1120px; margin: 0 auto` |
| inner-padding | 52px each side (derived: (1224 - 1120) / 2) | `padding: 0 52px` |

**Kudos Content Column** — Node ID: `I3390:10349;313:8419`:
- width: 457px, height: 408px
- flex-col, gap: 32px, justify: center

**Kudos Caption Text** — Node ID: `I3390:10349;313:8421`:
- font-size: 24px, font-weight: 700, color: white

**Kudos Title "Sun* Kudos"** — Node ID: `I3390:10349;313:8422`:
- font-size: 57px, font-weight: 700, line-height: 64px
- letter-spacing: -0.25px, color: #FFEA9E

**Kudos Description** — Node ID: `I3390:10349;313:8423`:
- font-size: 16px, font-weight: 700, line-height: 24px
- letter-spacing: 0.5px, text-align: justified

**Kudos "Chi tiết" Button** — Node ID: `I3390:10349;313:8426`:
- width: 127px, height: 56px
- padding: 16px
- border-radius: 4px
- background: #FFEA9E
- font-size: 16px, font-weight: 700, color: #00101A
- letter-spacing: 0.15px, line-height: 24px
- gap: 8px (text + icon)
- icon: Arrow-up-right 24×24px ()

**States (Kudos Chi tiết button):**
| State | Changes |
|-------|----------|
| Normal | bg: #FFEA9E, text: #00101A |
| Hover | bg: #FFF8E1, text: #00101A |
| Active | bg: #E8C96A, text: #00101A |
| Disabled | bg: rgba(255,234,158,0.3), text: rgba(0,16,26,0.4), cursor: not-allowed |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Floating Widget Button — Node ID: `5022:15169`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `5022:15169` | - |
| position | fixed (implementation) | `position: fixed; bottom: 32px; right: 19px` |
| width | 106px | `width: 106px` (Figma item description lists 105px; the frame geometry measures 106px — use 106px) |
| height | 64px | `height: 64px` |
| border-radius | 100px | `border-radius: 9999px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| box-shadow | `0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287` | glow effect |
| padding | 16px | `padding: 16px` |
| display | flex, row | `display: flex; align-items: center; gap: 8px` |
| content | Pen icon (24×24) + "/" text separator + SAA Kudos logo icon (20×18) | - |
| z-index | high (e.g., 50) | `z-index: 50` |

**States (Widget Button):**
| State | Changes |
|-------|----------|
| Normal | bg: #FFEA9E, shadow: glow |
| Hover | box-shadow: more prominent gold glow, slight scale (1.02) |
| Focus | outline: 2px solid #00101A, outline-offset: 2px |
| Active | bg: #F5D980 |

---

### Footer — Node ID: `5001:14800`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `5001:14800` | - |
| width | 1512px | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid #2E3940` |
| display | flex | `display: flex; justify-content: space-between; align-items: center` |

**Footer Logo** — Node ID: `I5001:14800;342:1408`:
- width: 69px, height: 64px

**Footer Nav Links** — Node IDs: `I5001:14800;342:1410` through `I5001:14800;1161:9487`:
- font-size: 16px, font-weight: 700, line-height: 24px
- letter-spacing: 0.15px, color: white
- padding: 16px
- gap between links: 48px
- Normal state: color: white, no underline
- Hover state: bg: rgba(255,234,158,0.1), radius: 4px
- Active state: bg: rgba(255,234,158,0.1), text-shadow: `0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287`
- Focus state: outline: 2px solid #FFEA9E, outline-offset: 2px

**Footer Nav - "Tiêu chuẩn chung"** — Node ID: `I5001:14800;1161:9487`:
- Same style as other footer nav links: Montserrat 16px 700, white, letter-spacing: 0.15px
- Navigates to a **separate page** (route TBD — to be defined by the back-end team; NOT a scroll anchor on the current page)

**Footer Copyright** — Node ID: `I5001:14800;342:1413`:
- font-family: Montserrat Alternates
- font-size: 16px, font-weight: 700, color: white

---

## Component Hierarchy with Styles

```
Homepage SAA (bg: #00101A, 1512×4480px)
├── Keyvisual Background GROUP (1512×1392px, absolute)
│   └── MM_MEDIA_Keyvisual BG RECT (cover image)
├── Cover RECT (gradient overlay, absolute)
│   └── linear-gradient(12deg, #00101A 23.7%, rgba(0,18,29,0.46) 38.34%, transparent 48.92%)
├── A1_Header INSTANCE (1512×80px, sticky, px:144, bg: rgba(16,20,23,0.8))
│   ├── Frame488 FLEX-ROW (gap:64px, logo+nav side)
│   │   ├── A1.1_LOGO (52×48px) → <Icon name="LogoSAA" />
│   │   └── Frame476 FLEX-ROW (gap:24px, nav links)
│   │       ├── A1.2 "About SAA 2025" selected (gold, underline)
│   │       ├── A1.3 "Awards Information" hover (highlight bg)
│   │       └── A1.5 "Sun* Kudos" normal (white)
│   └── Frame482 FLEX-ROW (gap:16px, controls)
│       ├── A1.7_Language (108×56px, flag + "VN")
│       ├── A1.6_Notification (40×40px, bell + badge)
│       └── A1.8_UserAvatar (40×40px, border: #998C5F)
│
├── Bìa FRAME (1512×4220px, px:144, py:96, flex-col, gap:120)
│   ├── Frame487 FLEX-COL (gap:40px, logo+countdown+info)
│   │   ├── Frame482 (Root Further logo image 451×200px)
│   │   └── Frame523 FLEX-COL (gap:16px)
│   │       ├── B1_Countdown FLEX-COL (gap:16px)
│   │       │   ├── B1.2 "Coming soon" TEXT (24px 700 white)
│   │       │   └── B1.3_Countdown FLEX-ROW (gap:40px)
│   │       │       ├── B1.3.1_Days (116×128px, flex-col, digit tiles + DAYS label)
│   │       │       ├── B1.3.2_Hours (116×128px)
│   │       │       └── B1.3.3_Minutes (116×128px)
│   │       └── B2_EventInfo FLEX-COL (gap:8px)
│   │           ├── Frame522 FLEX-ROW (gap:60px)
│   │           │   ├── Group417 (Thời gian: value)
│   │           │   └── Group418 (Địa điểm: value)
│   │           └── Comming soon TEXT (livestream note)
│   │
│   ├── B3_CTA FLEX-ROW (gap:40px, 570×60px)
│   │   ├── B3.1 "ABOUT AWARDS" (276×60, gold bg, radius:8px)
│   │   └── B3.2 "ABOUT KUDOS" (border, radius:8px)
│   │
│   ├── Frame486 (Root Further content block, 1152×1219px, px:104, py:120)
│   │   ├── Group434 (Root Further text logo images)
│   │   └── B4_content GROUP (3 text paragraphs, Montserrat 24px/700)
│   │
│   ├── Widget Button INSTANCE (fixed, right:19, top:830, pill 106×64, gold)
│   │
│   └── Hệ thống giải thưởng FRAME (1224px, flex-col, gap:80)
│       ├── C1_Header FLEX-COL (gap:16px)
│       │   ├── "Sun* annual awards 2025" (24px 700 white)
│       │   ├── Rectangle26 (divider 1px #2E3940)
│       │   └── Frame488 → "Hệ thống giải thưởng" (57px 700 #FFEA9E)
│       └── C2_Award list GROUP
│           ├── Frame491 FLEX-ROW (gap:80px, row 1)
│           │   ├── C2.1_TopTalent (336×528px, flex-col, gap:24)
│           │   │   ├── Picture (336×336, gold border, glow shadow)
│           │   │   └── Info (title 24px gold + desc 16px white + Chi tiết btn)
│           │   ├── C2.2_TopProject (same structure)
│           │   └── C2.3_TopProjectLeader (same structure)
│           └── Frame493 FLEX-ROW (gap:80px, row 2)
│               ├── C2.4_BestManager
│               ├── C2.5_Signature2025Creator
│               └── C2.6_MVP
│
├── D1_Sunkudos INSTANCE (1224×500px)
│   ├── SunKudos GROUP (1120×500px, bg:#0F0F0F + image, radius:16px)
│   │   ├── D2_Content FLEX-COL (457×408px, gap:32px)
│   │   │   ├── Frame494 FLEX-COL (gap:16px)
│   │   │   │   ├── "Phong trào ghi nhận" (24px 700 white)
│   │   │   │   ├── "Sun* Kudos" (57px 700 #FFEA9E)
│   │   │   │   └── Description (16px 700 white justified)
│   │   │   └── Frame495 → D2.1_Button (127×56, gold bg, radius:4px)
│   │   └── MM_MEDIA_Logo/Kudos GROUP (KUDOS wordmark SVN-Gotham 96px)
│
└── 7_Footer INSTANCE (1512px, px:90, py:40, border-top: #2E3940)
    ├── Frame488 FLEX-ROW (gap:80px)
    │   ├── 7.1_LOGO (69×64px)
    │   └── Frame476 FLEX-ROW (gap:48px)
    │       ├── 7.2 "About SAA 2025"
    │       ├── 7.3 "Awards Information" (active: gold glow text)
    │       ├── 7.4 "Sun* Kudos"
    │       └── 7.5 "Tiêu chuẩn chung"
    └── "Bản quyền thuộc về Sun* © 2025" (Montserrat Alternates 16px)
```

---

## Mobile Navigation Overlay

**Note:** No Figma design frame exists for this state. The following spec is derived from the standard mobile navigation overlay pattern consistent with the design system.

### Hamburger Menu Button (Mobile only — visible < 768px)

| Property | Value | CSS |
|----------|-------|-----|
| width | 40px | `width: 40px` |
| height | 40px | `height: 40px` |
| icon | 3-line hamburger SVG icon | `<Icon name="HamburgerMenu" />` |
| color | #FFFFFF | `color: white` |
| background | transparent | `background-color: transparent` |

**States (Hamburger Button):**
| State | Changes |
|-------|----------|
| Normal | icon: 3 horizontal lines (hamburger), bg: transparent |
| Active/Open | icon: X (close), bg: transparent |
| Hover | bg: rgba(255,234,158,0.1), radius: 4px |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

### Mobile Navigation Overlay

| Property | Value | Notes |
|----------|-------|-------|
| position | fixed | Covers full viewport |
| top | 80px | Below the header |
| left | 0 | Full width |
| width | 100vw | Full viewport width |
| height | calc(100vh - 80px) | Remaining viewport height |
| background | rgba(0, 16, 26, 0.97) | Near-opaque dark navy |
| z-index | 40 | Below widget button (z-50), above content |
| display | flex, col | Vertical stacked nav links |
| padding | 32px 16px | Consistent with mobile page padding |
| gap | 8px | Between nav items |

**Nav Link in Overlay:**
- Same typography as desktop nav links: Montserrat 14px 700
- Full-width tap target: padding 16px, min-height 44px
- States: Normal, Hover, Selected — same color rules as desktop

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | 1511px |
| Wide Desktop | 1512px | ∞ |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Page | padding-x: 16px |
| Header | padding: 12px 16px; nav links hidden → hamburger menu |
| Hero | stack vertically; logo image scaled down |
| Countdown | font-size reduced; tiles smaller |
| CTA Buttons | full width; stack vertically |
| Award Cards | 2-column grid (from spec: Mobile = 2 cols) |
| Kudos section | stack content vertically |
| Footer | stack vertically; copyright below nav |

#### Tablet (768px – 1023px)

| Component | Changes |
|-----------|---------|
| Page | padding-x: 32px |
| Award Cards | 2-column grid |
| Kudos section | side by side but narrower |

#### Desktop (≥ 1024px)

| Component | Changes |
|-----------|---------|
| Award Cards | 3-column grid |
| Page | padding-x: 144px |
| Kudos | full horizontal layout |

---

## Icon Specifications

| Icon Name | Node ID | Size | Color | Usage |
|-----------|---------|------|-------|-------|
| LogoSAA | `I2167:9091;178:1033` | 52×48px | - | Header logo |
| ArrowUpRight (Up) | `I2167:9063;186:1766` | 24×24px | #00101A / white | CTA buttons, "Chi tiết" links |
| PenIcon | `I5022:15169;214:3839;186:1763` | 24×24px | - | Widget button left icon |
| SAA-Kudos Logo | `I5022:15169;214:3839;186:1766;214:3762` | 20×18px | - | Widget button right icon |
| VN Flag | `I2167:9091;186:1696;186:1821;186:1709` | 20×15px | - | Language selector |
| BellIcon | `I2167:9091;186:2101;186:2020;186:1420` | 24×24px | white | Notification button |
| UserProfile | `I2167:9091;186:1597;186:1420` | 24×24px | white | User avatar |
| DownArrow | `I2167:9091;186:1696;186:1821;186:1441` | 24×24px | white | Language dropdown chevron |
| NotificationBadge/Dot | `I2167:9091;186:2101;186:2089` | 8×8px | red | Unread notification indicator |

All icons **MUST BE** implemented using the **Icon Component** rather than raw SVG files or `<img>` tags.

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Nav Link | background-color, color | 150ms | ease-in-out | Hover |
| Nav Link | border-bottom | 150ms | ease-in-out | Active/Selected |
| CTA Button | background-color | 150ms | ease-in-out | Hover |
| Award Card | transform (translateY), box-shadow | 200ms | ease-out | Hover |
| Widget Button | box-shadow | 200ms | ease-in-out | Hover |
| Countdown Digits | content update | instant | - | Every minute |
| "Coming soon" label | opacity | 300ms | ease-out | Event time reached (hide) |
| Footer Nav link | text-shadow | 150ms | ease-in-out | Active state |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Page wrapper | `2167:9026` | `bg-[#00101A] min-h-screen` | `<main>` |
| Header | `2167:9091` | `sticky top-0 z-10 flex justify-between items-center px-36 py-3 bg-[rgba(16,20,23,0.8)]` | `<Header />` |
| Header Logo | `I2167:9091;178:1033` | `w-[52px] h-[48px]` | `<Icon name="LogoSAA" />` |
| Nav Link Normal | `I2167:9091;186:1593` | `px-4 py-4 text-sm font-bold text-white rounded hover:bg-[rgba(255,234,158,0.1)]` | `<NavLink />` |
| Nav Link Selected | `I2167:9091;186:1579` | `px-4 py-4 text-sm font-bold text-[#FFEA9E] border-b border-[#FFEA9E]` | `<NavLink active />` |
| Language Selector | `I2167:9091;186:1696` | `flex items-center gap-1 px-4 py-4 rounded text-base font-bold text-white` | `<LanguageSelector />` |
| Notification Btn | `I2167:9091;186:2101` | `relative w-10 h-10 p-[10px] rounded` | `<NotificationButton />` |
| User Avatar Btn | `I2167:9091;186:1597` | `w-10 h-10 p-[10px] border border-[#998C5F] bg-transparent rounded hover:bg-[rgba(255,234,158,0.1)]` | `<UserAvatarButton />` |
| Hero Section | `2167:9027` + `2167:9029` | `relative w-full h-[1392px] bg-cover bg-center` | `<HeroSection />` |
| Countdown section | `2167:9035` | `flex flex-col gap-4` | `<CountdownSection />` |
| Countdown unit | `2167:9038` | `flex flex-col gap-[14px] justify-center w-[116px] h-[128px]` | `<CountdownUnit />` |
| Countdown tile | `I2167:9040;186:2616` | `w-[51px] h-[82px] rounded-lg border-[0.5px] border-[#FFEA9E] opacity-50` | `<CountdownTile />` |
| CTA Primary | `2167:9063` | `flex items-center gap-2 px-6 py-4 bg-[#FFEA9E] text-[#00101A] text-[22px] font-bold rounded-lg` | `<Button variant="primary">` |
| CTA Secondary | `2167:9064` | `flex items-center gap-2 px-6 py-4 bg-[rgba(255,234,158,0.1)] border border-[#998C5F] text-white text-[22px] font-bold rounded-lg` | `<Button variant="secondary">` |
| Awards Section Header | `2167:9069` | `flex flex-col gap-4 w-full` | `<AwardsSectionHeader />` |
| Award Card | `2167:9075` | `flex flex-col gap-6 w-[336px]` | `<AwardCard />` |
| Award Image | `I2167:9075;214:1019;81:2442` | `w-[336px] h-[336px] rounded-[24px] border border-[#FFEA9E] shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287]` | inside `<AwardCard />` |
| Award Title | `I2167:9075;214:1021` | `text-[24px] font-normal text-[#FFEA9E] leading-8` | inside `<AwardCard />` |
| Award Desc | `I2167:9075;214:1022` | `text-base font-normal text-white leading-6 tracking-[0.5px] line-clamp-2` | inside `<AwardCard />` |
| Detail Link | `I2167:9075;214:1023` | `flex items-center gap-1 py-4 text-base font-medium text-white` | `<DetailLink />` |
| Kudos Section | `3390:10349` | `w-full h-[500px] rounded-[16px] overflow-hidden bg-[#0F0F0F]` | `<KudosSection />` |
| Kudos Button | `I3390:10349;313:8426` | `flex items-center gap-2 px-4 py-4 bg-[#FFEA9E] text-[#00101A] text-base font-bold rounded` | `<Button variant="primary" size="sm">` |
| Widget Button | `5022:15169` | `fixed bottom-8 right-[19px] z-50 flex items-center gap-2 px-4 py-4 bg-[#FFEA9E] rounded-full shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287] w-[106px] h-[64px]` | `<WidgetButton />` |
| Footer | `5001:14800` | `flex justify-between items-center px-[90px] py-10 border-t border-[#2E3940]` | `<Footer />` |
| Root Further Block | `5001:14827` | `flex flex-col items-center gap-8 w-[1152px] px-[104px] py-[120px] rounded-lg` | `<RootFurtherSection />` |
| Root Further Content | `5001:14827` | `flex flex-col gap-8 text-[24px] font-bold text-white leading-8` | inside `<RootFurtherSection />` |
| Footer Nav | `I5001:14800;342:1409` | `flex items-center gap-12` | inside `<Footer />` |
| Footer Tiêu chuẩn chung | `I5001:14800;1161:9487` | same as footer nav link classes | inside `<Footer />` |

---

## Notes

- All colors use CSS variables for theming support where defined in Figma design tokens
- Font families required: **Montserrat**, **Montserrat Alternates**, **Digital Numbers**, **SVN-Gotham**
- Primary icon system: All icons MUST use the Icon Component, never raw SVG or img tags
- The countdown timer must update in real-time (every minute minimum)
- Countdown target datetime is configurable via environment variable in ISO-8601 format
- Mix-blend-mode `screen` is applied to award card image containers for visual glow effect
- The "Coming soon" label is conditionally hidden when the event datetime is reached
- Ensure all color contrasts meet WCAG AA (4.5:1 ratio for normal text)
- The page background is `#00101A` (very dark navy), not pure black
- Award cards use `space-between` layout within each row (3 cards per row on desktop)
- Countdown digit tiles require `backdrop-filter: blur(16.64px)` for the frosted glass effect
- The Root Further content block has `border-radius: 8px` (subtle rounding on the content area)
- The floating widget button Figma position (top: 830px, right: 19px) is a design-canvas placement; implementation MUST use `position: fixed; bottom: 32px; right: 19px` for persistent viewport attachment
- The "Tiêu chuẩn chung" footer link is the 4th footer navigation item (Node ID: `I5001:14800;1161:9487`); it navigates to a **separate page** (route TBD — not a scroll anchor on the current page); its target URL must be defined by the back-end team