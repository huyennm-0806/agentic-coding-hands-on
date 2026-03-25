# Items Analysis - Part 4 (KUDO Highlight Card Details)

**Frame**: sun-kudos-live-board
**Target Language**: Vietnamese

---

## B.3 - KUDO Highlight Card: Sender/Receiver Section

### B.3.1 - Avatar nguoi gui (Sender Avatar)
- **Item ID**: `I2940:13465;335:9443;256:4734`
- **Type**: Image (avatar)
- **Content**: Circular profile photo of the sender
- **Dynamic**: Yes - loaded from user profile data
- **Implementation Notes**:
  - Render as a circular image (`border-radius: 50%`)
  - Fallback to initials or default avatar if no image available
  - Size appears ~48px diameter based on the highlight card context
  - Source: user profile photo URL from database

### B.3.2 - Thong tin nguoi gui (Sender Info)
- **Item ID**: `I2940:13465;335:9443;256:4737`
- **Type**: Text group with badge
- **Content**:
  - Line 1: User full name (e.g., "Huynh Duong Xuan Nhat")
  - Line 2: Department code (e.g., "CECV10")
  - Badge: Hero tier badge (e.g., "Rising Hero" with star icon, golden/warm color scheme)
- **Dynamic**: Yes - all fields from user profile and gamification data
- **Implementation Notes**:
  - Name: bold/semi-bold, dark text
  - Department code: smaller, muted text
  - Badge: pill-shaped tag with star icon, color varies by tier (Rising Hero = warm gold)
  - Layout: vertical stack (name -> department -> badge) or name+dept stacked with badge inline
  - Badge tiers likely include: Rising Hero, Legend Hero, and possibly others

### B.3.4 - Icon mui ten (Arrow Icon)
- **Item ID**: `I2940:13465;335:9444`
- **Type**: Icon (decorative/directional)
- **Content**: Right-pointing arrow/play icon indicating "from sender -> to receiver"
- **Dynamic**: No - static decorative element
- **Implementation Notes**:
  - Rendered as an SVG arrow icon (triangular play-style arrow)
  - Color: dark/black
  - Positioned horizontally between sender and receiver sections
  - Purely decorative, no interaction

### B.3.5 - Avatar nguoi nhan (Receiver Avatar)
- **Item ID**: `I2940:13465;335:9446;256:4734`
- **Type**: Image (avatar)
- **Content**: Circular profile photo of the receiver
- **Dynamic**: Yes - loaded from user profile data
- **Implementation Notes**:
  - Same styling as sender avatar (B.3.1)
  - Circular, ~48px diameter
  - Fallback to initials or default avatar

### B.3.6 - Thong tin nguoi nhan (Receiver Info)
- **Item ID**: `I2940:13465;335:9446;256:4737`
- **Type**: Text group with badge
- **Content**:
  - Line 1: User full name (e.g., "Huynh Duong Xuan Nhat")
  - Line 2: Department code (e.g., "CECV10")
  - Badge: Hero tier badge (e.g., "Legend Hero" with star icon, different color from sender)
- **Dynamic**: Yes - all fields from user profile and gamification data
- **Implementation Notes**:
  - Same layout structure as sender info (B.3.2)
  - Badge color/tier may differ (Legend Hero has a different color scheme than Rising Hero)
  - "Legend Hero" badge appears to use a slightly different gold/legendary color variant

---

## B.4 - Noi dung loi cam on (Kudo Content Container)

### B.4 - Content Container (Parent)
- **Item ID**: `I2940:13465;335:9448`
- **Type**: Container/card section
- **Content**: Groups timestamp, category title, message body, and hashtags
- **Dynamic**: Yes - all child content is dynamic
- **Implementation Notes**:
  - Background: light cream/yellow (#FFF9E6 or similar warm tone)
  - Rounded corners
  - Contains a bold category title "IDOL GIOI TRE" centered
  - Padding around content
  - This is the main body area of the highlight kudo card

### B.4.1 - Thoi gian dang (Post Timestamp)
- **Item ID**: `I2940:13465;335:9449`
- **Type**: Text
- **Content**: "10:00 - 10/30/2025"
- **Dynamic**: Yes - from kudo post creation time
- **Implementation Notes**:
  - Format: `HH:mm - MM/DD/YYYY`
  - Color: muted gold/tan text
  - Font size: small
  - Positioned at top of the content area
  - Should be formatted using locale-appropriate date formatting

### B.4.2 - Noi dung (Content Text Body)
- **Item ID**: `I2940:13465;335:9450`
- **Type**: Text
- **Content**: "Cam on nguoi em binh thuong nhung phi thuong :D Cam on su cham chi, can" (Vietnamese kudo message, truncated)
- **Dynamic**: Yes - the actual kudo message written by the sender
- **Implementation Notes**:
  - Font: bold/semi-bold, dark color (near black)
  - Background inherited from parent container (cream)
  - Text is truncated with ellipsis when exceeding available space
  - In the highlight card carousel, content is limited to ~2-3 lines
  - Full text: "Cam on nguoi em binh thuong nhung phi thuong :D Cam on su cham chi, can man cua em da tao dong luc rat nhieu cho team, de luon nhac minh luon phai no luc hon nua trong cong viec. <3 va cuoc song..."
  - Line clamp CSS (`-webkit-line-clamp`) recommended for truncation

### B.4.3 - Hashtag (Hashtag Chips)
- **Item ID**: `I2940:13465;335:9458`
- **Type**: Text / tag list
- **Content**: "#Dedicated #Inspring #Dedicated #Inspring #Dedic..." (repeated hashtags, truncated)
- **Dynamic**: Yes - hashtags associated with the kudo
- **Implementation Notes**:
  - Color: red (#E53E3E or similar)
  - Font weight: bold/semi-bold
  - Displayed inline, truncated with ellipsis when overflowing
  - Hashtags represent kudo categories/values (e.g., #Dedicated, #Inspiring)
  - Note: "Inspring" in design appears to be a typo for "Inspiring" - verify with actual data
  - May be clickable to filter kudos by hashtag

### B.4.4 - Action (Action Bar)
- **Item ID**: `I2940:13465;335:9461`
- **Type**: Interactive action bar
- **Content**:
  - Heart count: "1.000" with filled red heart icon
  - "Copy Link" with link/chain icon
  - "Xem chi tiet" (View detail) with external arrow icon
- **Dynamic**: Yes - heart count is dynamic; labels are static Vietnamese text
- **Implementation Notes**:
  - Layout: horizontal flex, space-between or distributed
  - Heart section:
    - Filled red heart icon (likely toggleable like/unlike)
    - Count formatted with dot separator for thousands (Vietnamese locale: "1.000" = 1,000)
    - Clicking heart should toggle like status and update count
  - Copy Link:
    - Chain link icon + "Copy Link" text
    - Clicking copies the kudo's shareable URL to clipboard
    - Should show toast/notification on successful copy
  - Xem chi tiet (View detail):
    - Arrow/external-link icon + "Xem chi tiet" text
    - Navigates to the full kudo detail view
    - Vietnamese label meaning "View details"
  - All actions should have hover states and appropriate cursor styles

---

## Data Requirements Summary

| Field | Source | Notes |
|-------|--------|-------|
| Sender avatar | `users.avatar_url` | Circular image |
| Sender name | `users.full_name` | Display name |
| Sender dept | `users.department_code` | e.g., "CECV10" |
| Sender badge | Gamification system | Hero tier (Rising/Legend/etc.) |
| Receiver avatar | `users.avatar_url` | Circular image |
| Receiver name | `users.full_name` | Display name |
| Receiver dept | `users.department_code` | e.g., "CECV10" |
| Receiver badge | Gamification system | Hero tier |
| Timestamp | `kudos.created_at` | Formatted as "HH:mm - MM/DD/YYYY" |
| Category | `kudos.category` or related | e.g., "IDOL GIOI TRE" |
| Content | `kudos.content` | Truncated in card view |
| Hashtags | `kudos.hashtags` or related | Red chips, truncated |
| Heart count | `kudos.likes_count` | Formatted with locale thousands separator |
| Is liked | `kudo_likes` join | For heart toggle state |

## Component Hierarchy

```
KudoHighlightCard
  +-- SenderReceiverSection
  |     +-- UserAvatar (sender)
  |     +-- UserInfo (sender: name, dept, badge)
  |     +-- ArrowIcon
  |     +-- UserAvatar (receiver)
  |     +-- UserInfo (receiver: name, dept, badge)
  +-- KudoContentSection
        +-- PostTimestamp
        +-- CategoryTitle ("IDOL GIOI TRE")
        +-- ContentBody (truncated text)
        +-- HashtagChips
        +-- ActionBar
              +-- HeartButton (icon + count)
              +-- CopyLinkButton (icon + label)
              +-- ViewDetailLink (icon + label)
```
