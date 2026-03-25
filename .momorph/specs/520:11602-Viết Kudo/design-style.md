# Design Style: Viet Kudo (Write Kudos)

**Frame ID**: `520:11602`
**Frame Name**: `Viet Kudo`
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=520:11602
**Extracted At**: 2026-03-16

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-page-bg | #00101A | 100% | Page background (behind overlay) |
| --color-overlay | #00101A | 80% | Dark modal backdrop |
| --color-form-bg | #FFF8E1 | 100% | Form container background (cream) |
| --color-input-bg | #FFFFFF | 100% | Input fields, textarea, button backgrounds |
| --color-primary-cta | #FFEA9E | 100% | Primary "Gui" button background (gold) |
| --color-secondary-btn | #FFEA9E | 10% | Secondary "Huy" button background |
| --color-text-primary | #00101A | 100% | Form title, labels, button text (dark navy) |
| --color-text-placeholder | #999999 | 100% | Placeholder text, secondary labels |
| --color-border | #998C5F | 100% | Input borders, toolbar borders (muted gold) |
| --color-required-asterisk | #CF1322 | 100% | Required field asterisk (red) |
| --color-link-red | #E46060 | 100% | "Tieu chuan cong dong" link text |
| --color-delete-btn | #D4271D | 100% | Image thumbnail delete button background |
| --color-text-white | #FFFFFF | 100% | White text (nav labels, etc.) |
| --color-gold-text | #FFEA9E | 100% | Gold accent text (hero area) |
| --color-selected-highlight | #FFEA9E | 20% | Dropdown selected item background |
| --color-dropdown-bg | #00070C | 100% | Dropdown list background (near-black) |
| --color-dropdown-text | #FFFFFF | 100% | Dropdown item text |
| --color-toolbar-btn | transparent | 0% | Toolbar button background (ghost) |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-form-title | Montserrat | 32px | 700 | 40px | 0px |
| --text-section-label | Montserrat | 22px | 700 | 28px | 0px |
| --text-body | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-body-wide | Montserrat | 16px | 700 | 24px | 0.5px |
| --text-placeholder | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-hint | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-button-primary | Montserrat | 22px | 700 | 28px | 0px |
| --text-button-small | Montserrat | 14px | 700 | 20px | 0.1px |
| --text-tag-label | Montserrat | 11px | 700 | 16px | 0.5px |
| --text-asterisk | Noto Sans JP | 16px | 700 | 20px | 0px |
| --text-dropdown-item | Montserrat | 16px | 700 | 24px | 0.15px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-form-padding | 40px | Form container internal padding |
| --spacing-form-gap | 32px | Gap between form sections |
| --spacing-input-padding | 16px 24px | Input field internal padding |
| --spacing-btn-padding-primary | 16px | Primary button padding |
| --spacing-btn-padding-secondary | 16px 40px | Secondary button padding |
| --spacing-toolbar-btn-padding | 10px 16px | Toolbar button padding |
| --spacing-dropdown-padding | 6px | Dropdown container padding |
| --spacing-dropdown-row-padding | 0px 16px | Dropdown row padding |
| --spacing-dropdown-btn-padding | 4px 8px | Hashtag/Image add button padding |
| --spacing-btn-gap | 8px | Gap inside buttons (icon + text) |
| --spacing-section-gap | 24px | Gap within sections |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-form | 24px | Form container |
| --radius-input | 8px | Input fields, dropdowns, textarea corners |
| --radius-btn-primary | 8px | Primary "Gui" button |
| --radius-btn-secondary | 4px | Secondary "Huy" button |
| --radius-thumbnail | 4px | Image thumbnails |
| --radius-thumbnail-container | 18px | Image thumbnail outer container |
| --radius-checkbox | 4px | Checkbox |
| --radius-pill | 68px | Pill-shaped buttons |
| --radius-dropdown | 8px | Dropdown container |
| --radius-dropdown-selected | 2px | Selected dropdown item |
| --radius-delete-btn | 71px | Image delete button (circle) |
| --border-standard | 1px solid #998C5F | Standard border |
| --border-checkbox | 1px solid #999 | Checkbox border |
| --border-selected-image | 1px solid #FFEA9E | Selected image border |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-hero-text | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Hero heading golden glow (background) |

---

## Layout Specifications

### Page Overlay

| Property | Value | Notes |
|----------|-------|-------|
| position | fixed | Covers entire viewport |
| background | rgba(0, 16, 26, 0.8) | Semi-transparent dark |
| z-index | 60+ | Above Homepage content and FAB |
| display | flex | Centers the form |
| align-items | center | Vertical center |
| justify-content | center | Horizontal center |

### Form Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 752px | Fixed width |
| max-height | min(1012px, 90vh) | With overflow-y: auto when content overflows |
| overflow-y | auto | Scrollable when content exceeds max-height |
| padding | 40px | All sides |
| background | #FFF8E1 | Cream |
| border-radius | 24px | Large rounding |
| display | flex | Vertical layout |
| flex-direction | column | Stack sections |
| align-items | flex-start | Left align children |
| gap | 32px | Between major sections |

### Layout Structure (ASCII)

```
┌─────────────────────────────────────────────────────────────────┐
│  Overlay (fixed, rgba(0,16,26,0.8), z-index: 60+)              │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  Form Container (752px, bg: #FFF8E1, p: 40px, r: 24px) │    │
│  │  gap: 32px, flex-col                                     │    │
│  │                                                          │    │
│  │  ┌──────────────────────────────────────────────────┐   │    │
│  │  │  Title: "Gui loi cam on..." (32px/700, center)   │   │    │
│  │  └──────────────────────────────────────────────────┘   │    │
│  │                                                          │    │
│  │  ┌──────────┐  ┌───────────────────────────────────┐   │    │
│  │  │ Label *  │  │  Search Input (h:56, r:8, p:16 24)│   │    │
│  │  │ 22px/700 │  │  placeholder: "Tim kiem" + arrow  │   │    │
│  │  └──────────┘  └───────────────────────────────────┘   │    │
│  │                                                          │    │
│  │  ┌──────────┐  ┌───────────────────────────────────┐   │    │
│  │  │ Label *  │  │  Text Input (r:8, p:16 24)        │   │    │
│  │  │ 22px/700 │  │  placeholder: "Danh tang..."      │   │    │
│  │  └──────────┘  └───────────────────────────────────┘   │    │
│  │                 Hint text (16px/700, #999)               │    │
│  │                                                          │    │
│  │  ┌──────────────────────────────────────────────────┐   │    │
│  │  │ Toolbar: [B][I][S][1.][link][quote]  Tieu chuan │   │    │
│  │  │ (h:40 each, border: 1px #998C5F, r:8 segmented) │   │    │
│  │  ├──────────────────────────────────────────────────┤   │    │
│  │  │ Textarea (h:200, min-h:120, p-left:24)           │   │    │
│  │  │ placeholder: "Hay gui gam loi cam on..."         │   │    │
│  │  │ r: 0 0 8px 8px                                   │   │    │
│  │  └──────────────────────────────────────────────────┘   │    │
│  │  Hint: 'Ban co the "@ + ten"...' (16px/700, #00101A)    │    │
│  │                                                          │    │
│  │  ┌──────────┐  ┌──────────────────┐                    │    │
│  │  │Hashtag * │  │ + Hashtag        │                    │    │
│  │  │ 22px/700 │  │   Toi da 5       │                    │    │
│  │  └──────────┘  │ (h:48, r:8)      │                    │    │
│  │                 └──────────────────┘                    │    │
│  │                 ┌──────────────────────────────────┐   │    │
│  │                 │ Dropdown (318px, bg:#00070C, r:8)│   │    │
│  │                 │ [x] #High-performing    ✓        │   │    │
│  │                 │ [x] #BE PROFESSIONAL    ✓        │   │    │
│  │                 │ [ ] #BE A TEAM                   │   │    │
│  │                 │ ...                              │   │    │
│  │                 └──────────────────────────────────┘   │    │
│  │                                                          │    │
│  │  ┌──────────┐  ┌────┐┌────┐┌────┐...  ┌──────────┐   │    │
│  │  │ Image    │  │80px││80px││80px│     │ + Image  │   │    │
│  │  │          │  │ x  ││ x  ││ x  │     │ Toi da 5 │   │    │
│  │  └──────────┘  └────┘└────┘└────┘     └──────────┘   │    │
│  │                                                          │    │
│  │  ☐ Gui loi cam on va ghi nhan an danh (22px/700,#999)  │    │
│  │                                                          │    │
│  │  ┌──────────────┐  ┌──────────────────────────────┐   │    │
│  │  │   Huy  X     │  │         Gui  ▷               │   │    │
│  │  │ (secondary)  │  │  (502px, bg:#FFEA9E, r:8)    │   │    │
│  │  │ r:4, h:60    │  │  h:60, 22px/700, #00101A     │   │    │
│  │  └──────────────┘  └──────────────────────────────┘   │    │
│  │                                                          │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Form Title

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9870 | - |
| font-family | Montserrat | `font-family: var(--font-montserrat)` |
| font-size | 32px | `font-size: 32px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 40px | `line-height: 40px` |
| color | #00101A | `color: #00101A` |
| text-align | center | `text-align: center` |
| width | 100% | `width: 100%` |

---

### Section Label (Nguoi nhan, Danh hieu, Hashtag, Image)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9872 (Nguoi nhan) | - |
| font-family | Montserrat | `font-family: var(--font-montserrat)` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #00101A | `color: #00101A` |

**Required Asterisk (*)**:
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Noto Sans JP | `font-family: 'Noto Sans JP'` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| color | #CF1322 | `color: #CF1322` |

---

### Search Input (Nguoi nhan)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9873 | - |
| width | ~514px (fill) | `flex: 1` |
| height | 56px | `height: 56px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | #FFFFFF | `background: #FFF` |
| border | 1px solid #998C5F | `border: 1px solid var(--Details-Border, #998C5F)` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| justify-content | space-between | `justify-content: space-between` |
| align-items | center | `align-items: center` |

**Placeholder text**: "Tim kiem"
| Property | Value |
|----------|-------|
| font-size | 16px |
| font-weight | 700 |
| color | #999 |

**Dropdown Arrow Icon**: 24x24px, right-aligned inside input.

**States:**
| State | Changes |
|-------|---------|
| Default | border: 1px solid #998C5F |
| Focus | border-color: #FFEA9E (gold highlight) |
| Error | border-color: #CF1322, text "Required" below |
| Filled | Shows selected user name, placeholder hidden |

---

### Text Input (Danh hieu)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9877 | - |
| width | fill | `flex: 1` |
| height | auto (min ~56px) | - |
| padding | 16px 24px | `padding: 16px 24px` |
| background | #FFFFFF | `background: #FFF` |
| border | 1px solid #998C5F | `border: 1px solid var(--Details-Border, #998C5F)` |
| border-radius | 8px | `border-radius: 8px` |

**Placeholder**: "Danh tang mot danh hieu cho dong doi"
**Hint text below**: "Vi du: Nguoi truyen dong luc cho toi. Danh hieu se hien thi lam tieu de Kudos cua ban."
| Property | Value |
|----------|-------|
| font-size | 16px |
| font-weight | 700 |
| color | #999 |
| line-height | 24px |
| letter-spacing | 0.15px |

**States:**
| State | Changes |
|-------|---------|
| Default | border: 1px solid #998C5F |
| Focus | border-color: #FFEA9E (gold highlight) |
| Error | border-color: #CF1322, error text below in #CF1322 |
| Filled | User text displayed, placeholder hidden |

---

### Rich Text Toolbar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9877 (parent) | - |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| height | 40px | `height: 40px` |

**Individual Toolbar Button (B, I, S, 1., link, quote)**:
| Property | Value | CSS |
|----------|-------|-----|
| height | 40px | `height: 40px` |
| padding | 10px 16px | `padding: 10px 16px` |
| background | transparent | `background: transparent` |
| border | 1px solid #998C5F | `border: 1px solid var(--Details-Border, #998C5F)` |
| cursor | pointer | `cursor: pointer` |

**Segmented border-radius** (left-to-right):
- First button (B): `border-radius: 8px 0 0 0`
- Middle buttons: `border-radius: 0`
- Last button (quote): `border-radius: 0 8px 0 0`

**"Tieu chuan cong dong" Link** (right of toolbar):
| Property | Value |
|----------|-------|
| color | #E46060 |
| font-size | 16px |
| font-weight | 700 |
| text-decoration | underline |
| cursor | pointer |

**States:**
| State | Changes |
|-------|---------|
| Default | background: transparent |
| Hover | background: rgba(0,0,0,0.05) |
| Active (toggled on) | background: rgba(153,140,95,0.2) |
| Focus | outline: 2px solid #998C5F |

---

### Textarea (Message Body)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9886 | - |
| width | 100% (fill) | `width: 100%` |
| height | 200px | `height: 200px` |
| min-height | 120px | `min-height: 120px` |
| padding-left | 24px | `padding-left: 24px` |
| padding-top | 16px | `padding-top: 16px` |
| background | #FFFFFF | `background: #FFF` |
| border | 1px solid #998C5F | `border: 1px solid var(--Details-Border, #998C5F)` |
| border-radius | 0 0 8px 8px | `border-radius: 0 0 8px 8px` |

**Placeholder**: "Hay gui gam loi cam on va ghi nhan den dong doi tai day nhe!"
| Property | Value |
|----------|-------|
| font-size | 16px |
| font-weight | 700 |
| color | #999 |

**States:**
| State | Changes |
|-------|---------|
| Default | border: 1px solid #998C5F |
| Focus | border-color: #FFEA9E (gold highlight) |
| Error | border-color: #CF1322 |

**Hint below textarea**: 'Ban co the "@ + ten" de nhac toi dong nghiep khac'
| Property | Value |
|----------|-------|
| font-size | 16px |
| font-weight | 700 |
| color | #00101A |
| text-align | center |

---

### Hashtag Add Button ("+ Hashtag Toi da 5")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;662:8595 | - |
| width | 116px | `width: 116px` |
| height | 48px | `height: 48px` |
| padding | 4px 8px | `padding: 4px 8px` |
| background | #FFFFFF | `background: var(--Details-Text-Secondary-1, #FFF)` |
| border | 1px solid #998C5F | `border: 1px solid var(--Details-Border, #998C5F)` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |
| gap | 4px | `gap: 4px` |
| cursor | pointer | `cursor: pointer` |

**"+ Hashtag" text**: Montserrat 14px/700, color #00101A
**"Toi da 5" text**: Montserrat 11px/700, color #999, letter-spacing 0.5px
**Plus icon**: 24x24px

**States:**
| State | Changes |
|-------|---------|
| Hover | background: rgba(153,140,95,0.1) |
| Focus | outline: 2px solid #998C5F |

---

### Dropdown List Hashtag (Component: 1002:13013)

| Property | Value | CSS |
|----------|-------|-----|
| **Frame ID** | 1002:13013 | - |
| width | 318px | `width: 318px` |
| background | #00070C | `background: var(--Details-Container-2, #00070C)` |
| border | 1px solid #998C5F | `border: 1px solid var(--Details-Border, #998C5F)` |
| border-radius | 8px | `border-radius: 8px` |
| padding | 6px | `padding: 6px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| align-items | flex-start | `align-items: flex-start` |

**Individual Hashtag Row**:
| Property | Value | CSS |
|----------|-------|-----|
| width | 306px (fill) | `width: 100%` |
| height | 40px | `height: 40px` |
| padding | 0 16px | `padding: 0 16px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| gap | 2px | `gap: 2px` |
| cursor | pointer | `cursor: pointer` |

**Selected Row**:
| Property | Value |
|----------|-------|
| background | rgba(255, 234, 158, 0.2) |
| border-radius | 2px |

**Unselected Row**:
| Property | Value |
|----------|-------|
| background | transparent |
| border-radius | 0 |

**Hashtag Text**:
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 16px |
| font-weight | 700 |
| line-height | 24px |
| letter-spacing | 0.15px |
| color | #FFFFFF |

**Check Icon (selected state)**: 24x24px, displayed right-aligned for selected items only.

**States:**
| State | Changes |
|-------|---------|
| Default (unselected) | background: transparent |
| Selected | background: rgba(255,234,158,0.2), checkmark visible |
| Hover | background: rgba(255,234,158,0.1) |

---

### Image Thumbnail

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;662:9197 | - |
| width | 80px | `width: 80px` |
| height | 80px | `height: 80px` |
| border-radius | 4px | `border-radius: 4px` |
| border | 1px solid #FFEA9E | `border: 1px solid #FFEA9E` |
| object-fit | cover | `object-fit: cover` |

**Delete Button (x)**:
| Property | Value | CSS |
|----------|-------|-----|
| width | ~20px | `width: 20px` |
| height | ~20px | `height: 20px` |
| background | #D4271D | `background: #D4271D` |
| border-radius | 71px | `border-radius: 50%` |
| position | absolute | Top-right of thumbnail |
| color | #FFFFFF | White "x" icon |
| cursor | pointer | `cursor: pointer` |

---

### Image Add Button ("+ Image Toi da 5")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;662:9132 | - |
| width | ~80px | `width: 80px` |
| height | 48px | `height: 48px` |
| padding | 4px 8px | `padding: 4px 8px` |
| background | #FFFFFF | `background: #FFF` |
| border | 1px solid #998C5F | `border: 1px solid var(--Details-Border, #998C5F)` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| align-items | center | `align-items: center` |
| gap | 4px | `gap: 4px` |

**"+ Image" text**: Montserrat 14px/700, color #00101A
**"Toi da 5" text**: Montserrat 11px/700, color #999

**States:**
| State | Changes |
|-------|---------|
| Hover | background: rgba(153,140,95,0.1) |
| Focus | outline: 2px solid #998C5F |
| Hidden | display: none (when 5 images attached) |

---

### Anonymous Checkbox

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:14099 | - |
| width | 24px | `width: 24px` |
| height | 24px | `height: 24px` |
| background | #FFFFFF | `background: #FFF` |
| border | 1px solid #999 | `border: 1px solid #999` |
| border-radius | 4px | `border-radius: 4px` |

**Label text**: "Gui loi cam on va ghi nhan an danh"
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 22px |
| font-weight | 700 |
| color | #999 |

**States:**
| State | Changes |
|-------|---------|
| Unchecked | background: #FFF, border: 1px solid #999 |
| Checked | background: #FFEA9E, checkmark visible |
| Hover | border-color: #998C5F |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Cancel Button ("Huy")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9906 | - |
| width | auto | - |
| height | 60px | `height: 60px` |
| padding | 16px 40px | `padding: 16px 40px` |
| background | rgba(255, 234, 158, 0.1) | `background: var(--Details-SecondaryButton-Normal)` |
| border | 1px solid #998C5F | `border: 1px solid var(--Details-Border, #998C5F)` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**"Huy" text**: Montserrat 22px/700, color #00101A
**Close icon**: 24x24px

**States:**
| State | Changes |
|-------|---------|
| Hover | background: rgba(255,234,158,0.2) |
| Active | background: rgba(255,234,158,0.3) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Send Button ("Gui")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I520:11647;520:9907 | - |
| width | 502px | `width: 502px` |
| height | 60px | `height: 60px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background: #FFEA9E` |
| border | none | `border: none` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**"Gui" text**: Montserrat 22px/700, color #00101A
**Send icon**: 24x24px, right of text

**States:**
| State | Changes |
|-------|---------|
| Hover | opacity: 0.9 |
| Active | opacity: 0.8 |
| Disabled | opacity: 0.4, cursor: not-allowed |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

## Component Hierarchy with Styles

```
Overlay (fixed, bg: rgba(0,16,26,0.8), z-index: 60+, flex, center)
└── FormContainer (752px, bg: #FFF8E1, p: 40px, r: 24px, flex-col, gap: 32px)
    ├── Title (32px/700, #00101A, center, full-width)
    │
    ├── RecipientSection (flex-row, align-center, gap: 24px)
    │   ├── Label "Nguoi nhan" (22px/700, #00101A) + Asterisk (16px, #CF1322)
    │   └── SearchInput (h: 56px, bg: #FFF, border: 1px #998C5F, r: 8px, p: 16px 24px)
    │       ├── PlaceholderText "Tim kiem" (16px/700, #999)
    │       └── DropdownArrowIcon (24x24)
    │
    ├── TitleSection (flex-row, align-start, gap: 24px)
    │   ├── Label "Danh hieu" (22px/700, #00101A) + Asterisk
    │   └── InputWrapper (flex-col)
    │       ├── TextInput (bg: #FFF, border: 1px #998C5F, r: 8px, p: 16px 24px)
    │       └── HintText (16px/700, #999)
    │
    ├── EditorSection (flex-col)
    │   ├── ToolbarRow (flex-row)
    │   │   ├── ToolbarButtons [B|I|S|1.|link|quote] (h: 40px, segmented, border: 1px #998C5F)
    │   │   └── CommunityLink "Tieu chuan cong dong" (16px/700, #E46060)
    │   ├── Textarea (h: 200px, min-h: 120px, bg: #FFF, border: 1px #998C5F, r: 0 0 8 8)
    │   └── HintText (16px/700, #00101A, center)
    │
    ├── HashtagSection (flex-row, align-center, gap: 24px)
    │   ├── Label "Hashtag" (22px/700, #00101A) + Asterisk
    │   ├── AddButton "+ Hashtag / Toi da 5" (h: 48px, bg: #FFF, border: 1px #998C5F, r: 8px)
    │   └── [HashtagChips] (when selected, flex-row, gap: 8px)
    │
    ├── ImageSection (flex-row, align-center, gap: 16px)
    │   ├── Label "Image" (22px/700, #00101A)
    │   ├── [Thumbnails] (80x80, r: 4px, border: 1px #FFEA9E, with delete btn)
    │   └── AddButton "+ Image / Toi da 5" (h: 48px, bg: #FFF, border: 1px #998C5F, r: 8px)
    │
    ├── AnonymousCheckbox (flex-row, align-center, gap: 12px)
    │   ├── Checkbox (24x24, bg: #FFF, border: 1px #999, r: 4px)
    │   └── Label (22px/700, #999)
    │
    └── FooterButtons (flex-row, gap: 16px)
        ├── CancelButton "Huy X" (h: 60px, bg: rgba(255,234,158,0.1), border: 1px #998C5F, r: 4px)
        └── SendButton "Gui >" (502px, h: 60px, bg: #FFEA9E, r: 8px, 22px/700, #00101A)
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
| Form Container | width: 100%, padding: 24px, border-radius: 16px |
| Footer Buttons | flex-direction: column, full width |
| Send Button | width: 100% |
| Cancel Button | width: 100% |
| Image Thumbnails | 60x60px |
| Section Layout | Labels stack above inputs (flex-col) |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Form Container | width: 90%, max-width: 752px |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| Form Container | width: 752px (fixed), centered |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| Dropdown Arrow | 24x24 | #00101A | Recipient search input right side |
| Bold (B) | 24x24 | #00101A | Toolbar - toggle bold |
| Italic (I) | 24x24 | #00101A | Toolbar - toggle italic |
| Strikethrough (S) | 24x24 | #00101A | Toolbar - toggle strikethrough |
| Number List | 24x24 | #00101A | Toolbar - toggle ordered list |
| Link | 24x24 | #00101A | Toolbar - insert link |
| Quote | 24x24 | #00101A | Toolbar - toggle blockquote |
| Plus (add) | 24x24 | #00101A | Hashtag/Image add buttons |
| Close (X) | 24x24 | #00101A | Cancel button icon |
| Send (triangle) | 24x24 | #00101A | Send button icon |
| Delete (X circle) | ~16x16 | #FFFFFF | Image thumbnail delete (on red bg) |
| Checkmark | 24x24 | #FFFFFF | Dropdown selected item indicator |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Overlay | opacity | 200ms | ease-out | Open/Close |
| Form Container | opacity, transform | 200ms | ease-out | Open/Close (fade + slight scale) |
| Dropdown | opacity, transform | 150ms | ease-out | Toggle open/close |
| Toolbar Button | background-color | 150ms | ease-in-out | Hover/Active |
| Send Button | opacity | 150ms | ease-in-out | Hover |
| Image Thumbnail | opacity | 150ms | ease-out | Add/Remove |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS | React Component |
|----------------|---------------|----------------|-----------------|
| Dark Overlay | 520:11602 | `fixed inset-0 bg-[rgba(0,16,26,0.8)] z-[60]` | `<VietKudoModal>` |
| Form Container | I520:11647 | `w-[752px] bg-[#FFF8E1] rounded-3xl p-10` | `<VietKudoForm>` |
| Search Input | I520:11647;520:9873 | `h-14 border border-[#998C5F] rounded-lg` | `<RecipientSearch>` |
| Rich Text Editor | I520:11647;520:9886 | Custom styles | `<RichTextEditor>` (Tiptap/Slate) |
| Toolbar | I520:11647;520:9881+ | `flex h-10 border border-[#998C5F]` | `<EditorToolbar>` |
| Hashtag Dropdown | 1002:13013 | `w-[318px] bg-[#00070C] rounded-lg` | `<HashtagDropdown>` |
| Hashtag Add Button | I520:11647;662:8595 | `h-12 border border-[#998C5F] rounded-lg` | `<HashtagAddButton>` |
| Image Thumbnails | I520:11647;662:9197 | `w-20 h-20 rounded border` | `<ImageThumbnail>` |
| Checkbox | I520:11647;520:14099 | `w-6 h-6 border border-[#999] rounded` | `<AnonymousCheckbox>` |
| Cancel Button | I520:11647;520:9906 | `h-[60px] bg-[rgba(255,234,158,0.1)] border` | `<CancelButton>` |
| Send Button | I520:11647;520:9907 | `w-[502px] h-[60px] bg-[#FFEA9E] rounded-lg` | `<SendButton>` |

---

## Notes

- All colors should use CSS variables for theming support where applicable.
- All text in this form uses Montserrat Bold (700) exclusively - no regular weight.
- The form font is set via `font-family: var(--font-montserrat, Montserrat, sans-serif)`.
- Icons MUST use the existing Icon component pattern (`<Icon name="..." />`) or inline SVG.
- The toolbar buttons form a segmented control (shared borders, rounded only on outer edges).
- The textarea connects visually to the toolbar (shared top border, `border-radius: 0 0 8px 8px`).
- The dropdown hashtag component (1002:13013) should be implemented as a reusable component since it may be used in other contexts.
- Use `next/image` for all image elements per constitution requirements.
