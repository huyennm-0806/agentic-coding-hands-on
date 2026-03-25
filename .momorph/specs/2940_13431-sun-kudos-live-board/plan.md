# Implementation Plan: Sun* Kudos - Live Board

**Frame**: `2940:13431-sun-kudos-live-board`
**Date**: 2026-03-18
**Spec**: `specs/2940_13431-sun-kudos-live-board/spec.md`

---

## Summary

Trang Live Board là trang chính hiển thị toàn bộ hoạt động Kudos. Gồm 5 sections: Hero Banner, Highlight Kudos carousel (lọc theo hashtag client-side + phòng ban server-side), Spotlight Board (network graph real-time với react-force-graph), All Kudos feed (infinite scroll), và Right Sidebar (stats + leaderboard). Cần tạo 7 API endpoints mới, 1 WebSocket endpoint, và ~15 React components.

---

## Spec → Plan Traceability

| Spec Requirement | Plan Phase | Status |
|-----------------|-----------|--------|
| US-1: Highlight Kudos (carousel + filters) | Phase 3 | ✅ Covered |
| US-2: Gửi Kudos mới (CTA → /kudos/write) | Phase 3 (KVBanner) | ✅ Covered |
| US-3: Spotlight Board (graph + search + zoom) | Phase 5 | ✅ Covered |
| US-4: All Kudos feed (infinite scroll + heart + copy) | Phase 4 | ✅ Covered |
| US-5: Stats sidebar (5 stats + Secret Box + 6 icons) | Phase 4 | ✅ Covered |
| US-6: Top 10 leaderboard | Phase 4 | ✅ Covered |
| API: 9 endpoints (incl. Supabase Realtime) | Phase 1 | ✅ Covered |
| i18n: 29 keys | Phase 0 | ✅ Covered |
| Accessibility: ARIA, keyboard, screen reader | Phase 6 | ✅ Covered |
| Responsive: 3 breakpoints | Phase 6 | ✅ Covered |
| Edge cases: 16 cases | Phase 6 + per-component | ✅ Covered |
| Kudo Detail page (/kudos/{id}) | Out of Scope | ⚠️ Separate spec needed |

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router, React 19)
**Primary Dependencies**: React 19, TailwindCSS 4, Supabase (auth + DB), Sonner (toasts)
**Database**: PostgreSQL via Supabase (schema exists: kudos, kudo_hearts, hashtags, departments, secret_boxes, badges, user_badges)
**Testing**: Vitest + @testing-library/react
**State Management**: Custom React hooks (existing pattern)
**API Style**: Next.js Route Handlers (REST)
**Deployment**: Cloudflare Workers via OpenNext

---

## Constitution Compliance Check

*No constitution.md exists. Using observed project conventions.*

- [x] TypeScript strict mode (tsconfig)
- [x] Feature-based architecture (`src/features/kudos/`)
- [x] Server Components for data fetching, Client Components for interactivity
- [x] Supabase `createServiceClient()` for DB operations in API routes
- [x] i18n via `useI18n()` hook (custom lightweight system)
- [x] Tailwind for styling (no CSS Modules)
- [x] Vitest for testing

**New Library Justification:**

| New Dependency | Justification | Alternative Rejected |
|---------------|---------------|---------------------|
| `react-force-graph-2d` | Spotlight Board network graph — needs force-directed layout + WebGL perf + built-in zoom/pan | D3.js (too low-level for React), vis.js (heavier, worse React integration) |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based under `src/features/kudos/components/` (existing pattern)
- **Styling Strategy**: Tailwind utilities + inline styles for design-token values (existing pattern from AwardCard, KudosSection, etc.)
- **Data Fetching**: Server Component (`page.tsx`) for initial load → client hooks for interactions (hearts, filters, infinite scroll, WebSocket)
- **KudoCard**: Single component with `variant` prop ("highlight" | "feed") — shared between carousel and feed

### Backend Approach

- **API Design**: Next.js Route Handlers under `src/app/api/kudos/`
- **Data Access**: `createServiceClient()` → Supabase query builder (existing pattern)
- **Validation**: Zod schemas (existing pattern from kudo-schema.ts)
- **Real-time**: Supabase Realtime (built-in, already have supabase-js) — subscribe to `kudos` table INSERT events for Spotlight activity log. No custom WS route needed. Spec lists `WS /api/kudos/spotlight/live` but this is implemented client-side via Supabase Realtime channel subscription, not as a Next.js route handler.

### Integration Points

- **Existing Services**: `createServiceClient()` for all DB operations, `createClient()` for auth
- **Shared Components**: `AppHeader`, `HomepageFooter`, `HomepageClientShell` (from homepage), `Icon`, `AwardCardImage`
- **Existing Data**: `HASHTAG_LIST` from `src/features/kudos/constants.ts`, `HashtagItem` type from `types.ts`
- **API Contracts**: Per spec.md Section 4.1 (9 endpoints)

---

## Project Structure

### Documentation

```text
.momorph/specs/2940_13431-sun-kudos-live-board/
├── spec.md              # Feature specification ✅
├── design-style.md      # Design tokens ✅
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### New Files

| File | Purpose |
|------|---------|
| **Pages** | |
| `src/app/kudos/page.tsx` | Server Component — data fetching + layout |
| `src/app/kudos/KudosLiveBoard.tsx` | Client shell wrapping all sections |
| **Components (shared)** | |
| `src/features/kudos/components/SectionHeader.tsx` | Reusable caption + divider + title |
| `src/features/kudos/components/KudoCard.tsx` | Shared kudo card (highlight + feed variants) |
| `src/features/kudos/components/StatRow.tsx` | Stat label + value row |
| `src/features/kudos/components/SunnerGiftRow.tsx` | Leaderboard row |
| **Components (sections)** | |
| `src/features/kudos/components/KVBanner.tsx` | Hero banner + CTA input |
| `src/features/kudos/components/HighlightSection.tsx` | Carousel + filter dropdowns |
| `src/features/kudos/components/HighlightCarousel.tsx` | Carousel logic + pagination |
| `src/features/kudos/components/HashtagFilter.tsx` | Hashtag filter dropdown (adapt from existing HashtagSelector) |
| `src/features/kudos/components/DepartmentFilter.tsx` | Department filter dropdown (new, from DB) |
| `src/features/kudos/components/SpotlightBoard.tsx` | Network graph (react-force-graph-2d) |
| `src/features/kudos/components/AllKudosSection.tsx` | Feed + infinite scroll |
| `src/features/kudos/components/KudosSidebar.tsx` | Stats + leaderboard container |
| `src/features/kudos/components/StatsOverview.tsx` | Stats card with 5 rows + Secret Box CTA |
| `src/features/kudos/components/TopSunnerList.tsx` | Top 10 leaderboard |
| **Hooks** | |
| `src/features/kudos/hooks/useKudosFeed.ts` | Infinite scroll + pagination state |
| `src/features/kudos/hooks/useKudosStats.ts` | User stats fetching |
| `src/features/kudos/hooks/useHighlightKudos.ts` | Highlight carousel data + filters |
| `src/features/kudos/hooks/useSpotlight.ts` | Spotlight graph data + Supabase Realtime subscription |
| `src/features/kudos/hooks/useHeartKudo.ts` | Heart/unlike toggle with optimistic UI |
| **API Routes** | |
| `src/app/api/kudos/highlight/route.ts` | GET — highlight kudos (sorted by heart_count) |
| `src/app/api/kudos/stats/route.ts` | GET — user stats |
| `src/app/api/kudos/top-sunners/route.ts` | GET — top 10 gift recipients |
| `src/app/api/kudos/spotlight/route.ts` | GET — graph nodes + edges |
| `src/app/api/kudos/[id]/heart/route.ts` | POST — toggle heart |
| `src/app/api/kudos/secret-box/open/route.ts` | POST — open secret box |
| `src/app/api/departments/route.ts` | GET — department list |
| **Types** | |
| `src/features/kudos/types/live-board.ts` | KudoDisplay, UserStats, SpotlightData, SpotlightEvent types |
| **Schemas** | |
| `src/features/kudos/schemas/live-board-schema.ts` | Zod schemas for API validation |

### Modified Files

| File | Changes |
|------|---------|
| `src/app/api/kudos/route.ts` | Add GET handler for All Kudos feed (paginated) |
| `src/libs/i18n/locales/vi.json` | Add ~29 kudosLive.* translation keys |
| `src/libs/i18n/locales/en.json` | Add ~29 kudosLive.* translation keys |
| `src/components/layout/AppHeader.tsx` | Ensure "Sun* Kudos" nav link points to /kudos |
| `src/middleware.ts` | Add `/kudos` to protected routes (require auth) |
| `src/features/kudos/constants.ts` | Add `HERO_BADGE_LEVELS` constant array |
| `package.json` | Add `react-force-graph-2d` dependency |

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react-force-graph-2d` | ^1.25 | Spotlight Board network graph visualization |

---

## Implementation Strategy

### Phase 0: Asset Preparation & Setup
- Install `react-force-graph-2d`
- Create `src/features/kudos/types/live-board.ts` with all TypeScript types (KudoDisplay, UserStats, SpotlightData, SpotlightActivityEvent, HeroBadgeLevel)
- Create `src/features/kudos/schemas/live-board-schema.ts` with Zod schemas (heartParams, secretBoxResponse, highlightQueryParams, kudosFeedQueryParams)
- Add all 29 i18n keys to vi.json and en.json (see spec Section 6)
- Create `/kudos` page route (`src/app/kudos/page.tsx`) with basic Server Component layout + auth check
- Create `src/app/kudos/KudosLiveBoard.tsx` client shell
- Add hero badge constants: `HERO_BADGE_LEVELS` to `src/features/kudos/constants.ts`

### Phase 1: Foundation — API Layer (US-4, US-5, US-6 backends)
- **GET /api/kudos** — Add paginated list (existing route, add GET handler)
- **GET /api/kudos/highlight** — Sorted by heart_count desc, filterable
- **GET /api/kudos/stats** — Join kudos counts, hearts, secret boxes for current user
- **GET /api/kudos/top-sunners** — Top 10 from secret_boxes + user_badges
- **GET /api/kudos/spotlight** — Aggregate nodes (users with kudos) + edges (kudo relationships)
- **GET /api/departments** — Simple SELECT from departments table
- **POST /api/kudos/{id}/heart** — Toggle heart (insert/delete kudo_hearts row, update heart_count)
- **POST /api/kudos/secret-box/open** — Open box, assign random badge/icon

### Phase 2: Core UI — Shared Components (US-1, US-4)
- `SectionHeader` — caption + divider + title (reused 3x)
- `KudoCard` — sender/receiver row, timestamp, award title, message (line-clamp), images grid, hashtags, hearts button, copy link
- `StatRow` — label + value (reused 5x)
- `SunnerGiftRow` — avatar + name + description

### Phase 3: Highlight Kudos Section (US-1, US-2)
- `KVBanner` — static hero banner + CTA input (click → navigate to `/kudos/write`, covers US-2)
- `HighlightSection` — orchestrates carousel + filters
- `HashtagFilter` — adapt existing dropdown pattern (client-side, 8 items from HASHTAG_LIST)
- `DepartmentFilter` — new dropdown (server-side, 50 items from GET /api/departments)
- `HighlightCarousel` — horizontal carousel (3 cards visible, center focus, peek effect, navigation arrows, pagination)
- `useHighlightKudos` — fetch + filter + pagination state

### Phase 4: All Kudos Feed + Sidebar (US-4, US-5, US-6)
- `AllKudosSection` — infinite scroll with IntersectionObserver
- `useKudosFeed` — pagination, loading state, append on scroll
- `useHeartKudo` — optimistic toggle + API call + x2 multiplier awareness
- `KudosSidebar` — container (position:sticky)
- `StatsOverview` — 5 stat rows + divider + Secret Box button
- `useKudosStats` — fetch user stats
- `TopSunnerList` — top 10 leaderboard rows
- Secret Box open flow: POST → animation → reveal icon → update collection

### Phase 5: Spotlight Board (US-3)
- `SpotlightBoard` — react-force-graph-2d integration
- `useSpotlight` — initial data fetch + Supabase Realtime subscription for activity log
- Search input — filter/highlight nodes
- Pan/zoom toggle — fullscreen mode
- Activity log sidebar — real-time scrolling events
- Node sizing — proportional to kudos_count

### Phase 6: Polish & Integration
- Loading skeletons for each section
- Error boundaries + retry UI
- Empty states (0 kudos, filter returns 0, etc.)
- Responsive layout (3 breakpoints)
- Accessibility (ARIA roles, keyboard nav, screen reader)
- Copy Link toast notification
- Heart debounce + optimistic UI
- WebSocket reconnect with exponential backoff

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Spotlight Board performance with many nodes (500+) | Medium | High | react-force-graph-2d uses WebGL; limit visible nodes; use LOD (level of detail) |
| Supabase Realtime connection stability | Low | Medium | Exponential backoff reconnect; fallback to polling |
| Infinite scroll memory leak | Medium | Medium | Virtualize list with windowing if >100 cards; cleanup IntersectionObserver |
| Heart count race condition (concurrent likes) | Low | Low | Optimistic UI + server-side idempotent toggle (UPSERT) |
| Carousel 3D peek effect complexity | Medium | Low | Start simple CSS transform; iterate on animation |
| x2 multiplier edge case at deadline boundary | Low | Medium | Server-side timestamp comparison only; client shows what server returns |

### Estimated Complexity

- **Frontend**: **High** — 15 new components, carousel, network graph, infinite scroll, WebSocket, responsive
- **Backend**: **Medium** — 8 API routes (mostly queries), 1 Realtime subscription
- **Testing**: **Medium** — Unit tests for hooks/components, integration for APIs

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: Carousel navigation, filter → reload, heart toggle, infinite scroll trigger
- [x] **External dependencies**: Supabase queries, Supabase Realtime
- [x] **Data layer**: 8 API endpoints
- [x] **User workflows**: Filter → view → heart → copy link

### Test Categories

| Category | Applicable | Key Scenarios |
|----------|-----------|---------------|
| UI ↔ Logic | Yes | Filter selection → carousel reload; heart click → count update; infinite scroll → API call |
| App ↔ Data Layer | Yes | All 8 API routes: correct queries, pagination, auth checks |
| Real-time | Yes | Supabase Realtime: new kudo → activity log update; reconnect on disconnect |

### Test Environment

- **Environment type**: Local (Supabase local via Docker)
- **Test data strategy**: Seed data (50 departments + 25 users + mock kudos)
- **Isolation approach**: Fresh state per test via transaction rollback

### Mocking Strategy

| Dependency | Strategy | Rationale |
|-----------|----------|-----------|
| Supabase DB | Real (local) | Seed data already exists; test real queries |
| Supabase Realtime | Mock | Difficult to trigger in test; mock subscription events |
| react-force-graph-2d | Mock | Canvas/WebGL not available in JSDOM; mock component |
| IntersectionObserver | Mock | Not available in JSDOM; mock for infinite scroll tests |

### Test Scenarios

1. **Happy Path**
   - [ ] Highlight carousel loads and displays 3 cards
   - [ ] Filter by hashtag updates carousel
   - [ ] Filter by department calls API with department_id
   - [ ] Infinite scroll loads next page
   - [ ] Heart toggle updates count optimistically
   - [ ] Copy Link copies URL to clipboard
   - [ ] Stats sidebar shows correct values
   - [ ] Secret Box open returns icon

2. **Error Handling**
   - [ ] API failure shows error + retry button
   - [ ] WebSocket disconnect shows reconnecting message
   - [ ] Heart API failure reverts optimistic update

3. **Edge Cases**
   - [ ] 0 highlight kudos hides carousel
   - [ ] Filter returns 0 results shows empty state
   - [ ] Secret Box button disabled when count = 0
   - [ ] Already-hearted kudo shows filled heart
   - [ ] x2 multiplier shows fire icon when active; hidden when inactive
   - [ ] 6/6 icons collected triggers congratulation notification
   - [ ] Edit icon visible only for kudo author/admin
   - [ ] Deselect filter (click selected item again) resets to unfiltered

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| API routes | 90%+ | High |
| Custom hooks | 85%+ | High |
| UI components | 75%+ | Medium |
| Spotlight Board | 50% | Low (WebGL) |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `spec.md` complete and reviewed
- [x] `design-style.md` complete
- [x] Database schema exists (all tables present)
- [x] Seed data updated (50 departments)
- [x] i18n system in place
- [x] Auth system working (Supabase Auth + Google OAuth)
- [ ] `react-force-graph-2d` installed

### External Dependencies

- Supabase Realtime (included in supabase-js, needs enabling per table in supabase/config.toml or dashboard)
- react-force-graph-2d npm package

### Out of Scope (documented)

- **Kudo Detail page** (`/kudos/{id}`) — US-1 Scenario 5 references "Xem chi tiết" navigating to detail page. This is a separate screen spec. For now, the link will be implemented as `<Link href="/kudos/{id}">` but the detail page itself is NOT part of this plan. Clicking "Xem chi tiết" will navigate to a 404 until the detail page is implemented.

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following phase order

---

## Notes

- **Supabase Realtime vs custom WebSocket**: Using Supabase Realtime is much simpler — subscribe to `kudos` table INSERT events. No need for a separate WebSocket server. This is already included in `@supabase/supabase-js` which is installed.
- **Carousel library**: No external carousel library — implement with CSS transforms + state management (project avoids unnecessary dependencies).
- **HashtagFilter vs HashtagSelector**: The existing `HashtagSelector` is multi-select for kudo creation. The new `HashtagFilter` is single-select for filtering. Different components but same data source (`HASHTAG_LIST`).
- **KudoCard variants**: "highlight" variant uses cream/warm background (`#FFF8E7`); "feed" variant uses dark background (`#0B0F12`). Same data, different styling.
