# Sun* Kudos Live Board - Specification

## 1. Screen Overview
- **Screen Name:** Sun* Kudos - Live Board
- **Purpose:** Main page of Sun* Kudos system showing all recognition activities: hero banner, highlight carousel, spotlight network graph, all kudos feed, and sidebar with stats/leaderboard
- **User Access:** Authenticated users (login required). Some features (heart, write kudo) require authentication.
- **Navigation:** URL `/kudos`, or click "Sun* Kudos" from header nav

## 2. UI Elements

### 2.1 KV Banner (A)
- **Type:** hero
- **Description:** Banner with title "Hệ thống ghi nhận và cảm ơn", Sun*KUDOS logo, and CTA input. Background: hero artwork.

### 2.2 CTA Write Input (A.1)
- **Type:** text_form (pill-shaped)
- **Placeholder:** "Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?"
- **Description:** Click opens Write Kudo modal/page. Pencil icon on left.

### 2.3 Search Sunner Input
- **Type:** button (pill-shaped)
- **Description:** Search icon + "Tìm kiếm profile Sunner". Click opens search functionality.

### 2.4 Highlight Section (B)
- **Type:** section with carousel
- **Description:** "HIGHLIGHT KUDOS" title with Hashtag and Department filter dropdowns. Carousel shows kudo cards with center focus + dimmed side cards.

### 2.5 Hashtag Filter (B.1.1)
- **Type:** dropdown
- **Description:** Single-select hashtag filter. Default: "Hashtag" label. Active: gold border. Opens dropdown list.

### 2.6 Department Filter (B.1.2)
- **Type:** dropdown
- **Description:** Single-select department filter. Default: "Phòng ban" label. Active: gold border. Opens dropdown list.

### 2.7 Highlight Carousel (B.2)
- **Type:** carousel
- **Description:** Center-focus carousel: 1 active card fully visible, side cards show half with fade effect. Prev/Next arrows navigate 1 card at a time. Pagination shows current/total.

### 2.8 Spotlight Board (B.7)
- **Type:** network graph
- **Description:** D3 force-directed graph showing kudos relationships. Total count displayed (e.g., "388 KUDOS"). Node size proportional to kudos count. Search input to find/highlight Sunner. Activity log on right side.

### 2.9 All Kudos Feed (C)
- **Type:** feed list
- **Description:** Infinite scroll list of kudo cards. Each card: sender/receiver (vertical layout with avatar, name, badge, department), timestamp, award title, message (3-line clamp), images, hashtags, heart button + count, copy link.

### 2.10 Kudo Card
- **Type:** card
- **Background:** #FFF8E1
- **Description:** Cream background card with sender→receiver info, timestamp, title, message, images, hashtags, heart + copy link footer.

### 2.11 Sidebar (D)
- **Type:** sidebar
- **Description:** Stats overview (Kudos received, sent, received with hearts, Secret Boxes opened, Secret Boxes remaining) + "Mở Secret Box" button + Top 10 Sunner leaderboard.

### 2.12 Stats Overview (D.1)
- **Type:** card
- **Description:** User's personal stats with 5 metric rows and "Mở Secret Box" CTA button.

### 2.13 Open Secret Box Button (D.1.8)
- **Type:** button
- **Description:** Gold background, gift icon. Click opens a random secret box. Disabled when 0 boxes. Loading state shows spinner.

### 2.14 Leaderboard (D.2)
- **Type:** list
- **Description:** "10 SUNNER NHẬN QUÀ MỚI NHẤT" — top 10 recent gift recipients with avatar, name, department.

## 3. Validation Rules

### 3.1 Filters
- **Hashtag:** Single-select from predefined list. Null = show all.
- **Department:** Single-select from API-provided list. Null = show all.

### 3.2 Heart Button
- **Rule:** One heart per user per kudo. Toggle on/off. Count updates immediately.

### 3.3 Secret Box
- **Rule:** Only enabled when remaining boxes > 0. After opening, count decrements.

## 4. User Interactions

### 4.1 CTA Write Input Click
- **Trigger:** Click
- **Behavior:** Opens Write Kudo modal or navigates to /kudos/write.

### 4.2 Filter Apply (Hashtag/Department)
- **Trigger:** Select option from dropdown
- **Behavior:** Filters highlight kudos. Resets to page 1.

### 4.3 Carousel Navigation
- **Trigger:** Click prev/next arrows or pagination
- **Behavior:** Slides to previous/next kudo card with smooth transition.

### 4.4 Heart Toggle
- **Trigger:** Click heart button on card
- **Behavior:** Toggles heart state. Count increments/decrements. Red filled when hearted.

### 4.5 Copy Link
- **Trigger:** Click "Copy Link" on card
- **Behavior:** Copies kudo URL to clipboard. Toast notification "Đã sao chép liên kết".

### 4.6 Spotlight Search
- **Trigger:** Type in search input (debounce 300ms)
- **Behavior:** Highlights matching node in graph, centers and zooms.

### 4.7 Open Secret Box
- **Trigger:** Click "Mở Secret Box" button
- **Behavior:** Opens random secret box. Shows result (icon, new/existing). Updates remaining count.

### 4.8 Infinite Scroll
- **Trigger:** Scroll to bottom of All Kudos feed
- **Behavior:** Loads next page of kudos automatically.

### 4.9 Carousel Arrows Disabled State
- **At first card:** Prev arrow disabled (opacity 0.3)
- **At last card:** Next arrow disabled (opacity 0.3)

## 5. Security Considerations
- Heart and Write Kudo require authenticated user
- Secret Box requires authenticated user with remaining boxes
- Spotlight graph data is read-only
