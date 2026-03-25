# Homepage SAA - Specification

## 1. Screen Overview
- **Screen Name:** Homepage SAA
- **Purpose:** Landing page for Sun* Annual Awards 2025, introducing the "ROOT FURTHER" theme with a countdown timer, award categories, and Sun* Kudos promotion
- **User Access:** All users (authenticated and unauthenticated)
- **Navigation:** Direct URL `/`, or click logo/About SAA 2025 links from any page

## 2. UI Elements

### 2.1 Header (A1)
- **Type:** navigation
- **Description:** Sticky header with logo, nav links (About SAA 2025, Awards Information, Sun* Kudos), notification bell, language selector (VN/EN), user account icon
- **Position:** Top, sticky

### 2.2 Logo (A1.1)
- **Type:** button (icon)
- **Description:** SAA logo 64x60px with alt text. Click navigates to homepage (top of About SAA 2025)

### 2.3 Nav Link - About SAA 2025 (A1.2)
- **Type:** button (text_link)
- **Description:** Selected state: gold text + underline. Click navigates to About SAA 2025. If already selected, scrolls to top. Hover: highlight. Normal: plain text.

### 2.4 Nav Link - Awards Information (A1.3)
- **Type:** button (text_link)
- **Description:** Click navigates to Awards Information page. States: selected (gold/underline), hover (highlight bg), normal (plain).

### 2.5 Nav Link - Sun* Kudos (A1.5)
- **Type:** button (text_link)
- **Description:** Click navigates to Sun* Kudos page. States: selected (gold/underline), hover (highlight bg), normal (plain).

### 2.6 Notification Button (A1.6)
- **Type:** button (icon)
- **Description:** 40x40px bell icon. Click opens notification panel. Shows red badge when unread notifications exist. States: enabled/disabled.

### 2.7 Language Selector (A1.7)
- **Type:** button (icon_text)
- **Description:** Displays current language 'VN'. Click opens language menu. Options: VN/EN. Changes interface language.

### 2.8 User Account Button (A1.8)
- **Type:** button (icon)
- **Description:** 40x40px icon top-right. Click opens account menu with Profile/Sign out/Admin Dashboard (admin role only).

### 2.9 Keyvisual / Hero Banner (3.5)
- **Type:** hero section
- **Description:** Full-width hero banner with "ROOT FURTHER" title, "Coming soon" subtitle, countdown timer, event info, and CTA buttons. Background: decorative artwork.

### 2.10 Coming Soon Label (B1.2)
- **Type:** text label
- **Description:** "Coming soon" text below hero title. Hidden when countdown reaches 0.

### 2.11 Countdown Timer (B1.3)
- **Type:** countdown
- **Description:** 3 groups: Days/Hours/Minutes. Each shows 2-digit numbers with zero-padding. Auto-updates in real time (per minute). When reaches 0: hides "Coming soon" and stays at 00.

### 2.12 Days Counter (B1.3.1)
- **Type:** countdown_tile
- **Description:** 2-digit display of remaining days + "DAYS" label. Auto-updates per minute.

### 2.13 Hours Counter (B1.3.2)
- **Type:** countdown_tile
- **Description:** 2-digit display of remaining hours + "HOURS" label. Auto-updates per minute.

### 2.14 Minutes Counter (B1.3.3)
- **Type:** countdown_tile
- **Description:** 2-digit display of remaining minutes + "MINUTES" label. Auto-updates per minute.

### 2.15 Event Info (B2)
- **Type:** info_block
- **Description:** Static display of event details: time ("18h30"), venue ("Nhà hát nghệ thuật quân đội"), and livestream note. Responsive: wraps on small screens.

### 2.16 CTA Buttons Group (B3)
- **Type:** button group
- **Description:** Two CTA buttons: "ABOUT AWARDS" (gold/hover state) and "ABOUT KUDOS" (outline/normal state). Both share same style states.

### 2.17 Button ABOUT AWARDS (B3.1)
- **Type:** button (icon_text)
- **Description:** Click navigates to Awards Information page. Shown in hover state. Normal state matches B3.2.

### 2.18 Button ABOUT KUDOS (B3.2)
- **Type:** button (icon_text)
- **Description:** Click navigates to Sun* Kudos page. Shown in normal state. Hover state matches B3.1.

### 2.19 Root Further Content (B4)
- **Type:** info_block
- **Description:** Multi-paragraph descriptive text explaining the ROOT FURTHER theme. Static, no interaction. Responsive: wraps on small screens.

### 2.20 Awards Section Header (C1)
- **Type:** info_block
- **Description:** Section header: caption "Sun* annual awards 2025", title "Hệ thống giải thưởng", and description text. Static, no interaction.

### 2.21 Award Card List (C2)
- **Type:** card grid
- **Description:** 6 award category cards in grid layout (Desktop: 3 columns, Mobile/Tablet: 2 columns). Each card has: image, title, short description (max 2 lines with ellipsis), "Chi tiết" link. Click image/title/"Chi tiết" navigates to Awards Information page with anchor (#slug). Hover: lift + glow effect.

### 2.22-2.27 Individual Award Cards (C2.1-C2.6)
- **Type:** card
- **Cards:** Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP
- **Description:** Each card: thumbnail image, title, description, "Chi tiết" link. Click navigates to `/awards-information#[slug]`.

### 2.28 Sun* Kudos Promo Section (D1)
- **Type:** card
- **Description:** Promotional block with label "Phong trào ghi nhận", title "Sun* Kudos", description text, background image, and "Chi tiết" button.

### 2.29 Kudos Chi tiết Button (D2.1)
- **Type:** button (icon_text)
- **Description:** Click opens Sun* Kudos page.

### 2.30 Widget Button (6)
- **Type:** button (icon_text)
- **Description:** Floating pill button (105x64px) fixed bottom-right. Pencil icon + SAA icon with "/" separator. Click opens quick action menu.

### 2.31 Footer (7)
- **Type:** navigation
- **Description:** Footer with logo, nav links (About SAA 2025, Awards Information, Sun* Kudos, Tiêu chuẩn chung), copyright text. Click logo goes to homepage top. Nav link behavior same as header.

## 3. Validation Rules

### 3.1 Countdown Timer
- **Format:** 2-digit zero-padded numbers (e.g., "05", "00")
- **Range:** Days (0-99), Hours (0-23), Minutes (0-59)
- **Boundary:** When all values reach 0, "Coming soon" label hides

### 3.2 Award Description Text
- **Max Lines:** 2 lines
- **Overflow:** Ellipsis (...) when text exceeds 2 lines

## 4. User Interactions

### 4.1 Header Navigation
- **Elements:** Logo (A1.1), About SAA 2025 (A1.2), Awards Information (A1.3), Sun* Kudos (A1.5)
- **Trigger:** Click
- **Behavior:** Navigate to corresponding page. Active link shows gold + underline. If already on active page, scroll to top.
- **Hover:** Background highlight on non-selected links

### 4.2 Notification Button
- **Element:** A1.6
- **Trigger:** Click
- **Behavior:** Opens notification panel. Badge visible when unread notifications > 0.

### 4.3 Language Selector
- **Element:** A1.7
- **Trigger:** Click
- **Behavior:** Opens dropdown with VN/EN options. Selecting changes interface language.

### 4.4 User Account Menu
- **Element:** A1.8
- **Trigger:** Click
- **Behavior:** Opens dropdown with Profile, Sign out, Admin Dashboard (admin role only).

### 4.5 CTA Buttons
- **Elements:** B3.1 (ABOUT AWARDS), B3.2 (ABOUT KUDOS)
- **Trigger:** Click
- **Behavior:** Navigate to Awards Information / Sun* Kudos page respectively.
- **States:** normal, hover, active, focus

### 4.6 Award Card Click
- **Elements:** C2.1-C2.6 (image, title, or "Chi tiết" link)
- **Trigger:** Click
- **Behavior:** Navigate to `/awards-information#[slug]` — browser auto-scrolls to the award detail section.
- **Hover:** Card lifts slightly with glow border

### 4.7 Kudos Chi tiết Button
- **Element:** D2.1
- **Trigger:** Click
- **Behavior:** Navigate to Sun* Kudos page.

### 4.8 Widget Button
- **Element:** 6
- **Trigger:** Click
- **Behavior:** Opens quick action menu.

### 4.9 Footer Navigation
- **Elements:** Footer logo (7.1), footer nav links (7.2-7.5)
- **Trigger:** Click
- **Behavior:** Same as header navigation. Logo goes to homepage top.

## 5. Security Considerations
- No authentication required to view the homepage
- Admin Dashboard option in user menu visible only for admin role
- Notification badge reflects server-side unread count
