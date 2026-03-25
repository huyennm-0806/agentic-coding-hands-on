# Tasks: Sun* Kudos - Live Board

**Frame**: `2940_13431-sun-kudos-live-board`
**Prerequisites**: plan.md (✅), spec.md (✅), design-style.md (✅)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install dependencies, create types, schemas, i18n keys, and page route scaffold

- [x] T001 Install `react-force-graph-2d` dependency | package.json
- [x] T002 [P] Create TypeScript types for Live Board (KudoDisplay, UserStats, SpotlightData, SpotlightActivityEvent, HeroBadgeLevel, DepartmentItem) | src/features/kudos/types/live-board.ts
- [x] T003 [P] Create Zod validation schemas for API routes (heartParams, secretBoxResponse, highlightQueryParams, kudosFeedQueryParams) | src/features/kudos/schemas/live-board-schema.ts
- [x] T004 [P] Add HERO_BADGE_LEVELS constant ("New Hero", "Rising Hero", "Super Hero", "Legend Hero") | src/features/kudos/constants.ts
- [x] T005 [P] Add 29 kudosLive.* i18n keys to Vietnamese locale per spec Section 6 | src/libs/i18n/locales/vi.json
- [x] T006 [P] Add 29 kudosLive.* i18n keys to English locale per spec Section 6 | src/libs/i18n/locales/en.json
- [x] T007 Create /kudos page route as Server Component with auth check (redirect to /login if not authenticated) | src/app/kudos/page.tsx
- [x] T008 Create KudosLiveBoard client shell component with section layout per spec Section 2 | src/app/kudos/KudosLiveBoard.tsx
- [x] T009 Add /kudos to protected routes in middleware | src/middleware.ts
- [x] T010 Ensure "Sun* Kudos" nav link points to /kudos | src/components/layout/AppHeader.tsx

**Checkpoint**: Page route exists, navigable, shows empty shell with correct layout structure

---

## Phase 2: Foundation — API Layer (Blocking Prerequisites)

**Purpose**: All API endpoints that user story components depend on

**⚠️ CRITICAL**: No UI component work should begin until these APIs are functional

### API Routes

- [x] T011 [P] Implement GET /api/kudos — paginated All Kudos feed (join sender/receiver/hashtags/department, sorted by created_at desc, ?page=&limit=10) | src/app/api/kudos/route.ts
- [x] T012 [P] Implement GET /api/kudos/highlight — Kudos sorted by heart_count desc, filterable by ?hashtag_id= and ?department_id=, paginated | src/app/api/kudos/highlight/route.ts
- [x] T013 [P] Implement GET /api/kudos/stats — current user stats (kudos_received, kudos_sent, hearts_received, is_multiplier_active, secret_boxes_opened, secret_boxes_unopened, collected_icons[]) | src/app/api/kudos/stats/route.ts
- [x] T014 [P] Implement GET /api/kudos/top-sunners — top 10 most recent gift recipients (join user + badge data) | src/app/api/kudos/top-sunners/route.ts
- [x] T015 [P] Implement GET /api/kudos/spotlight — aggregate nodes (users with kudos_count) and edges (sender→receiver pairs) for graph | src/app/api/kudos/spotlight/route.ts
- [x] T016 [P] Implement POST /api/kudos/[id]/heart — toggle heart (insert or delete kudo_hearts row, update kudos.heart_count, apply x2 multiplier if within 5 days of deadline) | src/app/api/kudos/[id]/heart/route.ts
- [x] T017 [P] Implement POST /api/kudos/secret-box/open — open next available secret box, assign random badge/icon, return result | src/app/api/kudos/secret-box/open/route.ts
- [x] T018 [P] Implement GET /api/departments — list all departments from departments table sorted by name | src/app/api/departments/route.ts

**Checkpoint**: All 8 API endpoints return correct data when tested with curl/Postman. Foundation ready for UI work.

---

## Phase 3: User Story 1+2 — Highlight Kudos + CTA (Priority: P1) 🎯 MVP

**Goal**: Hero banner with CTA input + Highlight Kudos carousel with Hashtag and Department filter dropdowns
**Independent Test**: Navigate to /kudos → see banner + carousel with 3 cards → filter by hashtag → carousel updates → filter by department → API called → "Xem chi tiết" link works → CTA navigates to /kudos/write

### Shared Components (US1)

- [x] T019 [P] [US1] Create SectionHeader component (caption + divider + title, reused across 3 sections) per design-style Section 2 typography | src/features/kudos/components/SectionHeader.tsx
- [x] T020 [P] [US1] Create KudoCard component with variant prop ("highlight" cream bg #FFF8E7, "feed" dark bg #0B0F12) — sender/receiver row, timestamp, award title, message (3-line clamp), images grid, hashtags, hearts button, copy link, "Xem chi tiết" per design-style Section 4 | src/features/kudos/components/KudoCard.tsx

### Section Components (US1)

- [x] T021 [P] [US1] Create KVBanner component — static hero banner with background image + "Hệ thống ghi nhận và cảm ơn KUDOS" title + CTA pill input (click navigates to /kudos/write, covers US-2) | src/features/kudos/components/KVBanner.tsx
- [x] T022 [P] [US1] Create HashtagFilter component — single-select dropdown trigger ("Hashtag" + chevron), opens dropdown panel (gold border #998C5F, bg #00070C, 8px radius), 8 items from HASHTAG_LIST, selected item gold tint bg + text glow, deselect by clicking again | src/features/kudos/components/HashtagFilter.tsx
- [x] T023 [P] [US1] Create DepartmentFilter component — single-select dropdown trigger ("Phòng ban" + chevron), opens dropdown panel (same styling as HashtagFilter), items fetched from GET /api/departments, scrollable (50 items), deselect by clicking again | src/features/kudos/components/DepartmentFilter.tsx
- [x] T024 [US1] Create HighlightCarousel component — horizontal carousel showing 3 cards (center focus, sides peek), prev/next arrows, pagination label "currentPage/totalPages" per design-style Section 3 spacing | src/features/kudos/components/HighlightCarousel.tsx
- [x] T025 [US1] Create HighlightSection component — orchestrates SectionHeader + HashtagFilter + DepartmentFilter + HighlightCarousel | src/features/kudos/components/HighlightSection.tsx

### Hook (US1)

- [x] T026 [US1] Create useHighlightKudos hook — fetches GET /api/kudos/highlight with filter params, manages selectedHashtag/selectedDepartment/currentPage state, refetch on filter change, reset pagination on filter change | src/features/kudos/hooks/useHighlightKudos.ts

### Integration (US1)

- [x] T027 [US1] Wire HighlightSection into KudosLiveBoard client shell | src/app/kudos/KudosLiveBoard.tsx
- [x] T028 [US1] Wire KVBanner into KudosLiveBoard above HighlightSection | src/app/kudos/KudosLiveBoard.tsx

**Checkpoint**: US-1+2 complete — Banner + CTA + carousel + filters working. Independently testable.

---

## Phase 4: User Story 4 — All Kudos Feed (Priority: P2)

**Goal**: Infinite-scroll feed of all Kudos with heart toggle and copy link
**Independent Test**: Scroll down → cards load → click heart → count increments optimistically → click Copy Link → toast appears → scroll more → next page loads

### Components (US4)

- [x] T029 [P] [US4] Create AllKudosSection component — SectionHeader "ALL KUDOS" + scrollable list of KudoCard (variant="feed"), IntersectionObserver sentinel at bottom for infinite scroll | src/features/kudos/components/AllKudosSection.tsx

### Hooks (US4)

- [x] T030 [P] [US4] Create useKudosFeed hook — fetches GET /api/kudos?page=&limit=10, manages allKudos[] array (append on scroll), loading/hasMore state, IntersectionObserver callback | src/features/kudos/hooks/useKudosFeed.ts
- [x] T031 [P] [US4] Create useHeartKudo hook — POST /api/kudos/{id}/heart, optimistic UI (toggle is_hearted_by_me + increment/decrement heart_count), revert on error, debounce rapid clicks | src/features/kudos/hooks/useHeartKudo.ts

### Integration (US4)

- [x] T032 [US4] Wire AllKudosSection into KudosLiveBoard (left column, 65% width) with hearts and copy link actions | src/app/kudos/KudosLiveBoard.tsx

**Checkpoint**: US-4 complete — infinite scroll feed with heart and copy link working.

---

## Phase 5: User Story 5+6 — Stats Sidebar + Leaderboard (Priority: P2)

**Goal**: Right sidebar with personal stats (5 rows + Secret Box CTA) and Top 10 Sunner leaderboard
**Independent Test**: Sidebar shows correct stats → x2 fire icon visible if multiplier active → click "Mở Secret Box" → animation → icon revealed → collection updated → leaderboard shows 10 rows

### Shared Components (US5)

- [x] T033 [P] [US5] Create StatRow component — label (left) + value bold (right) + optional icon/multiplier badge per design-style Section 2 | src/features/kudos/components/StatRow.tsx
- [x] T034 [P] [US5] Create SunnerGiftRow component — circular avatar (40px) + name (gold) + prize description (gray) | src/features/kudos/components/SunnerGiftRow.tsx

### Section Components (US5+6)

- [x] T035 [P] [US5] Create StatsOverview component — 5 StatRow instances (kudos received, sent, hearts with x2 badge, secret boxes opened, unopened) + divider + "Mở Secret Box" CTA button (gold bg, gift icon, disabled when 0 boxes) per design-style Section 4 states | src/features/kudos/components/StatsOverview.tsx
- [x] T036 [P] [US6] Create TopSunnerList component — title "10 SUNNER NHẬN QUÀ MỚI NHẤT" + up to 10 SunnerGiftRow instances, scrollable | src/features/kudos/components/TopSunnerList.tsx
- [x] T037 [US5] Create KudosSidebar component — container (position:sticky) wrapping StatsOverview + TopSunnerList with gap | src/features/kudos/components/KudosSidebar.tsx

### Hook (US5)

- [x] T038 [US5] Create useKudosStats hook — fetches GET /api/kudos/stats, manages UserStats state, re-fetches after Secret Box open | src/features/kudos/hooks/useKudosStats.ts

### Integration (US5+6)

- [x] T039 [US5] Wire KudosSidebar into KudosLiveBoard (right column, 35% width, position:sticky) alongside AllKudosSection | src/app/kudos/KudosLiveBoard.tsx
- [x] T040 [US5] Implement Secret Box open flow — click CTA → POST API → loading spinner → animation reveal → show icon → update collected_icons → check if 6/6 → show congrats toast if complete | src/features/kudos/components/StatsOverview.tsx

**Checkpoint**: US-5+6 complete — sidebar with stats + Secret Box + leaderboard working.

---

## Phase 6: User Story 3 — Spotlight Board (Priority: P3)

**Goal**: Network graph visualization showing Kudos relationships + search + zoom + real-time activity log
**Independent Test**: Graph renders with nodes (Sunner names, font size proportional to kudos_count) + edges → search highlights node → expand button toggles fullscreen → activity log updates in real-time when new Kudo is created

### Component (US3)

- [x] T041 [US3] Create SpotlightBoard component — react-force-graph-2d integration with: node labels (Sunner names), node size proportional to kudos_count, edges between sender-receiver, search input (top-left, debounce 300ms), pan/zoom toggle (top-right), total count label "{N} KUDOS" (top-center), activity log panel (bottom-left, auto-scroll), Supabase Realtime subscription for new kudos events | src/features/kudos/components/SpotlightBoard.tsx

### Hook (US3)

- [x] T042 [US3] Create useSpotlight hook — initial GET /api/kudos/spotlight for graph data, Supabase Realtime channel subscription on `kudos` table INSERT events, manage activityLog[] array (prepend new events, max 50), update total_kudos count on new event, handle reconnect with exponential backoff | src/features/kudos/hooks/useSpotlight.ts

### Integration (US3)

- [x] T043 [US3] Wire SpotlightBoard into KudosLiveBoard between Highlight and All Kudos sections with SectionHeader "SPOTLIGHT BOARD" | src/app/kudos/KudosLiveBoard.tsx

**Checkpoint**: US-3 complete — Spotlight Board with graph, search, zoom, real-time activity log.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Refinements affecting multiple stories

### Loading & Error States

- [x] T044 [P] Add skeleton loaders for each section (HighlightSection, AllKudosSection, KudosSidebar, SpotlightBoard) | src/features/kudos/components/*.tsx
- [x] T045 [P] Add error boundaries with retry button for each section (API fail → inline error + "Thử lại" button) | src/features/kudos/components/*.tsx
- [x] T046 [P] Add empty states: 0 kudos ("Chưa có Kudos nào"), filter returns 0 ("Không có Kudos nào với hashtag/phòng ban này"), 0 spotlight nodes | src/features/kudos/components/*.tsx

### Responsive Layout

- [x] T047 Implement responsive breakpoints per design-style Section 5: Desktop ≥1280px (full layout), Tablet 768-1279px (carousel 1-2 cards, sidebar stacks below), Mobile <768px (single column) | src/app/kudos/KudosLiveBoard.tsx, src/features/kudos/components/*.tsx

### Accessibility

- [x] T048 Add ARIA attributes per spec Section 8: carousel role="region" + aria-roledescription, slide role="group", arrow aria-labels, pagination aria-label, stats dl/dt/dd, heart aria-pressed, spotlight aria-label, skip link | src/features/kudos/components/*.tsx

### Edge Cases

- [x] T049 [P] Implement heart debounce + optimistic UI revert on error | src/features/kudos/hooks/useHeartKudo.ts
- [x] T050 [P] Implement Copy Link with toast notification ("Đã sao chép liên kết" via Sonner) | src/features/kudos/components/KudoCard.tsx
- [x] T051 [P] Implement WebSocket reconnect with exponential backoff + "Đang kết nối lại..." message | src/features/kudos/hooks/useSpotlight.ts
- [x] T052 Handle edit icon visibility (pencil next to award title, only for kudo author or admin) | src/features/kudos/components/KudoCard.tsx

**Checkpoint**: All edge cases handled, responsive, accessible. Production ready.

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ──→ Phase 2 (API Layer) ──→ Phase 3 (US1+2: Highlight) ──→ Phase 7 (Polish)
                                          ├→ Phase 4 (US4: Feed)         ──→ Phase 7
                                          ├→ Phase 5 (US5+6: Sidebar)    ──→ Phase 7
                                          └→ Phase 6 (US3: Spotlight)    ──→ Phase 7
```

### Parallel Opportunities

**Phase 1**: T002-T006 all parallel (different files)
**Phase 2**: T011-T018 all parallel (different route files)
**Phase 3**: T019-T023 parallel (different component files), then T024-T026 sequential
**Phase 4-6**: Can run in parallel after Phase 2 completes (independent sections)
**Phase 7**: T044-T046, T049-T052 parallel (different concerns)

### Within Each Story

1. Shared components first (SectionHeader, KudoCard, StatRow)
2. Section components next
3. Hooks after components exist
4. Integration (wiring into KudosLiveBoard) last

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + APIs)
2. Complete Phase 3 (US-1+2: Banner + Highlight carousel)
3. **STOP and VALIDATE**: Test carousel + filters + CTA independently
4. Deploy if ready — users can see highlight kudos and navigate to write page

### Incremental Delivery

1. Phase 1+2 → Foundation ready
2. Phase 3 → Highlight section live → **Deploy**
3. Phase 4+5 → Feed + Sidebar live → **Deploy**
4. Phase 6 → Spotlight Board live → **Deploy**
5. Phase 7 → Polish → **Final deploy**

---

## Notes

- Commit after each task or logical group
- Run `npx tsc --noEmit` after each component to catch type errors early
- Run `npx next build` at each checkpoint to verify build passes
- Mark tasks complete as you go: `[x]`
- Total: **52 tasks** across 7 phases
