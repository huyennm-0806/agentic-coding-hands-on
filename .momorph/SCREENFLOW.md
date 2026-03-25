# Screen Flow Overview

## Project Info
- **Project Name**: Sun* Awards Application (SAA)
- **Figma File Key**: 9ypp4enmFmdK3YAFJLIu6C
- **Figma URL**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C
- **Created**: 2026-03-13
- **Last Updated**: 2026-03-13

---

## Discovery Progress

| Metric | Count |
|--------|-------|
| Total Screens | 17 |
| Discovered | 17 |
| Remaining | 0 |
| Completion | 100% |

---

## Screens

| # | Screen Name | Frame ID | Status | Spec File | Navigations To |
|---|-------------|----------|--------|-----------|----------------|
| 1 | Countdown - Prelaunch page | `2268:35127` | spec | [spec.md](specs/2268:35127-Countdown%20-%20Prelaunch%20page/spec.md) | Homepage SAA (on countdown expiry) |
| 2 | Login | `662:14387` | spec | - | Homepage SAA, Countdown - Prelaunch page |
| 3 | Homepage SAA | `2167:9026` | spec | [spec.md](specs/2167:9026-Homepage%20SAA/spec.md) | Viết Kudo, Hệ thống giải, Sun* Kudos - Live board, Dropdown-profile |
| 4 | Hệ thống giải | `313:8436` | spec | [spec.md](specs/313:8436-Hệ%20thống%20giải/spec.md) | Homepage SAA |
| 5 | Viết Kudo | `520:11602` | spec | - | Homepage SAA |
| 6 | Sun* Kudos - Live board | `2940:13431` | spec | - | Homepage SAA |
| 7 | Thể lệ UPDATE | `3204:6051` | spec | - | Homepage SAA |
| 8 | Open secret box - chưa mở | `1466:7676` | spec | [spec.md](specs/1466_7676-open-secret-box-chua-mo/spec.md) | Open secret box - đã mở (on open success), close = return |
| 9 | Addlink Box | `1002:12917` | spec | - | Homepage SAA |
| 10 | Dropdown-ngôn ngữ | `721:4942` | spec (component) | - | - |
| 11 | Dropdown-profile | `721:5223` | spec (component) | - | Login |
| 12 | Dropdown-profile Admin | `721:5277` | spec (component) | - | Login |
| 13 | Dropdown Hashtag filter | `721:5580` | spec (component) | - | - |
| 14 | Dropdown Phòng ban | `721:5684` | spec (component) | - | - |
| 15 | Dropdown list hashtag | `1002:13013` | spec (component) | - | - |
| 16 | Floating Action Button - phim nổi chức năng | `313:9137` | spec (component) | - | Viết Kudo, Addlink Box |
| 17 | Floating Action Button - phim nổi chức năng 2 | `313:9139` | spec (component) | - | Viết Kudo, Addlink Box |

---

## Navigation Graph

```mermaid
flowchart TD
    subgraph Prelaunch["Pre-Event"]
        Countdown["Countdown - Prelaunch page"]
    end

    subgraph Auth["Authentication"]
        Login["Login"]
    end

    subgraph Main["Main Application"]
        Homepage["Homepage SAA"]
        Awards["Hệ thống giải"]
        WriteKudo["Viết Kudo"]
        LiveBoard["Sun* Kudos - Live board"]
        Rules["Thể lệ UPDATE"]
        SecretBox["Open secret box"]
        AddLink["Addlink Box"]
    end

    subgraph Components["Shared Components"]
        FAB["Floating Action Button"]
        DropProfile["Dropdown-profile"]
        DropLang["Dropdown-ngôn ngữ"]
        DropHashtag["Dropdown Hashtag filter"]
        DropDept["Dropdown Phòng ban"]
    end

    Countdown -->|Event starts| Homepage
    Login --> Homepage
    Login --> Countdown
    Homepage --> Awards
    Homepage --> WriteKudo
    Homepage --> LiveBoard
    Homepage --> Rules
    Homepage --> SecretBox
    FAB --> WriteKudo
    FAB --> AddLink
    DropProfile -->|Logout| Login
    Awards --> Homepage
```

---

## Screen Groups

### Group: Pre-Event
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Countdown - Prelaunch page | Display countdown timer before event starts | Any URL before event start time |

### Group: Authentication
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Login | User authentication via Google OAuth | App launch, Logout action |

### Group: Main Application
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Homepage SAA | Main hub - kudo feed, navigation | After login, after event starts |
| Hệ thống giải | Awards/recognition system display | Homepage navigation |
| Viết Kudo | Write and send a kudo to someone | FAB button, Homepage |
| Sun* Kudos - Live board | Real-time kudo display board | Homepage navigation |
| Thể lệ UPDATE | Event rules and regulations | Homepage navigation |
| Open secret box | Secret box (gamification feature) | Homepage |
| Addlink Box | Add external link to a kudo | FAB button |

### Group: Shared Components (Dropdowns & FAB)
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Dropdown-ngôn ngữ | Language selector | Header/navbar |
| Dropdown-profile | User profile menu | Header avatar click |
| Dropdown-profile Admin | Admin profile menu | Header avatar click (admin) |
| Dropdown Hashtag filter | Hashtag filter for kudo feed | Homepage filter area |
| Dropdown Phòng ban | Department filter | Homepage filter area |
| Dropdown list hashtag | Hashtag list for kudo writing | Viết Kudo form |
| Floating Action Button | Quick action menu (write kudo, add link) | Homepage (bottom-right) |

---

## API Endpoints Summary

| Endpoint | Method | Screens Using | Purpose |
|----------|--------|---------------|---------|
| /api/event/config | GET | Countdown - Prelaunch page | Get event start time |
| /auth/login (Google OAuth) | POST | Login | User authentication |
| /api/kudos | GET | Homepage SAA, Live board | List kudos |
| /api/kudos | POST | Viết Kudo | Create a new kudo |
| /api/awards | GET | Hệ thống giải | List awards/categories |
| /api/users/me | GET | Dropdown-profile | Current user info |

---

## Technical Notes

### Authentication Flow
- Google OAuth via Supabase Auth
- Session managed via HttpOnly cookies (`@supabase/ssr`)
- Middleware refreshes session on every request

### State Management
- Server state: Next.js Server Components + Server Actions
- Client state: React hooks (countdown timer, UI interactions)

### Routing
- Next.js 15 App Router
- Middleware-based auth guard and prelaunch redirect
- Route groups: `(auth)` for login, `(dashboard)` for protected pages

### Pre-Event Logic
- Middleware checks event start time and redirects to countdown page if event hasn't started
- When countdown reaches zero, redirect to Homepage SAA

---

## Discovery Log

| Date | Action | Screens | Notes |
|------|--------|---------|-------|
| 2026-03-13 | Initial discovery | All 17 frames | Full frame list from Figma file |
| 2026-03-13 | Spec created | Countdown - Prelaunch page | spec.md + design-style.md generated |
| 2026-03-20 | Spec created | Open secret box - chưa mở | spec.md + design-style.md generated |

---

## Next Steps

- [ ] Create specs for remaining main screens (Login, Viết Kudo, Live board, etc.)
- [ ] Verify navigation paths with design team
- [ ] Map all API endpoints in detail
- [ ] Create component specs for shared dropdowns and FAB
