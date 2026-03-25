# Spec: Sun* Kudos - Live Board

**Frame:** Sun* Kudos - Live board (2940:13431)
**Status:** Reviewed
**Language:** Vietnamese / English (i18n)

---

## 1. Overview

Trang Live Board là trang chính của hệ thống Sun* Kudos, hiển thị toàn bộ hoạt động ghi nhận và cảm ơn giữa các Sunner. Gồm 5 sections chính: Hero Banner, Highlight Kudos (carousel + filters), Spotlight Board (network graph), All Kudos (feed), và Right Sidebar (stats + leaderboard).

### Business Rules (Confirmed)

| Rule | Detail |
|------|--------|
| **Highlight Kudos** | Dựa trên **heart count** — Kudos có nhiều hearts nhất được đưa vào Highlight carousel (sorted desc) |
| **Secret Box** | Thu thập đủ **6 icon các loại** (từ Secret Box rewards) → nhận Secret Box. KHÔNG dựa trên số hearts. |
| **Heart multiplier x2** | Kích hoạt trong **5 ngày cuối trước deadline** sự kiện SAA. Time-limited, tự động bật/tắt theo server time. |
| **Spotlight Activity Log** | **Real-time** via WebSocket — hiển thị events Kudos mới ngay khi xảy ra |
| **Spotlight Board library** | **react-force-graph** (tối ưu cho React ecosystem, built-in WebGL, performant với nhiều nodes) |
| **All Kudos feed** | **Infinite scroll** — tự động load thêm khi scroll xuống cuối |

---

## 2. Page Layout

```
┌──────────────────────────────────────────────────┐
│  [A] KV KUDOS BANNER + [A.1] CTA Input           │
├──────────────────────────────────────────────────┤
│  [B] HIGHLIGHT KUDOS                              │
│  ┌─ [B.1] Header: Title + Hashtag + Phòng ban ─┐ │
│  │  [B.2] Carousel (3 cards visible)             │ │
│  │  ← [B.2.1] [card][card][card] [B.2.2] →      │ │
│  │  [B.5] < 2/5 >                               │ │
│  └───────────────────────────────────────────────┘ │
├──────────────────────────────────────────────────┤
│  [B.6+B.7] SPOTLIGHT BOARD (network graph)        │
├──────────────────────────────────────────────────┤
│  [C] ALL KUDOS (65%)    │  [D] SIDEBAR (35%)      │
│  ┌─────────────────┐    │  ┌─────────────────┐    │
│  │ KudoCard #1      │    │  │ Stats Overview   │    │
│  │ KudoCard #2      │    │  │ ─────────────── │    │
│  │ KudoCard #3      │    │  │ Secret Box CTA  │    │
│  │ ...               │    │  ├─────────────────┤    │
│  │ (infinite scroll) │    │  │ Top 10 Sunner   │    │
│  └─────────────────┘    │  └─────────────────┘    │
└──────────────────────────────────────────────────┘
│  [Footer]                                          │
└──────────────────────────────────────────────────┘
```

---

## 3. User Stories

### US-1: Xem Highlight Kudos

**As a** Sunner đã đăng nhập,
**I want to** xem các Kudos nổi bật trên carousel,
**So that** tôi biết được những lời cảm ơn hay nhất gần đây.

**Acceptance Scenarios:**

**Scenario 1: Xem carousel**
- Given: Trang Live Board đã load
- When: Section Highlight Kudos hiển thị
- Then: Carousel hiển thị 3 cards (card giữa focus, 2 bên peek); pagination hiển thị "1/{totalPages}"

**Scenario 2: Navigate carousel**
- Given: Carousel đang hiển thị
- When: Click mũi tên phải (B.2.2) hoặc next page (B.5.3)
- Then: Carousel chuyển sang card/page tiếp theo; pagination cập nhật

**Scenario 3: Lọc theo Hashtag**
- Given: Carousel đang hiển thị
- When: Click button "Hashtag" (B.1.1) → chọn "#BE PROFESSIONAL"
- Then: Carousel reload chỉ hiển thị Kudos có hashtag đã chọn; pagination reset về page 1

**Scenario 4: Lọc theo Phòng ban**
- Given: Carousel đang hiển thị
- When: Click button "Phòng ban" (B.1.2) → chọn "CEVC2"
- Then: Gọi API GET /api/kudos/highlight?department_id=5; carousel reload với Kudos đã lọc

**Scenario 5: Xem chi tiết Kudos**
- Given: Card đang hiển thị trong carousel
- When: Click "Xem chi tiết" trên card
- Then: Navigate đến trang chi tiết Kudos

### US-2: Gửi Kudos mới

**As a** Sunner đã đăng nhập,
**I want to** click vào thanh "Hôm nay, bạn muốn gửi lời cảm ơn..."
**So that** tôi có thể gửi lời cảm ơn đến đồng đội.

**Acceptance Scenarios:**

**Scenario 1: Mở form**
- Given: Trang Live Board
- When: Click vào CTA input (A.1)
- Then: Navigate đến /kudos/write hoặc mở modal form gửi Kudos

### US-3: Xem Spotlight Board

**As a** Sunner đã đăng nhập,
**I want to** xem network graph mối quan hệ Kudos,
**So that** tôi thấy được sự kết nối giữa các Sunner.

**Acceptance Scenarios:**

**Scenario 1: Hiển thị graph**
- Given: Trang đã load
- Then: Network graph hiển thị với tổng số Kudos (e.g. "388 KUDOS"); nodes là tên Sunner; font size tỉ lệ với số Kudos

**Scenario 2: Tìm kiếm Sunner**
- Given: Spotlight Board đang hiển thị
- When: Gõ tên Sunner vào search input (B.7.3)
- Then: Node tương ứng được highlight/focus trong graph (debounce 300ms)

**Scenario 3: Pan/Zoom**
- Given: Spotlight Board đang hiển thị
- When: Click nút expand (B.7.2)
- Then: Graph mở fullscreen; click lại thu nhỏ về kích thước ban đầu

### US-4: Xem feed All Kudos

**As a** Sunner đã đăng nhập,
**I want to** scroll qua danh sách tất cả Kudos,
**So that** tôi đọc được các lời cảm ơn mới nhất.

**Acceptance Scenarios:**

**Scenario 1: Infinite scroll**
- Given: All Kudos section hiển thị
- When: Scroll xuống cuối danh sách
- Then: Load thêm Kudos cards (pagination server-side)

**Scenario 2: Like Kudos**
- Given: KudoCard đang hiển thị
- When: Click icon heart (C.4.1)
- Then: Heart count tăng 1; icon heart đổi sang trạng thái filled; POST /api/kudos/{id}/heart

**Scenario 3: Copy Link**
- Given: KudoCard đang hiển thị
- When: Click "Copy Link" (C.4.2)
- Then: URL Kudos được copy vào clipboard; hiển thị toast "Đã sao chép liên kết"

**Scenario 4: Empty state**
- Given: Không có Kudos nào
- Then: Hiển thị "Chưa có Kudos nào." (EN: "No Kudos yet.")

### US-5: Xem thống kê cá nhân

**As a** Sunner đã đăng nhập,
**I want to** xem thống kê Kudos cá nhân trên sidebar,
**So that** tôi biết số Kudos đã nhận/gửi và Secret Box.

**Acceptance Scenarios:**

**Scenario 1: Hiển thị stats**
- Given: Trang đã load
- Then: Sidebar hiển thị 5 stat rows: Kudos nhận, Kudos gửi, Tim nhận (+ x2 multiplier nếu active), Secret Box đã mở, Secret Box chưa mở

**Scenario 2: Mở Secret Box**
- Given: Có Secret Box chưa mở (secretBoxesUnopened > 0)
- When: Click "Mở Secret Box" (D.1.8)
- Then: POST /api/kudos/secret-box/open; hiển thị animation reveal + icon nhận được; cập nhật icon collection

**Scenario 3: Không có Secret Box**
- Given: secretBoxesUnopened === 0
- Then: Button "Mở Secret Box" bị disabled

**Scenario 4: Thu thập đủ 6 icon**
- Given: User đã mở nhiều Secret Box và thu thập đủ 6 loại icon khác nhau
- Then: Hiển thị thông báo chúc mừng; user nhận phần quà bí ẩn từ SAA 2025

### US-6: Xem Top 10 Sunner nhận quà

**As a** Sunner đã đăng nhập,
**I want to** xem leaderboard Sunner nhận quà,
**So that** tôi biết ai nhận được quà gần đây.

**Acceptance Scenarios:**

**Scenario 1: Hiển thị leaderboard**
- Given: Trang đã load
- Then: GET /api/kudos/top-sunners; hiển thị up to 10 rows (avatar + tên + mô tả quà)

---

## 4. Data Requirements

### 4.1 API Endpoints

| Method | Endpoint | Purpose | Params |
|--------|----------|---------|--------|
| GET | /api/kudos/highlight | Highlight Kudos (sorted by heart_count desc) | `?hashtag_id={id}&department_id={id}&page={n}` |
| GET | /api/kudos | All Kudos feed (infinite scroll) | `?page={n}&limit=10` |
| GET | /api/kudos/stats | Current user stats + multiplier info | (auth) |
| GET | /api/kudos/top-sunners | Top 10 gift recipients | |
| GET | /api/kudos/spotlight | Spotlight graph data (nodes + edges) | |
| WS | /api/kudos/spotlight/live | WebSocket: real-time activity log | |
| POST | /api/kudos/{id}/heart | Like a Kudos (x2 in last 5 days) | |
| POST | /api/kudos/secret-box/open | Open a Secret Box | |
| GET | /api/departments | Department list for filter | |

### 4.2 Data Models

**Kudo (display)**
```
{
  id: number
  sender: { name, avatar_url, department_name, hero_level }
  receiver: { name, avatar_url, department_name, hero_level }
  posted_at: string (ISO datetime)
  award_title: string (e.g. "IDOL GIỚI TRẺ")
  message: string (HTML)
  images: string[] (URLs)
  hashtags: HashtagItem[]
  heart_count: number
  is_hearted_by_me: boolean
  post_url: string
}
```

**UserStats**
```
{
  kudos_received: number
  kudos_sent: number
  hearts_received: number
  hearts_multiplier: number | null    // 2 during last 5 days before deadline, null otherwise
  is_multiplier_active: boolean       // Server calculates based on event deadline
  secret_boxes_opened: number
  secret_boxes_unopened: number
  collected_icons: string[]           // Icons collected so far (up to 6 unique types)
  total_icon_types: 6                 // When collected_icons.length === 6 → mystery prize
}
```

**SpotlightData** (initial load via GET /api/kudos/spotlight)
```
{
  total_kudos: number
  nodes: Array<{ id, name, kudos_count }>
  edges: Array<{ from_id, to_id }>
}
```

**SpotlightActivityEvent** (real-time via WebSocket /api/kudos/spotlight/live)
```
{
  timestamp: string (ISO)
  message: string (e.g. "Nguyen Ba Chuc đã nhận được một Kudos mới")
  sender_id: number
  receiver_id: number
}
```

### 4.3 Shared Data Sources

- **Hashtag list**: `HASHTAG_LIST` từ `src/features/kudos/constants.ts` (8 items hardcode)
- **Department list**: Dynamic từ DB (bảng `departments`, 50 records)
- **Hero badges**: "New Hero", "Rising Hero", "Super Hero", "Legend Hero" — cần constants

---

## 5. State Management

| State | Scope | Description |
|-------|-------|-------------|
| `highlightKudos[]` | Section B | Danh sách Kudos cho carousel (filtered) |
| `highlightPage` | Section B | Current page trong carousel |
| `highlightFilters` | Section B | `{ hashtag_id: number|null, department_id: number|null }` |
| `allKudos[]` | Section C | Feed Kudos (infinite scroll) |
| `allKudosPage` | Section C | Current page for pagination |
| `userStats` | Section D | Stats overview data |
| `topSunners[]` | Section D | Top 10 leaderboard |
| `spotlightData` | Section B.7 | Network graph data |
| `isHashtagDropdownOpen` | Local | Dropdown state |
| `isDepartmentDropdownOpen` | Local | Dropdown state |
| `selectedHashtag` | Filter | Currently selected hashtag |
| `selectedDepartment` | Filter | Currently selected department |

### Loading States
- Skeleton loaders cho mỗi section khi đang fetch data
- Button "Mở Secret Box" hiển thị spinner khi đang xử lý
- Heart button disabled temporarily sau khi click (prevent double-click)

### Error States
- API fail: Hiển thị inline error message + retry button
- Network offline: Toast notification

---

## 6. i18n Keys

| Key | Vietnamese | English |
|-----|-----------|---------|
| `kudosLive.banner.subtitle` | Hệ thống ghi nhận và cảm ơn | Recognition and appreciation system |
| `kudosLive.banner.cta` | Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai? | Who do you want to send appreciation to today? |
| `kudosLive.sectionCaption` | Sun* Annual Awards 2025 | Sun* Annual Awards 2025 |
| `kudosLive.highlight.title` | HIGHLIGHT KUDOS | HIGHLIGHT KUDOS |
| `kudosLive.spotlight.title` | SPOTLIGHT BOARD | SPOTLIGHT BOARD |
| `kudosLive.allKudos.title` | ALL KUDOS | ALL KUDOS |
| `kudosLive.stats.kudosReceived` | Số Kudos bạn nhận được: | Kudos you received: |
| `kudosLive.stats.kudosSent` | Số Kudos bạn đã gửi: | Kudos you sent: |
| `kudosLive.stats.heartsReceived` | Số tim bạn nhận được: | Hearts you received: |
| `kudosLive.stats.secretBoxOpened` | Số Secret Box bạn đã mở: | Secret Boxes you opened: |
| `kudosLive.stats.secretBoxUnopened` | Số Secret Box chưa mở: | Unopened Secret Boxes: |
| `kudosLive.stats.openSecretBox` | Mở Secret Box | Open Secret Box |
| `kudosLive.topSunner.title` | 10 SUNNER NHẬN QUÀ MỚI NHẤT | 10 MOST RECENT GIFT RECIPIENTS |
| `kudosLive.card.copyLink` | Copy Link | Copy Link |
| `kudosLive.card.viewDetail` | Xem chi tiết | View details |
| `kudosLive.card.copiedToast` | Đã sao chép liên kết | Link copied to clipboard |
| `kudosLive.spotlight.search` | Tìm kiếm profile Sunner | Search Sunner profile |
| `kudosLive.spotlight.expand` | Phóng to | Expand |
| `kudosLive.spotlight.collapse` | Thu nhỏ | Collapse |
| `kudosLive.emptyState` | Chưa có Kudos nào. | No Kudos yet. |
| `kudosLive.filterEmptyHashtag` | Không có Kudos nào với hashtag này. | No Kudos found for this hashtag. |
| `kudosLive.filterEmptyDept` | Không có Kudos nào trong phòng ban này. | No Kudos found for this department. |
| `kudosLive.card.awardTitle` | IDOL GIỚI TRẺ | YOUNG IDOL |
| `kudosLive.spotlight.activityPrefix` | đã nhận được một Kudos mới | has received a new Kudos |
| `kudosLive.secretBox.congrats` | Chúc mừng! Bạn đã thu thập đủ 6 icon! | Congratulations! You've collected all 6 icons! |
| `kudosLive.secretBox.reward` | Nhận phần quà bí ẩn từ SAA 2025 | Receive mystery gift from SAA 2025 |
| `kudosLive.highlight.filterLabel` | Hashtag | Hashtag |
| `kudosLive.highlight.deptFilterLabel` | Phòng ban | Department |

---

## 7. Navigation & Entry Points

| From | To | Trigger |
|------|-----|---------|
| Homepage | Live Board | Click "Sun* Kudos" in nav |
| Live Board | Write Kudos | Click CTA input (A.1) |
| Live Board | Kudo Detail | Click "Xem chi tiết" on card |
| Any page | Live Board | URL /kudos |

---

## 8. Accessibility

- Carousel: `role="region"` + `aria-roledescription="carousel"` + `aria-label="Highlight Kudos"`
- Carousel cards: `role="group"` + `aria-roledescription="slide"`
- Arrow buttons: `aria-label="Previous slide"` / `"Next slide"`
- Pagination: `aria-label="Page {current} of {total}"`
- Dropdowns: `role="listbox"` + `aria-expanded` (per existing dropdown specs)
- Stats: Use `<dl>` for stat rows (term + definition)
- Heart button: `aria-label="Like"` + `aria-pressed`
- Spotlight Board: `aria-label="Spotlight Board — {count} Kudos"` + keyboard support for search
- Skip link to main content

---

## 9. Edge Cases

| Case | Behavior |
|------|----------|
| 0 highlight Kudos | Hide carousel; show message |
| 0 Kudos in feed | Show empty state illustration |
| Filter returns 0 results | Show filter-specific empty state |
| User not logged in | Redirect to /login |
| Very long Kudo message | Line-clamp with ellipsis (3 lines) |
| No images on Kudo | Hide image grid section |
| Heart count > 999 | Format as "1.000" (Vietnamese locale dot separator) |
| x2 multiplier active | Show fire icon + "x2" badge next to hearts stat; hearts earned = hearts × 2 |
| x2 multiplier inactive | Hide fire icon; normal heart earning |
| Secret Box unavailable | Button disabled; count shows "0" |
| 6/6 icons collected | Show congratulations + mystery prize notification |
| Spotlight with 0 Kudos | Show empty graph with message |
| Network error | Toast + retry; cached data if available |
| Rapid heart clicks | Debounce; optimistic UI update |
| WebSocket disconnect | Auto-reconnect with exponential backoff; activity log shows "Đang kết nối lại..." |
| Already hearted Kudo | Heart button shows filled state; click again to un-heart (toggle) |
| Edit own Kudo | Pencil icon visible next to award title only for author/admin; click opens edit form |

---

## 10. Reusable Components

| Component | Used In | Props |
|-----------|---------|-------|
| `SectionHeader` | B.1, B.6, C.1 | `caption`, `title` |
| `KudoCard` | B.3, C.3/C.5/C.6/C.7 | `kudo: Kudo` |
| `StatRow` | D.1.2-D.1.7 | `label`, `value`, `icon?`, `multiplier?` |
| `SunnerGiftRow` | D.3.2-D.3.6 | `avatar`, `name`, `description` |
| `HashtagFilter` | B.1.1 | `selected`, `onSelect` |
| `DepartmentFilter` | B.1.2 | `selected`, `onSelect`, `departments[]` |

---

## 11. File Structure (Proposed)

```
src/app/kudos/page.tsx                         ← Server Component (data fetching)
src/features/kudos/components/
  KudosLiveBoard.tsx                            ← Main client shell
  HighlightSection.tsx                          ← Carousel + filters
  HighlightCarousel.tsx                         ← Carousel logic
  SpotlightBoard.tsx                            ← Network graph (react-force-graph-2d)
  AllKudosSection.tsx                           ← Feed + infinite scroll
  KudoCard.tsx                                  ← Shared card component
  KudosSidebar.tsx                              ← Stats + leaderboard
  StatsOverview.tsx                             ← Stats card
  StatRow.tsx                                   ← Single stat row
  TopSunnerList.tsx                             ← Leaderboard
  SunnerGiftRow.tsx                             ← Single leaderboard row
  SectionHeader.tsx                             ← Shared section header
  HashtagFilter.tsx                             ← (already spec'd)
  DepartmentFilter.tsx                          ← (new, uses DB data)
```
