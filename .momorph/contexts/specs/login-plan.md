# Implementation Plan: Login Page

**Frame**: `662:14387-Login`
**Date**: 2026-03-10
**Spec**: `.momorph/contexts/specs/login.md`

---

## Summary

Implement the SAA 2025 Login page — a full-bleed branded landing screen with Google OAuth (Supabase) sign-in, a VN/EN language toggle, and a decorative key visual. The tech stack is Next.js 15 (App Router) + Supabase Auth + Cloudflare Workers via OpenNext. Supabase client factories already exist; the main work is building the auth flow, UI components, and design system tokens from scratch.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, Tailwind CSS v4, @supabase/ssr, @opennextjs/cloudflare
**Database**: Supabase (auth only — no custom tables for this feature)
**Testing**: Playwright (E2E), Vitest (unit)
**State Management**: React `useState` (local) + Supabase SSR cookies (global auth)
**API Style**: Supabase SDK (OAuth) + Next.js Route Handler (callback)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase components, kebab-case files, camelCase functions)
- [x] Uses approved libraries and patterns (Supabase SSR, @opennextjs/cloudflare, next/font, next/image)
- [x] Adheres to folder structure: `app/(auth)/login/`, `features/auth/`, `components/layout/`, `components/ui/`
- [x] Meets security requirements: HttpOnly cookies, no service-role key client-side, rate limiting on callback
- [x] Follows testing standards: unit tests for components, E2E for OAuth flow

**New dependencies required:**

| Package | Justification | Alternative Rejected |
|---------|---------------|---------------------|
| `sonner` | Toast notifications (no library currently; needed for OAuth error feedback) | Custom toast — more code to maintain for a solved problem |
| No i18n library | Simple VN/EN toggle on Login page only; strings object in component is sufficient | `next-intl` — overkill for 2 strings on a single page |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based (`features/auth/`) for auth logic; `components/layout/` for Header/Footer shared across pages
- **Styling Strategy**: Tailwind CSS v4 utilities + CSS custom properties (design tokens) in `globals.css`
- **Data Fetching**: No data fetching on Login page — Server Component renders static shell; a single Client Component shell manages all language-aware interactive content
- **Language state sharing**: `LanguageSelector` (in Header) and `HeroContent` (tagline + button) both need `selectedLang`. Since they span across Header and Body, language state is **lifted into `LoginPageContent.tsx`** — a Client Component that renders both the Header inner content and the Hero section. This avoids prop-drilling across Server Components.
- **Server vs Client split**:
  - `login/page.tsx` → Server Component (static shell, metadata export, reads `searchParams.error`, renders background layers + LoginPageContent + Footer)
  - `LoginPageContent.tsx` → **Client Component** — manages `selectedLang` (from `localStorage`); renders Header interior + Hero section; receives `errorParam` prop from Server page
  - `LanguageSelector.tsx` → Client Component — **controlled component**, receives `selectedLang` + `onLangChange` as props from `LoginPageContent`
  - `LoginButton.tsx` → Client Component — receives `errorParam` prop; calls browser Supabase client directly; shows toast on mount if `errorParam` present; cleans URL via `router.replace`
  - `Header.tsx` → Server Component — outer shell only (background, padding, logo); accepts `children` slot for language selector
  - `Footer.tsx` → Server Component — static copyright text
  - `KeyVisualBackground.tsx` → Server Component — renders background image + 2 gradient overlay divs

### Backend Approach

- **OAuth initiation**: `LoginButton.tsx` calls `createClient()` from `libs/supabase/client.ts` **directly** (browser client) — `supabase.auth.signInWithOAuth()` is a client-side redirect, **cannot be a Server Action**. No `googleLoginAction()` needed.
- **OAuth callback**: `GET /auth/callback` Route Handler — exchanges code for session, sets HttpOnly cookie, redirects to `/`; on error redirects to `/login?error=auth_failed`
- **Auth guard**: Root `middleware.ts` — wires `libs/supabase/middleware.ts`; matcher excludes `/auth/callback`, `/_next/**`, static assets; redirects unauthenticated users on `/(dashboard)/**` to `/login`; redirects authenticated users on `/login` to `/`
- **`?error` query param**: Read in `login/page.tsx` Server Component via `searchParams` prop (no `useSearchParams` / no Suspense wrapper needed); passed as `errorParam` prop to `LoginPageContent` → `LoginButton`
- **Validation**: No user input forms — no Zod schemas needed for this page

### Integration Points

- **Existing**: `libs/supabase/client.ts`, `libs/supabase/server.ts`, `libs/supabase/middleware.ts` — all reusable as-is
- **Shared Components**: `Button.tsx` base primitive (to be created) reused by `LoginButton`
- **API Contracts**: Supabase Auth SDK — no custom API endpoints

---

## Project Structure

### Documentation (this feature)

```text
.momorph/contexts/specs/
├── login.md           # Feature specification
├── login-plan.md      # This file
└── login-tasks.md     # Task breakdown (next step)
```

### Source Code (new files to create)

```text
src/
├── middleware.ts                            # Root auth guard — wires libs/supabase/middleware.ts (NEW)
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx                    # Login Server Component: metadata, background shell, searchParams.error → LoginPageContent (NEW)
│   ├── auth/
│   │   └── callback/
│   │       └── route.ts                    # OAuth callback Route Handler (NEW)
│   └── globals.css                         # ADD design tokens (MODIFY)
├── features/
│   └── auth/
│       ├── components/
│       │   ├── LoginPageContent.tsx        # Client Component: manages selectedLang, renders Header inner + Hero section (NEW)
│       │   ├── LoginButton.tsx             # Client Component: calls supabase browser client directly, shows toast on errorParam (NEW)
│       │   └── LanguageSelector.tsx        # Client Component: controlled (selectedLang + onLangChange props) (NEW)
│       └── types.ts                        # Auth TypeScript types: Language = 'VN' | 'EN' (NEW)
└── components/
    ├── ui/
    │   └── Button.tsx                      # Base button primitive (NEW)
    └── layout/
        ├── Header.tsx                      # Server Component: outer shell + logo + children slot (NEW)
        ├── Footer.tsx                      # Server Component: static copyright (NEW)
        └── KeyVisualBackground.tsx         # Server Component: bg image + 2 gradient overlay divs (NEW)
```

### Source Code (existing files to modify)

| File | Changes |
|------|---------|
| `src/app/globals.css` | Add design tokens (CSS vars) inside `@theme inline` block; keep existing Geist vars |
| `src/app/layout.tsx` | Add `next/font/google` Montserrat + Montserrat Alternates; expose as CSS vars; mount `<Toaster />` from `sonner` |

### Dependencies to Add

| Package | Version | Purpose |
|---------|---------|---------|
| `sonner` | `^1.x` | Toast notifications for OAuth error feedback |

---

## Implementation Strategy

### Phase 0: Asset Preparation

Download all required assets from Figma using `get_media_files` tool and place in `public/`:

| Asset | Destination |
|-------|-------------|
| Sun Annual Awards 2025 Logo | `public/assets/login/logos/sun-annual-awards-logo.png` |
| ROOT FURTHER typographic logo | `public/assets/login/images/root-further-logo.png` |
| Key visual artwork background | `public/assets/login/images/keyvisual-bg.jpg` |
| Google icon | `public/assets/login/icons/google-icon.svg` |
| Vietnam flag icon | `public/assets/login/icons/flag-vn.svg` |

### Phase 1: Foundation

1. **Install `sonner`**: `npm install sonner`
2. **Fonts**: Add `Montserrat` (subsets: latin, vietnamese) + `Montserrat Alternates` in `layout.tsx` via `next/font/google`; expose as `--font-montserrat` and `--font-montserrat-alt` CSS vars
3. **Design tokens**: Add all CSS variables inside `@theme inline` in `globals.css` per spec §8
4. **Base `Button.tsx`**: Primitive accepting `variant`, `isLoading`, `disabled`, `className`, `children`, `onClick` props; explicit return type `React.ReactElement`
5. **Root `middleware.ts`**: Wire `libs/supabase/middleware.ts`; matcher: `['/((?!_next/static|_next/image|favicon.ico|auth/callback).*)']`; redirect `/login` → `/` for authenticated users; redirect `/(dashboard)/**` → `/login` for unauthenticated
6. **`features/auth/types.ts`**: Define `type Language = 'VN' | 'EN'`; `type AuthError = 'auth_failed' | null`

### Phase 2: OAuth Flow (US-01)

1. **`app/auth/callback/route.ts`**: `GET` handler; reads `code` from `searchParams`; calls `supabase.auth.exchangeCodeForSession(code)`; on success → `NextResponse.redirect('/')`; on error → `NextResponse.redirect('/login?error=auth_failed')`; uses `createClient()` from `libs/supabase/server`
2. **`LoginButton.tsx`**: Client Component; receives `errorParam: AuthError` prop; `isLoading` local state; on click → calls `createClient()` from `libs/supabase/client`, then `supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: \`\${origin}/auth/callback\` } })`; `useEffect` on mount: if `errorParam` → `toast.error(STRINGS[lang].errorMessage)` then `router.replace('/login')`; receives `lang: Language` prop from `LoginPageContent`
3. **`KeyVisualBackground.tsx`**: Server Component; renders `next/image` (fill, aria-hidden) + `div` for `Rectangle 57` gradient + `div` for `Cover` gradient (exact CSS values from spec §5-C)

### Phase 3: Language Selector & Content Shell (US-02)

1. **`LanguageSelector.tsx`**: Controlled Client Component; props: `selectedLang: Language`, `onLangChange: (lang: Language) => void`; local `isOpen` state; `useEffect` adds `mousedown` listener for outside-click; `onKeyDown` handles `Escape` + Arrow keys; full ARIA: `aria-expanded`, `aria-haspopup="listbox"`, `role="listbox"`, `role="option"`; chevron `rotate-180` when open
2. **`LoginPageContent.tsx`**: Client Component; props: `errorParam: AuthError`; manages `selectedLang` state (init from `localStorage.getItem('saa_lang') ?? 'VN'`; writes to `localStorage` on change); defines `STRINGS` constant for all translatable text (tagline line 1, tagline line 2, login button label, error message); renders Header inner (logo + LanguageSelector) + Hero section (B.1 image, B.2 tagline, B.3 LoginButton) with all responsive Tailwind classes; passes `lang` + `errorParam` to `LoginButton`

### Phase 4: Layout & Page Assembly

1. **`Header.tsx`**: Server Component; outer shell: `<header className="flex justify-between items-center h-20 px-4 sm:px-8 lg:px-36 bg-[rgba(11,15,18,0.8)] fixed top-0 w-full z-10">`; renders logo (`next/image`, `alt`, `width=52`, `height=48`) + `{children}` slot for LanguageSelector
2. **`Footer.tsx`**: Server Component; `<footer className="flex justify-between items-center px-4 sm:px-8 lg:px-22.5 py-10 border-t border-[#2E3940]">`; copyright text — static VN only (footer is not language-switched per spec)
3. **`app/(auth)/login/page.tsx`**: Server Component; reads `searchParams: Promise<{ error?: string }>`; exports `metadata`; renders: `<div class="relative min-h-screen bg-[#00101A]">` → `KeyVisualBackground` + `Header><LoginPageContent slot</Header>` + `LoginPageContent` (hero) + `Footer`; passes `errorParam` to `LoginPageContent`
4. **`layout.tsx`**: Add `<Toaster richColors position="top-center" />` from `sonner`

### Phase 5: Polish & Accessibility

1. **Implement** responsive classes on all components (mobile `< 640px`: header padding `px-4`, hero text `text-base`, button `w-full`, footer text `text-xs`; tablet `640–1023px`: `sm:px-8`; desktop `lg:px-36`)
2. Verify keyboard focus order: Logo → Language selector → Login button → Footer (`tabIndex` ordering)
3. Verify all `aria-*` attributes match spec §12 (language dropdown ARIA, button `aria-busy`)
4. Verify `next/image` has `alt`, `width`, `height` (or `fill`) on all images
5. Smoke-test at 375 px, 768 px, 1440 px viewports

### Phase Breakdown

| Phase | Scope | Priority |
|-------|-------|----------|
| 0 — Assets | Download Figma assets | P0 (blocker) |
| 1 — Foundation | Fonts, tokens, base Button, middleware, types | P0 (blocker) |
| 2 — OAuth Flow | Callback route, KeyVisualBackground, LoginButton (direct browser client) | P1 (core) |
| 3 — Language & Shell | LanguageSelector (controlled), LoginPageContent (state shell + STRINGS) | P1 (core) |
| 4 — Layout & Assembly | Header (children slot), Footer, login page.tsx, Toaster | P1 (core) |
| 5 — Polish | Responsive classes, a11y verification, 3-breakpoint smoke test | P2 (quality gate) |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Google OAuth not configured in Supabase dashboard | Med | High | Verify `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` env vars before Phase 2; provide setup checklist |
| Cloudflare Workers `cookies()` incompatibility | Low | High | `@supabase/ssr` + `@opennextjs/cloudflare` already tested together in this project; follow existing `libs/supabase/` patterns |
| `next/font` Montserrat not available offline | Low | Low | CI has internet access; font is served by Google Fonts CDN |
| Language switching scope creep | Med | Low | Limit i18n strictly to Login page strings for now; no global i18n system |
| Figma assets not exported cleanly | Low | Med | Use `get_media_files` MoMorph tool with correct node IDs from spec |

### Estimated Complexity

- **Frontend**: Medium (component assembly + OAuth redirect UX)
- **Backend**: Low (callback route handler only; Supabase handles auth)
- **Testing**: Medium (E2E OAuth flow requires mocking or real credentials)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: `LoginButton` loading state, `LanguageSelector` open/close, toast on error
- [x] **External dependencies**: Supabase OAuth redirect (Google)
- [x] **User workflows**: Full login flow (click → Google → callback → homepage)

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Button loading state; language toggle persistence; toast display |
| App ↔ External API | Yes | Supabase OAuth initiation; `/auth/callback` code exchange |
| Cross-platform | Yes | Responsive breakpoints: 375 px, 768 px, 1440 px |

### Test Environment

- **Environment type**: Local (Playwright + Supabase local `supabase start`)
- **Test data strategy**: Real Google OAuth mocked via Supabase test helpers or Playwright intercept
- **Isolation approach**: Fresh session state per E2E test (clear cookies)

### Mocking Strategy

| Dependency | Strategy | Rationale |
|------------|----------|-----------|
| Google OAuth | Mock via `supabase.auth.signInWithOAuth` stub | Avoid real Google redirect in CI |
| Supabase session cookie | Real (Supabase local) | Verifies actual session creation |
| `localStorage` (language) | Real browser storage | Playwright has full browser access |

### Test Scenarios Outline

1. **Happy Path**
   - [ ] Click Login → button enters Loading state
   - [ ] OAuth callback with valid code → session created → redirect to `/`
   - [ ] Already-authenticated user visits `/login` → redirected to `/`

2. **Error Handling**
   - [ ] Callback with `?error=auth_failed` → toast shown; URL cleaned
   - [ ] Network error during OAuth → toast shown; button resets

3. **Edge Cases**
   - [ ] Language toggle: VN → EN → localStorage persists on reload
   - [ ] Dropdown closes on outside click
   - [ ] Dropdown navigable via keyboard (Arrow, Escape)
   - [ ] Login button not clickable in Loading state

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| OAuth login flow | 100% critical paths | High |
| Error/edge cases | 80%+ | High |
| Responsive layout | 3 breakpoints | Medium |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed
- [x] `login.md` spec complete and reviewed
- [ ] Supabase Google OAuth provider enabled in Supabase dashboard (project setting)
- [ ] `.env.development` has `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- [ ] Figma assets accessible via MoMorph `get_media_files` tool

### External Dependencies

- Google Cloud Console: OAuth 2.0 client configured with correct redirect URI (`<base_url>/auth/callback`)
- Supabase dashboard: Google provider enabled under Authentication → Providers

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown from this plan
2. **Run** `/momorph.implement` to execute tasks systematically
3. Verify env vars and Supabase Google OAuth config before Phase 2

---

## Notes

- **OAuth initiation is client-side only**: `supabase.auth.signInWithOAuth()` triggers a browser redirect — it cannot run in a Server Action. `LoginButton.tsx` imports `createClient` from `libs/supabase/client.ts` directly.
- **No `useSearchParams` needed**: `login/page.tsx` reads `searchParams.error` as a Server Component prop and passes it down as `errorParam`. This avoids the Next.js 15 `<Suspense>` requirement for `useSearchParams`.
- **Language state architecture**: `LoginPageContent.tsx` is the single source of truth for `selectedLang`. It manages `localStorage` reads/writes and passes `lang` down to both `LanguageSelector` (controlled) and `LoginButton`. Footer copyright text is static VN only and does not change with language.
- **`KeyVisualBackground.tsx`**: Must render exactly two gradient overlay `<div>` elements on top of the `next/image`: one for `Rectangle 57` (left horizontal gradient) and one for `Cover` (bottom vertical gradient) — both using `absolute inset-0` with the exact CSS gradient values from spec §5-C.
- Tailwind CSS v4 uses `@theme inline` in CSS — design tokens go there, not in `tailwind.config.ts`.
- `sonner`'s `<Toaster>` is mounted in root `layout.tsx` so it works on future pages too.
- Language strings on Login page are minimal; no i18n library needed. Revisit for other pages.
