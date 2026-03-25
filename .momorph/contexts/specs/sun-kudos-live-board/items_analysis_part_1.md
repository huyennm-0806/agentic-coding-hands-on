# Items Analysis - Part 1 (Batch #1)

**Screen**: sun-kudos-live-board
**Language**: Vietnamese

---

## A (2940:13437) - KV Kudos Banner

- **Type**: Hero banner / decorative header
- **Purpose**: Visual branding banner at top of the Kudos page. Displays the system name and purpose.
- **Text content**: "Hệ thống ghi nhận và cảm ơn" (subtitle), "KUDOS" (main title with Sun* logo)
- **Interaction**: Non-interactive, purely visual/informational
- **Implementation notes**:
  - Full-width banner with dark background
  - Abstract colorful artwork on the right side (likely a background image asset)
  - Sun* flame logo icon positioned before "KUDOS" text
  - Text is in golden/white color scheme
  - Component: likely a static banner image or a styled div with background image + overlaid text

---

## A.1 (2940:13449) - Button ghi nhận (text input trigger)

- **Type**: CTA button / input trigger
- **Purpose**: Triggers the kudos creation flow. When clicked, opens a modal or navigates to a form for sending kudos.
- **Text content**: "Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?" (placeholder text)
- **Icons**: Pencil/edit icon on the left
- **Interaction**: Clickable. On click, opens the kudos creation dialog/form.
- **Implementation notes**:
  - Styled as a rounded pill/capsule input field (not an actual input, but a button styled to look like one)
  - Dark semi-transparent background
  - Pencil icon on the left edge
  - Appears within the banner area (overlapping or just below the banner)

---

## B (2940:13451) - Highlight section container

- **Type**: Section container
- **Purpose**: Wraps the entire HIGHLIGHT KUDOS section including header, filters, carousel, navigation, and pagination.
- **Children**: B.1 (header + filters), B.2/B.2.3 (carousel body), B.3 (individual card), B.2.1/B.2.2 (nav arrows), B.5 (pagination)
- **Interaction**: Container element; interaction is on children
- **Implementation notes**:
  - Dark background section
  - Contains "Sun* Annual Awards 2025" label with horizontal rule separator
  - Full-width container with internal padding
  - Houses a horizontal carousel of highlighted kudo cards

---

## B.1 (2940:13452) - Header with filter buttons

- **Type**: Section header row
- **Purpose**: Displays the section label ("Sun* Annual Awards 2025"), section title ("HIGHLIGHT KUDOS"), and two filter dropdown buttons.
- **Text content**: "Sun* Annual Awards 2025" (label), "HIGHLIGHT KUDOS" (title)
- **Layout**:
  - Top: "Sun* Annual Awards 2025" text with horizontal rule below
  - Below: "HIGHLIGHT KUDOS" title (left-aligned, large gold italic bold font) + filter buttons (right-aligned)
- **Children**: B.1.1 (Hashtag dropdown), B.1.2 (Phòng ban dropdown)
- **Implementation notes**:
  - Flexbox row with title on left, buttons on right
  - "HIGHLIGHT KUDOS" uses large bold italic serif-style font in gold/yellow color

---

## B.1.1 (2940:13459) - ButtonHashtag dropdown trigger

- **Type**: Dropdown trigger button
- **Purpose**: Opens a dropdown to filter highlighted kudos by hashtag. When a hashtag is selected, the carousel filters to show only kudos with that hashtag.
- **Text content**: "Hashtag"
- **Icons**: Chevron-down (dropdown indicator)
- **Interaction**: Click to open dropdown. Dropdown spec at frame 721:5580.
- **Implementation notes**:
  - Outlined/bordered button style with dark background
  - Subtle border color (grayish)
  - Text + chevron-down icon layout
  - Dropdown contains a list of available hashtags for filtering
  - Selecting a hashtag filters the HIGHLIGHT KUDOS carousel

---

## B.1.2 (2940:13460) - Button Phòng ban dropdown trigger

- **Type**: Dropdown trigger button
- **Purpose**: Opens a dropdown to filter highlighted kudos by department (Phòng ban). Filters the carousel by the selected department.
- **Text content**: "Phòng ban"
- **Icons**: Chevron-down (dropdown indicator)
- **Interaction**: Click to open dropdown. Dropdown spec at frame 721:5684.
- **Implementation notes**:
  - Button with yellow/gold border (more prominent than the Hashtag button)
  - Dark background
  - Text + chevron-down icon layout
  - Dropdown contains a list of departments for filtering

---

## B.2 (2940:13461) - Carousel body (HIGHLIGHT KUDOS)

- **Type**: Carousel / horizontal slider
- **Purpose**: Displays a horizontally-scrollable carousel of highlighted kudo cards. Shows 3 cards at once (center card fully visible, left/right cards partially visible with peek effect).
- **Interaction**: Navigated via B.2.1 (prev) and B.2.2 (next) arrow buttons. Can potentially also be swiped on touch devices.
- **Implementation notes**:
  - Horizontal carousel with center-focused layout
  - Center card is fully visible and slightly larger/prominent
  - Adjacent cards are partially visible (peek from edges), creating a 3D/depth effect
  - Left arrow (B.2.1) and right arrow (B.2.2) are positioned at vertical center of carousel on left/right edges
  - Cards have light/cream background with rounded corners
  - Filtered by B.1.1 (Hashtag) and B.1.2 (Phòng ban) dropdowns

---

## B.2.3 (2940:13463) - Content highlight kudo

- **Type**: Carousel content area
- **Purpose**: Same visual area as B.2 - represents the inner content of the carousel displaying the kudo cards. May be the scrollable inner container vs B.2 being the outer wrapper.
- **Implementation notes**:
  - Functionally identical to B.2 in visual appearance
  - Likely the inner scroll container within the carousel wrapper

---

## B.3 (2940:13465) - KUDO Highlight card (single card)

- **Type**: Card component
- **Purpose**: Displays a single highlighted kudo with sender, receiver, date, award category, message, hashtags, reaction count, and action links.
- **Content structure** (top to bottom):
  1. **Sender & Receiver row**: Sender avatar + name + department code + badge (e.g., "Rising Hero") | Play/video icon between | Receiver avatar + name + department code + badge (e.g., "Legend Hero")
  2. **Date**: "10:00 - 10/30/2025" (in muted/gray text)
  3. **Award category**: "IDOL GIỚI TRẺ" (centered, bold, uppercase)
  4. **Kudos message**: In a highlighted yellow/cream box with text like "Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần" (truncated)
  5. **Hashtags row**: "#Dedicated #Inspring #Dedicated #Inspring #Dedic..." (in red/orange color, truncated)
  6. **Footer row**: Reaction count "1.000" with red heart icon (left), "Copy Link" with link icon (center), "Xem chi tiết" with arrow-up-right icon (right)
- **Icons**: Play/triangle (video indicator between avatars), heart (filled red, reaction), link/chain (copy link), arrow-up-right (view detail)
- **Interaction**:
  - "Copy Link" button: copies the kudo link to clipboard
  - "Xem chi tiết" button: navigates to the kudo detail page
  - Heart/reaction count: may be clickable for liking
  - Play icon: may indicate video content associated with the kudo
- **Implementation notes**:
  - Light/cream background with rounded corners and subtle shadow/border
  - Card has a warm gradient feel (light yellow tones)
  - Badge components ("Rising Hero", "Legend Hero") are pill-shaped with distinct colors (orange for Rising Hero, gold for Legend Hero)
  - Message area has a distinct yellow background highlight
  - This is a reusable card component used within the carousel

---

## B.2.2 (2940:13468) - Button tiến (next arrow)

- **Type**: Navigation button
- **Purpose**: Navigates the HIGHLIGHT KUDOS carousel to the next slide/card.
- **Icons**: Chevron-right (>)
- **Interaction**: Click to advance carousel by one position. Should be disabled/hidden when on the last slide.
- **Implementation notes**:
  - Positioned at the right edge of the carousel, vertically centered
  - White chevron icon on dark background
  - Simple icon button without visible borders (transparent background blending with section)

---

## B.2.1 (2940:13470) - Button lùi (prev arrow)

- **Type**: Navigation button
- **Purpose**: Navigates the HIGHLIGHT KUDOS carousel to the previous slide/card.
- **Icons**: Chevron-left (<)
- **Interaction**: Click to go back one position. Should be disabled/hidden when on the first slide.
- **Implementation notes**:
  - Positioned at the left edge of the carousel, vertically centered
  - White chevron icon on dark background
  - Simple icon button without visible borders

---

## B.5 (2940:13471) - Slide pagination container

- **Type**: Pagination indicator container
- **Purpose**: Shows the current page position and total pages in the carousel, with prev/next page buttons.
- **Text content**: "2/5" (current page / total pages)
- **Children**: B.5.1 (prev page button), B.5.2 (page label), B.5.3 (next page button)
- **Layout**: Horizontal row: [< chevron] [page number] [> chevron], centered below the carousel
- **Implementation notes**:
  - Centered horizontally below the carousel cards
  - Compact layout with small chevron buttons flanking the page indicator

---

## B.5.1 (2940:13472) - Button lùi pagination

- **Type**: Pagination button (previous)
- **Purpose**: Navigates to the previous page of the carousel.
- **Icons**: Chevron-left (<)
- **Interaction**: Click to go to previous page. Should be disabled on page 1.
- **Implementation notes**:
  - Small chevron icon, white color on dark background
  - Part of the pagination row

---

## B.5.2 (2940:13473) - Số trang label (page number)

- **Type**: Text label / page indicator
- **Purpose**: Displays the current page number and total pages.
- **Text content**: "2/5" where "2" is in large bold gold/yellow text and "/5" is in smaller white text
- **Interaction**: Non-interactive (display only)
- **Implementation notes**:
  - Current page number ("2") is styled larger and in gold/yellow color (emphasis)
  - Total pages ("/5") is smaller and in regular white color
  - Dynamic: updates as user navigates through carousel pages
  - Format: `{currentPage}/{totalPages}`

---

## B.5.3 (2940:13474) - Button tiến pagination

- **Type**: Pagination button (next)
- **Purpose**: Navigates to the next page of the carousel.
- **Icons**: Chevron-right (>)
- **Interaction**: Click to go to next page. Should be disabled on last page.
- **Implementation notes**:
  - Small chevron icon, white color on dark background
  - Part of the pagination row

---

## Relationships & Data Flow

1. **Filtering**: B.1.1 (Hashtag dropdown) and B.1.2 (Phòng ban dropdown) filter the data displayed in the B.2 carousel. When a filter is selected, the carousel should reload with filtered kudo cards and pagination should reset.

2. **Carousel Navigation**: Two navigation mechanisms exist:
   - **Slide arrows** (B.2.1 prev, B.2.2 next): Navigate one card at a time within the carousel
   - **Pagination** (B.5.1 prev page, B.5.3 next page): Navigate between pages of the carousel
   - B.5.2 page label updates to reflect current position

3. **Card Actions** (within B.3):
   - "Copy Link": Copies a shareable link for the kudo
   - "Xem chi tiết": Navigates to the kudo detail view
   - Heart/reaction: Shows reaction count (and possibly allows liking)

4. **Dropdown specs**:
   - Hashtag dropdown opens spec at frame 721:5580
   - Phòng ban dropdown opens spec at frame 721:5684
