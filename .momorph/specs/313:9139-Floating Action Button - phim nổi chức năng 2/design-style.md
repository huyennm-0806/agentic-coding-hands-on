# Design Style: Floating Action Button (FAB)

**Frame ID**: `313:9139`
**Frame Name**: `Floating Action Button - phim nổi chức năng 2`
**Figma Link**: Figma file `9ypp4enmFmdK3YAFJLIu6C`, frame `313:9139` (expanded), `313:9137` (collapsed)
**Extracted At**: 2026-03-13

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --fab-button-bg | #FFEA9E | 100% | Background of "Thể lệ" and "Viết KUDOS" buttons |
| --fab-button-text | #00101A | 100% | Text color on action buttons |
| --fab-close-bg | #D4271D | 100% | Background of close/cancel button |
| --fab-close-icon | #FFFFFF | 100% | Close icon color |
| --fab-collapsed-bg | (inherited from FAB button design) | 100% | Collapsed pill button background |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --fab-button-text | Montserrat | 24px | 700 | 32px | 0 |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --fab-stack-gap | 20px | Gap between buttons in expanded state |
| --fab-button-padding | 16px 20px | Padding inside action buttons (inferred from dimensions) |
| --fab-viewport-offset | 24px | Distance from viewport edges (bottom-right) |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --fab-button-radius | 4px | Border radius for "Thể lệ" and "Viết KUDOS" buttons |
| --fab-close-radius | 100px | Border radius for close button (fully circular) |
| --fab-collapsed-radius | 16px | Border radius for collapsed pill button (rounded rectangle) |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --fab-shadow | 0 4px 12px rgba(0,0,0,0.15) | Elevation shadow for the FAB (recommended) |

---

## Layout Specifications

### Container (Expanded State)

| Property | Value | Notes |
|----------|-------|-------|
| width | 214px | Width of the expanded container (widest child) |
| height | auto (~224px) | Height determined by children + gaps |
| display | flex | Flex container |
| flex-direction | column | Vertical stack |
| align-items | flex-end | Children aligned to the right edge |
| gap | 20px | Space between the three buttons |
| position | fixed | Fixed to viewport |
| bottom | 24px | Offset from bottom edge |
| right | 24px | Offset from right edge |
| z-index | 50 | Above all page content |

### Layout Structure (ASCII)

```
Expanded State:                           Collapsed State:
┌──────────────────────────────────┐     ┌────────────────────┐
│  FAB Container (214×auto)        │     │  Pill Button       │
│  position: fixed; bottom-right   │     │  (auto × 56px)     │
│  flex-col, gap: 20px             │     │  border-radius:100  │
│  align-items: flex-end           │     │  ┌────┐ ┌────┐     │
│                                  │     │  │ Pen│ │SAA │     │
│  ┌──────────────────────────┐    │     │  │Icon│ │Icon│     │
│  │ "Thể lệ" Button          │    │     │  └────┘ └────┘     │
│  │ 149×64px, bg:#FFEA9E     │    │     └────────────────────┘
│  │ radius:4px                │    │
│  │ [TargetIcon] + "Thể lệ"  │    │
│  └──────────────────────────┘    │
│                                  │
│  ┌──────────────────────────────┐│
│  │ "Viết KUDOS" Button          ││
│  │ 214×64px, bg:#FFEA9E        ││
│  │ radius:4px                   ││
│  │ [KudosIcon] + "Viết KUDOS"  ││
│  └──────────────────────────────┘│
│                                  │
│            ┌────────────┐        │
│            │ Close Btn  │        │
│            │ 56×56px    │        │
│            │ bg:#D4271D │        │
│            │ radius:100 │        │
│            │ [CloseIcon]│        │
│            └────────────┘        │
└──────────────────────────────────┘
```

---

## Component Style Details

### "Thể lệ" Action Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | (child of 313:9139) | - |
| width | 149px | `width: 149px` |
| height | 64px | `height: 64px` |
| padding | 16px 20px | `padding: 16px 20px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border | none | `border: none` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| font-family | Montserrat | `font-family: var(--font-montserrat), Montserrat, sans-serif` |
| font-size | 24px | `font-size: 24px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 32px | `line-height: 32px` |
| color | #00101A | `color: #00101A` |
| cursor | pointer | `cursor: pointer` |

**Icon**: WidgetSAA icon, 24×24px (red rocket/fire icon)

**States:**
| State | Changes |
|-------|---------|
| Hover | opacity: 0.9 (recommended) |
| Active | opacity: 0.8 (recommended) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### "Viết KUDOS" Action Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | (child of 313:9139) | - |
| width | 214px | `width: 214px` |
| height | 64px | `height: 64px` |
| padding | 16px 20px | `padding: 16px 20px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border | none | `border: none` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| font-family | Montserrat | `font-family: var(--font-montserrat), Montserrat, sans-serif` |
| font-size | 24px | `font-size: 24px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 32px | `line-height: 32px` |
| color | #00101A | `color: #00101A` |
| cursor | pointer | `cursor: pointer` |

**Icon**: KudosLogo icon, 24×24px

**States:**
| State | Changes |
|-------|---------|
| Hover | opacity: 0.9 (recommended) |
| Active | opacity: 0.8 (recommended) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Close Button (Huỷ)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | (child of 313:9139) | - |
| width | 56px | `width: 56px` |
| height | 56px | `height: 56px` |
| background | #D4271D | `background-color: #D4271D` |
| border | none | `border: none` |
| border-radius | 100px | `border-radius: 100px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |
| cursor | pointer | `cursor: pointer` |

**Icon**: Close (X) icon, 24×24px, color: #FFFFFF

**States:**
| State | Changes |
|-------|---------|
| Hover | background: #B8221A (recommended darker red) |
| Active | background: #9E1D16 (recommended) |
| Focus | outline: 2px solid #D4271D, outline-offset: 2px |

---

### Collapsed FAB Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | (from frame 313:9137) | - |
| width | auto (hug contents) | `width: auto` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border | none | `border: none` |
| border-radius | 16px | `border-radius: 16px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**Icons**: WidgetPen (24×24px) + "/" divider text + WidgetSAA (24×24px)

**States:**
| State | Changes |
|-------|---------|
| Hover | opacity: 0.9 (recommended) |
| Active | opacity: 0.8 (recommended) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

## Component Hierarchy with Styles

```
FAB Wrapper (position: fixed, bottom: 24px, right: 24px, z-index: 50)
│
├── [Collapsed State] Pill Button (auto×56px, bg: #FFEA9E, radius: 16px, p: 16px, flex-row, gap: 8px)
│   ├── Icon: WidgetPen (24×24)
│   ├── Text: "/" divider
│   └── Icon: WidgetSAA (24×24)
│
└── [Expanded State] Stack Container (214×auto, flex-col, gap: 20px, align-items: flex-end)
    ├── "Thể lệ" Button (149×64px, bg: #FFEA9E, radius: 4px, p: 16px 20px, flex-row, gap: 8px)
    │   ├── Icon: WidgetSAA (24×24)
    │   └── Text: "Thể lệ" (Montserrat 24px/700, #00101A)
    │
    ├── "Viết KUDOS" Button (214×64px, bg: #FFEA9E, radius: 4px, p: 16px 20px, flex-row, gap: 8px)
    │   ├── Icon: KudosLogo (24×24)
    │   └── Text: "Viết KUDOS" (Montserrat 24px/700, #00101A)
    │
    └── Close Button (56×56px, bg: #D4271D, radius: 100px, flex, center)
        └── Icon: Close (24×24, white)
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
| FAB position | bottom: 16px, right: 16px |
| Button text size | May reduce to 20px if needed |

#### Tablet & Desktop (>= 768px)

| Component | Changes |
|-----------|---------|
| FAB position | bottom: 24px, right: 24px (default) |
| No changes | All sizes remain as designed |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| WidgetPen | 24×24 | inherited | Collapsed FAB left icon |
| WidgetSAA | 24×24 | inherited | Collapsed FAB right icon, "Thể lệ" button icon |
| KudosLogo | 24×24 | inherited | "Viết KUDOS" button icon |
| Close | 24×24 | #FFFFFF | Close button icon |

All icons MUST use the centralized `Icon` component from `src/components/ui/Icon.tsx`.

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| FAB expand/collapse | opacity, transform (scale) | 200ms | ease-out | Toggle click |
| Action buttons | opacity, transform (translateY) | 150ms | ease-out | Expand (staggered) |
| Button hover | opacity | 150ms | ease-in-out | Hover |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| FAB Wrapper | 313:9139 / 313:9137 | `fixed bottom-6 right-6 z-50` | `<FloatingActionButton />` |
| Collapsed Pill | 313:9137 child | `flex items-center gap-2 rounded-2xl bg-[#FFEA9E] p-4` | Part of `<FloatingActionButton />` |
| "Thể lệ" Button | 313:9139 child A | `flex items-center gap-2 rounded bg-[#FFEA9E] px-5 py-4` | Part of `<FloatingActionButton />` |
| "Viết KUDOS" Button | 313:9139 child B | `flex items-center gap-2 rounded bg-[#FFEA9E] px-5 py-4` | Part of `<FloatingActionButton />` |
| Close Button | 313:9139 child C | `flex items-center justify-center rounded-full bg-[#D4271D] w-14 h-14` | Part of `<FloatingActionButton />` |

---

## Notes

- All colors should use inline styles or Tailwind arbitrary values to match exact Figma hex values.
- The FAB is a single Client Component managing its own open/closed state.
- All icons are available in the project's `Icon` component — no new icons needed.
- Font should use the project's `--font-montserrat` CSS variable.
- Ensure the FAB does not interfere with page scroll or other fixed elements (e.g., header).
