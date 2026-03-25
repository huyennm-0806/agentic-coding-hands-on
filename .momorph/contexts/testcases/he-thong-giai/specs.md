# Hệ thống giải - Specification

## 1. Screen Overview
- **Screen Name:** Hệ thống giải (Awards Information)
- **Purpose:** Detailed catalogue of all 6 SAA 2025 award categories with left sticky navigation, award detail cards (image, title, description, count, value), and Sun* Kudos promo
- **User Access:** All users (authenticated and unauthenticated)
- **Navigation:** URL `/awards-information`, or click "Awards Information" link from header/footer, or click award card from homepage

## 2. UI Elements

### 2.1 Keyvisual Banner (3)
- **Type:** hero_banner
- **Description:** Full-width artwork banner with "ROOT FURTHER" title and "Sun* Annual Award 2025" subtitle. Decorative only, no click behavior. Responsive: scale to cover and crop center.

### 2.2 Section Title (A)
- **Type:** label
- **Description:** "Sun* annual awards 2025" caption (small, muted) + "Hệ thống giải thưởng SAA 2025" main heading (large, gold). Static, no interaction.

### 2.3 Awards Two-Column Layout (B)
- **Type:** info_block
- **Description:** Left: sticky navigation menu. Right: 6 award detail cards with image, title, description, "Số lượng giải thưởng", "Giá trị giải thưởng".

### 2.4 Left Navigation Menu (C)
- **Type:** navigation
- **Description:** 6 navigation items: Top Talent (C.1), Top Project (C.2), Top Project Leader (C.3), Best Manager (C.4), Signature 2025 - Creator (C.5), MVP (C.6). Active item: gold + underline. Click scrolls to corresponding award section. Hover: highlight. Sticky position while scrolling.

### 2.5-2.10 Nav Items (C.1-C.6)
- **Type:** navigation_item
- **Items:** Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP
- **Description:** Each has icon prefix. Click scrolls to section and sets active state. Hover highlights.

### 2.11 Award Detail Cards (D.1-D.6)
- **Type:** info_block (×6)
- **Description:** Each card: image (336×336px), title, description, "Số lượng giải thưởng" with count + unit, "Giá trị giải thưởng" with amount. Read-only display. All share same layout. Signature 2025 has dual prize values (individual + team).
- **Awards:** Top Talent (10 Đơn vị, 7M VNĐ), Top Project (02 Tập thể, 15M VNĐ), Top Project Leader (03 Cá nhân, 7M VNĐ), Best Manager (01 Cá nhân, 10M VNĐ), Signature 2025 (01, 5M/8M VNĐ), MVP (01 Cá nhân, 15M VNĐ)

### 2.12 Sun* Kudos Promo (D1)
- **Type:** info_block
- **Description:** Promotional block with "Phong trào ghi nhận", "Sun* Kudos" title, description, and "Chi tiết" button. Click button navigates to Sun* Kudos page.

### 2.13 Footer
- **Type:** navigation
- **Description:** Same as homepage footer. "Awards Information" link in active state.

## 3. Validation Rules

### 3.1 Scroll-spy Navigation
- **Rule:** Active nav item must match the currently visible award section in viewport
- **Threshold:** Section is active when 40% visible (IntersectionObserver)
- **Header offset:** 80px header height accounted for in rootMargin

## 4. User Interactions

### 4.1 Left Nav Click (C.1-C.6)
- **Elements:** 6 navigation items
- **Trigger:** Click
- **Behavior:** Smooth scroll to corresponding award section. Clicked item becomes active (gold + underline). Supports keyboard Enter.
- **Reduced motion:** Instant scroll when prefers-reduced-motion enabled.

### 4.2 Scroll-spy Auto-highlight
- **Trigger:** Manual scroll
- **Behavior:** As user scrolls through award sections, corresponding nav item auto-highlights.

### 4.3 Anchor Link Navigation
- **Trigger:** URL with hash (e.g., `/awards-information#top-talent`)
- **Behavior:** Browser scrolls to the corresponding award detail block on page load.

### 4.4 Kudos Chi tiết Button (D2.1)
- **Trigger:** Click
- **Behavior:** Navigate to Sun* Kudos page.

### 4.5 Left Nav Hover
- **Trigger:** Hover on non-active nav item
- **Behavior:** Highlight background effect.

### 4.6 Left Nav Sticky
- **Behavior:** Nav menu stays sticky within content area while scrolling past section title. top: 96px (80px header + 16px clearance).

## 5. Security Considerations
- No authentication required
- Page is publicly accessible
