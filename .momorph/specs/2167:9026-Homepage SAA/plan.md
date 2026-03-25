# Implementation Plan: Homepage SAA

**Frame**: `2167:9026-Homepage SAA`
**Date**: 2026-03-10
**Spec**: `specs/2167:9026-Homepage SAA/spec.md`
**Author**: Technical Lead
**Reviewed**: Staff Engineer (2026-03-10)

---

## Summary

Implement the SAA 2025 Homepage — the primary landing page for the Sun* Annual Awards platform. The page introduces the "ROOT FURTHER" event theme, displays a real-time countdown timer (Days/Hours/Minutes) driven by a Cloudflare environment variable, shows all 6 award categories in a responsive grid, promotes the Sun* Kudos recognition programme, and provides a sticky header with full navigation. The implementation replaces the current Next.js placeholder at `src/app/page.tsx` using Next.js 15 App Router, React 19, Tailwind CSS v4, and the existing Supabase + Cloudflare Workers stack.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, Tailwind CSS v4, `@supabase/ssr`, `@opennextjs/cloudflare`
**Database**: Supabase (PostgreSQL) — for user session and notification count
**Testing**: Vitest (unit/component), Playwright (e2e) — **Note: vitest and @testing-library/react are not yet in package.json; Phase 1 must install them before any test files are written (see Phase 1, Task 0)**
**State Management**: React `useState`/`useEffect` for client components; no global state library needed
**API Style**: REST (Next.js Route Handlers under `src/app/api/`)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase components, kebab-case files, camelCase functions)
- [x] Uses approved libraries only (vitest + @testing-library/react needed for tests — see Phase 1 Task 0)
- [x] Adheres to folder structure guidelines (`src/features/homepage/`, `src/app/` page, `src/components/`)
- [x] Meets security requirements (Cloudflare bindings via `getCloudflareContext()`, Supabase via `createClient()` from server factory, no secrets in source)
- [x] Follows testing standards (unit tests for hooks, component tests, page smoke test)
- [x] Heavy Client Components lazy-loaded via `next/dynamic` per constitution section 6

**Violations:**

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| `Digital Numbers` font — not on Google Fonts | Required by Figma spec (FR-001); no Google Font equivalent for monospace digital display | Use Montserrat Mono: rejected — visually incorrect per design |
| `SVN-Gotham` font — commercial/proprietary | Required by design for KUDOS logo wordmark; font file must be provided by design team | Use system monospace: rejected — brand inconsistency |

**Action required before coding**: Obtain font files for `Digital Numbers` and `SVN-Gotham` from the design team. Place font files in `public/fonts/` (e.g., `public/fonts/digital-numbers.woff2`, `public/fonts/svn-gotham.woff2`). Register them via `next/font/local` in `src/app/layout.tsx` alongside the existing four font registrations (see Phase 1, Task 2 for exact code pattern). Until files are available, implement with fallback (`font-mono` for Digital Numbers, `sans-serif` for SVN-Gotham) and leave a `// TODO(fonts): replace with next/font/local once font files are provided by design team` comment at each use site.

---

## Architecture Decisions

### Frontend Approach

**Server Components vs Client Components:**

| Component | Type | Reason |
|-----------|------|--------|
| `src/app/page.tsx` | Server Component | Fetches award categories, event config, kudos promo content; renders metadata |
| `AppHeader` | Client Component (`'use client'`) | Manages language state, notification panel open/close, user menu open/close, active nav link, mobile menu overlay — lazy-loaded via `next/dynamic` |
| `NotificationButton` | Client Component (`'use client'`) | Manages panel open/close — extracted into its own file (not inline in AppHeader) |
| `UserAvatarMenu` | Client Component (`'use client'`) | Manages dropdown open/close — extracted into its own file (not inline in AppHeader) |
| `CountdownTimer` | Client Component (`'use client'`) | `useState` + `useEffect` for live interval; receives `targetDatetime: string` prop from server — lazy-loaded via `next/dynamic` |
| `HeroSection` | Server Component | Passes `targetDatetime` prop to `CountdownTimer`; static text/image content |
| `AwardsSection` | Server Component | Receives `AwardCategory[]` as props from page |
| `AwardCard` | Server Component | Pure display; no interactivity beyond Next.js `<Link>` |
| `KudosSection` | Server Component | Receives `KudosPromo` props |
| `RootFurtherContent` | Server Component | Static editorial text; no interactivity |
| `FloatingWidget` | Client Component (`'use client'`) | Manages `isWidgetMenuOpen` state — lazy-loaded via `next/dynamic` |
| `MobileNav` | Client Component (`'use client'`) | Manages overlay open/close state |
| `UserAvatarMenu` | Client Component (`'use client'`) | Manages dropdown open/close |
| `NotificationButton` | Client Component (`'use client'`) | Manages panel open/close |
| `LanguageSelector` | **Reuse existing** `src/features/auth/components/LanguageSelector.tsx` | Already implements full VN/EN toggle with dropdown |

**`next/dynamic` usage (lazy-load heavy Client Components):**
```ts
// in src/app/page.tsx (Server Component)
import dynamic from 'next/dynamic';
const AppHeader = dynamic(() => import('@/components/layout/AppHeader'), { ssr: false });
const CountdownTimer = dynamic(() => import('@/features/homepage/components/CountdownTimer'), { ssr: false });
const FloatingWidget = dynamic(() => import('@/features/homepage/components/FloatingWidget'), { ssr: false });
```
Note: `ssr: false` is correct for components that use browser APIs (`localStorage`, `setInterval`). Server-only components (`HeroSection`, `AwardsSection`, etc.) are imported normally.

**CTA Navigation Buttons — important:** The two hero CTA buttons ("ABOUT AWARDS" and "ABOUT KUDOS") are navigation links, not interactive actions. They must be implemented as `<Link>` from `next/link` styled to look like buttons, NOT as the existing `Button` component (which is a `<button>` element for click handlers). The existing `Button.tsx` is a Client Component and is appropriate only for the Kudos section "Chi tiết" button where it wraps an `onClick`-style action, or it can be used as a styled wrapper around a `<Link>`. Create a `LinkButton` variant or use `<Link className="...">` directly. Do NOT use `<button onClick={() => router.push(...)}` for navigations.

**State management strategy:**
- `countdown` + `isEventStarted`: local state in `CountdownTimer` via `useCountdown` hook
- `currentLanguage`: local state in `AppHeader`, persisted to `localStorage` with key `saa_lang` (matches existing login page pattern in `LoginPageContent.tsx`)
- `userSession`: fetched server-side via Supabase `createClient()`, passed as prop to `AppHeader`
- `unreadNotificationCount`: fetched server-side via Supabase query in `page.tsx`, passed as prop to `NotificationButton` inside `AppHeader`
- `isNotificationPanelOpen`, `isUserMenuOpen`, `isMobileMenuOpen`, `isWidgetMenuOpen`: local component state in respective Client Components

**Data fetching (Server Component, `src/app/page.tsx`):**
```ts
// Parallel fetches — all run concurrently
const [awards, eventConfig, kudosPromo, homepageContent, session] = await Promise.all([
  fetchAwardCategories(),   // calls /api/awards/categories (or direct service call)
  fetchEventConfig(),       // reads SAA_EVENT_TARGET_DATETIME via getCloudflareContext() DIRECTLY in page.tsx
  fetchKudosPromo(),        // calls /api/kudos/promo (or direct service call)
  fetchHomepageContent(),   // calls /api/content/homepage (or direct service call)
  getSupabaseUser(),        // Supabase session
]);
```

**IMPORTANT — EventConfig fetching pattern:** `SAA_EVENT_TARGET_DATETIME` must be read server-side. The cleanest pattern is to call `getCloudflareContext()` directly inside `src/app/page.tsx` (a Server Component) and pass `targetDatetime` as a prop to `HeroSection` → `CountdownTimer`. The `/api/event/config` route handler also reads it for API consumers. Do NOT expose `targetDatetime` to the client in a way that allows manipulation; the client only receives the string value to display, not write.

**Sticky header:** CSS `position: sticky; top: 0` with `z-index: 50`. The design-style.md shows z-index: 1 (Figma layer order), but the implementation needs z-index: 50 to remain above all page content sections.

**Hero background gradient overlay:** Replicate the existing `KeyVisualBackground` component pattern — separate `<div>` layers with inline `style` for gradient values (Tailwind cannot express multi-stop angled gradients cleanly). Fork as `HeroBackground.tsx` since the homepage gradient (`linear-gradient(12deg, #00101A 23.7%, ...)`) differs from the login gradient (`linear-gradient(90deg, ...)`).

### Backend Approach

**New Route Handlers needed:**

| Route | Method | Handler file | Notes |
|-------|--------|-------------|-------|
| `/api/awards/categories` | GET | `src/app/api/awards/categories/route.ts` | Returns `AwardCategory[]`; public endpoint |
| `/api/event/config` | GET | `src/app/api/event/config/route.ts` | Reads `SAA_EVENT_TARGET_DATETIME` via `getCloudflareContext()`; returns `EventConfig` |
| `/api/kudos/promo` | GET | `src/app/api/kudos/promo/route.ts` | Returns `KudosPromo` content |
| `/api/content/homepage` | GET | `src/app/api/content/homepage/route.ts` | Returns `RootFurtherContent` |
| `/api/notifications` | GET | `src/app/api/notifications/route.ts` | Authenticated; returns `{ unreadCount: number }` |

**Note on `/api/auth/session`:** The spec lists this endpoint as a dependency. In this implementation, the user session is read directly via Supabase `createClient()` in `src/app/page.tsx` (Server Component) — no separate API route is needed for the homepage. If `/api/auth/session` is built by another team as a shared endpoint, this plan is compatible with switching to it.

**Data Access:**
- Award categories, kudos promo, homepage content: sourced from Supabase tables (schema TBD pending `database.sql`)
- Event config: `targetDatetime` from `SAA_EVENT_TARGET_DATETIME` Cloudflare binding; display strings (date, venue) from Supabase `event_config` table or hardcoded until API is ready
- User session: Supabase `createClient()` from `@/libs/supabase/server`

**Validation:** All route handler inputs validated with Zod. Route handlers are controllers only; business logic in `src/features/homepage/services/`.

**Important — TR-002 compliance:** The `SAA_EVENT_TARGET_DATETIME` Cloudflare binding MUST be accessed server-side via:
```ts
import { getCloudflareContext } from '@opennextjs/cloudflare';
const { env } = await getCloudflareContext();
const targetDatetime = env.SAA_EVENT_TARGET_DATETIME;
```
Never use `process.env.SAA_EVENT_TARGET_DATETIME`.

### Integration Points

- **Existing `LanguageSelector`**: Reuse `src/features/auth/components/LanguageSelector.tsx` as-is inside `AppHeader`. The language type `Language = 'VN' | 'EN'` is already defined in `src/features/auth/types.ts`. Move or re-export this type to a shared location if it grows beyond auth scope.
- **Existing `Button`**: The existing `src/components/ui/Button.tsx` is a `'use client'` `<button>` element component. Reuse it for the Kudos "Chi tiết" button (which can wrap a router push or link behavior). For the hero CTA buttons ("ABOUT AWARDS", "ABOUT KUDOS"), use `<Link>` from `next/link` with equivalent Tailwind classes — these are navigations, not actions.
- **Existing `Footer`**: The current `src/components/layout/Footer.tsx` contains only copyright text and is used by the login page (via `src/app/(auth)/layout.tsx` or similar). Do NOT modify it. Create a separate `HomepageFooter.tsx` for the homepage.
- **Existing `Header`**: The current `src/components/layout/Header.tsx` is a generic shell accepting `children` and hardcodes `rgba(11,15,18,0.8)` as an inline Tailwind class. Do NOT use it for the homepage. Create `AppHeader.tsx` as a fully self-contained component.
- **`--color-bg-header` token reconciliation**: `globals.css` currently has `--color-bg-header: rgba(11,15,18,0.8)`. The design-style.md specifies `rgba(16,20,23,0.8)`. The login page uses `bg-bg-header` class (via `LoginPageContent.tsx`, line 51). The existing `Header.tsx` has the old value hardcoded as an inline Tailwind arbitrary value `bg-[rgba(11,15,18,0.8)]` — it does NOT use the CSS variable. **Resolution**: Update the `--color-bg-header` token in `globals.css` to `rgba(16,20,23,0.8)` (correct spec value). This will correctly update `LoginPageContent.tsx` which uses `bg-bg-header` class. The old `Header.tsx` uses a hardcoded arbitrary value and is unaffected. Verify visually on the login page that the very slight color change (from `#0B0F12` to `#101417` at 80% opacity) is acceptable — the difference is imperceptible.
- **Existing Supabase client factories**: Use `@/libs/supabase/server` for all server-side session and DB queries.
- **Middleware**: No changes needed to `src/middleware.ts`. The homepage at `/` is public (no auth guard). The existing middleware already redirects authenticated users away from `/login` only; `/` is accessible to both authenticated and unauthenticated users.

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/2167:9026-Homepage SAA/
├── spec.md              # Feature specification
├── design-style.md      # Pixel-level style specifications
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### New Files to Create

```text
src/
├── app/
│   ├── page.tsx                              # REPLACE — new homepage (Server Component)
│   └── api/
│       ├── awards/categories/route.ts        # NEW — GET award categories
│       ├── event/config/route.ts             # NEW — GET event config (reads CF binding)
│       ├── kudos/promo/route.ts              # NEW — GET Kudos promo content
│       ├── content/homepage/route.ts         # NEW — GET Root Further content
│       └── notifications/route.ts            # NEW — GET unread notification count
│
├── features/
│   └── homepage/
│       ├── types.ts                          # NEW — AwardCategory, EventConfig, KudosPromo, etc.
│       ├── components/
│       │   ├── HeroSection.tsx               # NEW — Server Component: keyvisual + countdown + CTA
│       │   ├── HeroBackground.tsx            # NEW — homepage-specific gradient overlay (fork of KeyVisualBackground)
│       │   ├── CountdownTimer.tsx            # NEW — Client Component (lazy): live countdown display
│       │   ├── AwardsSection.tsx             # NEW — Server Component: section header + 3×2 grid
│       │   ├── AwardCard.tsx                 # NEW — Server Component: single award card
│       │   ├── KudosSection.tsx              # NEW — Server Component: full kudos promotional block
│       │   ├── RootFurtherContent.tsx        # NEW — Server Component: narrative text block
│       │   └── FloatingWidget.tsx            # NEW — Client Component (lazy): fixed bottom-right pill button
│       ├── hooks/
│       │   └── use-countdown.ts              # NEW — countdown logic: returns {days, hours, minutes, isStarted}
│       └── services/
│           ├── award-service.ts              # NEW — fetchAwardCategories(), business logic
│           ├── event-service.ts              # NEW — fetchEventConfig(), parseTargetDatetime()
│           ├── kudos-service.ts              # NEW — fetchKudosPromo()
│           └── homepage-content-service.ts   # NEW — fetchHomepageContent()
│
├── components/
│   ├── layout/
│   │   ├── AppHeader.tsx                     # NEW — Client Component (lazy): full homepage sticky header
│   │   ├── NotificationButton.tsx            # NEW — Client Component: bell icon + badge + panel open/close
│   │   ├── UserAvatarMenu.tsx                # NEW — Client Component: user avatar + dropdown (Profile/Sign out/Admin)
│   │   ├── MobileNav.tsx                     # NEW — Client Component: mobile hamburger overlay
│   │   └── HomepageFooter.tsx                # NEW — Server Component: full footer with 4 nav links
│   └── ui/
│       └── Icon.tsx                          # NEW — shared Icon component (per TR-006)
│
└── types/
    └── homepage.ts                           # NEW — re-export shared homepage types (if needed globally)
```

**Note on `src/types/homepage.ts`**: The constitution uses `src/types/` for global ambient declarations only. Domain types belong in `src/features/homepage/types.ts`. Create `src/types/homepage.ts` only if types from this feature are consumed by code outside `src/features/homepage/` and `src/app/`. For the initial implementation, co-locate everything in `src/features/homepage/types.ts` and leave `src/types/homepage.ts` out until there is concrete cross-feature need.

### Modified Files

| File | Change |
|------|--------|
| `src/app/page.tsx` | Replace Next.js scaffold with full homepage page component; add `metadata` export for SEO (TR-009); add `next/dynamic` imports for Client Components |
| `src/app/layout.tsx` | Add two new `next/font/local` registrations for `Digital Numbers` (`--font-digital-numbers`) and `SVN-Gotham` (`--font-gotham`) alongside the existing four fonts; add both CSS variable names to `body` className. Until font files are available, add TODO comments. |
| `src/app/globals.css` | (1) Update `--color-bg-header` from `rgba(11,15,18,0.8)` to `rgba(16,20,23,0.8)`; (2) Add all new CSS tokens listed below |
| `wrangler.jsonc` | Add top-level `"vars"` block with `SAA_EVENT_TARGET_DATETIME`; also add per-environment overrides in `staging` and `production` env blocks |
| `cloudflare-env.d.ts` | Regenerate via `yarn cf-typegen` after updating `wrangler.jsonc` — adds `SAA_EVENT_TARGET_DATETIME: string` to `CloudflareEnv` |
| `package.json` | Add `vitest`, `@vitest/coverage-v8`, `@testing-library/react`, `@testing-library/user-event`, `jsdom` as devDependencies; add `"test": "vitest"` and `"test:coverage": "vitest run --coverage"` to `scripts` |

### CSS Tokens to Add in `globals.css`

**Step 1 — Update existing token** (in the `@theme inline` block):
```css
/* CHANGE: was rgba(11,15,18,0.8) — update to match design-style.md spec */
--color-bg-header: rgba(16, 20, 23, 0.8);
```

**Step 2 — Add new Homepage SAA tokens** (add after existing tokens in `@theme inline`):
```css
/* Homepage SAA additional design tokens */
--color-bg-kudos-card: #0f0f0f;
--color-btn-primary-bg: rgba(255, 234, 158, 1);       /* CTA primary button bg (About Awards) */
--color-primary-gold: #ffea9e;
--color-primary-gold-glow: #fae287;
--color-btn-secondary-bg: rgba(255, 234, 158, 0.1);
--color-text-white: #ffffff;                           /* explicit alias alongside --color-text-primary */
--color-text-primary-on-btn: #00101a;
--color-border-gold: #998c5f;
--color-border-award-card: #ffea9e;
--color-border-divider: #2e3940;                       /* alias for --color-divider; use new name going forward */
--color-notification-badge: #ff0000;
--color-kudos-text: rgba(219, 209, 193, 1);
--color-countdown-digit-bg: linear-gradient(180deg, #fff 0%, rgba(255,255,255,0.10) 100%);

--font-digital-numbers: var(--font-digital-numbers);  /* registered via next/font/local */
--font-gotham: var(--font-gotham);                     /* registered via next/font/local */

--shadow-award-card: 0 4px 4px 0 rgba(0, 0, 0, 0.25), 0 0 6px 0 #fae287;
--shadow-award-card-hover: 0 8px 16px 0 rgba(0, 0, 0, 0.4), 0 0 16px 0 #fae287;
--shadow-widget-btn: 0 4px 4px 0 rgba(0, 0, 0, 0.25), 0 0 6px 0 #fae287;
--shadow-footer-nav-active: 0 4px 4px rgba(0, 0, 0, 0.25), 0 0 6px #fae287;
```

**Token notes:**
- `--color-bg-page` (`#00101a`), `--color-divider` (`#2e3940`), and `--color-text-primary` (`#ffffff`) already exist in `globals.css`. Do NOT duplicate them. The new `--color-border-divider` and `--color-text-white` are semantic aliases for new use sites; use either name but be consistent.
- `--shadow-award-card-hover` is new — required by the `group-hover:shadow-[var(--shadow-award-card-hover)]` pattern in `AwardCard.tsx`. Without this token the hover glow enhancement has no definition.
- `--color-countdown-digit-bg` is a gradient value used as a CSS custom property — note it cannot be used as a `background-color` value directly; in `CountdownTimer.tsx` it must be applied via inline `style={{ background: 'var(--color-countdown-digit-bg)' }}`.

### `wrangler.jsonc` Change

Add a top-level `"vars"` block (for local `wrangler dev` preview), AND add `SAA_EVENT_TARGET_DATETIME` inside each existing `"env"` block:

```jsonc
// Top-level (applies to local wrangler dev):
"vars": {
  "SAA_EVENT_TARGET_DATETIME": "2025-12-26T18:30:00+07:00"
},

// Inside "env".staging:
"staging": {
  "vars": {
    "NEXTJS_ENV": "staging",
    "SAA_EVENT_TARGET_DATETIME": "2025-12-26T18:30:00+07:00"   // override with staging value
  }
},

// Inside "env".production:
"production": {
  "vars": {
    "NEXTJS_ENV": "production",
    "SAA_EVENT_TARGET_DATETIME": "2025-12-26T18:30:00+07:00"   // override with production value
  }
}
```

After adding this, run `yarn cf-typegen` to update `cloudflare-env.d.ts` and add `SAA_EVENT_TARGET_DATETIME: string` to `CloudflareEnv`.

### `src/app/layout.tsx` Font Registration

When font files are available, add to the existing `layout.tsx` (which already registers Geist, Geist Mono, Montserrat, Montserrat Alternates):

```ts
import localFont from 'next/font/local';

const digitalNumbers = localFont({
  src: '../../public/fonts/digital-numbers.woff2',
  variable: '--font-digital-numbers',
  display: 'swap',
});

const gotham = localFont({
  src: '../../public/fonts/svn-gotham.woff2',
  variable: '--font-gotham',
  display: 'swap',
});
```

Then add `${digitalNumbers.variable} ${gotham.variable}` to the `body` className alongside the existing four font variables.

Until font files are provided, add comment placeholders in `layout.tsx`:
```ts
// TODO(fonts): register Digital Numbers via next/font/local once public/fonts/digital-numbers.woff2 is available
// TODO(fonts): register SVN-Gotham via next/font/local once public/fonts/svn-gotham.woff2 is available
```

### Asset Files Needed

All new assets go under `public/assets/homepage/`:

| Asset | Source | Path |
|-------|--------|------|
| Hero background image | Figma node `2167:9027` (already used as login bg — verify if same file) | `public/assets/homepage/images/hero-bg.jpg` |
| ROOT FURTHER logo (hero) | Already exists at `/assets/login/images/root-further-logo.png` | Reuse existing |
| SAA header logo (52×48) | Already exists at `/assets/login/logos/sun-annual-awards-logo.png` | Reuse existing |
| SAA footer logo (69×64) | Figma node `I5001:14800;342:1408` — download via `get_media_file` | `public/assets/homepage/logos/saa-logo-footer.png` |
| Award card image — Top Talent | Figma node `I2167:9075;214:1019` | `public/assets/homepage/awards/top-talent.jpg` |
| Award card image — Top Project | Figma node `I2167:9076;214:1019` | `public/assets/homepage/awards/top-project.jpg` |
| Award card image — Top Project Leader | Figma node `I2167:9077;214:1019` | `public/assets/homepage/awards/top-project-leader.jpg` |
| Award card image — Best Manager | Figma node `I2167:9078;214:1019` | `public/assets/homepage/awards/best-manager.jpg` |
| Award card image — Signature 2025 Creator | Figma node `I2167:9079;214:1019` | `public/assets/homepage/awards/signature-2025-creator.jpg` |
| Award card image — MVP | Figma node `I2167:9080;214:1019` OR `I2167:9081;214:1019` | `public/assets/homepage/awards/mvp.jpg` |
| Kudos section background | Figma node `3390:10349` BG image layer | `public/assets/homepage/images/kudos-bg.jpg` |
| Kudos S* icon (left of KUDOS text) | Figma node within `3390:10349` | `public/assets/homepage/icons/kudos-icon.svg` |
| Floating widget pen icon | Figma node `5022:15169` | `public/assets/homepage/icons/widget-pen.svg` |
| Floating widget SAA icon | Figma node within `5022:15169` | `public/assets/homepage/icons/widget-saa.svg` |
| Bell/notification icon | Figma node `I2167:9091;186:2101` | `public/assets/homepage/icons/bell.svg` |
| User avatar placeholder icon | Figma node `I2167:9091;186:1597` | `public/assets/homepage/icons/user-avatar.svg` |
| Arrow up-right icon (CTA buttons) | Inline SVG or Figma | `public/assets/homepage/icons/arrow-up-right.svg` |
| Vietnam flag icon | Already exists at `/assets/login/icons/flag-vn.svg` | Reuse existing |
| ROOT FURTHER content block logo (290×134) | Figma node within `5001:14827` | `public/assets/homepage/images/root-further-content-logo.png` |
| Digital Numbers font | From design team | `public/fonts/digital-numbers.woff2` |
| SVN-Gotham font | From design team | `public/fonts/svn-gotham.woff2` |

Note: The hero background image may be the same asset as the login background. Confirm with the design team before downloading separately.

---

## Detailed Component Specifications

### `src/app/page.tsx` (Homepage Page — Server Component)

```ts
// Responsibilities:
// 1. Export metadata for SEO (TR-009)
// 2. Read SAA_EVENT_TARGET_DATETIME from Cloudflare env via getCloudflareContext()
// 3. Fetch awards, kudos promo, homepage content in parallel
// 4. Fetch user session from Supabase
// 5. Render full page layout: AppHeader + HeroSection + RootFurtherContent + AwardsSection + KudosSection + HomepageFooter + FloatingWidget
// 6. Use next/dynamic for AppHeader, CountdownTimer, FloatingWidget

export const metadata: Metadata = {
  title: 'Sun* Annual Awards 2025 | ROOT FURTHER',
  description: 'Khám phá hành trình ROOT FURTHER — Sun* Annual Awards 2025. Xem các hạng mục giải thưởng và đếm ngược đến ngày sự kiện.',
  openGraph: {
    title: 'Sun* Annual Awards 2025 | ROOT FURTHER',
    description: 'Khám phá hành trình ROOT FURTHER — Sun* Annual Awards 2025.',
    images: [{ url: '/assets/homepage/images/hero-bg.jpg' }],
  },
};
```

**Unauthenticated state:** When `session` is `null`, `AppHeader` renders without notification bell and user avatar button. All page content (awards, countdown, kudos) remains fully accessible.

### `src/features/homepage/hooks/use-countdown.ts` (Client Hook)

```ts
type CountdownResult = {
  days: number;
  hours: number;
  minutes: number;
  isStarted: boolean;
};

export function useCountdown(targetDatetime: string): CountdownResult
```

- Calculates remaining time by diffing `new Date(targetDatetime)` against `Date.now()`
- Updates via `setInterval` every 60,000ms (TR-001: every 60 seconds)
- Returns `{ days: 0, hours: 0, minutes: 0, isStarted: true }` when target is reached
- Handles invalid/missing `targetDatetime` gracefully (edge case: returns zeros + `isStarted: true`, does not throw)
- Zero-pads display values in the component (not in the hook — keep hook pure)

### `src/features/homepage/components/CountdownTimer.tsx` (Client Component)

```ts
type CountdownTimerProps = {
  targetDatetime: string;
};
```

- Uses `useCountdown` hook
- Renders 3 units: DAYS, HOURS, MINUTES
- Each unit: 2 digit tiles + label text below
- Digit tile: `51×82px`, `backdrop-filter: blur(16.64px)`, `opacity: 0.5`, `border: 0.5px solid #FFEA9E`, `border-radius: 8px`, background via `style={{ background: 'var(--color-countdown-digit-bg)' }}`
- Font: `Digital Numbers` (fallback: `font-mono`), `~49px`
- Wraps countdown in `aria-live="polite"` region (accessibility requirement from spec)
- "Coming soon" label: conditionally rendered above countdown when `!isStarted`

### `src/features/homepage/components/AwardsSection.tsx` (Server Component)

```ts
type AwardsSectionProps = {
  awards: AwardCategory[];
};
```

- Renders section header: caption "Sun* annual awards 2025", 1px `#2E3940` divider, gold heading "Hệ thống giải thưởng" (57px), subtitle "Các hạng mục sẽ được trao giải theo TOP những người xuất sắc nhất."
- Grid: desktop `grid-cols-3` (gap 80px), tablet/mobile `grid-cols-2`
- Empty state: if `awards.length === 0`, renders `<p>Chưa có hạng mục giải thưởng.</p>` instead of broken grid

### `src/features/homepage/components/AwardCard.tsx` (Server Component)

```ts
type AwardCardProps = {
  award: AwardCategory;
};
```

- Image: `next/image`, `336×336`, `border: 0.955px solid #FFEA9E`, `border-radius: 24px`, `mix-blend-mode: screen` (via Tailwind `mix-blend-screen`), `box-shadow: var(--shadow-award-card)`, `alt={award.name}`
- Title: gold (`#FFEA9E`), 24px/400 Montserrat
- Description: white, 16px/400, `line-clamp-2` Tailwind utility (FR-008)
- "Chi tiết" link: `<Link href={/awards-information#${award.slug}}>`, `aria-label={\`Xem chi tiết giải ${award.name}\`}`
- Hover: card lifts with enhanced glow — implement via Tailwind `group` + `group-hover:shadow-[var(--shadow-award-card-hover)]` (token defined in globals.css)
- Entire card (image + title + link) clickable to same anchor URL — wrap in outer `<Link>`
- Image load failure: use `next/image` `onError` (requires Client Component wrapper or `placeholder="blur"` with `blurDataURL`) — simplest approach: a dark placeholder using `placeholder="empty"` with a dark background div shown when image fails

### `src/components/layout/AppHeader.tsx` (Client Component — lazy-loaded)

Props received from Server Component parent:
```ts
type AppHeaderProps = {
  user: User | null;
  unreadNotificationCount: number;
};
```

Internal state:
- `selectedLang: Language` — initialized from `localStorage.getItem('saa_lang')` on mount (useEffect to avoid SSR mismatch, same pattern as `LoginPageContent.tsx`)
- `isMobileMenuOpen: boolean`

Layout: `position: sticky; top: 0; z-index: 50`; `height: 80px`; `padding: 12px 144px` (desktop), responsive padding at smaller breakpoints

Nav links:
- "About SAA 2025": `href="/"` — selected state (gold + underline), click scrolls to top via `onClick={() => window.scrollTo(0, 0)}`
- "Awards Information": `href="/awards-information"`
- "Sun* Kudos": `href="/kudos"`

Renders sub-components: `LanguageSelector` (reused from auth), `NotificationButton`, `UserAvatarMenu` (conditionally when `user !== null`)

Mobile: hide nav links + controls below `md` breakpoint (768px); show hamburger button that opens `MobileNav`

### `src/components/layout/NotificationButton.tsx` (Client Component)

```ts
type NotificationButtonProps = {
  unreadCount: number;
};
```

- Renders bell icon (`Icon name="Bell"`) with red badge dot (`8×8px`, `#FF0000`) when `unreadCount > 0`
- Manages `isNotificationPanelOpen: boolean` local state
- On open: renders notification panel stub (acceptable for this ticket per Open Question #6)
- `aria-label="Thông báo"`, badge `aria-label="Có thông báo chưa đọc"` when visible

### `src/components/layout/UserAvatarMenu.tsx` (Client Component)

```ts
type UserAvatarMenuProps = {
  user: User;
};
```

- Renders user avatar button with gold border (`1px solid #998C5F`)
- Manages `isMenuOpen: boolean` local state
- Dropdown items: "Profile" → `href="/profile"`, "Sign out" → calls Supabase sign-out action, "Admin Dashboard" → `href="/admin"` (only when `user.role === 'admin'`)
- Close on outside click (same pattern as `LanguageSelector`)

### `src/components/layout/MobileNav.tsx` (Client Component)

```ts
type MobileNavProps = {
  isOpen: boolean;
  onClose: () => void;
};
```

- Full-screen overlay (`position: fixed; inset: 0; z-index: 100`)
- Dark navy background (`#00101A` at 95% opacity) with gold accent links
- Contains all 3 nav links (same as desktop header nav)
- Closes on nav link click (call `onClose()` in link onClick) or backdrop click
- No Figma design exists — implement standard dark overlay pattern consistent with page aesthetic
- `aria-modal="true"`, `role="dialog"`, `aria-label="Navigation menu"`, trap focus while open (use `useEffect` with `focus()` on first nav item when opened)
- Hamburger icon: `Icon name="Hamburger"` when closed; `Icon name="Close"` when open

### `src/components/layout/HomepageFooter.tsx` (Server Component)

Layout: `flex justify-between`, `padding: 40px 90px`, `border-top: 1px solid #2E3940`

Left group: SAA logo (69×64, `next/image`) + nav links (gap 48px):
- "About SAA 2025" → `href="/"`
- "Awards Information" → `href="/awards-information"`
- "Sun* Kudos" → `href="/kudos"`
- "Tiêu chuẩn chung" → `href="#"` placeholder with `{/* TODO: replace href with final route once defined by back-end team — FR-013 */}` comment

Right: copyright text `Bản quyền thuộc về Sun* © 2025` (Montserrat Alternates, as per existing `Footer.tsx` pattern)

### `src/components/ui/Icon.tsx` (Server/Client compatible)

Per TR-006, all icons must use a shared `Icon` component rather than raw SVGs or `<img>` tags.

```ts
type IconName =
  | 'ArrowUpRight'
  | 'Bell'
  | 'UserAvatar'
  | 'ChevronDown'
  | 'Hamburger'
  | 'Close'
  | 'WidgetPen'
  | 'WidgetSAA'
  | 'LogoSAA'    // SAA brand logo used in header (52×48) and footer (69×64)
  | 'FlagVN';    // Vietnam flag (reuse existing /assets/login/icons/flag-vn.svg via next/image)

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
  'aria-hidden'?: boolean;
  'aria-label'?: string;
};

export default function Icon({ name, size = 24, className, 'aria-hidden': ariaHidden, 'aria-label': ariaLabel }: IconProps): React.ReactElement
```

Implement as inline SVG switch or import SVG components. Keep the file under 300 lines (split into `src/components/ui/icons/` subfolder exporting individual icon components if needed).

Note: `LogoSAA` and `FlagVN` reference image assets (`next/image`) rather than inline SVG — the `Icon` component should handle both SVG and image-based icons uniformly.

---

## Implementation Phases

### Phase 0: Asset Preparation (prerequisite, unblocks all phases)

**Goal**: All image and icon assets downloaded and placed in `public/assets/homepage/`; font files obtained

Tasks:
1. Download hero background from Figma node `2167:9027` — confirm if identical to login bg; if so, reuse existing path in components instead of creating a copy
2. Download footer SAA logo (69×64) from Figma node `I5001:14800;342:1408` → `public/assets/homepage/logos/saa-logo-footer.png`
3. Download all 6 award card images from Figma nodes `I2167:9075–I2167:9081;214:1019` → `public/assets/homepage/awards/`
4. Download Kudos section background from Figma node `3390:10349` → `public/assets/homepage/images/kudos-bg.jpg`
5. Download all icon SVGs: bell (`I2167:9091;186:2101`), user avatar (`I2167:9091;186:1597`), arrow-up-right, widget pen/SAA (from `5022:15169`), kudos S* icon → `public/assets/homepage/icons/`
6. Download ROOT FURTHER content block logo (290×134) from Figma node within `5001:14827` → `public/assets/homepage/images/root-further-content-logo.png`
7. Obtain `Digital Numbers` font file from design team → `public/fonts/digital-numbers.woff2`
8. Obtain `SVN-Gotham` font file from design team → `public/fonts/svn-gotham.woff2`

**Output**: All assets committed to `public/assets/homepage/` and `public/fonts/`

---

### Phase 1: Foundation (no user-facing output; unblocks all phases)

**Goal**: Testing infrastructure, CSS tokens, TypeScript types, API route scaffolding, Cloudflare binding

Tasks:
0. **Install testing dependencies**: `yarn add -D vitest @vitest/coverage-v8 @testing-library/react @testing-library/user-event jsdom`; add vitest config to `package.json` or create `vitest.config.ts`; add `"test": "vitest"` and `"test:coverage": "vitest run --coverage"` scripts — this must happen BEFORE any test files are authored
1. Update `src/app/globals.css` — (a) change `--color-bg-header` to `rgba(16,20,23,0.8)`; (b) add all new CSS design tokens listed in the Modified Files section
2. Update `src/app/layout.tsx` — add `next/font/local` registrations for `Digital Numbers` and `SVN-Gotham` with CSS variable names `--font-digital-numbers` and `--font-gotham`; add TODO placeholders if font files not yet available
3. Create `src/features/homepage/types.ts`:
   ```ts
   export type AwardCategory = {
     id: string;
     slug: string;
     name: string;
     description: string;
     imageUrl: string;
     order: number;
   };
   export type EventConfig = {
     targetDatetime: string;   // ISO-8601
     eventDate: string;        // display: "26/12/2025"
     eventTime: string;        // display: "18h30"
     eventVenue: string;       // display: "Âu Cơ Art Center"
     livestreamNote: string;
   };
   export type KudosPromo = {
     caption: string;
     title: string;
     description: string;
     backgroundImageUrl: string;
     ctaLink: string;
   };
   export type RootFurtherContent = {
     paragraphs: string[];
     quote: string;
   };
   export type User = {
     id: string;
     name: string;
     avatarUrl: string | null;
     role: 'admin' | 'regular';
   };
   ```
4. Update `wrangler.jsonc` — add `SAA_EVENT_TARGET_DATETIME` in top-level `"vars"` block and in `staging`/`production` env blocks
5. Run `yarn cf-typegen` to regenerate `cloudflare-env.d.ts`
6. Create scaffold (empty + typed) for all route handlers: `src/app/api/awards/categories/route.ts`, `src/app/api/event/config/route.ts`, `src/app/api/kudos/promo/route.ts`, `src/app/api/content/homepage/route.ts`, `src/app/api/notifications/route.ts` — each returns a typed `NextResponse.json()` stub (200 with empty/mock data)
7. Create service stubs: `src/features/homepage/services/award-service.ts`, `event-service.ts`, `kudos-service.ts`, `homepage-content-service.ts` — each returns static mock data initially (hard-coded arrays/objects matching the TypeScript types)
8. Create `src/components/ui/Icon.tsx` — implement all required icon names listed in the specification above

**Deliverable**: `yarn tsc --noEmit` and `yarn lint` pass with no errors. `yarn test` runs (even with 0 tests).

---

### Phase 2: US1 — Award Navigation (P1)

**Goal**: Awards section visible with static data; "Chi tiết" links functional; empty state handled

Tasks:
1. Implement `src/features/homepage/services/award-service.ts` with static mock data for 6 awards (ids, slugs, names, placeholder image paths using existing assets or simple colors)
2. Implement `src/app/api/awards/categories/route.ts` — thin controller: call `fetchAwardCategories()`, return `NextResponse.json(awards)`
3. Create `src/features/homepage/components/AwardCard.tsx` — full implementation per spec including `mix-blend-screen`, `group`/`group-hover` pattern, `link-clamp-2`, `aria-label` on "Chi tiết" link
4. Create `src/features/homepage/components/AwardsSection.tsx` — section header (caption + divider + "Hệ thống giải thưởng" heading + subtitle) + responsive grid (`grid-cols-2 lg:grid-cols-3`) + empty state
5. Create minimal `src/app/page.tsx` — renders `<AwardsSection awards={awards} />` only (plus placeholder `<header>` and `<footer>` stubs)
6. Write component tests:
   - `src/features/homepage/components/AwardCard.test.tsx`: "Chi tiết" link `href` equals `/awards-information#${award.slug}`; `aria-label` on link present; description has `line-clamp-2` class
   - `src/features/homepage/components/AwardsSection.test.tsx`: renders 6 cards with mock data; renders empty state message when `awards=[]`

**Files created in this phase**: `award-service.ts` (implemented), `awards/categories/route.ts` (implemented), `AwardCard.tsx`, `AwardsSection.tsx`, `page.tsx` (minimal), `AwardCard.test.tsx`, `AwardsSection.test.tsx`

**Acceptance criteria met**: US1 scenarios 1–5 verifiable in browser

---

### Phase 3: US2 — Countdown Timer + US3 — Sticky Header (P1)

**Goal**: Live countdown running; sticky header with active nav state; hero section complete

Tasks:
1. Implement `src/features/homepage/services/event-service.ts` — `parseTargetDatetime(raw: string | undefined): string` with graceful fallback; mock `fetchEventConfig()` returning static data
2. Implement `src/app/api/event/config/route.ts` — reads `SAA_EVENT_TARGET_DATETIME` via `getCloudflareContext()`, calls service, returns `EventConfig`
3. Create `src/features/homepage/hooks/use-countdown.ts` — full implementation with 60s interval, past-target handling, invalid-input handling
4. Create `src/features/homepage/components/CountdownTimer.tsx` — digit tiles with gradient background via inline style, `aria-live="polite"`, conditional "Coming soon" label
5. Create `src/features/homepage/components/HeroBackground.tsx` — homepage gradient overlay (different from login gradient)
6. Create `src/features/homepage/components/HeroSection.tsx` — full hero layout: ROOT FURTHER logo (`next/image priority`), HeroBackground, "Coming soon" (conditional), CountdownTimer, event info block (date/time/venue/livestream), CTA buttons as `<Link>` elements
7. Create `src/components/layout/NotificationButton.tsx` — stub (always `unreadCount=0`, no panel content yet)
8. Create `src/components/layout/UserAvatarMenu.tsx` — stub (renders dropdown with "Profile" and "Sign out" only, no admin branch yet)
9. Create `src/components/layout/AppHeader.tsx` — full sticky header with language selector, notification button, user menu, active nav state; mobile hamburger opens `MobileNav` stub
10. Create `src/components/layout/MobileNav.tsx` — full-screen overlay with focus trap and all 3 nav links
11. Update `src/app/page.tsx` — read `SAA_EVENT_TARGET_DATETIME` via `getCloudflareContext()`, fetch session; render `AppHeader` + `HeroSection` + `<AwardsSection>` (from Phase 2)
12. Write tests:
    - `src/features/homepage/hooks/use-countdown.test.ts`: target in future → correct days/hours/minutes; target in past → `isStarted: true` + all zeros; invalid string → zeros + `isStarted: true` + no throw; interval fires after 60s (use `vi.useFakeTimers()`)
    - `src/features/homepage/services/event-service.test.ts`: `parseTargetDatetime()` with valid/invalid/undefined input
    - `src/components/layout/AppHeader.test.tsx`: "About SAA 2025" has selected styles; language selector renders; notification badge shows/hides based on `unreadNotificationCount`

**Files created in this phase**: `event-service.ts` (implemented), `event/config/route.ts` (implemented), `use-countdown.ts`, `CountdownTimer.tsx`, `HeroBackground.tsx`, `HeroSection.tsx`, `NotificationButton.tsx`, `UserAvatarMenu.tsx`, `AppHeader.tsx`, `MobileNav.tsx`; plus test files

**Acceptance criteria met**: US2 scenarios 1–4, US3 scenarios 1–10 (including mobile hamburger)

---

### Phase 4: US4–US8 — Extended Features (P2 & P3)

**Goal**: Full page with all sections; language switching, notification, user menu, widget

Tasks:
1. Create `src/app/api/content/homepage/route.ts` + implement `src/features/homepage/services/homepage-content-service.ts` with mock data
2. Create `src/features/homepage/components/RootFurtherContent.tsx` — ROOT FURTHER content logo (290×134, `next/image`), paragraph text blocks, centered quote
3. Create `src/app/api/kudos/promo/route.ts` + implement `src/features/homepage/services/kudos-service.ts`
4. Create `src/features/homepage/components/KudosSection.tsx` — full kudos card (1120×500px, `#0F0F0F` bg, radius 16px), background image, content column (caption + "Sun* Kudos" heading + description), KUDOS wordmark right column (S* icon + SVN-Gotham text)
5. Create `src/components/layout/HomepageFooter.tsx` — full footer with SAA logo, 4 nav links, copyright
6. Create `src/features/homepage/components/FloatingWidget.tsx` — `position: fixed; bottom: 2rem; right: 1.25rem`; `106×64px` gold pill; pen icon + SAA logo icon; click opens quick-action menu; `aria-label="Truy cập nhanh"`
7. Implement language switching in `AppHeader` — `localStorage` persistence with key `saa_lang` (matching `LoginPageContent.tsx` pattern); update content strings on language change; wire `aria-live` announcement region for screen readers
8. Implement `UserAvatarMenu.tsx` fully — add admin dashboard link conditional on `user.role === 'admin'`; implement sign-out by calling Supabase auth sign-out (via a Server Action in `src/features/auth/actions.ts` or inline)
9. Implement `NotificationButton.tsx` — notification panel stub is acceptable for this ticket; confirm with product (Open Question #6)
10. Update `src/app/page.tsx` — render full page layout: `AppHeader` + `HeroSection` + `RootFurtherContent` + `AwardsSection` + `KudosSection` + `HomepageFooter` + `FloatingWidget`

**Acceptance criteria met**: US4, US5, US6, US7, US8

---

### Phase 5: Polish

**Goal**: All edge cases handled; accessibility complete; SEO metadata; performance

Tasks:
1. Add `src/app/loading.tsx` — full-page skeleton (dark `#00101A` background with `animate-pulse` placeholders for header, hero area, awards grid)
2. Add `src/app/error.tsx` — friendly error page matching brand aesthetic; shows "Đã có lỗi xảy ra" with a refresh button
3. Add skeleton loading states within `AwardCard` — `animate-pulse` placeholder shown while `next/image` loads (use `placeholder="blur"` with a dark `blurDataURL` for each award image)
4. Implement fallback for missing award images — `AwardCard` `onError` handler shows a dark placeholder div with the award name text (requires making `AwardCard` a Client Component or creating a thin Client wrapper for the image `onError`). Decision: create `AwardCardImage.tsx` as a minimal Client Component wrapper around `next/image` that handles `onError`; keep `AwardCard` as a Server Component.
5. Implement fallback for empty/undefined `SAA_EVENT_TARGET_DATETIME` — in `page.tsx`, if `targetDatetime` is undefined, pass an empty string; `useCountdown` returns `{ isStarted: true, days: 0, hours: 0, minutes: 0 }`; log server-side warning
6. Verify `metadata` export in `src/app/page.tsx` has all required fields: `title`, `description`, `openGraph.title`, `openGraph.description`, `openGraph.images` (TR-009)
7. Accessibility audit: `<nav aria-label="Main navigation">`, `aria-live="polite"` on countdown, `aria-label` on all icon-only buttons (bell, hamburger, close, widget), focus ring (`outline: 2px solid #FFEA9E; outline-offset: 2px`) on all interactive elements, keyboard navigation through all interactive elements, minimum 44×44px touch targets
8. Responsive layout verification at 375px, 768px, 1440px — award grid `grid-cols-2` on tablet/mobile, header hamburger visible at < 768px
9. Performance: add `priority` prop to `HeroBackground` image and ROOT FURTHER logo; run Lighthouse on staging; target LCP < 2.5s
10. Write page-level smoke test (Playwright): load `/`; assert `<title>` contains "Sun Annual Awards 2025"; assert 6 award cards present; assert countdown timer visible in DOM; assert header is sticky (scroll down and header still in viewport)

---

## Testing Strategy

### Unit Tests (`vitest`)

| Test file | What it tests |
|-----------|--------------|
| `src/features/homepage/hooks/use-countdown.test.ts` | Future target → countdown values; past target → `isStarted: true`, all zeros; invalid string → zeros, no throw; interval updates every 60s (`vi.useFakeTimers()`) |
| `src/features/homepage/services/event-service.test.ts` | `parseTargetDatetime()` with valid ISO-8601, invalid string, undefined, empty string |

### Component Tests (`vitest` + React Testing Library)

| Test file | What it tests |
|-----------|--------------|
| `src/features/homepage/components/CountdownTimer.test.tsx` | Renders 3 units; hides "Coming soon" when `isStarted`; `aria-live` region present |
| `src/features/homepage/components/AwardCard.test.tsx` | "Chi tiết" link href matches `/awards-information#slug`; `aria-label` on link; description has `line-clamp-2` class |
| `src/features/homepage/components/AwardsSection.test.tsx` | Renders 6 cards with mock data; renders empty state when `awards=[]` |
| `src/components/layout/AppHeader.test.tsx` | "About SAA 2025" has selected styles; language selector renders; notification badge shows when `unreadNotificationCount > 0`; badge hidden when `unreadNotificationCount === 0` |

### Integration Tests

| Category | Key Scenarios |
|----------|--------------|
| UI ↔ Logic | CountdownTimer re-renders when interval fires; AppHeader language change persists to localStorage |
| App ↔ Data Layer | `/api/awards/categories` returns typed `AwardCategory[]`; `/api/event/config` returns `targetDatetime` from CF binding |
| App ↔ External API | Supabase session fetch; notification count fetch |
| Cross-platform | Responsive layout at 375/768/1440px; header hamburger at 375px |

### E2E Tests (Playwright)

| Scenario | Steps |
|----------|-------|
| Smoke test | Load `/`; assert page title contains "Sun Annual Awards 2025"; assert 6 award cards present; assert countdown timer visible |
| Award navigation | Click "Chi tiết" on Top Talent card; assert URL is `/awards-information#top-talent` |
| Language switch | Click language selector; select EN; assert UI text changes |
| Mobile hamburger | Resize to 375px; assert nav links hidden; click hamburger; assert overlay visible; click nav link; assert overlay closes |
| Sticky header | Load `/`; scroll to bottom; assert header visible in viewport |
| Unauthenticated state | Load `/` without session; assert no bell icon; assert no user avatar button; assert all content sections visible |

### Test Environment

- **Environment**: Local dev (Next.js dev server + Cloudflare local preview via `wrangler dev`)
- **Test data**: Static fixtures for unit/component tests; seed scripts for Supabase in integration tests
- **Isolation**: Fresh `localStorage` cleared before each AppHeader/LanguageSelector test (`localStorage.clear()` in `beforeEach`)

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| `useCountdown` hook | 100% | High |
| AwardCard component | 90%+ | High |
| AppHeader interactions | 80%+ | High |
| API route handlers (happy path) | 85%+ | Medium |
| Error/edge case scenarios | 75%+ | Medium |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| `Digital Numbers` font unavailable at dev start | High | Medium | Implement with `font-mono` fallback; add `// TODO(fonts): replace with Digital Numbers once font file provided` at each use site in `CountdownTimer.tsx`; countdown is still functional |
| `SVN-Gotham` font unavailable | High | Low | KUDOS wordmark fallback to `sans-serif`; add TODO comment; low visual impact on non-brand text |
| Award category API not ready (no `database.sql` yet) | High | Medium | Phase 2 uses static mock data in service layer; swap to real DB query when schema is available |
| `SAA_EVENT_TARGET_DATETIME` not set in Cloudflare production | Medium | High | Service returns graceful fallback (zeros + `isStarted: true`); log a server-side warning via structured logger (not `console.log`) |
| Mobile hamburger menu: no Figma design | Medium | Low | Implement standard dark overlay pattern; flag for design review before Phase 4 merges; use Open Question #8 to get sign-off |
| "Tiêu chuẩn chung" footer route TBD | High | Low | Use `href="#"` placeholder with TODO comment; does not block any P1/P2 features |
| Award card images: 5/6 descriptions empty in Figma | Medium | Low | Descriptions come from API; static mock data uses placeholder text; empty string renders as blank (FR-008 still met — `line-clamp-2` on empty string shows nothing, not broken) |
| Hero background same as login page | Low | Low | Confirm with design team; reuse existing path `/assets/login/images/keyvisual-bg.jpg` if identical |
| Client clock manipulation affecting countdown | Low | Medium | TR-002: `SAA_EVENT_TARGET_DATETIME` is server-side; client cannot manipulate the source; client clock only affects display accuracy (within ±1 minute is acceptable per SC-001) |
| LCP > 2.5s due to hero image size | Medium | Medium | Add `priority` to hero image and ROOT FURTHER logo; use `next/image` for automatic WebP/AVIF; optimize image sizes before committing |
| Testing infrastructure not installed | High (currently missing) | High | Phase 1 Task 0 installs vitest + testing libraries before any test files are written — this is blocking for all test-writing tasks |
| `Button.tsx` misuse for navigation | Medium | Medium | Hero CTAs must be `<Link>` elements, not `<Button>` — explicitly called out in architecture decisions; code reviewers must check for `<Button onClick={() => router.push(...)}>` anti-pattern |

---

## Open Questions

1. **"Tiêu chuẩn chung" route**: What is the final URL for the General Criteria page? Blocking for footer nav link. (Owner: back-end team)
2. **Font files**: When will `Digital Numbers` and `SVN-Gotham` font files be available? Needed for Phase 0 completion. (Owner: design team)
3. **Award category data**: Will award descriptions be populated in the DB before launch, or will the API return empty descriptions for 5/6 awards? (Owner: content team)
4. **Hero background image**: Is it the same asset as the login page (`/assets/login/images/keyvisual-bg.jpg`)? If yes, reuse existing path. (Owner: design team)
5. **`EventConfig` data source**: Will `eventDate`, `eventVenue`, and `livestreamNote` come from the Supabase `event_config` table, or are they hardcoded constants? (Owner: back-end team)
6. **Notification panel content**: The spec says "notification panel opens showing their notifications" — is the panel content a separate ticket, or is a stub acceptable for this feature? (Owner: product)
7. **Admin role detection**: How is the admin role stored in Supabase? In `user_metadata.role`, a separate `roles` table, or Supabase custom claims? Needed for `UserAvatarMenu` admin branch (FR-012). (Owner: back-end team)
8. **Mobile hamburger design sign-off**: Does the design team need to provide a Figma frame for the mobile nav overlay before implementation? (Owner: design team)
9. **Countdown update interval**: The spec says "at minimum every minute" (TR-001). Is every 60 seconds sufficient, or should it synchronize to the top of the minute for precision? (Owner: product)
10. **`RootFurtherContent` data**: Is the narrative text (paragraphs + quote) static/hardcoded for now, or does it come from the `/api/content/homepage` endpoint? (Owner: content team)
11. **`AwardCardImage` onError pattern**: Making `AwardCard` a pure Server Component means `onError` on `next/image` is not available. Confirm the decision to extract `AwardCardImage.tsx` as a minimal Client Component wrapper for image error handling, rather than making the entire `AwardCard` a Client Component. (Owner: tech lead — can be resolved internally)

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` reviewed (status: Draft — confirm approval with stakeholders)
- [x] `design-style.md` reviewed
- [ ] Testing infrastructure installed (`vitest`, `@testing-library/react`) — Phase 1 Task 0
- [ ] API contracts defined — `API.yml` not yet available; use this plan as interim contract
- [ ] Database schema completed — `database.sql` not yet available; use static mocks in Phase 0–2
- [ ] Font files for `Digital Numbers` and `SVN-Gotham` from design team
- [ ] Media assets downloaded from Figma (Phase 0)
- [ ] `SAA_EVENT_TARGET_DATETIME` value confirmed with event team

### External Dependencies

- Figma file `9ypp4enmFmdK3YAFJLIu6C` — for asset export (Phase 0)
- Supabase project — for user session and notification count (Phase 3+)
- Cloudflare Workers environment — for `SAA_EVENT_TARGET_DATETIME` binding

---

## Next Steps

After plan approval:

1. **Complete Phase 0**: Download assets from Figma; obtain font files
2. **Run** `/momorph.tasks` to generate task breakdown
3. **Begin Phase 1** immediately (Task 0: install testing deps; then CSS tokens, types, wrangler, scaffolds)
4. **Begin Phase 2** once Phase 1 is complete — uses static mock data, independent of font/API availability
5. **Phase 2 and Phase 3** can be developed by different developers simultaneously after Phase 1 is complete
6. **Phase 4 and Phase 5** are sequential (Phase 5 polishes the full page assembled in Phase 4)

---

## Notes

- The current `src/app/page.tsx` is the Next.js default scaffold (`<Image src="/next.svg" ...>`). It MUST be replaced wholesale — there is nothing reusable.
- The login page (`/login`) and the homepage (`/`) share: the ROOT FURTHER logo image, the hero background image, the language selector component, and the SAA brand logo. New homepage-specific assets go in `public/assets/homepage/`. Shared assets stay in `public/assets/login/` and are referenced directly by both pages.
- The existing `Footer.tsx` (`src/components/layout/Footer.tsx`) is used by the login page. Do NOT modify it. Create a separate `HomepageFooter.tsx`.
- The existing `Header.tsx` (`src/components/layout/Header.tsx`) hardcodes `rgba(11,15,18,0.8)` as a Tailwind arbitrary class — it is NOT affected by the `--color-bg-header` token change. It is also not used by the homepage.
- Per constitution section 5: all functions max 30 lines, all files max 300 lines. `AppHeader.tsx` is a Client Component with multiple responsibilities — `NotificationButton` and `UserAvatarMenu` are extracted as separate files specifically to stay within this limit.
- The `mix-blend-mode: screen` on award card images is critical for the golden glow border effect against the dark `#00101A` background. Use Tailwind `mix-blend-screen` utility.
- The floating widget button is `position: absolute` in Figma at `top: 830px, right: 19px`. In implementation it MUST be `position: fixed; bottom: 2rem; right: 1.25rem` so it persists across scroll positions (per FR-009).
- Language type (`Language = 'VN' | 'EN'`) and the `saa_lang` localStorage key are already established in `src/features/auth/types.ts` and `LoginPageContent.tsx`. The homepage must use the same key and type to ensure language preference persists across the login → homepage navigation.
- `--color-countdown-digit-bg` is a gradient value and cannot be used as a Tailwind background class. Apply it via `style={{ background: 'var(--color-countdown-digit-bg)' }}` in `CountdownTimer.tsx`.