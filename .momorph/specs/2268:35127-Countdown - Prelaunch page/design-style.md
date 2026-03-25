# Design Style: Countdown - Prelaunch Page

**Frame ID**: `2268:35127`
**Frame Name**: `Countdown - Prelaunch page`
**Figma Link**: Figma file `9ypp4enmFmdK3YAFJLIu6C`, frame `2268:35127`
**Extracted At**: 2026-03-13

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | Page background (dark navy) |
| --color-bg-overlay | rgba(0, 18, 29, 0.46) | 46% | Mid-gradient overlay |
| --color-bg-overlay-solid | #00101A | 100% | Bottom gradient (solid) |
| --color-text-primary | #FFFFFF | 100% | Heading text, countdown labels, digit text |
| --color-accent-gold | #FFEA9E | 100% | Countdown card border (gold accent) |
| --color-card-bg-start | #FFFFFF | 100% | Countdown card gradient start |
| --color-card-bg-end | rgba(255, 255, 255, 0.10) | 10% | Countdown card gradient end |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-countdown-heading | Montserrat | 36px | 700 (Bold Italic) | 48px | 0px |
| --text-countdown-digit | Digital Numbers | 73.73px | 400 (Regular) | auto | 0% |
| --text-countdown-label | Montserrat | 36px | 700 (Bold) | 48px | 0px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-card-gap | 21px | Gap between digit cards in a unit |
| --spacing-unit-gap | 60px | Gap between countdown units (Days, Hours, Minutes) |
| --spacing-heading-to-digits | 24px | Gap between heading text and countdown row |
| --spacing-digits-to-label | 21px | Gap between digit cards and unit label |
| --spacing-container-padding-x | 144px | Horizontal padding of main container |
| --spacing-container-padding-y | 96px | Vertical padding of main container |
| --spacing-section-gap | 120px | Gap between sections inside container |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-card | 12px | Countdown digit card border radius |
| --border-card | 0.75px solid #FFEA9E | Gold border on digit cards |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --blur-card | blur(24.96px) | Backdrop blur on digit cards (glassmorphism) |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 100vw (design: 1512px) | Full viewport width — use `w-full` not fixed |
| height | 100vh (design: 1077px) | Full viewport height — use `min-h-screen` |
| background | #00101A | Dark navy base |

### Background Layers

| Layer | Type | Details |
|-------|------|---------|
| BG Image | Background image | Full-bleed, positioned at -142px -789.753px / 109.392% 216.017% |
| Cover | Gradient overlay | `linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)` |
| Content | Flex container | Centered content with countdown |

### Grid/Flex Layout

| Property | Value | Notes |
|----------|-------|-------|
| display | flex | Main content container ("Bia") |
| flex-direction | column | Vertical stack |
| align-items | center | Horizontally centered |
| justify-content | center | Vertically centered |
| gap | 120px | Between sections |
| padding | 96px 144px | Container padding |

### Layout Structure (ASCII)

```
┌───────────────────────────────────────────────────────────────────┐
│  Page (1512 x 1077px, bg: #00101A)                                │
│  ┌───────────────────────────────────────────────────────────────┐│
│  │  BG Image Layer (absolute, full-bleed)                        ││
│  └───────────────────────────────────────────────────────────────┘│
│  ┌───────────────────────────────────────────────────────────────┐│
│  │  Gradient Overlay (absolute, full-bleed)                      ││
│  │  linear-gradient(18deg, #00101A → transparent)                ││
│  └───────────────────────────────────────────────────────────────┘│
│                                                                   │
│  ┌───────────────────────────────────────────────────────────────┐│
│  │  Content Container (flex, column, center, p: 96px 144px)      ││
│  │                                                               ││
│  │  ┌───────────────────────────────────────────────────────────┐││
│  │  │  "Sự kiện sẽ bắt đầu sau"                                │││
│  │  │  (Montserrat 36px/48px Bold Italic, white, text-center)    │││
│  │  └───────────────────────────────────────────────────────────┘││
│  │                          gap: 24px                            ││
│  │  ┌───────────────────────────────────────────────────────────┐││
│  │  │  Countdown Row (flex, row, gap: 60px, center)             │││
│  │  │                                                           │││
│  │  │  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐  │││
│  │  │  │  1_Days       │   │  2_Hours      │   │  3_Minutes    │  │││
│  │  │  │  ┌───┐ ┌───┐ │   │  ┌───┐ ┌───┐ │   │  ┌───┐ ┌───┐ │  │││
│  │  │  │  │ 0 │ │ 0 │ │   │  │ 0 │ │ 5 │ │   │  │ 2 │ │ 0 │ │  │││
│  │  │  │  └───┘ └───┘ │   │  └───┘ └───┘ │   │  └───┘ └───┘ │  │││
│  │  │  │   DAYS       │   │   HOURS       │   │   MINUTES     │  │││
│  │  │  └──────────────┘   └──────────────┘   └──────────────┘  │││
│  │  └───────────────────────────────────────────────────────────┘││
│  └───────────────────────────────────────────────────────────────┘│
└───────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Heading Text - "Sự kiện sẽ bắt đầu sau"

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2268:35137` | - |
| width | 1512px (fill) | `width: 100%` |
| height | 48px | `height: 48px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 36px | `font-size: 36px` |
| font-weight | 700 | `font-weight: 700` |
| font-style | italic | `font-style: italic` |
| line-height | 48px | `line-height: 48px` |
| letter-spacing | 0px | `letter-spacing: 0px` |
| color | #FFFFFF | `color: white` |
| text-align | center | `text-align: center` |

---

### Countdown Unit Container (Days / Hours / Minutes)

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `2268:35139` (Days), `2268:35144` (Hours), `2268:35149` (Minutes) | - |
| width | 175px | `width: 175px` |
| height | 192px | `height: 192px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| align-items | flex-start | `align-items: flex-start` |
| justify-content | center | `justify-content: center` |
| gap | 21px | `gap: 21px` |

---

### Digit Card (Single Digit Box)

| Property | Value | CSS |
|----------|-------|-----|
| **Component ID** | `186:2619` (Figma component) | - |
| **Instance IDs** | `2268:35141`, `2268:35142`, `2268:35146`, `2268:35147`, `2268:35151`, `2268:35152` | - |
| width | 76.8px | `width: 77px` |
| height | 122.88px | `height: 123px` |
| background | `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)` | `background: linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)` |
| opacity | 0.5 | `opacity: 0.5` |
| border | 0.75px solid #FFEA9E | `border: 0.75px solid #FFEA9E` |
| border-radius | 12px | `border-radius: 12px` |
| backdrop-filter | blur(24.96px) | `backdrop-filter: blur(25px)` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |

**Fallback (no backdrop-filter support):**
```css
@supports not (backdrop-filter: blur(1px)) {
  background: rgba(255, 255, 255, 0.15);
  border: 0.75px solid rgba(255, 234, 158, 0.6);
}
```

---

### Digit Text (Number Inside Card)

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `I2268:35141;186:2617`, `I2268:35142;186:2617`, etc. | - |
| font-family | Digital Numbers | `font-family: 'Digital Numbers', monospace` |
| font-size | 73.73px | `font-size: 73.73px` |
| font-weight | 400 | `font-weight: 400` |
| color | #FFFFFF | `color: white` |
| text-align | center | `text-align: center` |
| position | relative (within flex-centered card) | Centered via parent card's flex layout |

---

### Countdown Unit Label (DAYS / HOURS / MINUTES)

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `2268:35143` (DAYS), `2268:35148` (HOURS), `2268:35153` (MINUTES) | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 36px | `font-size: 36px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 48px | `line-height: 48px` |
| letter-spacing | 0px | `letter-spacing: 0px` |
| color | #FFFFFF | `color: white` |
| text-align | left | `text-align: left` |

---

### Digit Row (Two Digit Cards)

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `2268:35140`, `2268:35145`, `2268:35150` | - |
| width | 175px | `width: 175px` |
| height | 123px | `height: 123px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 21px | `gap: 21px` |

---

### Countdown Row (All Units)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2268:35138` | - |
| width | 644px | `width: 644px` |
| height | 192px | `height: 192px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 60px | `gap: 60px` |

---

## Component Hierarchy with Styles

```
Page (1512x1077, bg: #00101A, position: relative)
├── BG Image Layer (absolute, full-bleed, z-1)
├── Gradient Overlay (absolute, full-bleed, z-1)
│   gradient: linear-gradient(18deg, #00101A 15.48%, rgba(0,18,29,0.46) 52.13%, transparent 63.41%)
│
└── Content "Bìa" (absolute, 1512x456, flex, column, center, p: 96px 144px, gap: 120px)
    └── Countdown Section (flex, column, center, gap: 24px)
        ├── Heading "Sự kiện sẽ bắt đầu sau" (Montserrat 36px/48px Bold Italic, white, center)
        │
        └── Time Row (flex, row, gap: 60px, center)
            ├── 1_Days (flex, column, gap: 21px)
            │   ├── Digit Row (flex, row, gap: 21px)
            │   │   ├── Digit Card [0] (77x123, glassmorphism, gold border)
            │   │   └── Digit Card [0] (77x123, glassmorphism, gold border)
            │   └── Label "DAYS" (Montserrat 36px Bold, white)
            │
            ├── 2_Hours (flex, column, gap: 21px)
            │   ├── Digit Row (flex, row, gap: 21px)
            │   │   ├── Digit Card [0] (77x123, glassmorphism, gold border)
            │   │   └── Digit Card [5] (77x123, glassmorphism, gold border)
            │   └── Label "HOURS" (Montserrat 36px Bold, white)
            │
            └── 3_Minutes (flex, column, gap: 21px)
                ├── Digit Row (flex, row, gap: 21px)
                │   ├── Digit Card [2] (77x123, glassmorphism, gold border)
                │   └── Digit Card [0] (77x123, glassmorphism, gold border)
                └── Label "MINUTES" (Montserrat 36px Bold, white)
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | infinity |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes | Tailwind |
|-----------|---------|----------|
| Container padding | 24px 16px | `px-4 py-6` |
| Heading font-size | 20px, line-height: 28px | `text-xl` |
| Heading font-style | italic (unchanged) | `italic` |
| Digit card size | 48px x 76px | `w-12 h-[76px]` |
| Digit font-size | 44px | `text-[44px]` |
| Unit label font-size | 16px, line-height: 24px | `text-base` |
| Unit gap | 20px | `gap-5` |
| Card gap | 10px | `gap-2.5` |
| Digits-to-label gap | 10px | `gap-2.5` |

#### Tablet (768px - 1023px)

| Component | Changes | Tailwind |
|-----------|---------|----------|
| Container padding | 48px | `p-12` |
| Heading font-size | 28px, line-height: 36px | `text-[28px] leading-9` |
| Digit card size | 60px x 96px | `w-[60px] h-24` |
| Digit font-size | 56px | `text-[56px]` |
| Unit label font-size | 24px, line-height: 32px | `text-2xl` |
| Unit gap | 40px | `gap-10` |
| Card gap | 14px | `gap-3.5` |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| Full design as specified | No changes needed |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Digit text | opacity, transform | 300ms | ease-in-out | Digit value change (flip/fade) |
| Digit card | backdrop-filter | - | - | Static (glassmorphism always active) |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Page background | `2268:35127` | `bg-[#00101A] relative min-h-screen` | `<PrelaunchPage />` |
| BG Image | `2268:35129` | `absolute inset-0 object-cover` | `<Image />` (next/image) |
| Gradient Overlay | `2268:35130` | `absolute inset-0` + inline gradient | `<div />` overlay |
| Content Container | `2268:35131` | `relative z-10 flex flex-col items-center justify-center` | Container `<div />` |
| Heading Text | `2268:35137` | `text-4xl font-bold italic text-white text-center font-montserrat` | `<h1 />` |
| Countdown Row | `2268:35138` | `flex items-center gap-[60px]` | `<CountdownTimer />` |
| Countdown Unit | `2268:35139/44/49` | `flex flex-col items-start gap-[21px]` | `<CountdownUnit />` |
| Digit Row | `2268:35140/45/50` | `flex items-center gap-[21px]` | Inner `<div />` |
| Digit Card | `186:2619` instances | `w-[77px] h-[123px] rounded-xl border-[0.75px] border-[#FFEA9E] backdrop-blur-[25px] flex items-center justify-center` | `<DigitCard />` |
| Digit Text | Inner text nodes | `font-['Digital_Numbers'] text-[73.73px] text-white` | `<span />` |
| Unit Label | `2268:35143/48/53` | `text-4xl font-bold text-white font-montserrat` | `<span />` |

---

## Notes

- **Glassmorphism effect**: The digit cards use a combination of `opacity: 0.5`, a white-to-transparent gradient background, gold border, and `backdrop-filter: blur(25px)` to create a frosted glass effect.
- **Digital Numbers font**: A specialized LED/digital clock font is required. Must be loaded via `next/font` or Google Fonts.
- **Montserrat font**: Used for all text content. Load via `next/font`.
- **Background image**: The BG image is a decorative artistic image (colorful waves/abstract art) positioned to cover the right portion of the screen. Must be served as an optimized image via `next/image`.
- **Gradient overlay**: The gradient goes from solid dark navy at the bottom-left to transparent at the upper-right, ensuring the countdown text remains readable against the background image.
- All colors should use CSS custom properties for theming support.
