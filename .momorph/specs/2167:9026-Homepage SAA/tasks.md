# Tasks: Homepage SAA

**Frame**: `2167:9026-Homepage SAA`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)
**Date**: 2026-03-10

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[US1]**–**[US8]**: Which user story this belongs to
- **|**: File path affected by this task

---

## Phase 0: Asset Preparation (prerequisite — unblocks all phases)

**Purpose**: Download all Figma assets and organize into `public/assets/homepage/`; obtain font files. This phase must complete before any component can reference real image paths.

- [x] T001 Download hero background from Figma node `2167:9027` (confirm if identical to `/assets/login/images/keyvisual-bg.jpg`; reuse existing path if same) | `public/assets/homepage/images/hero-bg.jpg`
- [x] T002 [P] Download footer SAA logo (69×64) from Figma node `I5001:14800;342:1408` | `public/assets/homepage/logos/saa-logo-footer.png`
- [x] T003 [P] Download award card image — Top Talent from Figma node `I2167:9075;214:1019` | `public/assets/homepage/awards/top-talent.jpg`
- [x] T004 [P] Download award card image — Top Project from Figma node `I2167:9076;214:1019` | `public/assets/homepage/awards/top-project.jpg`
- [x] T005 [P] Download award card image — Top Project Leader from Figma node `I2167:9077;214:1019` | `public/assets/homepage/awards/top-project-leader.jpg`
- [x] T006 [P] Download award card image — Best Manager from Figma node `I2167:9078;214:1019` | `public/assets/homepage/awards/best-manager.jpg`
- [x] T007 [P] Download award card image — Signature 2025 Creator from Figma node `I2167:9079;214:1019` | `public/assets/homepage/awards/signature-2025-creator.jpg`
- [x] T008 [P] Download award card image — MVP from Figma node `I2167:9080;214:1019` | `public/assets/homepage/awards/mvp.jpg`
- [x] T009 [P] Download Kudos section background image from Figma node `3390:10349` BG layer | `public/assets/homepage/images/kudos-bg.jpg`
- [x] T010 [P] Download ROOT FURTHER content block logo (290×134) from Figma node within `5001:14827` | `public/assets/homepage/images/root-further-content-logo.png`
- [x] T011 [P] Download all icon SVGs: bell (`I2167:9091;186:2101`), user avatar (`I2167:9091;186:1597`), arrow-up-right, widget pen + SAA (from `5022:15169`), kudos S* icon | `public/assets/homepage/icons/`
- [ ] T012 [P] Obtain Digital Numbers font file from design team | `public/fonts/digital-numbers.woff2`
- [ ] T013 [P] Obtain SVN-Gotham font file from design team | `public/fonts/svn-gotham.woff2`

**Checkpoint**: All assets committed to `public/assets/homepage/` and `public/fonts/`

---

## Phase 1: Setup (shared infrastructure — unblocks all user story phases)

**Purpose**: Testing infrastructure, CSS tokens, TypeScript types, Cloudflare binding, API route scaffolding, directory structure, shared Icon component.

**CRITICAL**: No user story work can begin until this phase is complete.

- [x] T014 Install testing dependencies: `yarn add -D vitest @vitest/coverage-v8 @testing-library/react @testing-library/user-event jsdom`; create `vitest.config.ts`; add `"test": "vitest"` and `"test:coverage": "vitest run --coverage"` scripts | `package.json`, `vitest.config.ts`
- [x] T015 [P] Add `SAA_EVENT_TARGET_DATETIME` to `wrangler.jsonc` — top-level `"vars"` block and inside `staging` and `production` env blocks; then run `yarn cf-typegen` to regenerate `cloudflare-env.d.ts` | `wrangler.jsonc`, `cloudflare-env.d.ts`
- [x] T016 [P] Add CSS custom properties/tokens to `src/app/globals.css`: (a) update `--color-bg-header` from `rgba(11,15,18,0.8)` to `rgba(16,20,23,0.8)`; (b) add all new Homepage SAA design tokens (`--color-bg-kudos-card`, `--color-primary-gold`, `--color-primary-gold-glow`, `--color-btn-primary-bg`, `--color-btn-secondary-bg`, `--color-text-primary-on-btn`, `--color-border-gold`, `--color-border-award-card`, `--color-border-divider`, `--color-notification-badge`, `--color-kudos-text`, `--color-countdown-digit-bg`, `--shadow-award-card`, `--shadow-award-card-hover`, `--shadow-widget-btn`, `--shadow-footer-nav-active`) | `src/app/globals.css`
- [x] T017 [P] Register Digital Numbers and SVN-Gotham fonts via `next/font/local` in `src/app/layout.tsx` with CSS variable names `--font-digital-numbers` and `--font-gotham`; add `TODO(fonts)` placeholder comments until font files are available from design team | `src/app/layout.tsx`
- [x] T018 [P] Create TypeScript types in `src/features/homepage/types.ts`: `AwardCategory`, `EventConfig`, `KudosPromo`, `RootFurtherContent`, `User` | `src/features/homepage/types.ts`
- [x] T019 [P] Create directory structure: `src/features/homepage/components/`, `src/features/homepage/hooks/`, `src/features/homepage/services/`; create empty index files to establish module boundaries | `src/features/homepage/`
- [x] T020 [P] Create scaffold (typed stubs returning mock data) for all API route handlers: `src/app/api/awards/categories/route.ts`, `src/app/api/event/config/route.ts`, `src/app/api/kudos/promo/route.ts`, `src/app/api/content/homepage/route.ts`, `src/app/api/notifications/route.ts` | `src/app/api/`
- [x] T021 [P] Create service stubs returning static mock data: `src/features/homepage/services/award-service.ts`, `src/features/homepage/services/event-service.ts`, `src/features/homepage/services/kudos-service.ts`, `src/features/homepage/services/homepage-content-service.ts` | `src/features/homepage/services/`
- [x] T022 Create `src/components/ui/Icon.tsx` — implement all required icon names (`ArrowUpRight`, `Bell`, `UserAvatar`, `ChevronDown`, `Hamburger`, `Close`, `WidgetPen`, `WidgetSAA`, `LogoSAA`, `FlagVN`); handle both inline SVG and `next/image`-based icons uniformly per TR-006 | `src/components/ui/Icon.tsx`

**Checkpoint**: `yarn tsc --noEmit` and `yarn lint` pass with no errors. `yarn test` runs (even with 0 tests).

---

## Phase 2: Foundation — Award Navigation (P1) — US1 MVP

**Goal**: Awards section visible with static mock data; all 6 award cards render; "Chi tiết" links navigate to `/awards-information#[slug]`; empty state handled. Deploy this alone to validate the core user journey.

**Independent Test**: Deploy the page with static data. Verify hero content renders, award cards are visible, and clicking "Chi tiết" navigates to the correct Awards Information page section.

### Components (US1)

- [x] T023 [US1] Implement `src/features/homepage/services/award-service.ts` with static mock data for all 6 awards (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP) matching `AwardCategory` type | `src/features/homepage/services/award-service.ts`
- [x] T024 [P] [US1] Implement `src/app/api/awards/categories/route.ts` — thin controller calling `fetchAwardCategories()`, returning `NextResponse.json(awards)` | `src/app/api/awards/categories/route.ts`
- [x] T025 [P] [US1] Create `src/features/homepage/components/AwardCard.tsx` (Server Component) — `next/image` 336×336 with `border: 0.955px solid #FFEA9E`, `border-radius: 24px`, `mix-blend-screen`, `box-shadow: var(--shadow-award-card)`, Tailwind `group`/`group-hover:shadow-[var(--shadow-award-card-hover)]` for hover lift, gold title, `line-clamp-2` description (FR-008), `<Link href="/awards-information#${award.slug}">` with `aria-label="Xem chi tiết giải ${award.name}"` | `src/features/homepage/components/AwardCard.tsx`
- [x] T026 [US1] Create `src/features/homepage/components/AwardCardImage.tsx` (Client Component) — thin wrapper around `next/image` handling `onError` to show dark placeholder div with award name text; keeps `AwardCard` as Server Component | `src/features/homepage/components/AwardCardImage.tsx`
- [x] T027 [US1] Create `src/features/homepage/components/AwardsSection.tsx` (Server Component) — section header with caption "Sun* annual awards 2025", `1px #2E3940` divider, gold heading "Hệ thống giải thưởng" (57px Montserrat), subtitle text; responsive grid `grid-cols-2 lg:grid-cols-3` with gap-80; empty state `<p>Chưa có hạng mục giải thưởng.</p>` when `awards.length === 0` | `src/features/homepage/components/AwardsSection.tsx`
- [x] T028 [US1] Create minimal `src/app/page.tsx` rendering `<AwardsSection awards={awards} />` with placeholder `<header>` and `<footer>` stubs; add parallel data fetches via `Promise.all` | `src/app/page.tsx`

### Tests (US1)

- [x] T029 [P] [US1] Write component tests for `AwardCard.tsx`: assert "Chi tiết" link `href` equals `/awards-information#${award.slug}`; assert `aria-label` on link is present; assert description has `line-clamp-2` class | `src/features/homepage/components/AwardCard.test.tsx`
- [x] T030 [P] [US1] Write component tests for `AwardsSection.tsx`: renders 6 cards with mock data; renders empty state message when `awards=[]` | `src/features/homepage/components/AwardsSection.test.tsx`

**Checkpoint**: US1 complete and independently testable — all 5 acceptance scenarios verifiable in browser.

---

## Phase 3: US2 — Real-Time Countdown Timer (P1)

**Goal**: Live countdown running from `SAA_EVENT_TARGET_DATETIME` Cloudflare binding; auto-updates every 60 seconds; "Coming soon" hidden when event starts; graceful fallback for invalid/missing env var.

**Independent Test**: Set `SAA_EVENT_TARGET_DATETIME` to 5 minutes in the future. Verify the countdown updates in real-time and "Coming soon" hides when time is reached.

### Components (US2)

- [x] T031 [US2] Implement `src/features/homepage/services/event-service.ts` — `parseTargetDatetime(raw: string | undefined): string` with graceful fallback (returns empty string + logs server-side warning); `fetchEventConfig()` returning mock `EventConfig` with static venue/date/time display strings | `src/features/homepage/services/event-service.ts`
- [x] T032 [US2] Implement `src/app/api/event/config/route.ts` — reads `SAA_EVENT_TARGET_DATETIME` via `getCloudflareContext()` from `@opennextjs/cloudflare` (never `process.env`), calls `parseTargetDatetime()`, returns `EventConfig` as `NextResponse.json()` | `src/app/api/event/config/route.ts`
- [x] T033 [P] [US2] Create `src/features/homepage/hooks/use-countdown.ts` (Client Hook) — `useCountdown(targetDatetime: string): CountdownResult`; 60,000ms `setInterval` (TR-001); returns `{ days, hours, minutes, isStarted: true }` + all zeros when target reached or invalid; zero-pads in component not hook | `src/features/homepage/hooks/use-countdown.ts`
- [x] T034 [US2] Create `src/features/homepage/components/CountdownTimer.tsx` (Client Component, lazy-loaded via `next/dynamic`) — 3 digit tile units (DAYS, HOURS, MINUTES); each tile `51×82px`, `backdrop-filter: blur(16.64px)`, `opacity: 0.5`, `border: 0.5px solid #FFEA9E`, `border-radius: 8px`, `style={{ background: 'var(--color-countdown-digit-bg)' }}`; Digital Numbers font (fallback `font-mono`) ~49px; `aria-live="polite"` wrapper; "Coming soon" label conditionally rendered above countdown when `!isStarted` | `src/features/homepage/components/CountdownTimer.tsx`
- [x] T035 [P] [US2] Create `src/features/homepage/components/HeroBackground.tsx` — homepage-specific gradient overlay (fork of `KeyVisualBackground`); `linear-gradient(12deg, #00101A 23.7%, ...)` — distinct from login gradient; separate `<div>` layers with inline `style` for multi-stop gradient | `src/features/homepage/components/HeroBackground.tsx`
- [x] T036 [US2] Create `src/features/homepage/components/HeroSection.tsx` (Server Component) — ROOT FURTHER logo (`next/image` with `priority`, 451×200px), `HeroBackground`, conditional "Coming soon" label, `CountdownTimer` (receives `targetDatetime` prop), event info block (date/time/venue/livestream from `EventConfig`), CTA buttons as `<Link>` from `next/link` styled to look like buttons (NOT `<Button>` component — these are navigations); "ABOUT AWARDS" → `href="/awards-information"`, "ABOUT KUDOS" → `href="/kudos"` | `src/features/homepage/components/HeroSection.tsx`
- [x] T037 [US2] Update `src/app/page.tsx` — read `SAA_EVENT_TARGET_DATETIME` directly via `getCloudflareContext()` in page.tsx (Server Component); pass `targetDatetime` prop to `HeroSection`; render `HeroSection` above `AwardsSection` | `src/app/page.tsx`

### Tests (US2)

- [x] T038 [P] [US2] Write unit tests for `use-countdown.ts`: target in future → correct days/hours/minutes; target in past → `isStarted: true` + all zeros; invalid string → zeros + `isStarted: true` + no throw; interval fires after 60s using `vi.useFakeTimers()` | `src/features/homepage/hooks/use-countdown.test.ts`
- [x] T039 [P] [US2] Write unit tests for `event-service.ts`: `parseTargetDatetime()` with valid ISO-8601, invalid string, undefined, empty string | `src/features/homepage/services/event-service.test.ts`
- [x] T040 [P] [US2] Write component tests for `CountdownTimer.tsx`: renders 3 units (DAYS, HOURS, MINUTES); hides "Coming soon" when `isStarted=true`; `aria-live="polite"` region present in DOM | `src/features/homepage/components/CountdownTimer.test.tsx`

**Checkpoint**: US2 complete — countdown visible, auto-updating; "Coming soon" conditional on event state.

---

## Phase 4: US3 — Sticky Header Navigation (P1)

**Goal**: Full sticky header persisting across all scroll positions; active nav link highlighted; mobile hamburger overlay; language selector, notification button, user avatar menu integrated.

**Independent Test**: Load the homepage and scroll down. Verify the header remains visible, the active link is highlighted, and clicking links navigate correctly.

### Components (US3)

- [x] T041 [US3] Create `src/components/layout/NotificationButton.tsx` (Client Component) — stub: renders bell icon (`Icon name="Bell"`) with red badge dot (8×8px, `#FF0000`) when `unreadCount > 0`; manages `isNotificationPanelOpen` local state; renders notification panel stub on open; `aria-label="Thông báo"`, badge `aria-label="Có thông báo chưa đọc"` when visible | `src/components/layout/NotificationButton.tsx`
- [x] T042 [P] [US3] Create `src/components/layout/UserAvatarMenu.tsx` (Client Component) — stub: user avatar button with `border: 1px solid #998C5F`; manages `isMenuOpen` local state; dropdown items "Profile" → `href="/profile"`, "Sign out" (calls Supabase sign-out), "Admin Dashboard" → `href="/admin"` only when `user.role === 'admin'`; close on outside click | `src/components/layout/UserAvatarMenu.tsx`
- [x] T043 [P] [US3] Create `src/components/layout/MobileNav.tsx` (Client Component) — full-screen overlay (`position: fixed; inset: 0; z-index: 100`), dark navy background (`#00101A` at 95% opacity), gold accent nav links; `aria-modal="true"`, `role="dialog"`, `aria-label="Navigation menu"`; focus trap via `useEffect` focusing first nav item when opened; hamburger `Icon name="Hamburger"` when closed / `Icon name="Close"` when open; closes on nav link click or backdrop click; standard pattern since no Figma design exists (FR-014) | `src/components/layout/MobileNav.tsx`
- [x] T044 [US3] Create `src/components/layout/AppHeader.tsx` (Client Component, lazy-loaded via `next/dynamic` with `ssr: false`) — sticky `position: sticky; top: 0; z-index: 50; height: 80px; padding: 12px 144px` (desktop), responsive; nav links: "About SAA 2025" `href="/"` selected state (gold text + underline) with `onClick={() => window.scrollTo(0, 0)}`, "Awards Information" `href="/awards-information"`, "Sun* Kudos" `href="/kudos"`; integrates `LanguageSelector` (reused from `src/features/auth/components/LanguageSelector.tsx`), `NotificationButton`, `UserAvatarMenu` (conditionally when `user !== null`); `selectedLang` initialized from `localStorage.getItem('saa_lang')` in `useEffect`; mobile: hide nav + controls below `md` breakpoint, show hamburger that opens `MobileNav` | `src/components/layout/AppHeader.tsx`
- [x] T045 [US3] Update `src/app/page.tsx` — fetch user session via Supabase `createClient()` from `@/libs/supabase/server`; fetch unread notification count; render `AppHeader` (via `next/dynamic`) passing `user` and `unreadNotificationCount` props; handle unauthenticated state (session null → header renders without bell and user avatar) | `src/app/page.tsx`

### Tests (US3)

- [x] T046 [P] [US3] Write component tests for `AppHeader.tsx`: "About SAA 2025" nav link has selected styles (gold class + underline class); language selector renders; notification badge shows when `unreadNotificationCount > 0`; badge hidden when `unreadNotificationCount === 0`; hamburger button visible at mobile viewport | `src/components/layout/AppHeader.test.tsx`

**Checkpoint**: US3 complete — header sticky, active state correct, mobile hamburger functional.

---

## Phase 5: US4 — Sun* Kudos Section Discovery (P2)

**Goal**: Kudos promotional section renders with all required content elements; "Chi tiết" button navigates to Kudos page.

**Independent Test**: Render only the Kudos section with static content. Verify all text, image, and button render correctly and clicking "Chi tiết" navigates to the Kudos page.

### Components (US4)

- [x] T047 [US4] Implement `src/features/homepage/services/kudos-service.ts` with static mock data matching `KudosPromo` type (caption, title, description, backgroundImageUrl, ctaLink) | `src/features/homepage/services/kudos-service.ts`
- [x] T048 [P] [US4] Implement `src/app/api/kudos/promo/route.ts` — calls `fetchKudosPromo()`, returns `NextResponse.json(kudosPromo)` | `src/app/api/kudos/promo/route.ts`
- [x] T049 [US4] Create `src/features/homepage/components/KudosSection.tsx` (Server Component) — dark card (`1120×500px`, `background: #0F0F0F`, `border-radius: 16px`); background image via `next/image`; content column: "Phong trào ghi nhận" caption (gold), "Sun* Kudos" title (gold, Montserrat), description text (white); KUDOS wordmark column: kudos S* icon + SVN-Gotham font text (fallback `sans-serif`); "Chi tiết" button as `<Link href={kudosPromo.ctaLink}>` styled as button | `src/features/homepage/components/KudosSection.tsx`
- [x] T050 [US4] Update `src/app/page.tsx` — fetch `kudosPromo` from service; render `<KudosSection kudosPromo={kudosPromo} />` after `AwardsSection` | `src/app/page.tsx`

**Checkpoint**: US4 complete — Kudos section discoverable and "Chi tiết" navigates correctly.

---

## Phase 6: US5 — Language Switching (P2)

**Goal**: VN/EN language toggle in header switches all UI text; selection persisted to `localStorage`.

**Independent Test**: Click the VN/EN toggle in the header. Verify the interface text changes to the selected language.

### Components (US5)

- [x] T051 [US5] Wire `LanguageSelector` (reused from `src/features/auth/components/LanguageSelector.tsx`) into `AppHeader` — `selectedLang` state initialized from `localStorage.getItem('saa_lang')` in `useEffect` (avoids SSR mismatch); persist selection to `localStorage` with key `saa_lang`; update header content strings on language change | `src/components/layout/AppHeader.tsx`
- [x] T052 [P] [US5] Create `src/features/homepage/components/RootFurtherContent.tsx` (Server Component) — ROOT FURTHER content logo (290×134, `next/image`), paragraph text blocks from `RootFurtherContent.paragraphs`, centered quote; supports VN/EN locale prop | `src/features/homepage/components/RootFurtherContent.tsx`
- [x] T053 [US5] Implement `src/features/homepage/services/homepage-content-service.ts` with mock `RootFurtherContent` data (paragraphs + quote) for both VN/EN | `src/features/homepage/services/homepage-content-service.ts`
- [x] T054 [P] [US5] Implement `src/app/api/content/homepage/route.ts` — calls `fetchHomepageContent()`, returns `NextResponse.json(content)` | `src/app/api/content/homepage/route.ts`
- [x] T055 [US5] Update `src/app/page.tsx` — fetch `homepageContent` from service; render `<RootFurtherContent content={homepageContent} />` between `HeroSection` and `AwardsSection`; add `aria-live` announcement region for language changes in `AppHeader` | `src/app/page.tsx`

**Checkpoint**: US5 complete — language switcher toggles UI, persists across page loads.

---

## Phase 7: US6 — Notifications (P2)

**Goal**: Notification bell in header shows red badge when unread count > 0; clicking opens notification panel stub.

**Independent Test**: Log in as a user with unread notifications. Verify the badge appears on the bell icon.

### Components (US6)

- [x] T056 [US6] Implement `src/app/api/notifications/route.ts` — authenticated route; reads user session via Supabase `createClient()`; queries unread notification count; returns `{ unreadCount: number }` | `src/app/api/notifications/route.ts`
- [x] T057 [US6] Fully implement `src/components/layout/NotificationButton.tsx` — wire real `unreadCount` prop from server-fetched count; notification panel stub is acceptable for this ticket; confirm panel content is a separate feature (Open Question #6) | `src/components/layout/NotificationButton.tsx`

**Checkpoint**: US6 complete — badge shows/hides based on real unread count.

---

## Phase 8: US7 — User Account Menu (P2)

**Goal**: User avatar dropdown shows Profile, Sign out, and optionally Admin Dashboard based on role.

**Independent Test**: Log in as a regular user and as an admin. Verify the dropdown shows the correct options for each role.

### Components (US7)

- [x] T058 [US7] Fully implement `src/components/layout/UserAvatarMenu.tsx` — complete admin branch: show "Admin Dashboard" `href="/admin"` only when `user.role === 'admin'`; implement sign-out by calling Supabase auth sign-out via Server Action in `src/features/auth/actions.ts`; close dropdown on outside click | `src/components/layout/UserAvatarMenu.tsx`

**Checkpoint**: US7 complete — role-based dropdown correct; sign-out functional.

---

## Phase 9: US8 — Floating Widget Button (P3)

**Goal**: Gold pill-shaped floating button fixed at bottom-right; visible at all scroll positions; click opens quick-action menu.

**Independent Test**: Render the homepage and verify the floating widget button is visible in the lower-right area. Click it and verify the action menu opens.

### Components (US8)

- [x] T059 [US8] Create `src/features/homepage/components/FloatingWidget.tsx` (Client Component, lazy-loaded via `next/dynamic` with `ssr: false`) — `position: fixed; bottom: 2rem; right: 1.25rem`; `106×64px` gold pill button (`box-shadow: var(--shadow-widget-btn)`); pen icon (`Icon name="WidgetPen"`) + SAA icon (`Icon name="WidgetSAA"`); manages `isWidgetMenuOpen` local state; click opens quick-action menu (write Kudos + view SAA regulations); `aria-label="Truy cập nhanh"` | `src/features/homepage/components/FloatingWidget.tsx`
- [x] T060 [US8] Update `src/app/page.tsx` — import `FloatingWidget` via `next/dynamic` with `ssr: false`; render fixed at page level below all sections | `src/app/page.tsx`

**Checkpoint**: US8 complete — widget button visible at all scroll positions; quick-action menu opens.

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: All edge cases handled; SEO metadata; accessibility complete; loading states; error boundaries; responsive verification; performance optimization; E2E smoke tests.

- [x] T061 Verify and finalize SEO `metadata` export in `src/app/page.tsx`: `title: "Sun* Annual Awards 2025 | ROOT FURTHER"`, `description`, `openGraph.title`, `openGraph.description`, `openGraph.images: [{ url: "/assets/homepage/images/hero-bg.jpg" }]` per TR-009 | `src/app/page.tsx`
- [x] T062 [P] Create `src/app/loading.tsx` — full-page skeleton with `#00101A` background and `animate-pulse` placeholders for header, hero area, and awards grid | `src/app/loading.tsx`
- [x] T063 [P] Create `src/app/error.tsx` — brand-aesthetic error page showing "Đã có lỗi xảy ra" with a refresh button | `src/app/error.tsx`
- [x] T064 [P] Add `placeholder="blur"` with dark `blurDataURL` to all `next/image` instances in `AwardCard.tsx` and `AwardCardImage.tsx` for loading skeleton states | `src/features/homepage/components/AwardCard.tsx`, `src/features/homepage/components/AwardCardImage.tsx`
- [x] T065 [P] Add `priority` prop to hero background image (`HeroBackground.tsx`) and ROOT FURTHER logo (`HeroSection.tsx`) for LCP optimization per TR-003 | `src/features/homepage/components/HeroBackground.tsx`, `src/features/homepage/components/HeroSection.tsx`
- [x] T066 [P] Create `src/components/layout/HomepageFooter.tsx` (Server Component) — `flex justify-between`, `padding: 40px 90px`, `border-top: 1px solid #2E3940`; left group: SAA logo (69×64, `next/image`) + 4 nav links with gap-48 ("About SAA 2025" `href="/"`, "Awards Information" `href="/awards-information"`, "Sun* Kudos" `href="/kudos"`, "Tiêu chuẩn chung" `href="#"` with `{/* TODO: replace href with final route once defined by back-end team — FR-013 */}`); right: copyright "Bản quyền thuộc về Sun* © 2025" (Montserrat Alternates) | `src/components/layout/HomepageFooter.tsx`
- [x] T067 [P] Implement fallback for missing `SAA_EVENT_TARGET_DATETIME` env var — in `src/app/page.tsx`, if `targetDatetime` is undefined pass empty string; `useCountdown` returns `{ isStarted: true, days: 0, hours: 0, minutes: 0 }`; log structured server-side warning (not `console.log`) | `src/app/page.tsx`
- [x] T068 [P] Update `src/app/page.tsx` — wire full page layout: `AppHeader` + `HeroSection` + `RootFurtherContent` + `AwardsSection` + `KudosSection` + `HomepageFooter` + `FloatingWidget`; confirm all parallel `Promise.all` fetches; confirm `next/dynamic` imports for `AppHeader`, `CountdownTimer`, `FloatingWidget` | `src/app/page.tsx`
- [x] T069 Accessibility audit — verify: `<nav aria-label="Main navigation">` wrapping header nav links, `aria-live="polite"` on countdown region, `aria-label` on all icon-only buttons (bell, hamburger, close, widget), focus ring (`outline: 2px solid #FFEA9E; outline-offset: 2px`) on all interactive elements, minimum 44×44px touch targets for all buttons, keyboard navigation through all sections, language switcher `aria-live` announcement region | all component files
- [ ] T070 [P] Responsive layout verification — test at 375px, 768px, 1440px: award grid `grid-cols-2` on tablet/mobile, `grid-cols-3` on desktop; header hamburger visible below `md` breakpoint (768px); hero and kudos sections layout correct at each breakpoint | visual test
- [ ] T071 [P] Write Playwright E2E smoke tests: load `/`; assert `<title>` contains "Sun Annual Awards 2025"; assert 6 award cards present; assert countdown timer visible in DOM; scroll to bottom and assert header still in viewport (sticky test); click "Chi tiết" on Top Talent → assert URL is `/awards-information#top-talent`; resize to 375px → assert hamburger visible → click → assert overlay visible | `e2e/homepage.spec.ts`
- [ ] T072 [P] Run Lighthouse on staging; verify LCP < 2.5s, CLS < 0.1, FID < 100ms (TR-003); run `yarn tsc --noEmit` and `yarn lint` for final clean pass | CI / staging environment

**Checkpoint**: All phases complete — homepage fully implemented, tested, and production-ready.

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 0 (Assets)     ──────────────────────┐
                                            │
Phase 1 (Setup) ──────────────────────┐    │ (assets used in components)
                                      │    │
Phase 2 (US1 - Awards) ◄─────────────┤    │ depends on: Phase 1 complete
Phase 3 (US2 - Countdown) ◄──────────┤    │ depends on: Phase 1 complete
Phase 4 (US3 - Header) ◄─────────────┤    │ depends on: Phase 1 complete
                                      │    │
Phase 5 (US4 - Kudos) ◄──────────────┤    │ depends on: Phase 1 complete
Phase 6 (US5 - Language) ◄───────────┤    │ depends on: Phase 4 (AppHeader)
Phase 7 (US6 - Notifications) ◄──────┤    │ depends on: Phase 4 (AppHeader)
Phase 8 (US7 - User Menu) ◄──────────┘    │ depends on: Phase 4 (AppHeader)
                                           │
Phase 9 (US8 - Widget) ◄──── Phase 1 only │
                                           │
Phase 10 (Polish) ◄──────── all phases + Phase 0 assets
```

- **Phase 0 (Assets)**: No dependencies — start immediately; runs in parallel with Phase 1
- **Phase 1 (Setup)**: No code dependencies — start immediately; runs in parallel with Phase 0
- **Phase 2, 3, 4, 5, 9 (User Stories)**: All depend on Phase 1 completion; can start in parallel after Phase 1
- **Phase 6, 7, 8 (Header Extensions)**: Depend on Phase 4 (`AppHeader` created) — extend it
- **Phase 10 (Polish)**: Depends on all user story phases being complete

### Within Each Phase

- Tasks marked `[P]` can run in parallel (different files, no dependencies on each other)
- Route handler tasks can run in parallel with component tasks (different files)
- Service implementation tasks can run in parallel with component tasks

### Parallel Opportunities

**Immediate parallel work (Day 1)**:
- T001–T013 (asset downloads) can all run in parallel
- T014–T022 (Phase 1 setup) can mostly run in parallel after T014 (testing deps must install first)

**After Phase 1 complete**:
- T023–T030 (US1 Awards) in parallel with T031–T040 (US2 Countdown) in parallel with T041–T046 (US3 Header)

**After Phase 4 (AppHeader exists)**:
- T051–T055 (US5 Language), T056–T057 (US6 Notifications), T058 (US7 User Menu) can run in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 0 (assets) + Phase 1 (setup)
2. Complete Phase 2 (US1 — Award Navigation, P1) + Phase 3 (US2 — Countdown, P1) + Phase 4 (US3 — Sticky Header, P1)
3. **STOP and VALIDATE**: All 3 P1 user stories independently testable; deploy to staging
4. Proceed to Phase 5–9 (P2 and P3 user stories) if P1 is green
5. Complete Phase 10 (Polish) before production release

### MVP Scope (P1 tasks only)

Tasks T001–T046 cover the full MVP:
- Phase 0: T001–T013 (assets)
- Phase 1: T014–T022 (setup)
- Phase 2: T023–T030 (US1 — award navigation)
- Phase 3: T031–T040 (US2 — countdown)
- Phase 4: T041–T046 (US3 — sticky header)

### Incremental Delivery

1. Phase 0 + Phase 1 → Foundation ready
2. Phase 2 → Award section live → deploy + validate
3. Phase 3 → Countdown live → deploy + validate
4. Phase 4 → Header complete → deploy + validate
5. Phases 5–9 → Full P2/P3 features → deploy + validate
6. Phase 10 → Polish → production release

---

## Test Criteria Per User Story

| User Story | Priority | Independent Test | Key Assertions |
|------------|----------|-----------------|----------------|
| US1 — Award Navigation | P1 | Deploy with static data; verify award cards visible | 6 cards render; "Chi tiết" href = `/awards-information#[slug]`; empty state handled |
| US2 — Countdown Timer | P1 | Set env var 5 min future; verify live update | Days/Hours/Minutes display; auto-updates every 60s; "Coming soon" hides at zero |
| US3 — Sticky Header | P1 | Scroll down; verify header persists | Sticky CSS; "About SAA 2025" selected state; mobile hamburger at < 768px |
| US4 — Kudos Discovery | P2 | Render Kudos section with static data | All content elements visible; "Chi tiết" → Kudos page |
| US5 — Language Switch | P2 | Click VN/EN toggle; verify text changes | Language selector visible; text switches; persists in localStorage |
| US6 — Notifications | P2 | Login with unread notifications; verify badge | Badge shows when `unreadCount > 0`; hides when `0` |
| US7 — User Menu | P2 | Login as regular + admin; verify dropdown | Regular: Profile + Sign out; Admin: + Admin Dashboard |
| US8 — Widget Button | P3 | Render page; verify bottom-right button | Fixed position visible; click opens quick-action menu |

---

## Notes

- Commit after each phase or logical group of tasks
- Run `yarn tsc --noEmit` and `yarn lint` before marking a phase complete
- Run `yarn test` before moving to the next phase
- Mark tasks complete as you go: change `[ ]` to `[x]`
- The `LanguageSelector` component is reused from `src/features/auth/components/LanguageSelector.tsx` — do NOT create a new one
- Hero CTA buttons ("ABOUT AWARDS", "ABOUT KUDOS") MUST be `<Link>` from `next/link`, NOT `<Button>` component (which is a `<button>` for click handlers) — critical to avoid the anti-pattern `<button onClick={() => router.push(...)}>` for navigation
- `SAA_EVENT_TARGET_DATETIME` MUST be accessed via `getCloudflareContext()` from `@opennextjs/cloudflare` — NEVER via `process.env`
- `AppHeader`, `CountdownTimer`, `FloatingWidget` MUST be imported via `next/dynamic` with `ssr: false` (they use browser APIs)
- Font fallbacks: use `font-mono` for Digital Numbers, `sans-serif` for SVN-Gotham; add `// TODO(fonts): replace with next/font/local once font files provided by design team` at each use site
- "Tiêu chuẩn chung" footer link uses `href="#"` placeholder with TODO comment until back-end team defines the route (FR-013)
- Open Question #6 (notification panel content): stub is acceptable for this ticket — confirm with product before Phase 7
- Open Question #8 (mobile hamburger design): implement standard dark overlay pattern; flag for design review before Phase 4 merges