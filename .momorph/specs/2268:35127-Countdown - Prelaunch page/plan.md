# Implementation Plan: Countdown - Prelaunch Page

**Frame**: `2268:35127-Countdown - Prelaunch page`
**Date**: 2026-03-13
**Spec**: `specs/2268:35127-Countdown - Prelaunch page/spec.md`

---

## Summary

Create a full-screen prelaunch countdown page that gates access to the entire site before the event starts. The page displays a countdown timer (Days, Hours, Minutes) with glassmorphism digit cards on a dark background with decorative artwork.

**Key finding from codebase research**: ~70% of the infrastructure already exists. The existing `useCountdown` hook, `event-service`, and `/api/event/config` route can be reused or adapted. The main work is creating the prelaunch page route, building a prelaunch-specific countdown component (larger glassmorphism cards), adding middleware-based prelaunch gating, loading the Digital Numbers font, and adding client-side redirect + digit animation.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, Tailwind CSS v4, next/font, next/image
**Database**: N/A (event time from env var `SAA_EVENT_TARGET_DATETIME`)
**Testing**: Vitest + @testing-library/react
**State Management**: React hooks (`useCountdown` — exists, needs minor modification)
**API Style**: REST (existing `/api/event/config` route)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase components, kebab-case modules)
- [x] Uses approved libraries and patterns (next/font, next/image, Tailwind v4)
- [x] Adheres to folder structure guidelines (features/ for logic, app/ for routes)
- [x] Meets security requirements (public page, no auth needed — FR-008)
- [x] Follows testing standards (Vitest unit tests for hook/component)
- [x] Mobile-first responsive approach (Constitution Principle #4)
- [x] Function length ≤ 30 lines (Constitution Clean Code rule)
- [x] File length ≤ 300 lines (Constitution Clean Code rule)
- [x] `generateMetadata` required for all pages (Constitution SEO rule)
- [x] `next/image` with `alt`, `width`/`height` or `fill` (Constitution Performance rule)
- [x] No `any` types (Constitution TypeScript rule)
- [x] Path alias `@/*` for imports (Constitution Import rule)

**Violations**: None

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based in `src/features/homepage/` (reuse existing feature slice)
- **Styling Strategy**: Tailwind utilities + inline styles for Figma-exact values (consistent with existing codebase pattern — see `CountdownTimer.tsx`, `HeroSection.tsx`)
- **Data Fetching**: Server Component reads `SAA_EVENT_TARGET_DATETIME` env var via `getCloudflareContext()` and `parseTargetDatetime()` (existing pattern from `src/app/page.tsx`), passes to Client Component as prop. **No client-side fetch needed** — this means FR-009 (loading state) and FR-010 (error state) are handled by the server: if env var is missing/invalid, `parseTargetDatetime()` returns `''`, and the page either shows `00 00 00` or redirects to homepage (depending on middleware logic).
- **Font Strategy**: Digital Numbers font loaded via `next/font/local`. The TODO at `layout.tsx:30-35` shows this is already planned. **Decision tree**: (1) If font file is provided → use `next/font/local`. (2) If not → download DSEG7 Classic (OFL-licensed, npm package `dseg`) and register as local font with `--font-digital-numbers` variable. Either way, the CSS var approach remains the same.

### Backend Approach

- **No new API needed** — `/api/event/config` already exists and returns `targetDatetime`
- **Middleware enhancement** — add prelaunch redirect logic to existing `src/middleware.ts`
- **Event time source** — `SAA_EVENT_TARGET_DATETIME` env var via `process.env` in middleware (not `getCloudflareContext()` — middleware runs on edge where `process.env` is available via OpenNext compatibility layer, while `getCloudflareContext()` is for route handlers/server components only)

### Integration Points

- **Existing Services**: `parseTargetDatetime()` from `event-service.ts` — reuse as-is
- **Existing Hooks**: `useCountdown()` from `use-countdown.ts` — **modify**: change interval from 60s to 1s per FR-002, add days clamping at 99 per edge case spec
- **Existing Components**: `HeroBackground.tsx` pattern — adapt for prelaunch background (different gradient angle 18deg vs 12deg, different image)
- **Existing Design Tokens**: `--color-bg-page` (#00101a), `--color-primary-gold` (#ffea9e), `--color-text-primary` (#fff) already exist in `globals.css`

### Reuse vs. New Decision

| Element | Decision | Rationale |
|---------|----------|-----------|
| `useCountdown` hook | **Modify** | Change interval 60s → 1s (FR-002), add `Math.min(days, 99)` clamping (edge case), keep existing API shape |
| `CountdownTimer` component | **Create new** (`PrelaunchCountdown`) | Existing is sized for homepage hero (51x82px cards, gap:4, gap:40). Prelaunch needs 77x123px cards, gap:21, gap:60, heading text, digit animations |
| `HeroBackground` component | **Create new** (`PrelaunchBackground`) | Different gradient angle (18deg vs 12deg), different image asset |
| `event-service.ts` | **Reuse as-is** | `parseTargetDatetime()` already handles validation and logging |
| Middleware | **Modify existing** | Add prelaunch gating to existing middleware logic |
| `globals.css` | **No changes needed** | All required design tokens already exist |

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/2268:35127-Countdown - Prelaunch page/
├── spec.md              # Feature specification ✅
├── design-style.md      # Design style document ✅
├── plan.md              # This file ✅
├── tasks.md             # Task breakdown (next step)
└── assets/
    └── frame.png        # Figma frame screenshot ✅
```

### Source Code (affected areas)

```text
src/
├── app/
│   ├── (prelaunch)/                    # NEW — route group for prelaunch
│   │   └── countdown/
│   │       └── page.tsx                # NEW — prelaunch countdown page (Server Component)
│   └── layout.tsx                      # MODIFY — add Digital Numbers font registration
├── features/
│   └── homepage/
│       ├── components/
│       │   ├── PrelaunchCountdown.tsx   # NEW — prelaunch countdown (Client Component)
│       │   └── PrelaunchBackground.tsx  # NEW — prelaunch background + gradient (Server Component)
│       └── hooks/
│           └── use-countdown.ts        # MODIFY — change interval to 1s, add 99-day clamp
├── middleware.ts                        # MODIFY — add prelaunch redirect logic

public/
├── assets/
│   └── prelaunch/
│       └── bg-image.jpg                # NEW — background artwork (export from Figma)
└── fonts/
    └── digital-numbers.woff2           # NEW — Digital Numbers font file (or DSEG7 fallback)
```

### New Files

| File | Purpose | Type |
|------|---------|------|
| `src/app/(prelaunch)/countdown/page.tsx` | Server Component — prelaunch page route with `generateMetadata`, reads env var, passes to countdown | Server Component |
| `src/features/homepage/components/PrelaunchCountdown.tsx` | Client Component — heading text, 3 countdown units with glassmorphism digit cards, digit animation, client-side redirect on expiry, noscript fallback | Client Component |
| `src/features/homepage/components/PrelaunchBackground.tsx` | Server Component — full-bleed background image + gradient overlay | Server Component |
| `public/assets/prelaunch/bg-image.jpg` | Background artwork asset (export from Figma) | Static asset |
| `public/fonts/digital-numbers.woff2` | Digital Numbers font file (or DSEG7 Classic fallback) | Static asset |

### Modified Files

| File | Changes |
|------|---------|
| `src/middleware.ts` | Add prelaunch gating: (1) Read `SAA_EVENT_TARGET_DATETIME` from `process.env`, (2) If future AND path not in exclude list → redirect to `/countdown`, (3) If past/empty AND path === `/countdown` → redirect to `/`. Exclude list: `/countdown`, `/login`, `/auth/callback`, `/api/*`, `/_next/*`, `/favicon.*` |
| `src/app/layout.tsx` | Uncomment Digital Numbers font registration (lines 30-35), add font variable to body className |
| `src/features/homepage/hooks/use-countdown.ts` | Change `UPDATE_INTERVAL_MS` from `60_000` to `1_000`. Add `Math.min(days, 99)` in `computeCountdown`. Existing tests must be updated for new interval. |

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| (none) | - | No new npm dependencies needed. Font file provided manually or via design team. |

---

## Implementation Strategy

### Phase 0: Asset Preparation
**Deliverables**: Background image + font file in `public/`
- Export background image from Figma using `get_media_files` tool → save to `public/assets/prelaunch/bg-image.jpg`
- Optimize image: convert to WebP if > 200KB, ensure dimensions match design (1512px+ wide)
- Obtain Digital Numbers font file from design team. If unavailable, download DSEG7 Classic from npm (`dseg` package) and convert to woff2 → save to `public/fonts/digital-numbers.woff2`

### Phase 1: Foundation — Font & Route Shell
**Deliverables**: Font registered, route accessible at `/countdown`
- Register Digital Numbers font in `layout.tsx` via `next/font/local` (uncomment existing TODO block at lines 30-35, update path to `../../public/fonts/digital-numbers.woff2`)
- Add `digitalNumbers.variable` to body className
- Create `src/app/(prelaunch)/countdown/page.tsx`:
  - Server Component shell
  - `generateMetadata()` returning: `{ title: "Sắp diễn ra — Sun Annual Awards 2025", description: "Sự kiện sẽ bắt đầu sau..." }`
  - Read `SAA_EVENT_TARGET_DATETIME` from Cloudflare env via `getCloudflareContext()`
  - Pass `targetDatetime` string to `PrelaunchCountdown` (placeholder "coming soon" for now)
- Verify route works: `yarn dev` → navigate to `/countdown`

### Phase 2: Background Component
**Deliverables**: `PrelaunchBackground.tsx` rendering correctly
- Create `PrelaunchBackground.tsx` — Server Component (adapt from `HeroBackground.tsx` pattern):
  - `<Image>` with `fill`, `priority`, `alt=""`, `aria-hidden="true"`, `role="presentation"`
  - Gradient overlay: `linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)`
  - Both layers absolutely positioned, z-index stacking
- Wire into `page.tsx`

### Phase 3: Countdown Component (US1 + US2: P1 Core)
**Deliverables**: `PrelaunchCountdown.tsx` with working countdown
- Modify `use-countdown.ts`:
  - Change `UPDATE_INTERVAL_MS` to `1_000` (1 second) — per FR-002
  - Add `Math.min(days, 99)` clamping in `computeCountdown` return — per edge case spec
  - Update existing tests for new interval value
- Create `PrelaunchCountdown.tsx` — Client Component:
  - Props: `targetDatetime: string`
  - Heading `<h1>` with text "Sự kiện sẽ bắt đầu sau" (Montserrat 36px Bold Italic, white, centered)
  - Countdown row: 3 `CountdownUnit` sub-components (Days, Hours, Minutes)
  - Each unit: digit row (2 `DigitCard` sub-components) + label
  - `DigitCard`: glassmorphism styling per design-style.md (77x123px, gradient bg, opacity 0.5, gold border, blur 25px, flex center)
  - Digit text: Digital Numbers font via CSS var `--font-digital-numbers`, 73.73px
  - Container: `role="timer"`, `aria-live="polite"`, each unit has `aria-label` (e.g., `aria-label="5 hours"`)
  - `<noscript>` block: "Vui lòng bật JavaScript để xem đếm ngược" (static SSR fallback for FR-005/TR-005)
  - **Client-side redirect**: When `isStarted` becomes `true`, call `router.push('/')` via `useRouter()` from `next/navigation` (FR-004)
- Wire into `page.tsx` replacing placeholder

### Phase 4: Digit Animation
**Deliverables**: Smooth digit transitions on value change
- Add CSS transition to digit text: `transition: opacity 300ms ease-in-out, transform 300ms ease-in-out`
- Implement via React state comparison: when digit changes, briefly apply `opacity-0 -translate-y-2` then restore — using `useEffect` watching the value
- Alternative simpler approach: CSS `@keyframes` flip animation on the digit `<span>` using a `key={digit + timestamp}` to trigger re-mount animation
- Keep animation ≤ 30 lines of logic (constitution clean code rule)

### Phase 5: Prelaunch Gating — Middleware (US3: P2)
**Deliverables**: Middleware redirects to/from `/countdown` based on event time
- Modify `src/middleware.ts`:
  ```
  1. After existing session refresh, read SAA_EVENT_TARGET_DATETIME from process.env
  2. Parse with new Date() — if invalid/empty, skip prelaunch logic entirely
  3. Compute: const isPrelaunch = new Date(targetDatetime).getTime() > Date.now()
  4. Exclude paths: /countdown, /login, /auth/callback, /api/*, /_next/*, /favicon.*
  5. If isPrelaunch AND path NOT in exclude list → redirect to /countdown
  6. If !isPrelaunch AND path === /countdown → redirect to /
  7. Otherwise, continue with existing auth logic
  ```
- **Important**: API routes (`/api/*`) MUST be excluded from gating so external consumers and the countdown page itself can access `/api/event/config`
- **Important**: Static assets and Next.js internals already excluded by existing matcher config

### Phase 6: Responsive & Polish (US4: P2)
**Deliverables**: Pixel-perfect at 375px, 768px, 1440px
- Apply mobile-first responsive classes per design-style.md:
  - **Mobile (default)**: 48x76px cards, 44px digits, 16px labels, gap-5 between units, gap-2.5 between cards, px-4 py-6 container, text-xl heading
  - **Tablet (md:)**: 60x96px cards, 56px digits, 24px labels, gap-10 between units, gap-3.5 between cards, p-12 container, text-[28px] heading
  - **Desktop (lg:)**: 77x123px cards, 73.73px digits, 36px labels, gap-[60px] between units, gap-[21px] between cards, full design padding
- Add `backdrop-filter` fallback CSS via `@supports` block (from design-style.md)
- Verify background image covers correctly at all breakpoints
- Test: 375px (iPhone SE), 768px (iPad), 1440px (desktop)

### Phase 7: Testing
**Deliverables**: Unit tests passing, existing tests updated
- **Update existing tests** for `use-countdown.ts`: adjust timer expectations from 60s to 1s interval, add test for 99-day clamping
- **Unit test** `PrelaunchCountdown`:
  - Renders heading text "Sự kiện sẽ bắt đầu sau"
  - Renders correct digit values for a given target datetime
  - Renders "00" for each unit when target is in the past
  - Has `role="timer"` and `aria-live="polite"`
  - Calls `router.push('/')` when countdown expires
  - Clamps days at 99 when > 99 days remaining
- **Unit test** middleware prelaunch logic:
  - Redirects to `/countdown` when event is in the future and path is `/`
  - Does NOT redirect when path is `/api/event/config` (API excluded)
  - Does NOT redirect when path is `/login` or `/auth/callback`
  - Redirects `/countdown` → `/` when event has started
  - Skips all prelaunch logic when env var is empty/missing
- Verify all existing tests still pass: `yarn test`

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Digital Numbers font file not available | Medium | Medium | **Concrete fallback**: Download DSEG7 Classic (`npm install dseg`), extract woff2, register as `--font-digital-numbers`. Visual is nearly identical (7-segment LED style). |
| `backdrop-filter` not supported (older browsers) | Low | Low | `@supports` fallback with `background: rgba(255, 255, 255, 0.15)` — already specified in design-style.md |
| Middleware `process.env` not available on Cloudflare edge | Low | High | Verified: OpenNext Cloudflare adapter exposes env vars via `process.env` in middleware. Fallback: read from a response header set by a rewrite rule. |
| Background image too large (LCP impact) | Medium | Medium | Optimize to WebP/AVIF, use `priority` prop, keep under 200KB. `next/image` handles format negotiation. |
| Changing `useCountdown` interval breaks homepage timer | Low | Medium | Existing homepage `CountdownTimer` uses the same hook — 1s interval is strictly better (more accurate). Run existing tests to verify no regressions. |
| `useCountdown` 99-day clamp affects homepage | Low | Low | Homepage countdown is unlikely to exceed 99 days. If needed, make clamping optional via parameter. |

### Estimated Complexity

- **Frontend**: Low-Medium (mostly adapting existing patterns to new layout + animation)
- **Backend**: Low (middleware modification only)
- **Testing**: Low (reuse existing hook tests with adjustments, add component/middleware tests)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: PrelaunchCountdown renders and updates via useCountdown hook
- [x] **External dependencies**: Middleware reads env var and redirects correctly
- [ ] **Data layer**: N/A
- [x] **User workflows**: Visit site → prelaunch gate → countdown display → countdown expires → redirect to homepage

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Countdown renders correct values, updates every second, redirects on expiry |
| App ↔ External API | No | N/A (env var, not external API) |
| Cross-platform | Yes | Responsive at 375px, 768px, 1440px; backdrop-filter support |

### Test Environment

- **Environment type**: Local (Vitest + jsdom)
- **Test data strategy**: Fixed target datetime strings, `vi.useFakeTimers()` for deterministic timing
- **Isolation approach**: Fresh state per test, mock `Date.now()`

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| `Date.now()` | Mock (`vi.useFakeTimers`) | Control countdown values deterministically |
| `next/navigation` (`useRouter`) | Mock | Test client-side redirect calls without actual navigation |
| `next/image` | Stub | Standard Next.js testing practice |
| `process.env` | Override in test setup | Middleware env var simulation |

### Test Scenarios Outline

1. **Happy Path**
   - [x] PrelaunchCountdown shows correct days/hours/minutes for a future target
   - [x] Countdown displays "00" for each unit when < 1 day/hour/minute
   - [x] Countdown updates every second (not every 60s)
   - [x] Middleware redirects to `/countdown` when event hasn't started
   - [x] Middleware allows access to `/` when event has started
   - [x] Client-side redirect to `/` when countdown reaches zero

2. **Error Handling**
   - [x] PrelaunchCountdown shows "00 00 00" when target datetime is empty/invalid
   - [x] Middleware skips prelaunch gating when env var is not set
   - [x] Middleware skips prelaunch gating when env var is invalid date

3. **Edge Cases**
   - [x] Countdown clamps at 99 days when > 99 days remaining
   - [x] Countdown handles exactly 99 days correctly
   - [x] Middleware excludes `/api/*` routes from prelaunch gating
   - [x] Middleware excludes `/login` and `/auth/callback` from gating
   - [x] `aria-label` updates dynamically with countdown values

### Tooling & Framework

- **Test framework**: Vitest + @testing-library/react
- **CI integration**: `yarn test` (already configured)

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| PrelaunchCountdown component | 90%+ | High |
| Middleware prelaunch logic | 85%+ | High |
| useCountdown hook (updated) | 90%+ | High (modified file) |

---

## Spec Requirement Traceability

Every spec requirement mapped to implementation phase:

| Requirement | Plan Phase | Notes |
|-------------|-----------|-------|
| FR-001: Display countdown | Phase 3 | PrelaunchCountdown component |
| FR-002: Update every second | Phase 3 | Modify useCountdown interval 60s → 1s |
| FR-003: Server-provided event time | Phase 1 | Server Component reads env var, passes as prop |
| FR-004: Redirect on zero | Phase 3 + Phase 5 | Client: `router.push('/')` on `isStarted`. Server: middleware redirect |
| FR-005: Gate all routes | Phase 5 | Middleware redirect logic |
| FR-006: 2-digit leading zeros | Phase 3 | Existing `zeroPad()` in CountdownTimer already does this |
| FR-007: Heading text | Phase 3 | `<h1>` in PrelaunchCountdown |
| FR-008: Public (no auth) | Phase 5 | Middleware: countdown path excluded from auth check |
| FR-009: Loading state | N/A | Server-side env var fetch eliminates client-side loading. Initial SSR provides values immediately. |
| FR-010: Error state | N/A | `parseTargetDatetime()` handles invalid env var gracefully (returns `''`). Middleware redirects to homepage if not configured. No client-side fetch = no fetch error. |
| TR-001: Client Component | Phase 3 | `'use client'` directive on PrelaunchCountdown |
| TR-002: Configurable via env | Phase 1, 5 | `SAA_EVENT_TARGET_DATETIME` (already exists in wrangler.jsonc) |
| TR-003: next/image for BG | Phase 2 | PrelaunchBackground uses `<Image fill priority>` |
| TR-004: next/font for fonts | Phase 1 | Digital Numbers via next/font/local, Montserrat already configured |
| TR-005: SSR + no-JS fallback | Phase 3 | `<noscript>` block with static message |
| US4: Responsive | Phase 6 | Mobile-first Tailwind classes per design-style.md breakpoints |
| Edge: 99-day clamp | Phase 3 | Modify `computeCountdown` in useCountdown |
| Edge: JS disabled | Phase 3 | `<noscript>` fallback in PrelaunchCountdown |
| Edge: Digit animation | Phase 4 | CSS transition on digit change |
| SC-003: LCP < 2s | Phase 0, 2 | Image optimization, `priority` prop |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved (status: Reviewed)
- [x] Codebase research completed (existing components identified)
- [x] API route exists (`/api/event/config`)
- [ ] Background image asset exported from Figma
- [ ] Digital Numbers font file obtained (or DSEG7 fallback decided)

### External Dependencies

- Digital Numbers font file (from design team) — or DSEG7 Classic as open-source fallback (npm `dseg`)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order

---

## Notes

- The existing `CountdownTimer.tsx` on the homepage is a smaller variant. The prelaunch version is intentionally a separate component because it has significantly different dimensions (77x123px cards vs 51x82px), different spacing, a heading text, digit animation, and client-side redirect logic. The `useCountdown` hook is shared.
- The middleware approach for prelaunch gating is preferred over a layout-level check because it intercepts ALL page routes and provides a clean 307 redirect. API routes are explicitly excluded.
- The `(prelaunch)` route group keeps the countdown page separate from the main app routes without affecting the URL structure.
- The `SAA_EVENT_TARGET_DATETIME` env var is already defined in `wrangler.jsonc` (currently empty). Setting it to a future ISO-8601 datetime activates the prelaunch mode.
- **FR-009 and FR-010 are architecturally N/A**: Since the event time is read server-side from an env var (not fetched client-side from an API), there is no loading or error state visible to the user. The server either has the value or it doesn't. If missing/invalid, the middleware doesn't gate, and the page renders with `00 00 00` or redirects to homepage. This is simpler and more reliable than a client-side fetch approach.
- Changing `useCountdown` from 60s to 1s interval is safe for the homepage — it means the homepage timer is more accurate without any visual difference (it still only shows minutes, not seconds).
