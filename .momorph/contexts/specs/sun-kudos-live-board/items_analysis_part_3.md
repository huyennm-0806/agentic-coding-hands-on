# Items Analysis - Part 3 (Batch #3)

Screen: sun-kudos-live-board
Target Language: Vietnamese

---

## D.3.4 / D.3.5 / D.3.6 (2940:13518, 2940:13519, 2940:13520) - Gift Recipient Rows

### Purpose
These are repeating list items in the "10 SUNNER NHAN QUA MOI NHAT" (10 latest Sunners who received gifts) sidebar section. Each row displays a single Sunner who received a physical gift/prize.

### UI Structure
- **Layout**: Horizontal row - avatar | text block
- **Avatar**: Circular profile photo (~40px), left-aligned
- **Name**: Bold white text, e.g. "Huynh Duong Xuan"
- **Gift description**: Smaller regular white text below name, e.g. "Nhan duoc 1 ao phong SAA"
- **Background**: Dark/transparent, matching the sidebar theme
- **Spacing**: Rows are stacked vertically with consistent gap

### Data Binding
- `avatar_url` - Sunner profile photo URL
- `full_name` - Sunner's full name (Vietnamese)
- `gift_description` - Text describing the gift received (Vietnamese)

### Implementation Notes
- These are items 3, 4, 5 in a list of up to 10. All rows share the same component/template.
- Should be rendered as a repeating list from an API response.
- The gift text "Nhan duoc 1 ao phong SAA" is already in Vietnamese. All text in this section is dynamic/data-driven.

---

## B.7 (2940:14174) - Spotlight Board Container

### Purpose
The Spotlight Board is an interactive network graph visualization showing all kudos connections between Sunners. It is a major interactive section of the live board page.

### UI Structure
- **Container**: Full-width dark-themed section with decorative wave/gradient at the bottom
- **Title**: "388 KUDOS" - large bold white text, top-center
- **Network Graph**: Scattered Sunner names of varying font sizes across the visualization area. Larger names indicate more kudos connections. Lines/edges connect related Sunners.
- **Search Input** (top-left): Magnifying glass icon + "Tim kiem" placeholder text
- **Pan/Zoom Controls** (top-right): Expand/collapse arrow buttons
- **Activity Log** (bottom-left): Scrolling real-time feed showing events like "08:30PM Nguyen Ba Chuc da nhan duoc mot Kudos moi"

### Data Binding
- `total_kudos_count` - The number displayed (e.g. "388")
- `sunner_nodes[]` - Array of Sunner objects with name + kudos count (determines font size)
- `kudos_edges[]` - Array of connections between Sunners (determines graph lines)
- `activity_log[]` - Array of recent kudos events with timestamp and description

### Vietnamese Text
- "KUDOS" - Keep as-is (brand term)
- "Tim kiem" - "Tim kiem" (Search) - already Vietnamese
- Activity log: "da nhan duoc mot Kudos moi" = "has received a new Kudos" - already Vietnamese

### Implementation Notes
- This is a complex interactive component. Consider using a graph visualization library (e.g., D3.js force-directed graph, vis.js, or react-force-graph).
- The name font size should scale based on the number of kudos connections (more connections = larger text).
- The activity log at bottom-left scrolls automatically showing real-time events.
- The expand/collapse buttons toggle the graph to fullscreen view.
- The search input filters/highlights specific Sunners in the graph.
- Background has a subtle gradient with decorative wave patterns at the bottom.

---

## C.1 (2940:14221) - All Kudos Section Header

### Purpose
Section header introducing the "All Kudos" feed area where all kudo posts are listed.

### UI Structure
- **Line 1**: "Sun* Annual Awards 2025" - small italic gold/cream text
- **Divider**: Horizontal line (gradient or solid, light color)
- **Line 2**: "ALL KUDOS" - large bold gold/yellow uppercase text
- **Background**: Dark (matches page theme)

### Vietnamese Text
- "Sun* Annual Awards 2025" - Keep as-is (brand/event name, not translated)
- "ALL KUDOS" - Keep as-is (brand term). Alternatively could be "TAT CA KUDOS" but design shows English.

### Implementation Notes
- This is a static section header, no dynamic data.
- Reuses the same "Sun* Annual Awards 2025" label pattern seen in other section headers (e.g., Highlight Kudos, Spotlight Board).
- Should be a reusable `SectionHeader` component with `subtitle` and `title` props.

---

## B.7.3 (2940:14833) - Search Input in Spotlight Board

### Purpose
Allows users to search for a specific Sunner within the Spotlight Board network graph.

### UI Structure
- **Icon**: Magnifying glass (search icon), left side
- **Input**: Text input with placeholder "Tim kiem"
- **Background**: Dark semi-transparent with rounded corners
- **Position**: Top-left corner of the Spotlight Board

### Vietnamese Text
- "Tim kiem" = "Tim kiem" (Search) - already Vietnamese

### Implementation Notes
- On input, should filter/highlight matching Sunner nodes in the network graph.
- Debounce the search input for performance.
- Clear button may be needed when text is entered.

---

## B.7.2 (3007:17479) - Pan/Zoom Toggle Button

### Purpose
Allows users to expand the Spotlight Board graph to fullscreen or toggle zoom controls.

### UI Structure
- **Button**: Small dark square/rounded button
- **Icon**: Two diagonal arrows - expand (outward) and collapse (inward) stacked vertically
- **Position**: Top-right corner of the Spotlight Board

### Vietnamese Text
- None (icon-only button)

### Implementation Notes
- Toggle button: first click expands graph to fullscreen, second click restores to normal size.
- Alternatively, could be two separate buttons for zoom-in and zoom-out.
- Should include appropriate `aria-label` for accessibility: "Phong to" (Expand) / "Thu nho" (Collapse).

---

## B.7.1 (3007:17482) - Kudos Count Label

### Purpose
Displays the total count of all kudos on the Spotlight Board.

### UI Structure
- **Text**: "{number} KUDOS" (e.g. "388 KUDOS")
- **Font**: Very large, bold, white, uppercase
- **Position**: Top-center of the Spotlight Board

### Data Binding
- `total_kudos_count` - Dynamic number (e.g. 388)

### Vietnamese Text
- "KUDOS" - Keep as-is (brand term)

### Implementation Notes
- The number should update in real-time or on page refresh.
- Format: `{count} KUDOS` with no thousands separator for the sample value shown.

---

## C.3 / C.5 / C.6 / C.7 (3127:21871, 3127:22053, 3127:22375, 3127:22439) - KUDO Post Cards

### Purpose
These are repeating kudo post cards in the "ALL KUDOS" feed. Each card represents one kudos post from a sender to a receiver.

### UI Structure
- **Card container**: Rounded corners, cream/light yellow background (#FFF8E7 or similar)
- **Header Section**:
  - Left: Sender avatar (circular) + name + department code + hero badge
  - Center: Directional arrow/play icon (triangle pointing right)
  - Right: Receiver avatar (circular) + name + department code + hero badge
  - Hero badges: Color-coded tags - "New Hero" (green), "Rising Hero" (green), "Super Hero" (green), "Legend Hero" (purple)
- **Metadata Row**: Timestamp (e.g. "10:00 - 10/30/2025")
- **Award Category**: Centered text (e.g. "IDOL GIOI TRE") with edit (pencil) icon to the right
- **Message Body**: Yellow highlighted box containing the kudos message text
- **Media**: Row of up to 5 photo thumbnails
- **Hashtags**: Red/orange colored hashtag text (e.g. "#Dedicated #Inspring")
- **Footer**: Divider line, then left side "1.000" with red heart icon, right side "Copy Link" with link icon

### Data Binding
- `sender.avatar_url` - Sender profile photo
- `sender.full_name` - e.g. "Huynh Duong Xuan Nhat"
- `sender.department` - e.g. "CEVC10"
- `sender.hero_level` - "New Hero" | "Rising Hero" | "Super Hero" | "Legend Hero"
- `receiver.avatar_url` - Receiver profile photo
- `receiver.full_name` - e.g. "Huynh Duong Xuan"
- `receiver.department` - e.g. "CEVC10"
- `receiver.hero_level` - Hero badge level
- `posted_at` - Timestamp
- `award_category` - e.g. "IDOL GIOI TRE"
- `message` - Kudos message text (Vietnamese)
- `media[]` - Array of photo URLs
- `hashtags[]` - Array of hashtag strings
- `heart_count` - Number formatted with dot separator (e.g. "1.000")
- `post_url` - URL for "Copy Link" functionality

### Vietnamese Text
- Hero badge labels: Keep as-is (English brand terms used in the design)
- "IDOL GIOI TRE" - Already Vietnamese (award category name meaning "Young Idol")
- Message body: Dynamic, already Vietnamese
- "Copy Link" - Keep as-is (English in design). Could be "Sao chep lien ket" if fully localized.
- Hashtags: Keep as-is (English hashtag convention)

### Differences Between Cards
- **C.3**: Sender badge = "New Hero"
- **C.5**: Sender badge = "Rising Hero"
- **C.6**: Sender badge = "Super Hero"
- **C.7**: Sender badge = "Super Hero"
- All other content is identical (sample/placeholder data). The variation demonstrates different hero badge levels.

### Implementation Notes
- Should be a single reusable `KudoPostCard` component rendered in a list.
- The heart count uses Vietnamese/European number formatting (dot as thousands separator): "1.000" = 1,000.
- The edit (pencil) icon next to the award category may only be visible to the post author or admins.
- "Copy Link" should copy the post's shareable URL to clipboard.
- Photo thumbnails should be clickable to open a gallery/lightbox.
- The directional arrow between sender and receiver visually communicates "from -> to" relationship.
- Card should support a video indicator (play button triangle) if the post contains video content.
- Infinite scroll or pagination should be used for the ALL KUDOS feed.

---

## D.1.4 (3241:14882) - Hearts Count (So tim)

### Purpose
Displays the total number of hearts/likes the current user has received, with an active multiplier bonus.

### UI Structure
- **Label**: "So tim ban nhan duoc:" in italic bold white text
- **Multiplier icon**: Fire/flame emoji icon with "x2" badge overlay (orange/yellow)
- **Count**: "25" in large bold white text, right-aligned
- **Background**: Dark, matching sidebar/stats area

### Data Binding
- `hearts_received_count` - The number (e.g. 25)
- `hearts_multiplier` - The active multiplier (e.g. 2, displayed as "x2")
- `has_active_multiplier` - Boolean to show/hide the fire icon

### Vietnamese Text
- "So tim ban nhan duoc:" = "So tim ban nhan duoc:" (Number of hearts you received:) - already Vietnamese

### Implementation Notes
- This is part of a stats panel in the sidebar (alongside "So Kudos ban nhan duoc", "So Kudos ban da gui", etc.)
- The fire icon with "x2" indicates an active multiplier bonus - hearts earned are doubled.
- The multiplier may be event-driven or time-limited.
- The count should update dynamically when new hearts are received.
