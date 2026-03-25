# Items Analysis - Part 5: Kudo Post Card Children (ALL KUDOS section)

**Screen**: sun-kudos-live-board
**Target Language**: Vietnamese

---

## Component Hierarchy

All items in this batch are children of a **Kudo Post Card** component within the "ALL KUDOS" section. The card layout from top to bottom is:

```
Kudo Post Card
+-- D.4: Category/Hashtag chip header bar (e.g. "IDOL GIOI TRE")
+-- C.3.1: Sender info (avatar + name + code + badge)
+-- C.3.2: Send arrow icon (between sender and receiver)
+-- C.3.3: Receiver info (avatar + name + code + badge)
+-- C.3.4: Timestamp label
+-- C.3.5: Kudo text body content
+-- C.3.6: Attached images grid
+-- C.3.7: Hashtag labels
+-- C.4: Action button bar
    +-- C.4.1: Hearts/like button with count
    +-- C.4.2: Copy Link button
```

---

## Item-by-Item Analysis

### D.4: Hashtag chip button (`I3127:21871;2234:33038`)
- **Role**: Category header label for the kudo post card. Displays the hashtag/category name assigned to the kudo (e.g. "IDOL GIOI TRE").
- **Behavior**: Likely clickable to filter by category. The edit/pen icon suggests an admin or author can edit the category.
- **Data source**: Kudo post category or hashtag group name from the database.
- **Implementation notes**:
  - Uppercase bold text, centered on a beige background bar
  - The edit icon should only appear for authorized users (post author or admin)
  - Text is a dynamic value from each kudo post's assigned category

### C.3.1: Sender Info (`I3127:21871;256:4858`)
- **Role**: Displays the kudo sender's profile information.
- **Components**: Avatar image (circular), full name (bold), employee code (e.g. "CEVC10"), hero badge (e.g. "New Hero")
- **Data source**: User profile from Supabase (avatar_url, full_name, employee_code, hero_level)
- **Implementation notes**:
  - Avatar: circular crop, likely 40-48px
  - Name: bold, dark text
  - Employee code: smaller, muted text below name
  - Hero badge: pill/chip shape with olive/green background, dynamic text based on user's hero level
  - Entire section may be clickable to navigate to sender's profile

### C.3.3: Receiver Info (`I3127:21871;256:4860`)
- **Role**: Displays the kudo receiver's profile information.
- **Components**: Same structure as sender info -- avatar, name, employee code, hero badge
- **Data source**: Same user profile fields as sender
- **Implementation notes**:
  - Identical layout to C.3.1 but for the receiver
  - Badge text varies (e.g. "Legend Hero" vs "New Hero") based on receiver's hero level
  - May support multiple receivers (need to verify from data model)

### C.3.5: Content (`I3127:21871;256:5155`)
- **Role**: The main kudo message body text.
- **Data source**: Kudo post content field from database.
- **Implementation notes**:
  - Multi-line text with ellipsis truncation (likely 3-4 line clamp via CSS `line-clamp`)
  - Dark text color on cream/beige card background
  - Should support clicking to expand or navigate to full kudo detail
  - Text is user-generated content in Vietnamese -- no translation needed for dynamic content

### C.3.7: Hashtag Labels (`I3127:21871;256:5158`)
- **Role**: Displays the hashtag tags attached to the kudo post.
- **Data source**: Array of hashtag strings from the kudo post.
- **Implementation notes**:
  - Red/coral colored text
  - Multiple hashtags displayed inline, wrapping to next line
  - Truncated with ellipsis if too many hashtags
  - Each hashtag prefixed with "#"
  - Hashtags may be clickable to filter the kudo list by that tag

### C.3.2: Icon Sent / Arrow Icon (`I3127:21871;256:5161`)
- **Role**: Visual indicator showing the direction of the kudo (from sender to receiver).
- **Components**: A triangular arrow/send icon pointing right
- **Implementation notes**:
  - Positioned between sender info (C.3.1) and receiver info (C.3.3)
  - Static decorative icon, not interactive
  - Black outlined triangle/arrow shape
  - Can use a standard "send" or "arrow-right" icon from the icon library

### C.4.1: Hearts Button (`I3127:21871;256:5175`)
- **Role**: Like/reaction button showing heart count for the kudo post.
- **Components**: Red filled heart icon + count number
- **Data source**: Like/reaction count from the kudo post.
- **Implementation notes**:
  - Heart icon: solid red fill
  - Count text: "1.000" (using dot as thousands separator per Vietnamese locale)
  - Number format: Vietnamese locale uses dot for thousands (1.000 = 1,000)
  - Clickable to toggle like/unlike
  - Should update count optimistically on click

### C.3.6: Attached Images Grid (`I3127:21871;256:5176`)
- **Role**: Displays images attached to the kudo post.
- **Components**: Horizontal row of thumbnail images
- **Data source**: Array of image URLs from the kudo post attachments.
- **Implementation notes**:
  - Displays up to ~5 thumbnails in a horizontal row
  - Images have rounded corners
  - If more than 5 images, the last thumbnail may show a "+N" overlay
  - Clickable to open a lightbox/gallery viewer
  - Images are user-uploaded content

### C.4: Action Button Area (`I3127:21871;256:5194`)
- **Role**: Container/bar for action buttons at the bottom of the kudo card.
- **Components**: Contains C.4.1 (Hearts button) on the left and C.4.2 (Copy Link) on the right
- **Implementation notes**:
  - Full-width bar at card bottom
  - Beige/cream background matching the card
  - Flex layout: `justify-between` with hearts on left, copy link on right
  - Acts as a semantic container, not independently interactive

### C.4.2: Copy Link Button (`I3127:21871;256:5216`)
- **Role**: Button to copy the kudo post's shareable link to clipboard.
- **Components**: "Copy Link" text + link/chain icon
- **Implementation notes**:
  - Text: "Copy Link" (static label, should be localized to Vietnamese: "Sao chep lien ket" or kept as "Copy Link")
  - Link icon: small chain/link icon after text
  - On click: copies the kudo post URL to clipboard
  - Should show a brief toast/tooltip confirming copy success

### C.3.4: Time Label (`I3127:21871;256:5229`)
- **Role**: Displays the timestamp when the kudo was posted.
- **Data source**: Created_at timestamp from the kudo post.
- **Implementation notes**:
  - Format: "HH:MM - MM/DD/YYYY" (e.g. "10:00 - 10/30/2025")
  - Light gray/muted color to de-emphasize
  - Positioned below sender/receiver info and above the content body
  - Date format may need localization consideration (Vietnamese typically uses DD/MM/YYYY but design shows MM/DD/YYYY)

---

## Shared Implementation Notes

1. **Card container**: Each kudo post card has a cream/beige background with rounded corners. The card is vertically stacked with clear visual separation between sections.
2. **Typography**: Vietnamese text with diacritics is used throughout. Font should support full Vietnamese character set.
3. **Number formatting**: Vietnamese locale uses dot (.) as thousands separator (e.g. "1.000" = one thousand).
4. **Responsive considerations**: The card layout in the ALL KUDOS section appears to be single-column on desktop, taking full content width.
5. **Data dependencies**: Each card requires a kudo post object containing: sender profile, receiver profile, content text, hashtags array, attachments array, like count, created_at timestamp, and category.
