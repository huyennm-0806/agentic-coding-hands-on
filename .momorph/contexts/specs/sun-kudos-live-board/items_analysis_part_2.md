# Items Analysis - Batch 2 (sun-kudos-live-board)

## Overview
This batch covers the "ALL KUDOS" section (C), the Spotlight Board header (B.6), and the right sidebar stats panel (D) with user statistics, secret box info, and the top 10 sunner leaderboard.

---

## Item C (2940:13475) - All Kudos Section Container
- **Type**: section (container)
- **Component name suggestion**: `AllKudosSection`
- **Description**: Full-width section containing the "ALL KUDOS" header and a vertical scrollable list of kudos cards. Sits below the Spotlight Board. Takes ~65% of the page width (left side), with the stats sidebar (D) on the right.
- **Layout**: Vertical stack. Section label at top ("Sun* Annual Awards 2025" small text + "ALL KUDOS" large heading), followed by a list of `KudoCard` components.
- **Text content (Vietnamese)**:
  - Section caption: "Sun* Annual Awards 2025"
  - Section title: "ALL KUDOS"
- **i18n keys needed**: `kudosLive.allKudos.caption` ("Sun* Annual Awards 2025"), `kudosLive.allKudos.title` ("ALL KUDOS")
- **Data requirements**: List of kudos from API (paginated). Each kudo includes sender, receiver, timestamp, award title, message, images, hashtags, heart count.
- **Interactions**: Infinite scroll or pagination to load more kudos cards.
- **Children**: Section header + list of KudoCard components (already spec'd in reference_specs.md).
- **Notes**: The section caption "Sun* Annual Awards 2025" and title pattern is reused across Highlight Kudos, Spotlight Board, and All Kudos sections. Consider a shared `SectionHeader` component.

---

## Item B.6 (2940:13476) - Spotlight Board Section Header
- **Type**: presentational (header)
- **Component name suggestion**: `SpotlightBoardHeader` (part of `SpotlightBoardSection`)
- **Description**: Header for the Spotlight Board section. Contains small gold caption "Sun* Annual Awards 2025", a thin horizontal divider, and large bold gold title "SPOTLIGHT BOARD".
- **Layout**: Vertical stack. Caption text (small, gold, bold) -> horizontal line divider (gold/subtle) -> Title text (large, gold, bold, uppercase).
- **Text content (Vietnamese)**:
  - Caption: "Sun* Annual Awards 2025"
  - Title: "SPOTLIGHT BOARD"
- **i18n keys needed**: `kudosLive.spotlight.caption` ("Sun* Annual Awards 2025"), `kudosLive.spotlight.title` ("SPOTLIGHT BOARD")
- **Styling**:
  - Caption: ~14px, bold, color #FFEA9E (gold), font Montserrat
  - Divider: 1px solid, subtle gold/dark teal
  - Title: ~45px, bold, color #FFEA9E (gold), font Montserrat, uppercase, italic
- **Notes**: Same caption pattern as ALL KUDOS and HIGHLIGHT KUDOS sections.

---

## Item C.2 (2940:13482) - Kudos List (Cards)
- **Type**: list (container)
- **Component name suggestion**: `KudosList`
- **Description**: Vertical list of KudoCard components. Each card is a dark-background rounded rectangle containing sender/receiver info, award title, message, images, hashtags, heart count, and copy link button.
- **Layout**: Vertical stack with gap (~16-24px) between cards.
- **Data requirements**: Array of Kudo objects. Each kudo: `{ id, sender: { name, avatar, employeeId, badge }, receiver: { name, avatar, employeeId, badge }, timestamp, awardTitle, message, images[], hashtags[], heartCount }`.
- **Children**: Multiple `KudoCard` instances (spec in reference_specs.md).
- **Interactions**: Scrollable list; clicking heart icon increments heart count; clicking "Copy Link" copies kudo URL to clipboard; clicking pencil icon edits the kudo (if owner).
- **Notes**: Cards use the same design as referenced in `reference_specs.md` Kudo Card spec. Badge variants: "New Hero" (green), "Rising Hero" (blue), "Super Hero" (red), "Legend Hero" (purple/gold).

---

## Item D (2940:13488) - Right Sidebar Stats Panel
- **Type**: section (container)
- **Component name suggestion**: `KudosSidebar`
- **Description**: Right sidebar panel containing two sub-sections: (1) User stats overview card (D.1) and (2) Top 10 Sunner leaderboard card (D.3). Positioned to the right of the All Kudos section, taking ~35% of page width.
- **Layout**: Vertical stack with gap between the stats card and leaderboard card. Both have dark backgrounds with subtle border.
- **Data requirements**: User stats (kudos received/sent, hearts received, secret boxes opened/unopened) + top 10 sunner gift recipients list.
- **Children**: `StatsOverview` (D.1) + `TopSunnerList` (D.3)
- **Sticky behavior**: Likely position:sticky so it stays visible while scrolling the kudos list.

---

## Item D.1 (2940:13489) - Stats Overview Container
- **Type**: card (container)
- **Component name suggestion**: `StatsOverview`
- **Description**: Dark card with border showing the current user's personal statistics. Contains 5 stat rows and a CTA button.
- **Layout**: Vertical stack. Three stat rows (kudos received, kudos sent, hearts received) -> divider -> two stat rows (secret boxes opened, secret boxes unopened) -> "Mo Secret Box" button.
- **Styling**: Dark background (#00070C or similar), border (gold/subtle ~1px), rounded corners (~12px), padding (~20px).
- **Data requirements**: API endpoint returning user stats: `{ kudosReceived: number, kudosSent: number, heartsReceived: number, secretBoxesOpened: number, secretBoxesUnopened: number }`.
- **Children**: `StatRow` x5 + `Divider` + `OpenSecretBoxButton`

---

## Item D.1.2 (2940:13491) - Kudos Received Count
- **Type**: presentational (stat row)
- **Component name suggestion**: `StatRow` (reusable)
- **Description**: Single horizontal row with label on the left and number value on the right.
- **Layout**: Flexbox row, space-between. Label: light/cream text (~16px, regular weight). Value: bold number (~24px, bold, cream/white).
- **Text content (Vietnamese)**:
  - Label: "So Kudos ban nhan duoc:" (with diacritics: "Số Kudos bạn nhận được:")
  - Value: dynamic number (e.g., "25")
- **i18n keys needed**: `kudosLive.stats.kudosReceived` ("Số Kudos bạn nhận được:")
- **Data binding**: `{user.kudosReceived}`

---

## Item D.1.3 (2940:13492) - Kudos Sent Count
- **Type**: presentational (stat row)
- **Component name suggestion**: `StatRow` (reuse)
- **Description**: Same layout as D.1.2 but for kudos sent.
- **Text content (Vietnamese)**:
  - Label: "Số Kudos bạn đã gửi:"
  - Value: dynamic number
- **i18n keys needed**: `kudosLive.stats.kudosSent` ("Số Kudos bạn đã gửi:")
- **Data binding**: `{user.kudosSent}`

---

## Item D.1.5 (2940:13494) - Content Divider
- **Type**: presentational (divider)
- **Component name suggestion**: `Divider` or inline `<hr>`
- **Description**: Thin horizontal line separating kudos/hearts stats from secret box stats.
- **Styling**: 1px solid, color ~#1A3040 or similar dark teal/gray. Full width within card padding. Margin ~12-16px vertical.

---

## Item D.1.6 (2940:13495) - Secret Boxes Opened Count
- **Type**: presentational (stat row)
- **Component name suggestion**: `StatRow` (reuse)
- **Description**: Same layout as D.1.2 but for secret boxes opened.
- **Text content (Vietnamese)**:
  - Label: "Số Secret Box bạn đã mở:"
  - Value: dynamic number
- **i18n keys needed**: `kudosLive.stats.secretBoxOpened` ("Số Secret Box bạn đã mở:")
- **Data binding**: `{user.secretBoxesOpened}`

---

## Item D.1.7 (2940:13496) - Secret Boxes Unopened Count
- **Type**: presentational (stat row)
- **Component name suggestion**: `StatRow` (reuse)
- **Description**: Same layout as D.1.2 but for unopened secret boxes.
- **Text content (Vietnamese)**:
  - Label: "Số Secret Box chưa mở:"
  - Value: dynamic number
- **i18n keys needed**: `kudosLive.stats.secretBoxUnopened` ("Số Secret Box chưa mở:")
- **Data binding**: `{user.secretBoxesUnopened}`

---

## Item D.1.8 (2940:13497) - Open Gift Button (Mở Secret Box)
- **Type**: interactive (button)
- **Component name suggestion**: `OpenSecretBoxButton`
- **Description**: Prominent CTA button with light yellow/cream background (#FFEA9E), dark text, rounded corners (~8px). Centered text "Mở Secret Box" with a gift/present icon to the right.
- **Layout**: Horizontal center-aligned. Text + icon inline. Full width within card.
- **Text content (Vietnamese)**: "Mở Secret Box"
- **i18n keys needed**: `kudosLive.stats.openSecretBox` ("Mở Secret Box")
- **Icon**: Gift/present icon (outlined, dark color)
- **Styling**:
  - Background: #FFEA9E (cream/gold)
  - Text: #00101A (dark), ~16px, bold
  - Border-radius: ~8px
  - Padding: ~12px 24px
  - Hover: slightly lighter gold
- **Interactions**: Click opens a secret box (API call to open next available box). Disabled state if `secretBoxesUnopened === 0`.
- **Data requirements**: POST endpoint to open a secret box. Returns the icon/prize received.

---

## Item D.3 (2940:13510) - Top 10 Sunner Gift Recipients Container
- **Type**: card (container)
- **Component name suggestion**: `TopSunnerList`
- **Description**: Dark card with border showing a leaderboard of the 10 most recent sunners who received gifts. Title at top, followed by a vertical list of recipient rows.
- **Layout**: Vertical stack. Title (D.3.1) at top, then list of `SunnerRow` items with gap (~12px).
- **Styling**: Dark background, border (gold/subtle), rounded corners, padding.
- **Data requirements**: API endpoint returning top 10 sunner gift recipients: `Array<{ name: string, avatarUrl: string, prizeDescription: string }>`.
- **Children**: `TopSunnerTitle` (D.3.1) + list of `SunnerGiftRow` (D.3.2, D.3.3, etc.)

---

## Item D.3.1 (2940:13513) - Leaderboard Title
- **Type**: presentational (heading)
- **Component name suggestion**: Part of `TopSunnerList`
- **Description**: Two-line centered title in uppercase gold text: "10 SUNNER NHAN QUA" / "MOI NHAT" (with diacritics: "10 SUNNER NHẬN QUÀ MỚI NHẤT").
- **Text content (Vietnamese)**: "10 SUNNER NHẬN QUÀ MỚI NHẤT"
- **i18n keys needed**: `kudosLive.topSunner.title` ("10 SUNNER NHẬN QUÀ MỚI NHẤT")
- **Styling**: Color #FFEA9E (gold), uppercase, bold, ~18-20px, text-align center, font Montserrat.

---

## Item D.3.2 (2940:13516) - Sunner Gift Recipient Row 1
- **Type**: presentational (list item)
- **Component name suggestion**: `SunnerGiftRow`
- **Description**: Single row in the leaderboard. Circular avatar (40-48px) on the left, then name in gold text and prize description in lighter/smaller text below.
- **Layout**: Horizontal flex. Avatar (circle, 40-48px) | Vertical stack: Name (gold, bold, ~16px) + Description (light gray, ~14px).
- **Text content (Vietnamese)**:
  - Name: dynamic (e.g., "Huỳnh Dương Xuân")
  - Description: dynamic (e.g., "Nhận được 1 áo phông SAA")
- **Data binding**: `{ name, avatarUrl, prizeDescription }` from API.
- **Styling**:
  - Name: color #FFEA9E (gold), bold
  - Description: color #B0B0B0 or similar light gray, regular weight

---

## Item D.3.3 (2940:13517) - Sunner Gift Recipient Row 2
- **Type**: presentational (list item)
- **Component name suggestion**: `SunnerGiftRow` (same component, different data)
- **Description**: Identical to D.3.2. Same `SunnerGiftRow` component rendered with different data.

---

## Component Hierarchy Summary

```
AllKudosSection (C - 2940:13475)
├── SectionHeader (caption + title)
│   ├── caption: "Sun* Annual Awards 2025"
│   └── title: "ALL KUDOS"
└── KudosList (C.2 - 2940:13482)
    └── KudoCard[] (from reference_specs.md)

SpotlightBoardHeader (B.6 - 2940:13476)
├── caption: "Sun* Annual Awards 2025"
├── Divider
└── title: "SPOTLIGHT BOARD"

KudosSidebar (D - 2940:13488)
├── StatsOverview (D.1 - 2940:13489)
│   ├── StatRow - Kudos received (D.1.2 - 2940:13491)
│   ├── StatRow - Kudos sent (D.1.3 - 2940:13492)
│   ├── StatRow - Hearts received (not in this batch, likely D.1.4)
│   ├── Divider (D.1.5 - 2940:13494)
│   ├── StatRow - Secret boxes opened (D.1.6 - 2940:13495)
│   ├── StatRow - Secret boxes unopened (D.1.7 - 2940:13496)
│   └── OpenSecretBoxButton (D.1.8 - 2940:13497)
└── TopSunnerList (D.3 - 2940:13510)
    ├── Title: "10 SUNNER NHẬN QUÀ MỚI NHẤT" (D.3.1 - 2940:13513)
    ├── SunnerGiftRow (D.3.2 - 2940:13516)
    ├── SunnerGiftRow (D.3.3 - 2940:13517)
    └── ... (up to 10 rows)
```

## i18n Keys Summary (Vietnamese)

| Key | Vietnamese | English (suggested) |
|-----|-----------|---------------------|
| `kudosLive.allKudos.caption` | Sun* Annual Awards 2025 | Sun* Annual Awards 2025 |
| `kudosLive.allKudos.title` | ALL KUDOS | ALL KUDOS |
| `kudosLive.spotlight.caption` | Sun* Annual Awards 2025 | Sun* Annual Awards 2025 |
| `kudosLive.spotlight.title` | SPOTLIGHT BOARD | SPOTLIGHT BOARD |
| `kudosLive.stats.kudosReceived` | Số Kudos bạn nhận được: | Kudos you received: |
| `kudosLive.stats.kudosSent` | Số Kudos bạn đã gửi: | Kudos you sent: |
| `kudosLive.stats.heartsReceived` | Số tim bạn nhận được: | Hearts you received: |
| `kudosLive.stats.secretBoxOpened` | Số Secret Box bạn đã mở: | Secret Boxes you opened: |
| `kudosLive.stats.secretBoxUnopened` | Số Secret Box chưa mở: | Unopened Secret Boxes: |
| `kudosLive.stats.openSecretBox` | Mở Secret Box | Open Secret Box |
| `kudosLive.topSunner.title` | 10 SUNNER NHẬN QUÀ MỚI NHẤT | 10 MOST RECENT GIFT RECIPIENTS |

## API Endpoints Needed

1. **GET /api/kudos/stats** - Returns current user's stats (kudos received/sent, hearts, secret boxes)
2. **POST /api/kudos/secret-box/open** - Opens a secret box, returns the prize/icon
3. **GET /api/kudos/top-sunners** - Returns top 10 most recent gift recipients
4. **GET /api/kudos?page={n}&department_id={id}&hashtag={slug}** - Paginated kudos list (already implied by existing code)

## Reusable Components Identified

1. **`SectionHeader`** - Shared across Highlight Kudos, Spotlight Board, and All Kudos (caption + divider + title pattern)
2. **`StatRow`** - Reusable for all 5 stat rows (label + value layout)
3. **`SunnerGiftRow`** - Reusable for all leaderboard rows (avatar + name + description)
4. **`KudoCard`** - Already spec'd in reference_specs.md
