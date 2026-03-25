# Database Analysis — SAA 2025

**Figma File**: `9ypp4enmFmdK3YAFJLIu6C`
**Generated**: 2026-03-13
**Screens Analyzed**: 17

---

## Screen Analysis

### Screen: Login (662:14387)

**Entities Identified**: users
**Fields**:
- Google OAuth login → user profile sourced from Google (email, name, avatar)
- Language preference (VN/EN)

**Notes**: No registration form — authentication via Google OAuth only. User record created on first login.

---

### Screen: Homepage SAA (2167:9026)

**Entities Identified**: award_categories, event_config, kudos (promo section)
**Fields**:
- Countdown timer → `event_config.event_start_at` (ISO-8601 datetime)
- Event info → `event_config.event_date`, `event_config.event_time`, `event_config.event_venue`, `event_config.livestream_note`
- Award cards (6 categories) → `award_categories.name`, `award_categories.slug`, `award_categories.description`, `award_categories.image_url`
- Header → `users.avatar_url`, notification badge (unread count)

---

### Screen: Countdown - Prelaunch page (2268:35127)

**Entities Identified**: event_config
**Fields**:
- `event_config.event_start_at` — countdown target datetime
- `event_config.is_active` — whether prelaunch gating is enabled

**Notes**: Currently implemented via env var `SAA_EVENT_TARGET_DATETIME`. Can be migrated to DB if admin UI is needed.

---

### Screen: Hệ thống giải (313:8436) — Awards Information

**Entities Identified**: award_categories
**Fields**:
- `name` — "Top Talent", "Top Project", "Top Project Leader", "Best Manager", "Signature 2025 - Creator", "MVP"
- `slug` — URL-friendly identifier for deep linking (hash navigation)
- `description` — detailed multi-paragraph description
- `quantity` — number of awards (e.g., "10", "02", "03", "01")
- `quantity_unit` — "Đơn vị" (Individual) or "Tập thể" (Team)
- `prize_value` — prize amount in VND (e.g., "7.000.000 VNĐ", "15.000.000 VNĐ")
- `image_url` — award category thumbnail (336x336px)
- `sort_order` — display order in navigation menu

---

### Screen: Viết Kudo (520:11602) — Write Kudo Modal

**Entities Identified**: kudos, kudo_hashtags, kudo_images, hashtags, users (as receiver)
**Fields**:
- `kudos.sender_id` → FK to users (authenticated user)
- `kudos.receiver_id` → FK to users (selected via search dropdown, required)
- `kudos.content` → rich text (bold, italic, strikethrough, numbered list, links, quotes, @mentions)
- `kudos.is_anonymous` → boolean (default false); when true, sender name hidden
- `kudos.anonymous_name` → optional display name when anonymous
- Hashtags → 1-5 required, from predefined list (kudo_hashtags join table)
- Images → 0-5 optional attachments (kudo_images table, stores URLs)

**Validation**:
- Receiver: required, autocomplete search
- Content: required, rich text
- Hashtags: required, min 1, max 5
- Images: optional, max 5

---

### Screen: Sun* Kudos - Live board (2940:13431)

**Entities Identified**: kudos, kudo_hearts, users, departments, hashtags, secret_boxes, badges, user_badges
**Fields**:

**Highlight Kudos Section**:
- Top 5 kudos by heart count → query kudos ORDER BY heart_count DESC LIMIT 5
- Filter by hashtag and department

**All Kudos Feed**:
- Sender info: avatar, name, department, asterisk count (hoa thị)
- Receiver info: avatar, name, department, asterisk count
- Content: rich text, max 5 lines preview, "..." truncation
- Posted time: "HH:mm - MM/DD/YYYY" format
- Attached images: max 5, horizontal row
- Hashtags: displayed as chips, max 5
- Heart count + heart button (toggle red/gray)
- Copy link button

**Sidebar Statistics**:
- Số Kudos bạn nhận được (kudos received count)
- Số Kudos bạn đã gửi (kudos sent count)
- Số tim bạn nhận được (hearts received count)
- Số Secret Box bạn đã mở (opened secret boxes count)
- Số Secret Box chưa mở (unopened secret boxes count)
- "Mở quà" button → opens Secret Box modal

**10 Sunner nhận quà mới nhất**:
- Recent badge recipients with avatar, name, badge name

**Spotlight Board**:
- Word cloud/diagram of kudos receivers
- Total kudos count (e.g., "388 KUDOS")
- Search by sunner name

---

### Screen: Open Secret Box (1466:7676)

**Entities Identified**: secret_boxes, badges, user_badges
**Fields**:
- `badges.name` — 6 types: "Stay Gold", "Flow to Horizon", "Beyond the Boundary", "Root Further", "Touch of Light", "Revival"
- `badges.probability` — 30%, 25%, 10%, 5%, 20%, 10% respectively
- `badges.image_url` — badge artwork
- Each box opening yields exactly 1 random badge
- Remaining unopened boxes count displayed

---

### Screen: Thể lệ UPDATE (3204:6051) — Rules

**Entities Identified**: (static content, no new entities)
**Notes**: Rules/regulations page with badge descriptions and reward tiers. Content can be stored as CMS or static.

---

### Screen: Floating Action Buttons (313:9137, 313:9139)

**Entities Identified**: (no new entities — navigation only)
**Notes**: Quick actions: "Viết KUDOS" → opens Write Kudo modal, "Thể lệ" → opens Rules panel.

---

### Screen: Dropdown Components

**Dropdown-ngôn ngữ (721:4942)**: Language selector (VN/EN) → `users.language_preference`
**Dropdown-profile (721:5223)**: Profile menu → Profile, Sign out
**Dropdown-profile Admin (721:5277)**: Admin menu → Profile, Admin Dashboard, Sign out → `users.role`
**Dropdown Hashtag filter (721:5580)**: Hashtag filter → `hashtags` table
**Dropdown list hashtag (1002:13013)**: Hashtag selection for kudo form → `hashtags` table
**Dropdown Phòng ban (721:5684)**: Department filter → `departments` table
**Addlink Box (1002:12917)**: Link insertion in rich text editor (no DB entity)

---

## Entity Mapping

| Screen | Entities | Key Fields | Relationships |
|--------|----------|------------|---------------|
| Login | users | email, name, avatar_url, role | — |
| Homepage | award_categories, event_config | name, slug, description, event_start_at | — |
| Countdown | event_config | event_start_at, is_active | — |
| Awards Info | award_categories | name, slug, description, quantity, prize_value, image_url | — |
| Write Kudo | kudos, kudo_hashtags, kudo_images | sender_id, receiver_id, content, is_anonymous | kudos → users, kudos ↔ hashtags |
| Kudos Live | kudos, kudo_hearts, departments | heart_count, filters | kudos → users, hearts → users |
| Secret Box | secret_boxes, badges, user_badges | badge_id, probability, opened_at | user_badges → users, badges |
| Dropdowns | hashtags, departments | name, slug | kudos ↔ hashtags |

---

## Data Flow

```
Login (Google OAuth)
  └→ users table (create or update on login)
       ├→ Write Kudo → kudos table (sender)
       │    ├→ kudo_hashtags (1-5 tags)
       │    ├→ kudo_images (0-5 images)
       │    └→ users (receiver)
       ├→ Heart Kudo → kudo_hearts table
       ├→ Open Secret Box → user_badges table
       └→ Notifications → notifications table

Homepage
  ├→ event_config (countdown timer)
  └→ award_categories (awards grid)

Kudos Live Board
  ├→ kudos (feed + highlight carousel)
  ├→ kudo_hearts (heart counts)
  ├→ hashtags (filter)
  ├→ departments (filter)
  └→ user_badges (recent gift recipients)
```
