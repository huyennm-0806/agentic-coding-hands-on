# Tasks: Login Page

**Frame**: `662:14387-Login`
**Prerequisites**: login-plan.md ✅ · login.md (spec) ✅

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this belongs to (US1, US2)
- **|**: File path affected by this task

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Assets and dependency preparation — blocks all implementation

- [x] T001 Download all Figma assets to public/ (logo, ROOT FURTHER image, keyvisual bg, Google icon, VN flag icon) | public/assets/login/
- [x] T002 Install `sonner` package (`npm install sonner`) | package.json

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Core infrastructure required by ALL user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 [P] Add Montserrat + Montserrat Alternates via `next/font/google`; expose as `--font-montserrat` / `--font-montserrat-alt` CSS vars; mount `<Toaster richColors position="top-center" />` from sonner | src/app/layout.tsx
- [x] T004 [P] Add design tokens inside `@theme inline` block in globals.css: `--color-bg-page`, `--color-bg-header`, `--color-btn-login-bg`, `--color-btn-login-text`, `--color-btn-login-bg-disabled`, `--color-divider`, `--color-text-primary` | src/app/globals.css
- [x] T005 [P] Create auth types: `type Language = 'VN' | 'EN'` and `type AuthError = 'auth_failed' | null` | src/features/auth/types.ts
- [x] T006 [P] Create base Button primitive accepting `variant`, `isLoading`, `disabled`, `className`, `children`, `onClick` props with explicit return type | src/components/ui/Button.tsx
- [x] T007 Create root auth guard middleware: wire `libs/supabase/middleware.ts`; matcher `['/((?!_next/static|_next/image|favicon.ico|auth/callback).*)']`; redirect `/login` → `/` for authenticated; redirect `/(dashboard)/**` → `/login` for unauthenticated | src/middleware.ts

**Checkpoint**: Foundation ready — user story phases can begin

---

## Phase 3: US-01 — Google Login (Priority: P1) 🎯 MVP

**Goal**: User can click "LOGIN With Google", be redirected to Google consent, return authenticated, and be sent to homepage. OAuth errors show toast.

**Independent Test**: Navigate to `/login` (unauthenticated) → click Login button → button shows spinner + disabled → redirected to Google. After callback with valid code → redirected to `/`. Navigate to `/login?error=auth_failed` → toast appears → URL cleaned to `/login`.

### Infrastructure (US1)

- [x] T008 [P] [US1] Create KeyVisualBackground server component: `next/image` (fill, `aria-hidden="true"`) + `<div>` for Rectangle 57 left gradient (`linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)`) + `<div>` for Cover bottom gradient (`linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)`) | src/components/layout/KeyVisualBackground.tsx
- [x] T009 [P] [US1] Create OAuth callback route handler: GET reads `code` from searchParams → `supabase.auth.exchangeCodeForSession(code)` using `createClient()` from `libs/supabase/server` → success: `NextResponse.redirect('/')` · error: `NextResponse.redirect('/login?error=auth_failed')` | src/app/auth/callback/route.ts

### UI Component (US1)

- [x] T010 [US1] Create LoginButton client component: `'use client'`; props `errorParam: AuthError`, `lang: Language`; local `isLoading` state; on click → `createClient()` from `libs/supabase/client` → `signInWithOAuth({ provider: 'google', options: { redirectTo: \`\${window.location.origin}/auth/callback\` } })` → set `isLoading(true)`; `useEffect` on mount: if `errorParam` → `toast.error(STRINGS[lang].errorMessage)` then `router.replace('/login')`; render: `<Button isLoading={isLoading}>` with Google icon (replaced by spinner when loading); full button states (hover box-shadow, focus ring, disabled opacity 0.5); `aria-label="Sign in with Google"`, `aria-busy={isLoading}` | src/features/auth/components/LoginButton.tsx

**Checkpoint**: US-01 components ready — testable after Phase 5 assembly

---

## Phase 4: US-02 — Language Selection (Priority: P1)

**Goal**: User can toggle VN/EN language; all page text updates; preference persists in localStorage across sessions.

**Independent Test**: Click Language Selector → dropdown shows VN + EN options. Select EN → tagline text, button label switch to English → `localStorage.getItem('saa_lang')` returns `'EN'`. Reload page → EN language pre-selected. Click outside dropdown → closes without changing language. Press Escape → closes dropdown.

### UI Components (US2)

- [x] T011 [P] [US2] Create LanguageSelector controlled client component: `'use client'`; props `selectedLang: Language`, `onLangChange: (lang: Language) => void`; local `isOpen` state; `useEffect` with `mousedown` listener for outside-click close; `onKeyDown` handles Escape (close) + ArrowDown/ArrowUp (option navigation); chevron icon with `rotate-180` class when open; `aria-expanded={isOpen}`, `aria-haspopup="listbox"`, `role="listbox"` on dropdown, `role="option"` on each item; min touch target 44×44 px | src/features/auth/components/LanguageSelector.tsx
- [x] T012 [US2] Create LoginPageContent client shell component: `'use client'`; props `errorParam: AuthError`; `selectedLang` state initialized from `localStorage.getItem('saa_lang') ?? 'VN'`; `handleLangChange` writes to `localStorage('saa_lang')`; define `STRINGS` constant keyed by `Language` for: tagline line 1, tagline line 2, login button label (`"LOGIN With Google"` / EN equivalent), error toast message; renders: header inner (SAA logo + LanguageSelector with selectedLang + onLangChange) + hero section (B.1 ROOT FURTHER image, B.2 tagline `<p>` in selected lang, B.3 LoginButton with errorParam + lang); all responsive Tailwind classes applied (mobile-first: `px-4 sm:px-8 lg:px-36`) | src/features/auth/components/LoginPageContent.tsx

**Checkpoint**: US-02 components ready — testable after Phase 5 assembly

---

## Phase 5: Layout & Page Assembly

**Purpose**: Wire all components into final page — enables both US-01 and US-02 to be tested end-to-end

- [x] T013 [P] Create Header server component: outer shell `<header className="flex justify-between items-center h-20 px-4 sm:px-8 lg:px-36 bg-[rgba(11,15,18,0.8)] fixed top-0 w-full z-10">`; renders SAA logo via `next/image` (`alt="Sun Annual Awards 2025"`, `width={52}`, `height={48}`) + `{children}` slot for LanguageSelector | src/components/layout/Header.tsx
- [x] T014 [P] Create Footer server component: `<footer className="flex justify-between items-center px-4 sm:px-8 lg:px-22.5 py-10 border-t border-[#2E3940]">`; static copyright text `"Bản quyền thuộc về Sun* © 2025"` in Montserrat Alternates 700 16px | src/components/layout/Footer.tsx
- [x] T015 Assemble login page: Server Component; `export const metadata`; read `searchParams: Promise<{ error?: string }>`; render `<div className="relative min-h-screen bg-[#00101A] overflow-hidden">`: (1) `<KeyVisualBackground />`, (2) `<Header><LoginPageContent ... /></Header>` pattern — pass LanguageSelector as `children` to Header inside LoginPageContent, (3) main hero area via `<LoginPageContent errorParam={error} />`, (4) `<Footer />`; pass `errorParam={(await searchParams).error as AuthError ?? null}` to LoginPageContent | src/app/(auth)/login/page.tsx

**Checkpoint**: Full Login page assembled and testable end-to-end

---

## Phase 6: Polish & Accessibility

**Purpose**: Responsive behavior, a11y verification, quality gates

- [x] T016 [P] Verify and apply all responsive Tailwind classes across components: mobile `<640px` (header `px-4`, hero text `text-base`, Login button `w-full`, footer text `text-xs`); tablet `640–1023px` (`sm:px-8`); desktop `≥1024px` (`lg:px-36`); verify touch targets ≥44×44 px on Language + Login buttons | src/features/auth/components/LoginPageContent.tsx · src/components/layout/Header.tsx · src/components/layout/Footer.tsx
- [x] T017 [P] Verify all ARIA attributes match spec §12: logo `alt`, keyvisual `aria-hidden`, language button `aria-label`/`aria-expanded`/`aria-haspopup`, dropdown `role="listbox"`, options `role="option"`, login button `aria-label`/`aria-busy`; verify keyboard focus order (Logo → Language → Login → Footer) | src/features/auth/components/LanguageSelector.tsx · src/features/auth/components/LoginButton.tsx
- [ ] T018 Smoke test at 375 px (iPhone SE), 768 px (iPad), 1440 px (desktop): verify layout, touch targets, font rendering, gradient overlays, and responsive padding per spec §11

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)
    └── Phase 2 (Foundation) — T003–T007 can run in parallel after T001–T002
            └── Phase 3 (US-01) — T008 and T009 in parallel; T010 after T006
            └── Phase 4 (US-02) — T011 in parallel; T012 after T011 and T010
                    └── Phase 5 (Assembly) — T013 and T014 in parallel; T015 after all
                            └── Phase 6 (Polish) — T016 and T017 in parallel; T018 last
```

### Critical Path

**T001 → T002 → T005 + T006 → T010 → T012 → T015 → T018**

### Parallel Opportunities

| Group | Tasks | Why parallel |
|-------|-------|-------------|
| Foundation | T003, T004, T005, T006 | Different files, no interdependencies |
| US-01 infra | T008, T009 | Different files, no interdependencies |
| US-02 start | T011 | Independent of T010 |
| Assembly start | T013, T014 | Different files, no interdependencies |
| Polish | T016, T017 | Different concerns, different files |

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + Phase 2
2. Complete Phase 3 (US-01: Google Login only)
3. Complete Phase 5 partially (T013 + T014 + T015 with placeholder language)
4. **STOP and VALIDATE**: Test OAuth login flow end-to-end
5. Add Phase 4 (US-02: Language Selection)
6. Phase 6 (Polish)

### Incremental Delivery

1. Setup + Foundation (Phase 1–2)
2. Add US-01 + Assembly → Test OAuth flow → commit
3. Add US-02 → Test language toggle → commit
4. Polish → Test all breakpoints → PR

---

## Notes

- Mark tasks complete as you go: `[x]`
- Commit after each logical group (Foundation, US-01, US-02, Assembly)
- **T010 critical detail**: `window.location.origin` is only available client-side — wrap in `if (typeof window !== 'undefined')` or call inside click handler (not during render)
- **T012 critical detail**: `localStorage` is only available client-side — initialize `selectedLang` inside `useEffect` to avoid SSR hydration mismatch, or use lazy state initializer with `typeof window !== 'undefined'` guard
- **T015 assembly note**: `LoginPageContent` contains both the header interior AND hero section. `Header.tsx` receives `LoginPageContent`'s language selector as `children`. Render order in page.tsx: KeyVisualBackground (absolute bg) → Header (fixed top) → main content area (LoginPageContent hero section) → Footer
