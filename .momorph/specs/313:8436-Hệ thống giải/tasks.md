# Tasks: Hệ thống giải thưởng SAA 2025

**Frame**: `313:8436-Hệ thống giải`
**Prerequisites**: plan.md ✓, spec.md ✓, design-style.md ✓

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1–US4)
- **|**: File path affected by this task

> **US3 (Sticky Header)** has no new implementation tasks — fully satisfied by `HomepageClientShell` reuse (AppHeader already uses `usePathname()` for active state) and `HomepageFooter` active state added in Phase 1.

---

## Phase 1: Setup — Prerequisite Refactors

**Purpose**: Modify existing files to unblock new feature development. These must all complete before any new file is created.

⚠️ Run `yarn tsc --noEmit` after each step to verify no TypeScript regressions.

- [x] T001 Move `AwardCardImage.tsx` from `src/features/homepage/components/` to `src/components/ui/AwardCardImage.tsx` — do not modify component logic | `src/components/ui/AwardCardImage.tsx`
- [x] T002 Update `AwardCardImage` import in `AwardCard.tsx` from `./AwardCardImage` to `@/components/ui/AwardCardImage` | `src/features/homepage/components/AwardCard.tsx`
- [x] T003 Extend `AwardCategory` type: add `count: number`, `countUnit: string`, `prizeValue: string`, `prizeValueTeam?: string` | `src/features/homepage/types.ts`
- [x] T004 Add new fields to all 6 award mock entries in `award-service.ts` — values per spec.md § Award Categories table: Top Talent `count:10 countUnit:'Đơn vị' prizeValue:'7.000.000 VNĐ'`; Top Project `count:2 countUnit:'Tập thể' prizeValue:'15.000.000 VNĐ'`; Top Project Leader `count:3 countUnit:'Cá nhân' prizeValue:'7.000.000 VNĐ'`; Best Manager `count:1 countUnit:'Cá nhân' prizeValue:'10.000.000 VNĐ'`; Signature 2025 `count:1 countUnit:'Cá nhân / Tập thể' prizeValue:'5.000.000 VNĐ' prizeValueTeam:'8.000.000 VNĐ'`; MVP `count:1 countUnit:'Cá nhân' prizeValue:'15.000.000 VNĐ'` | `src/features/homepage/services/award-service.ts`
- [x] T005 Add `'use client'` + `usePathname()` active state to `HomepageFooter`: apply `color:'#FFEA9E', borderBottom:'1px solid #FFEA9E'` to the `<Link>` matching current `pathname` — same pattern as `AppHeader` | `src/components/layout/HomepageFooter.tsx`

**Checkpoint**: `yarn tsc --noEmit` passes — no TypeScript errors in existing codebase. ✅

---

## Phase 2: Foundation — Page Scaffold

**Purpose**: Create the page route segment files and shell. Blocks all feature component work.

- [x] T006 Create `src/app/awards-information/` directory and `loading.tsx`: animate-pulse skeleton matching awards page layout — header bar (80px) + keyvisual placeholder (627px) + two-column placeholder (left 216px column + right 856px with 6 horizontal row skeletons at 336px height) — reference `src/app/loading.tsx` for pattern | `src/app/awards-information/loading.tsx`
- [x] T007 Create `src/app/awards-information/error.tsx`: brand-aesthetic error boundary (`'use client'`) — dark navy bg, gold accent line, "Đã có lỗi xảy ra" heading, "Thử lại" gold button, "Quay về trang chủ" link — identical structure to `src/app/error.tsx` | `src/app/awards-information/error.tsx`
- [x] T008 Create `src/app/awards-information/page.tsx` (Server Component): export `metadata` = `{title:'Hệ thống giải thưởng | SAA 2025', description:'...', openGraph:{...}}`; fetch data in `Promise.all([fetchAwardCategories(), fetchKudosPromo(), supabaseAuth])` — same pattern as `src/app/page.tsx`; render shell: `<HomepageClientShell ...>` + `<main style={{background:'#00101A',minHeight:'100vh',color:'#FFFFFF'}}>` (empty body for now) + `<HomepageFooter />` | `src/app/awards-information/page.tsx`

**Checkpoint**: Navigate to `/awards-information` in dev — page loads (no 404), loading skeleton appears, error boundary works, header shows "Awards Information" as active gold link, footer shows "Awards Information" as active gold link.

---

## Phase 3: User Story 1 — Browse All Award Categories (Priority: P1) 🎯 MVP

**Goal**: All 6 award detail blocks visible on the page with full data — name, description, count, unit, prize value. Keyvisual and section title also rendered.

**Independent Test**: Open `/awards-information`. Verify: keyvisual banner renders (627px, background image visible). Section title "Hệ thống giải thưởng SAA 2025" visible in gold. All 6 award blocks render in order with correct name, description, count (zero-padded), unit, and prize value. "Signature 2025 - Creator" shows both `prizeValue` and `prizeValueTeam`.

### Components (US1)

- [x] T009 [P] [US1] Create `KeyvisualBanner.tsx`: `position:relative; width:100%; height:627px; overflow:hidden`; `<Image src="/assets/homepage/images/hero-bg.jpg" fill style={{objectFit:'cover',objectPosition:'center 23%'}} priority />`; gradient overlay `position:absolute; inset:0; zIndex:1; background:linear-gradient(0deg,#00101A -4.23%,rgba(0,19,32,0) 52.79%)`; "ROOT FURTHER" image + "Sun* Annual Award 2025" text at bottom-left (zIndex:2, Montserrat 24px 700 white) — match design screenshot | `src/features/awards-information/components/KeyvisualBanner.tsx`
- [x] T010 [P] [US1] Create `AwardsSectionTitle.tsx`: flex-col gap:16px; `<p>` "Sun* annual awards 2025" Montserrat 24px 700 white; `<div>` divider height:1px bg:`#2E3940` width:480px; `<h1>` "Hệ thống giải thưởng SAA 2025" Montserrat 57px 700 `#FFEA9E` letter-spacing:-0.25px | `src/features/awards-information/components/AwardsSectionTitle.tsx`
- [x] T011 [US1] Create `AwardDetailBlock.tsx` (Server Component): props `award: AwardCategory`; `<section id={award.slug} aria-labelledby={"award-title-"+award.slug}>`; flex-row gap:32px; left: `<AwardCardImage src={award.imageUrl} alt={"Hình ảnh giải thưởng "+award.name} name={award.name} />` (336×336, flex-shrink:0, import from `@/components/ui/AwardCardImage`); right: flex-col gap:16px width:480px — `<h2 id={"award-title-"+award.slug}>` (24px 400 `#FFEA9E`), `<p>` description (16px 700 white text-align:justify), divider (1px `#2E3940`), metadata block (flex-col gap:8px): count-row label+`String(award.count).padStart(2,'0')`+unit (24/36/14px all white), value-row label+`award.prizeValue`+`award.prizeValueTeam?` (24/36px, value in `#FFEA9E`) | `src/features/awards-information/components/AwardDetailBlock.tsx`
- [x] T012 [US1] Create `AwardsLayout.tsx` (Server Component): props `awards: AwardCategory[]`; empty-state: if `awards.length===0` render `<p>Không có giải thưởng nào.</p>`; otherwise flex-row gap:80px — left placeholder `<div style={{width:216px}}/>` (AwardsNavMenu slot, filled in US2) + right column flex-col gap:80px width:856px mapping `awards` → `<AwardDetailBlock award={a} key={a.id}/>` | `src/features/awards-information/components/AwardsLayout.tsx`
- [x] T013 [US1] Wire US1 content into `page.tsx`: add `<KeyvisualBanner/>` (full-width, outside px padding); Bìa FRAME div `padding:'96px 144px' display:flex flexDirection:column gap:120`; inside: `<AwardsSectionTitle/>` + `<AwardsLayout awards={awards}/>`; pass fetched `awards` from `fetchAwardCategories()` | `src/app/awards-information/page.tsx`

### Tests (US1)

- [x] T014 [P] [US1] Unit test `AwardDetailBlock`: (a) renders name, description, count as "02" (padStart), unit, prizeValue; (b) renders `prizeValueTeam` when present (Signature 2025); (c) does NOT render second value when `prizeValueTeam` is absent | `src/features/awards-information/components/AwardDetailBlock.test.tsx`
- [x] T015 [P] [US1] Unit test `award-service.ts` extended data: `fetchAwardCategories()` returns 6 items all with `count/countUnit/prizeValue`; Signature 2025 has `prizeValueTeam:'8.000.000 VNĐ'`; others have `prizeValueTeam` undefined | `src/features/homepage/services/award-service.test.ts`

**Checkpoint**: US1 complete — page shows full award catalogue. `yarn tsc --noEmit` passes. ✅

---

## Phase 4: User Story 2 — Navigate via Left Menu (Priority: P1)

**Goal**: Sticky left nav with scroll-spy highlights the currently visible award section. Clicking a nav item smoothly scrolls to the corresponding block. Keyboard accessible.

**Independent Test**: (1) Click "MVP" in left nav — page scrolls to MVP section. (2) Manually scroll through award sections — the corresponding nav item updates to gold + underline. (3) Navigate with Tab/Enter — focus rings visible, scroll works. (4) Navigate to `/awards-information#top-talent` — page loads at Top Talent section.

### Components (US2)

- [x] T016 [US2] Create `AwardsNavMenu.tsx` (`'use client'`): props `awards: AwardCategory[]`; `useState<string>('')` for `activeAwardSlug`; `useEffect` sets up `IntersectionObserver` `{threshold:0.4, rootMargin:'-80px 0px 0px 0px'}` observing each `document.getElementById(award.slug)` — callback sets `activeAwardSlug` to first intersecting entry; **cleanup**: `return () => observer.disconnect()`; render `<nav aria-label="Danh mục giải thưởng">` flex-col gap:4px; each `<a href={"#"+award.slug}>` has `onClick`: `e.preventDefault(); el.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth', block:'start'})`; active styles: gold text + underline; hover: `rgba(255,234,158,0.1)` bg; focus: `outline:2px solid #FFEA9E outline-offset:2px`; sticky: `position:sticky top:96px align-self:flex-start width:216px` | `src/features/awards-information/components/AwardsNavMenu.tsx`
- [x] T017 [US2] Update `AwardsLayout.tsx`: replace left placeholder `<div>` with `<AwardsNavMenu awards={awards}/>` (Client Component — allowed as child of Server Component) | `src/features/awards-information/components/AwardsLayout.tsx`

### Tests (US2)

- [x] T018 [P] [US2] Unit test `AwardsNavMenu`: (a) renders 6 `<a>` items with correct `href="#slug"` values; (b) item matching `activeAwardSlug` receives gold text + underline class; (c) items not active do not have underline | `src/features/awards-information/components/AwardsNavMenu.test.tsx`

**Checkpoint**: US1 + US2 complete — full two-column layout with working scroll-spy. `yarn tsc --noEmit && yarn lint` passes. ✅

---

## Phase 5: User Story 4 — Sun* Kudos Discovery (Priority: P2)

**Goal**: Kudos promotional section visible below the awards content.

**Independent Test**: Scroll to bottom of page — "Phong trào ghi nhận / Sun* Kudos" section is visible with title, description, KUDOS logo, and "Chi tiết" button.

- [x] T019 [US4] Add `KudosSection` to `page.tsx`: below Bìa FRAME div, add `<div style={{padding:'0 144px 96px'}}><KudosSection kudosPromo={kudosPromo}/></div>` — `kudosPromo` already fetched in `Promise.all` | `src/app/awards-information/page.tsx`

**Checkpoint**: All 4 user stories complete. Full page renders correctly end-to-end. ✅

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Responsive layout, accessibility hardening, visual validation.

- [x] T020 [P] Run `yarn tsc --noEmit && yarn lint` — fix all TypeScript and ESLint errors across all modified/new files | (all modified files)
- [x] T021 [P] Add Tailwind responsive classes to `AwardsLayout.tsx` and `AwardDetailBlock.tsx` per design-style.md § Responsive: tablet (md) left nav → horizontal scroll bar; mobile (sm) award block flex-row → flex-col, image 100% width; page padding 144px → 48px (md) → 16-24px (sm) | `src/features/awards-information/components/AwardsLayout.tsx`, `src/features/awards-information/components/AwardDetailBlock.tsx`
- [x] T022 [P] Add Tailwind responsive classes to `KeyvisualBanner.tsx` and `AwardsSectionTitle.tsx`: section heading 57px → 32px (sm); `AwardsSectionTitle` divider width 480px → 100% (sm) | `src/features/awards-information/components/KeyvisualBanner.tsx`, `src/features/awards-information/components/AwardsSectionTitle.tsx`
- [x] T023 Accessibility audit: verify `<nav aria-label="Danh mục giải thưởng">` present; `<h1>` for section title, `<h2>` for each award title; all `<Image>` have `alt`; `AwardsNavMenu` items have visible focus rings; minimum 44×44px touch targets on nav items | `src/features/awards-information/components/`
- [ ] T024 Visual check: screenshot `/awards-information` at 1440px viewport — compare against `.momorph/specs/313:8436-Hệ thống giải/assets/` reference; verify keyvisual crop, two-column layout dimensions, gold text/dividers, award image composite | manual

**Checkpoint**: All tasks complete. `yarn tsc --noEmit && yarn lint` green. Page renders correctly at 375px / 768px / 1440px.

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)        → no dependencies — start immediately
Phase 2 (Foundation)   → requires Phase 1 complete (type extension needed by page.tsx)
Phase 3 (US1)          → requires Phase 2 complete (page.tsx must exist)
Phase 4 (US2)          → requires Phase 3 complete (award sections must exist in DOM for IntersectionObserver)
Phase 5 (US4)          → requires Phase 3 complete (kudosPromo fetched in page.tsx)
Phase 6 (Polish)       → requires Phase 3 + Phase 4 + Phase 5 complete
```

> **US3 (Sticky Header)** is fully satisfied by Phase 1 T005 (`HomepageFooter` active state) + Phase 2 T008 (`HomepageClientShell` reuse). No separate phase needed.

### Within Phase 1 (sequential — all touch shared files)

```
T001 → T002 → T003 → T004 → T005
(each step may expose tsc errors from the previous)
```

### Within Phase 3 (mixed parallel/sequential)

```
T009 [P] ─┐
T010 [P] ─┤
           ├→ T012 → T013
T011 ──────┘

T014 [P] ─┐  (can run alongside T009-T013)
T015 [P] ─┘
```

### Parallel Opportunities

| Tasks | Condition |
|-------|-----------|
| T009 + T010 | Different files, no dependencies |
| T014 + T015 | Tests — can run alongside implementation |
| T020 + T021 + T022 | Different files, no dependencies |
| T018 | Can run alongside T017 |

---

## Implementation Strategy

### MVP Scope (US1 only — recommended first stop)

1. Complete Phase 1 (T001–T005)
2. Complete Phase 2 (T006–T008)
3. Complete Phase 3 (T009–T015)
4. **STOP and validate**: page shows all 6 award blocks — no nav yet
5. Confirm design match visually before proceeding

### Full Incremental Delivery

1. Phase 1 + 2 → verify page loads
2. Phase 3 (US1) → verify award catalogue
3. Phase 4 (US2) → verify scroll-spy nav
4. Phase 5 (US4) → verify Kudos section
5. Phase 6 (Polish) → responsive + a11y + visual check

---

## Notes

- Mark each task `[x]` as soon as completed; run `yarn tsc --noEmit` after each Phase
- `AwardCardImage` (T001–T002) must be moved BEFORE any feature component imports it
- `AwardCategory` type extension (T003–T004) must be done BEFORE `AwardsLayout` / `AwardDetailBlock` are typed
- `HomepageFooter` active state (T005) is independently verifiable on the Homepage footer immediately
- `AwardsNavMenu` IntersectionObserver callback: set `activeAwardSlug` to the **first** entry with `isIntersecting: true`; on scroll-up, the topmost visible section wins
- Count display: `String(award.count).padStart(2, '0')` — type stays `number`, formatting is presentation-only
