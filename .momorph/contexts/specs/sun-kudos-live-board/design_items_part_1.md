# Design Items - Part 1 (Batch #1)

**Screen**: sun-kudos-live-board
**Frame**: 2940:13431
**File**: 9ypp4enmFmdK3YAFJLIu6C

## Full Frame Overview

The screen shows the Sun* Kudos Live Board page with:
- A hero banner at top with "Hệ thống ghi nhận và cảm ơn KUDOS" text
- A text input trigger button for sending kudos
- A "HIGHLIGHT KUDOS" carousel section with filter dropdowns (Hashtag, Phòng ban), navigation arrows, and pagination
- Below: SPOTLIGHT BOARD section and ALL KUDOS section (handled by other batches)

---

## Design Item Images & Extracted Content

### A - 2940:13437 - KV Kudos Banner
- **textInItem**: "Hệ thống ghi nhận và cảm ơn", "KUDOS" (with Sun* logo icon)
- **iconNameInItem**: Sun* logo (stylized S flame icon)
- **Visual**: Full-width hero banner with dark background, colorful abstract art on right side, golden/white text

### A.1 - 2940:13449 - Button ghi nhận (text input trigger)
- **textInItem**: "Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?"
- **iconNameInItem**: Pencil/edit icon (left side)
- **Visual**: Dark rounded pill-shaped input field with placeholder text, pencil icon on left

### B - 2940:13451 - Highlight section container
- **textInItem**: "Sun* Annual Awards 2025", "HIGHLIGHT KUDOS", "Hashtag", "Phòng ban", card contents (sender/receiver names, dates, hashtags, kudos content, "Copy Link", "Xem chi tiết"), "2/5"
- **iconNameInItem**: Chevron left (<), Chevron right (>), play/triangle icon, link icon, arrow-up-right icon, heart icon (filled red), chevron-down on dropdowns
- **Visual**: Full highlight section with dark background containing header row, carousel of kudo cards, navigation arrows, and pagination

### B.1 - 2940:13452 - Header with filter buttons
- **textInItem**: "Sun* Annual Awards 2025", "HIGHLIGHT KUDOS", "Hashtag", "Phòng ban"
- **iconNameInItem**: Chevron-down icon on both dropdown buttons
- **Visual**: Header row with "Sun* Annual Awards 2025" label above a horizontal rule, "HIGHLIGHT KUDOS" title in large gold italic font on left, two dropdown buttons on right

### B.1.1 - 2940:13459 - ButtonHashtag dropdown trigger
- **textInItem**: "Hashtag"
- **iconNameInItem**: Chevron-down (dropdown indicator)
- **Visual**: Dark bordered button with "Hashtag" text and down-chevron, outlined style with subtle border
- **Note**: Opens Hashtag filter dropdown (spec at 721:5580)

### B.1.2 - 2940:13460 - Button Phòng ban dropdown trigger
- **textInItem**: "Phòng ban"
- **iconNameInItem**: Chevron-down (dropdown indicator)
- **Visual**: Dark button with yellow/gold border, "Phòng ban" text and down-chevron
- **Note**: Opens Phòng ban (Department) filter dropdown (spec at 721:5684)

### B.2 - 2940:13461 - Carousel body (cards + nav arrows)
- **textInItem**: Card content (sender/receiver names "Huỳnh Dương Xuân Nhật", "CECV10", badges "Legend Hero"/"Rising Hero", date "10:00 - 10/30/2025", award title "IDOL GIỚI TRẺ", kudos message, hashtags "#Dedicated #Inspring...", "1.000", "Copy Link", "Xem chi tiết")
- **iconNameInItem**: Chevron-left (<), Chevron-right (>), play/triangle icon, link/chain icon, arrow-up-right icon, heart icon (filled red)
- **Visual**: Horizontal carousel showing 3 visible kudo cards (center one fully visible, side ones partially), with left/right navigation arrows

### B.2.3 - 2940:13463 - Content highlight kudo (same as B.2)
- **textInItem**: Same card content as B.2 - sender/receiver info, date, award title, message, hashtags, reaction count, action links
- **iconNameInItem**: Same icons as B.2
- **Visual**: Identical to B.2 carousel body view

### B.3 - 2940:13465 - KUDO Highlight card (single card)
- **textInItem**: "Huỳnh Dương Xuân Nhật", "CECV10", "Rising Hero", "Legend Hero", "10:00 - 10/30/2025", "IDOL GIỚI TRẺ", "Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần", "#Dedicated #Inspring #Dedicated #Inspring #Dedic...", "1.000", "Copy Link", "Xem chi tiết"
- **iconNameInItem**: Play/triangle icon (video indicator), link/chain icon, arrow-up-right icon, heart icon (filled red)
- **Visual**: Single kudo card with light/cream background, sender avatar + receiver avatar with play icon between them, user info with badges, date, award category, kudos message in highlighted yellow box, hashtags in red/orange, reaction count with heart, action links at bottom

### B.2.2 - 2940:13468 - Button tiến (next arrow)
- **textInItem**: (none)
- **iconNameInItem**: Chevron-right (>)
- **Visual**: White chevron-right icon on dark background, used to navigate to next carousel slide

### B.2.1 - 2940:13470 - Button lùi (prev arrow)
- **textInItem**: (none)
- **iconNameInItem**: Chevron-left (<)
- **Visual**: White chevron-left icon on dark background, used to navigate to previous carousel slide

### B.5 - 2940:13471 - Slide pagination container
- **textInItem**: "2/5"
- **iconNameInItem**: Chevron-left (<), Chevron-right (>)
- **Visual**: Horizontal pagination bar showing left chevron, current page "2" in large gold text, "/5" in smaller white text, right chevron

### B.5.1 - 2940:13472 - Button lùi pagination
- **textInItem**: (none)
- **iconNameInItem**: Chevron-left (<)
- **Visual**: Small white chevron-left icon for going to previous page

### B.5.2 - 2940:13473 - Số trang label
- **textInItem**: "2/5"
- **iconNameInItem**: (none)
- **Visual**: Page indicator showing "2" in large bold gold/yellow text followed by "/5" in smaller white text

### B.5.3 - 2940:13474 - Button tiến pagination
- **textInItem**: (none)
- **iconNameInItem**: Chevron-right (>)
- **Visual**: Small white chevron-right icon for going to next page
