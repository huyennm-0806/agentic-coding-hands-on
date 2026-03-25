# Tasks: Countdown - Prelaunch Page

**Frame**: `2268:35127-Countdown - Prelaunch page`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4)
- **|**: File path affected by this task

---

## Phase 1: Setup (Asset Preparation)

**Purpose**: Obtain and prepare static assets required by all subsequent phases

- [x] T001 Export background image from Figma using `get_media_files` tool for frame `2268:35129`, optimize to WebP if > 200KB, save to | public/assets/prelaunch/bg-image.jpg
- [x] T002 [P] Obtain Digital Numbers font file from design team OR download DSEG7 Classic fallback (`npm install dseg`, extract woff2), save to | public/fonts/digital-numbers.woff2

**Checkpoint**: Assets ready in `public/` — all subsequent phases can proceed

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Font registration and route shell required by ALL user stories

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Register Digital Numbers font in root layout: uncomment `localFont` import (line 4), uncomment `digitalNumbers` const (lines 30-35), update path to `../../public/fonts/digital-numbers.woff2`, add `${digitalNumbers.variable}` to body className string | src/app/layout.tsx
- [x] T004 Create prelaunch route group directory and page shell: Server Component with `generateMetadata()` returning `{ title: "Sắp diễn ra — Sun Annual Awards 2025", description: "Sự kiện sẽ bắt đầu sau..." }`, read `SAA_EVENT_TARGET_DATETIME` via `getCloudflareContext({ async: true })`, call `parseTargetDatetime()`, render placeholder `<div>` with `targetDatetime` prop ready for PrelaunchCountdown | src/app/(prelaunch)/countdown/page.tsx
- [x] T005 Modify `useCountdown` hook: change `UPDATE_INTERVAL_MS` from `60_000` to `1_000`, add `Math.min(days, 99)` clamping in `computeCountdown` return statement before the return object. Keep existing API shape (`{ days, hours, minutes, isStarted }`) | src/features/homepage/hooks/use-countdown.ts
- [x] T006 [P] Update existing `useCountdown` tests: adjust timer advancement expectations from 60s to 1s intervals, add test case for 99-day clamping (`computeCountdown` with target > 99 days returns `days: 99`), verify all existing tests pass with `yarn test` | src/features/homepage/hooks/use-countdown.test.ts

**Checkpoint**: Font registered, route accessible at `/countdown`, hook updated — user story implementation can begin

---

## Phase 3: User Story 1+2 - View Countdown Timer + Real-time Updates (Priority: P1)

**Goal**: Display a working countdown timer with glassmorphism digit cards that updates every second, showing Days, Hours, Minutes with heading text "Sự kiện sẽ bắt đầu sau"

**Independent Test**: Navigate to `/countdown` with `SAA_EVENT_TARGET_DATETIME` set to a future ISO-8601 datetime → see heading + three countdown units with correct values, updating every second

### Frontend (US1+US2)

- [x] T007 [P] [US1] Create `PrelaunchBackground` Server Component: full-bleed background image via `<Image src="/assets/prelaunch/bg-image.jpg" alt="" fill priority aria-hidden="true" role="presentation" style={{ objectFit: 'cover' }} />`, gradient overlay `<div>` with `linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)`, both absolutely positioned with z-index stacking. Follow `HeroBackground.tsx` pattern. | src/features/homepage/components/PrelaunchBackground.tsx
- [x] T008 [US1] Create `PrelaunchCountdown` Client Component structure: `'use client'` directive, import `useCountdown` from `@/features/homepage/hooks/use-countdown`, import `useRouter` from `next/navigation`. Props: `{ targetDatetime: string }`. Render outer container with `role="timer"` and `aria-live="polite"`. Include `<noscript>` block with text "Vui lòng bật JavaScript để xem đếm ngược". | src/features/homepage/components/PrelaunchCountdown.tsx
- [x] T009 [US1] Implement heading text in PrelaunchCountdown: `<h1>` with text "Sự kiện sẽ bắt đầu sau", styled with Montserrat 36px Bold Italic (`fontFamily: 'var(--font-montserrat), Montserrat, sans-serif'`, `fontSize: 36`, `fontWeight: 700`, `fontStyle: 'italic'`, `lineHeight: '48px'`, `color: '#FFFFFF'`, `textAlign: 'center'`). Desktop uses these values, mobile/tablet applied in Phase 6. | src/features/homepage/components/PrelaunchCountdown.tsx
- [x] T010 [US1] Implement `DigitCard` sub-component inside PrelaunchCountdown: a `<div>` sized 77x123px with glassmorphism styles from design-style.md: `background: linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)`, `opacity: 0.5`, `border: 0.75px solid #FFEA9E`, `borderRadius: 12px`, `backdropFilter: 'blur(25px)'`, `display: flex`, `alignItems: center`, `justifyContent: center`. Inner `<span>` with Digital Numbers font (`fontFamily: 'var(--font-digital-numbers, monospace)'`, `fontSize: 73.73`, `color: '#FFFFFF'`). | src/features/homepage/components/PrelaunchCountdown.tsx
- [x] T011 [US1] Implement `CountdownUnit` sub-component inside PrelaunchCountdown: flex column with gap 21px, containing a digit row (flex row, gap 21px, two `DigitCard` components showing tens and ones digits via `zeroPad()`) and a label `<span>` (Montserrat 36px Bold, white, text-align left). Add `aria-label` to each unit container (e.g., `aria-label="${value} days"`). | src/features/homepage/components/PrelaunchCountdown.tsx
- [x] T012 [US1] Assemble countdown row in PrelaunchCountdown: flex row with gap 60px containing 3 `CountdownUnit` instances for Days/Hours/Minutes. Wire `useCountdown(targetDatetime)` hook, pass `days`/`hours`/`minutes` to respective units. Wrap heading + countdown row in flex column with gap 24px, centered. | src/features/homepage/components/PrelaunchCountdown.tsx
- [x] T013 [US2] Add client-side redirect on countdown expiry: in PrelaunchCountdown, use `useEffect` watching `isStarted` from `useCountdown`. When `isStarted` becomes `true`, call `router.push('/')` via `useRouter()` from `next/navigation`. | src/features/homepage/components/PrelaunchCountdown.tsx
- [x] T014 [US1] Wire PrelaunchBackground and PrelaunchCountdown into page: import both components, render PrelaunchBackground as absolute layer, PrelaunchCountdown as relative z-10 content centered with `min-h-screen flex items-center justify-center`. Pass `targetDatetime` prop. Page container: `bg-[#00101A] relative min-h-screen overflow-hidden`. | src/app/(prelaunch)/countdown/page.tsx

**Checkpoint**: US1+US2 complete — countdown page shows correct values, updates every second, redirects when expired

---

## Phase 4: User Story 3 - Event Start Redirect via Middleware (Priority: P2)

**Goal**: Gate all site routes to `/countdown` when event hasn't started; redirect `/countdown` → `/` when event has started

**Independent Test**: Set `SAA_EVENT_TARGET_DATETIME` to a future time → visit `/` → get redirected to `/countdown`. Set to a past time → visit `/countdown` → get redirected to `/`.

### Middleware (US3)

- [x] T015 [US3] Add prelaunch gating logic to middleware: after existing session refresh block, read `process.env.SAA_EVENT_TARGET_DATETIME`, parse with `new Date()`. If invalid/empty → skip prelaunch logic entirely. Compute `isPrelaunch = targetDate.getTime() > Date.now()`. Define exclude paths: `/countdown`, `/login`, `/auth/callback`. Use `pathname.startsWith('/api/')` for API exclusion. If `isPrelaunch && !excluded` → `NextResponse.redirect(new URL('/countdown', request.url))`. If `!isPrelaunch && pathname === '/countdown'` → `NextResponse.redirect(new URL('/', request.url))`. Otherwise continue to existing auth logic. | src/middleware.ts

**Checkpoint**: US3 complete — prelaunch gating works bidirectionally, API routes and auth routes excluded

---

## Phase 5: User Story 4 - Responsive Display (Priority: P2)

**Goal**: Countdown page renders correctly at 375px (mobile), 768px (tablet), and 1440px (desktop) with appropriately scaled elements

**Independent Test**: Open `/countdown` → resize browser to 375px, 768px, 1440px → verify all text readable, cards properly sized, centered layout maintained

### Frontend (US4)

- [x] T016 [US4] Apply mobile-first responsive styles to PrelaunchCountdown: refactor inline styles to use Tailwind responsive classes. **Mobile (default)**: heading `text-xl leading-7 italic`, digit card `w-12 h-[76px]`, digit text `text-[44px]`, label `text-base`, unit gap `gap-5`, card gap `gap-2.5`, container `px-4 py-6`. **Tablet (md:)**: heading `md:text-[28px] md:leading-9`, digit card `md:w-[60px] md:h-24`, digit text `md:text-[56px]`, label `md:text-2xl`, unit gap `md:gap-10`, card gap `md:gap-3.5`, container `md:p-12`. **Desktop (lg:)**: heading `lg:text-4xl lg:leading-[48px]`, digit card `lg:w-[77px] lg:h-[123px]`, digit text `lg:text-[73.73px]`, label `lg:text-4xl`, unit gap `lg:gap-[60px]`, card gap `lg:gap-[21px]`, container `lg:px-36 lg:py-24`. | src/features/homepage/components/PrelaunchCountdown.tsx
- [x] T017 [US4] Add `backdrop-filter` fallback CSS: add `@supports not (backdrop-filter: blur(1px))` rule targeting digit cards with fallback `background: rgba(255, 255, 255, 0.15)` and `border: 0.75px solid rgba(255, 234, 158, 0.6)`. Place in a `<style>` block within PrelaunchCountdown or as a Tailwind `@layer` in globals.css if cleaner. | src/features/homepage/components/PrelaunchCountdown.tsx
- [x] T018 [P] [US4] Verify background image covers correctly at all breakpoints: ensure PrelaunchBackground `<Image>` uses `fill` + `objectFit: cover` + `objectPosition: center` (or adjust position to match design's right-side emphasis). Test at 375px, 768px, 1440px. | src/features/homepage/components/PrelaunchBackground.tsx

**Checkpoint**: US4 complete — responsive at all 3 breakpoints, glassmorphism fallback in place

---

## Phase 6: Digit Animation

**Purpose**: Add smooth digit transition animation per design-style.md (300ms ease-in-out)

- [x] T019 Implement digit change animation in PrelaunchCountdown `DigitCard`: use `key={digit}` on the digit `<span>` to trigger CSS animation on re-mount. Add CSS `@keyframes digitFlip` with `from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); }`. Apply via inline style or Tailwind `animate-` class. Duration: 300ms, easing: ease-in-out. Keep total animation logic ≤ 30 lines. | src/features/homepage/components/PrelaunchCountdown.tsx

---

## Phase 7: Testing

**Purpose**: Unit tests for all new/modified code

### Hook Tests

- [x] T020 [P] Update existing `useCountdown` tests for 1s interval: change all `vi.advanceTimersByTime(60_000)` to `vi.advanceTimersByTime(1_000)` in affected test cases. Add new test: "clamps days at 99 when target is > 99 days away" — set target 150 days in future, assert `days === 99`. Run `yarn test` to verify all pass. | src/features/homepage/hooks/use-countdown.test.ts

### Component Tests

- [x] T021 [P] Write unit tests for PrelaunchCountdown: (1) renders heading "Sự kiện sẽ bắt đầu sau", (2) renders 6 digit cards with correct values for target 5h20m away (expect "00" "05" "20"), (3) renders "00" for all units when target is in the past, (4) has `role="timer"` attribute, (5) has `aria-live="polite"` attribute, (6) calls `router.push('/')` when `isStarted` is true (mock `useRouter`), (7) clamps days display at 99. Use `vi.useFakeTimers()`, mock `next/navigation`, `next/image`. | src/features/homepage/components/__tests__/PrelaunchCountdown.test.tsx

### Middleware Tests

- [x] T022 [P] Write unit tests for middleware prelaunch logic: (1) redirects `/` → `/countdown` when env var is future datetime, (2) redirects `/countdown` → `/` when env var is past datetime, (3) does NOT redirect `/api/event/config` during prelaunch (API excluded), (4) does NOT redirect `/login` during prelaunch, (5) does NOT redirect `/auth/callback` during prelaunch, (6) skips prelaunch logic when env var is empty, (7) skips prelaunch logic when env var is invalid date string. Mock `process.env` per test case. | src/__tests__/middleware.test.ts

### Regression Verification

- [x] T023 Run full test suite `yarn test` to verify no regressions from useCountdown interval change and middleware modification. Confirm all existing homepage CountdownTimer tests still pass.

**Checkpoint**: All tests passing, full coverage of new code

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final SEO, accessibility, and quality verification

- [x] T024 [P] Verify `generateMetadata` in countdown page returns correct title/description for SEO. Ensure `<html lang="vi">` is already set in root layout (it is). | src/app/(prelaunch)/countdown/page.tsx
- [x] T025 [P] Verify all accessibility requirements: `role="timer"`, `aria-live="polite"` on countdown container, `aria-label` on each unit updating dynamically, `aria-hidden="true"` on background image, no keyboard traps (display-only page). Test with screen reader or axe-core.
- [x] T026 Final visual QA: compare rendered page against Figma screenshot at `.momorph/specs/2268:35127-Countdown - Prelaunch page/assets/frame.png`. Verify colors (#00101A bg, #FFEA9E borders, #FFF text), font rendering (Digital Numbers digits, Montserrat heading italic), glassmorphism effect (blur + gradient + opacity), spacing (gap 60px between units, gap 21px between cards, gap 24px heading-to-row).
- [x] T027 Run `yarn lint` and `yarn tsc --noEmit` to verify no lint errors or TypeScript issues in new/modified files.

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup/Assets)
  └──▶ Phase 2 (Foundation: font + route + hook)
        └──▶ Phase 3 (US1+US2: countdown component) ──▶ Phase 6 (animation)
        └──▶ Phase 4 (US3: middleware gating)
        └──▶ Phase 5 (US4: responsive) [depends on Phase 3]
              └──▶ Phase 7 (testing) [depends on Phases 3-6]
                    └──▶ Phase 8 (polish)
```

- **Phase 1**: No dependencies — start immediately
- **Phase 2**: Depends on Phase 1 (assets must exist for font registration)
- **Phase 3**: Depends on Phase 2 (font + route + hook must be ready)
- **Phase 4**: Depends on Phase 2 only (can run in parallel with Phase 3)
- **Phase 5**: Depends on Phase 3 (responsive modifies the component built in Phase 3)
- **Phase 6**: Depends on Phase 3 (animation modifies the component)
- **Phase 7**: Depends on Phases 3-6 (tests cover all implementations)
- **Phase 8**: Depends on Phase 7 (final verification after all code is complete)

### Parallel Opportunities

- **Phase 1**: T001 and T002 can run in parallel (different assets)
- **Phase 2**: T005 and T006 can run in parallel (hook code vs hook tests are different files)
- **Phase 3**: T007 can run in parallel with T008-T012 (background is a separate file from countdown)
- **Phase 4**: Can run entirely in parallel with Phase 3 (middleware is a separate file)
- **Phase 5**: T018 can run in parallel with T016 (background vs countdown responsive)
- **Phase 7**: T020, T021, T022 can all run in parallel (different test files)
- **Phase 8**: T024, T025 can run in parallel (different concerns)

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (assets + foundation)
2. Complete Phase 3 (US1+US2: countdown display + real-time updates)
3. **STOP and VALIDATE**: Navigate to `/countdown` → see working countdown
4. Deploy if ready — this gives a functional prelaunch page even without middleware gating

### Incremental Delivery

1. **Phase 1+2** → Assets + Foundation
2. **Phase 3** → US1+US2 (countdown works) → Test manually → Deploy
3. **Phase 4** → US3 (middleware gating active) → Test redirects → Deploy
4. **Phase 5+6** → US4 + animation (responsive + polish) → Test viewports → Deploy
5. **Phase 7+8** → Tests + final QA → Merge to main

---

## Notes

- Commit after each task or logical group of tasks
- Run `yarn test` before moving to next phase
- T005 (hook modification) affects the existing homepage CountdownTimer — verify homepage still works after change
- The `PrelaunchCountdown.tsx` file will contain sub-components (`DigitCard`, `CountdownUnit`) as private functions within the same file — this keeps it under 300 lines per constitution rule while avoiding unnecessary file proliferation for internal components
- Tasks T008-T013 build up `PrelaunchCountdown.tsx` incrementally — they modify the same file in sequence. Do NOT parallelize these.
- If Digital Numbers font is unavailable in Phase 1, proceed with DSEG7 Classic fallback. The CSS var `--font-digital-numbers` abstraction means the font can be swapped later without code changes.
