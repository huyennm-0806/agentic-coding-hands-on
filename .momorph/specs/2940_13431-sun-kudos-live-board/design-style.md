# Design Style: Sun* Kudos - Live Board

**Frame:** Sun* Kudos - Live board (2940:13431)

---

## 1. Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| Page Background | `#00101A` | Main page background |
| Card Background (Highlight) | `#FFF8E7` | Highlight kudo cards (warm cream) |
| Card Background (Feed) | `#0B0F12` | All Kudos feed cards |
| Message Highlight BG | `rgba(255, 234, 158, 0.15)` | Yellow box behind kudo message text |
| Gold Accent | `#FFEA9E` | Section titles, captions, stat labels, CTA button bg |
| Text Primary | `#FFFFFF` | Body text on dark backgrounds |
| Text Secondary | `rgba(255,255,255,0.6)` | Muted text, timestamps, descriptions |
| Text Dark | `#00101A` | Text on gold/light backgrounds |
| Heart Red | `#D4271D` | Heart icon (filled) |
| Hashtag Red | `#D4271D` | Hashtag chip text |
| Dropdown Border | `#998C5F` | Gold border for filter dropdowns |
| Dropdown BG | `#00070C` | Dropdown panel background |
| Selected Item BG | `rgba(255, 234, 158, 0.1)` | Dropdown selected item |
| Divider | `#2E3940` | Section dividers, card borders |
| Sidebar Border | `#998C5F` | Stats card border |
| Badge New Hero | `#4CAF50` | Green badge |
| Badge Rising Hero | `#FF9800` | Orange/warm gold badge |
| Badge Super Hero | `#E91E63` | Red/pink badge |
| Badge Legend Hero | `#9C27B0` | Purple/gold badge |
| Glow Shadow | `0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287` | Text-shadow for selected dropdown items |

---

## 2. Typography

| Element | Font | Weight | Size | Line-Height | Letter-Spacing | Color | Style |
|---------|------|--------|------|-------------|----------------|-------|-------|
| Banner Title "KUDOS" | Montserrat | 800 | 64px | 72px | -0.5px | #FFEA9E | uppercase |
| Banner Subtitle | Montserrat | 400 | 16px | 24px | 0.5px | #FFFFFF | |
| Section Caption | Montserrat | 700 | 14px | 20px | 0.1px | #FFEA9E | |
| Section Title | Montserrat | 700 | 45px | 52px | -0.25px | #FFEA9E | italic, uppercase |
| Card Sender/Receiver Name | Montserrat | 700 | 14px | 20px | 0.1px | #FFFFFF | |
| Card Department Code | Montserrat | 400 | 12px | 16px | 0.4px | rgba(255,255,255,0.6) | |
| Hero Badge Text | Montserrat | 700 | 10px | 14px | 0.1px | #FFFFFF | |
| Card Timestamp | Montserrat | 400 | 12px | 16px | 0.4px | rgba(255,255,255,0.6) | |
| Card Award Title | Montserrat | 700 | 16px | 24px | 0.15px | #FFFFFF | uppercase, center |
| Card Message Body | Montserrat | 400 | 14px | 22px | 0.25px | #FFFFFF | |
| Hashtag Chip | Montserrat | 700 | 12px | 16px | 0.5px | #D4271D | |
| Heart Count | Montserrat | 700 | 14px | 20px | 0.1px | #FFFFFF | |
| Stat Label | Montserrat | 400 | 14px | 20px | 0.1px | #FFFFFF | |
| Stat Value | Montserrat | 700 | 24px | 32px | 0 | #FFFFFF | |
| CTA Button | Montserrat | 700 | 16px | 24px | 0.15px | #00101A | |
| Leaderboard Title | Montserrat | 700 | 18px | 24px | 0.15px | #FFEA9E | uppercase, center |
| Leaderboard Name | Montserrat | 700 | 14px | 20px | 0.1px | #FFEA9E | |
| Leaderboard Desc | Montserrat | 400 | 12px | 16px | 0.4px | rgba(255,255,255,0.6) | |
| Pagination Current | Montserrat | 700 | 24px | 32px | 0 | #FFEA9E | |
| Pagination Total | Montserrat | 400 | 16px | 24px | 0 | #FFFFFF | |
| Spotlight Count | Montserrat | 800 | 48px | 56px | -0.5px | #FFFFFF | uppercase |
| Filter Button Text | Montserrat | 700 | 16px | 24px | 0.15px | #FFFFFF | |

---

## 3. Spacing

| Element | Property | Value |
|---------|----------|-------|
| Page | padding-x | 52px (desktop), 24px (mobile) |
| Section gap | margin-bottom | 80px |
| Section Header | caption-to-divider | 8px |
| Section Header | divider-to-title | 16px |
| Carousel | card gap | 24px |
| Carousel | arrow-to-edge | 0px (overlapping) |
| Pagination | button gap | 16px |
| Feed card | gap between cards | 24px |
| Card | padding | 24px |
| Card | border-radius | 16px |
| Stat row | height | 32px |
| Stat row | gap between rows | 12px |
| Stats card | padding | 20px |
| Stats card | border-radius | 12px |
| Leaderboard row | gap | 12px |
| Avatar | size (card) | 48px |
| Avatar | size (leaderboard) | 40px |
| Filter button | padding | 12px 16px |
| Filter button | gap between buttons | 8px |
| Dropdown | padding | 6px |
| Dropdown | border-radius | 8px |
| Dropdown item | height | 56px |
| Dropdown item | padding | 16px |
| CTA Button | padding | 12px 24px |
| CTA Button | border-radius | 8px |

---

## 4. Component States

### Filter Dropdown Trigger (B.1.1, B.1.2)
| State | Appearance |
|-------|-----------|
| Default | Border `#2E3940`, text white, chevron down |
| Active filter | Border `#998C5F` (gold), text shows selected value |
| Hover | Background `rgba(255,255,255,0.1)` |
| Open | Chevron rotated 180°, dropdown panel visible |

### Carousel Arrow (B.2.1, B.2.2)
| State | Appearance |
|-------|-----------|
| Default | White chevron icon, semi-transparent bg |
| Hover | Background `rgba(255,255,255,0.15)` |
| Disabled (first/last) | Opacity 0.3, cursor default |

### Heart Button (C.4.1)
| State | Appearance |
|-------|-----------|
| Default | Heart outline icon + count |
| Hearted | Heart filled red `#D4271D` + count (incremented) |
| Hover | Scale 1.1 |
| Loading | Disabled temporarily |

### Open Secret Box Button (D.1.8)
| State | Appearance |
|-------|-----------|
| Default | Gold bg `#FFEA9E`, dark text, gift icon |
| Hover | Lighter gold `#FFF8E1` |
| Active | `#E8C96A` |
| Disabled | Opacity 0.5, cursor not-allowed (when 0 boxes) |
| Loading | Spinner replacing gift icon |

### Copy Link Button (C.4.2)
| State | Appearance |
|-------|-----------|
| Default | Link icon + "Copy Link" text, white |
| Hover | Opacity 0.8 |
| Clicked | Toast "Đã sao chép liên kết" appears for 2s |
| Focus-visible | Outline ring `#FFEA9E` offset 2px |

### KudoCard
| State | Appearance |
|-------|-----------|
| Default | Dark card, full content visible |
| Message truncated | 3-line clamp with ellipsis |
| No images | Image grid section hidden |
| Edit visible | Pencil icon next to award title (author/admin only) |
| Already hearted | Heart icon filled red; count reflects user's like |

---

## 5. Responsive Behavior

| Breakpoint | Layout Changes |
|-----------|---------------|
| Desktop (≥1280px) | Full layout: carousel 3 cards, 2-column (65/35) feed+sidebar |
| Tablet (768-1279px) | Carousel 1-2 cards; sidebar stacks below feed |
| Mobile (<768px) | Carousel 1 card; single column; sidebar stacks below; stats card full-width |

---

## 6. Implementation Mapping

| Figma Node | React Component | Key Props |
|------------|----------------|-----------|
| A (2940:13437) | `KVBanner` | (static) |
| A.1 (2940:13449) | `KudosCTAInput` | `onClick` |
| B (2940:13451) | `HighlightSection` | `kudos[], filters` |
| B.1.1 (2940:13459) | `HashtagFilter` | `selected, onSelect` |
| B.1.2 (2940:13460) | `DepartmentFilter` | `selected, onSelect, departments[]` |
| B.2 (2940:13461) | `HighlightCarousel` | `kudos[], currentIndex` |
| B.3 (2940:13465) | `KudoCard` (highlight variant) | `kudo, variant="highlight"` |
| B.5 (2940:13471) | `CarouselPagination` | `current, total, onPrev, onNext` |
| B.7 (2940:14174) | `SpotlightBoard` | `data: SpotlightData` |
| C (2940:13475) | `AllKudosSection` | `kudos[], onLoadMore` |
| C.3 (3127:21871) | `KudoCard` (feed variant) | `kudo, variant="feed"` |
| D (2940:13488) | `KudosSidebar` | `stats, topSunners[]` |
| D.1 (2940:13489) | `StatsOverview` | `stats: UserStats` |
| D.1.8 (2940:13497) | `OpenSecretBoxButton` | `count, onOpen` |
| D.3 (2940:13510) | `TopSunnerList` | `sunners[]` |

---

## 7. Number Formatting

Vietnamese locale uses **dot as thousands separator**:
- 1000 → "1.000"
- 25000 → "25.000"

Use `Intl.NumberFormat('vi-VN')` or manual formatting.

---

## 8. Technical Dependencies

| Dependency | Purpose | Why chosen |
|-----------|---------|------------|
| **react-force-graph-2d** | Spotlight Board network graph | Best React integration; WebGL performance; built-in zoom/pan; force-directed layout; lightweight vs D3 raw |
| **WebSocket** (native or socket.io) | Spotlight activity log real-time | Real-time requirement for live activity feed |
| **IntersectionObserver** | Infinite scroll for All Kudos feed | Native API; performant; no library needed |
