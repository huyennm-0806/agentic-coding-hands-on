# Login Page — UI Specification

> **Figma source:** `9ypp4enmFmdK3YAFJLIu6C` · Frame `662:14387`
> **Status:** spec
> **Last updated:** 2026-03-10

---

## 1. Overview

The Login page is the entry point of the **Sun Annual Awards 2025 (SAA 2025)** application. It presents the event's key visual and branding, and provides a single sign-on action via Google OAuth. No username/password form is used.

### Design Preview

![Login page full view](figma://9ypp4enmFmdK3YAFJLIu6C/662:14387)

---

## 2. User Stories & Acceptance Criteria

### US-01 — Google Login

**As a** visitor, **I want to** sign in with my Google account, **so that** I can access the SAA 2025 platform.

**Acceptance Scenarios:**

```
Scenario: Successful Google OAuth login
  Given I am on the Login page and not authenticated
  When I click the "LOGIN With Google" button
  Then the button enters Loading state (disabled + spinner)
  And I am redirected to the Google consent screen
  When I grant access on Google's consent screen
  Then I am redirected back to the app's OAuth callback URL
  And a session is created (HttpOnly cookie via @supabase/ssr)
  And I am redirected to the homepage (`/`)

Scenario: OAuth failure (user denies consent)
  Given I am on the Login page
  When I click the "LOGIN With Google" button
  And I deny consent on Google's consent screen
  Then I am redirected back to the Login page
  And a toast notification is displayed with a generic error message
  And the Login button returns to Default state

Scenario: OAuth failure (server error)
  Given I am on the Login page
  When I click the "LOGIN With Google" button
  And a server-side error occurs during OAuth
  Then I am redirected back to the Login page
  And a toast notification is displayed with a generic error message
  And the Login button returns to Default state

Scenario: Login page loaded with error query param
  Given the OAuth callback redirected to `/login?error=auth_failed`
  When the Login page renders
  Then a toast notification is displayed with a generic error message
  And the URL is cleaned up (query param removed from browser history)
  And the Login button is in Default state

Scenario: Already authenticated user visits Login page
  Given I have an active session
  When I navigate to `/login`
  Then I am immediately redirected to the homepage (`/`)
  And the Login page is never rendered
```

### US-02 — Language Selection

**As a** visitor, **I want to** switch the page language, **so that** I can read the content in my preferred language.

**Acceptance Scenarios:**

```
Scenario: Open language dropdown
  Given I am on the Login page
  When I click the Language Selector button (default: "VN")
  Then a dropdown menu appears below the button
  And the dropdown shows two options: "VN" (Vietnamese) and "EN" (English)
  And the button shows aria-expanded="true"

Scenario: Select a language
  Given the language dropdown is open
  When I click "EN"
  Then the page content switches to English
  And the dropdown closes
  And the Language Selector button now shows "EN" with the appropriate flag icon

Scenario: Close dropdown without selecting
  Given the language dropdown is open
  When I click outside the dropdown
  Then the dropdown closes
  And the selected language does not change
```

---

## 3. Navigation Flows

### Entry Points

| Source | Condition | How |
|--------|-----------|-----|
| Direct URL `/login` | Any visitor | Direct navigation |
| Root URL `/` | Unauthenticated user | Middleware redirects to `/login` |
| Any protected route (e.g. `/dashboard`) | Unauthenticated user | Middleware redirects to `/login` |

### Exit Points

| Trigger | Destination |
|---------|-------------|
| Successful Google OAuth | Homepage (`/`) |
| Already authenticated on page load | Homepage (`/`) |

### OAuth Callback

The app must handle the Supabase OAuth callback at `/auth/callback`. This route exchanges the OAuth code for a session and then redirects to `/`.

---

## 4. Page Layout

| Property | Value |
|----------|-------|
| Canvas size (desktop) | 1440 × 1024 px |
| Background color | `rgba(0, 16, 26, 1)` — `#00101A` (deep navy) |
| Stacking layers (bottom → top) | Key visual image → Dark gradient overlays → Header → Hero content → Footer |

### Layer Structure

```
Login (Frame)
├── C_Keyvisual        — full-bleed decorative artwork background
├── Rectangle 57       — left-side horizontal gradient overlay
├── Cover              — bottom vertical gradient overlay
├── A_Header           — top navigation bar
├── B_Bìa              — hero / main content area
│   └── Frame 487
│       ├── B.1_Key Visual   — "ROOT FURTHER" logo image
│       └── Frame 550
│           ├── B.2_content  — descriptive tagline text
│           └── B.3_Login    — Google login button
└── D_Footer           — copyright bar
```

---

## 5. Components

### A — Header (Navigation Bar)

| Property | Value |
|----------|-------|
| Node ID | `662:14391` |
| Height | 80 px |
| Width | 1440 px |
| Background | `rgba(11, 15, 18, 0.80)` — semi-transparent dark |
| Padding | `12px 144px` |
| Layout | Flex row, `justify-content: space-between`, `align-items: center` |

#### A.1 — Logo

| Property | Value |
|----------|-------|
| Node ID | `I662:14391;186:2166` |
| Position | Top-left, `x: 144px` from container left |
| Size | 52 × 48 px |
| Asset | `MM_MEDIA_Logo` (Sun Annual Awards 2025 logo image) |
| Interaction | **None** — non-interactive display element |
| Accessibility | `alt="Sun Annual Awards 2025"` |

#### A.2 — Language Selector Button

| Property | Value |
|----------|-------|
| Node ID | `I662:14391;186:1601` |
| Position | Top-right, `x: 1188px` from container left |
| Size | 108 × 56 px |
| Padding | `16px` |
| Border radius | `4px` |
| Layout | Flex row, gap `4px`, `justify-content: space-between` |
| Contents | Flag icon (24 × 24 px) + language code text + chevron-down icon (24 × 24 px) |
| Text style | Font: `Montserrat`, Weight: `700`, Size: `16px`, Line height: `24px`, Letter spacing: `0.15px`, Color: `rgba(255,255,255,1)` |
| Default value | Vietnamese (`VN`) |
| Available options | `VN` (Vietnamese, Vietnam flag) · `EN` (English, no flag / English flag) |
| Interaction | **Click** → opens language-selection dropdown (linked frame: `721:4942`) |

**Language Selector States:**

| State | Visual |
|-------|--------|
| Default | Semi-transparent background, white text + flag + chevron |
| Hover | Cursor pointer; subtle background highlight |
| Focus | Visible focus ring (keyboard navigation) |
| Active (pressed) | Slightly darker background |
| Open | `aria-expanded="true"`; chevron rotates 180° |

---

### B — Hero / Cover Section

| Property | Value |
|----------|-------|
| Node ID | `662:14393` |
| Dimensions | 1440 × 845 px |
| Position | `top: 88px` (directly below header) |
| Padding | `96px 144px` |
| Layout | Flex column, gap `120px` |

**Inner container — Frame 487** (`662:14394`):

| Property | Value |
|----------|-------|
| Node ID | `662:14394` |
| Dimensions | 1152 × 653 px |
| Layout | Flex column, `gap: 80px`, `justify-content: center`, `align-items: flex-start` |

**Frame 550** (tagline + button container, `662:14755`):

| Property | Value |
|----------|-------|
| Node ID | `662:14755` |
| Dimensions | 496 × 164 px |
| Layout | Flex column, `gap: 24px` |
| Padding | `0px 0px 0px 16px` (16px left indent relative to B.1 logo) |

#### B.1 — Key Visual (ROOT FURTHER Logo)

| Property | Value |
|----------|-------|
| Node ID | `662:14395` |
| Asset | `MM_MEDIA_Root Further Logo` — event title typographic logo image |
| Size | 451 × 200 px |
| Position | `x: 144px`, `y: 288px` from frame top |
| Aspect ratio | `115/51` |
| Interaction | **None** — decorative display element |
| Accessibility | `alt="ROOT FURTHER – Sun Annual Awards 2025"` |

#### B.2 — Intro / Tagline Text

| Property | Value |
|----------|-------|
| Node ID | `662:14753` |
| Content (line 1) | `Bắt đầu hành trình của bạn cùng SAA 2025.` |
| Content (line 2) | `Đăng nhập để khám phá!` |
| Font | `Montserrat`, Weight `700`, Size `20px`, Line height `40px`, Letter spacing `0.5px` |
| Color | `rgba(255, 255, 255, 1)` — white |
| Width | 480 px |
| Text align | Left |
| Interaction | **None** — static text |

#### B.3 — "LOGIN With Google" Button

| Property | Value |
|----------|-------|
| Node ID | `662:14425` / `662:14426` |
| Size | 305 × 60 px |
| Padding | `16px 24px` |
| Border radius | `8px` |
| Background color | `rgba(255, 234, 158, 1)` — `#FFEA9E` (warm yellow) |
| Layout | Flex row, gap `8px`, `align-items: center` |
| Label text | `"LOGIN With Google"` |
| Label font | `Montserrat`, Weight `700`, Size `22px`, Line height `28px`, Color `rgba(0,16,26,1)` |
| Icon | Google icon (`MM_MEDIA_Google`), 24 × 24 px, positioned to the **right** of the label text (text first, then icon) |
| Interaction – Default | Cursor: pointer |
| Interaction – Hover | Slight elevation / box-shadow effect |
| Interaction – Focus | Visible focus ring for keyboard navigation |
| Interaction – Click | Initiates Google OAuth flow → redirects user to Google consent screen |
| Interaction – Loading | Button becomes `disabled`; Google icon replaced with a 20 × 20 px spinner (color: `#00101A`) |
| Interaction – Disabled | `opacity: 0.5`, `cursor: not-allowed` |
| Accessibility | `aria-label="Sign in with Google"`, `aria-busy="true"` while loading |

**Button States Summary:**

| State | Visual |
|-------|--------|
| Default | `#FFEA9E` background, dark text + Google icon |
| Hover | Subtle `box-shadow` / lift effect |
| Focus | Visible focus ring (keyboard navigation) |
| Loading | `disabled`, spinner (20×20 px, `#00101A`) replaces Google icon |
| Disabled | `opacity: 0.5`, `cursor: not-allowed` |

---

### C — Key Visual Background

| Property | Value |
|----------|-------|
| Node ID | `662:14388` |
| Type | Full-bleed background image |
| Size | 1441 × 1022 px |
| Object-fit | `background-size: cover`, positioned offset `(-440px, -217.975px)` |
| Interaction | **None** — purely decorative |
| Accessibility | Role: `presentation` / `aria-hidden="true"` |

**Gradient overlays on top of the key visual:**

| Layer | Node ID | CSS gradient | Position |
|-------|---------|-------------|----------|
| `Rectangle 57` (left horizontal) | `662:14392` | `linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)` | `absolute`, full page (0, 0) → (1440, 1024) |
| `Cover` (bottom vertical) | `662:14390` | `linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)` | `absolute`, starts at `top: 138px` (not top of page), height: 1093px |

> **Important:** `Cover` does **not** start at the very top — it begins 138px from the top (just below the header area), so the gradient fades in starting below the header.

---

### D — Footer

| Property | Value |
|----------|-------|
| Node ID | `662:14447` |
| Position | Bottom of page, `top: 933px` |
| Dimensions | 1440 px wide |
| Padding | `40px 90px` |
| Border | `1px solid #2E3940` (top border only) |
| Layout | Flex row, `justify-content: space-between`, `align-items: center` |
| Content | `"Bản quyền thuộc về Sun* © 2025"` |
| Text font | `Montserrat Alternates`, Weight `700`, Size `16px`, Line height `24px` |
| Text color | `rgba(255, 255, 255, 1)` — white |
| Text align | Center |
| Interaction | **None** — static, always pinned to bottom |

---

## 6. State Management

### Local State (Client Components)

| Component | State | Type | Description |
|-----------|-------|------|-------------|
| `LoginButton` | `isLoading` | `boolean` | `true` while OAuth redirect is in progress |
| `LanguageSelector` | `isOpen` | `boolean` | Controls dropdown visibility |
| `LanguageSelector` | `selectedLang` | `'VN' \| 'EN'` | Currently selected language |

### Global State

| State | Storage | Description |
|-------|---------|-------------|
| Auth session | HttpOnly cookie (Supabase SSR) | Managed by `@supabase/ssr`; refreshed on every request via `middleware.ts` |
| Active language | `localStorage` (`saa_lang` key) | Persists language preference across sessions; read on mount by `LanguageSelector` |

### Loading & Error States

| Scenario | UI Response |
|----------|------------|
| OAuth redirect initiated | `LoginButton` → Loading state (spinner, disabled) |
| OAuth success | Redirect to `/`; no error UI |
| OAuth failure (any reason) | Toast notification with generic message: `"Đăng nhập thất bại. Vui lòng thử lại."` (VN) / `"Sign in failed. Please try again."` (EN); button resets to Default state |
| Page load with `?error=auth_failed` param | Same toast displayed on mount; URL cleaned via `router.replace('/login')` |
| Page load while already authenticated | Server-side redirect to `/`; Login page never rendered |

---

## 7. API Requirements

### OAuth Initiation

| Property | Value |
|----------|-------|
| Triggered by | Click on "LOGIN With Google" button |
| Method | `supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: '<callback_url>' } })` |
| Side effects | Redirects browser to Google consent screen |

### OAuth Callback Handler

| Property | Value |
|----------|-------|
| Route | `GET /auth/callback` |
| Handler | `src/app/auth/callback/route.ts` |
| Responsibility | Exchange OAuth code for session; set HttpOnly session cookie; redirect to `/` |
| On success | `302` redirect → `/` |
| On failure | `302` redirect → `/login?error=auth_failed` |
| Rate limiting | Apply Cloudflare Rate Limiting on this endpoint (per constitution §A07) |

### Middleware Auth Guard

| Property | Value |
|----------|-------|
| File | `src/middleware.ts` |
| Responsibility | On every request: refresh Supabase session; redirect unauthenticated users on protected routes to `/login`; redirect authenticated users on `/login` to `/` |

---

## 8. Design Tokens (CSS Variables)

These tokens must be defined in `src/app/globals.css`:

```css
:root {
  /* Page background */
  --color-bg-page: #00101A;

  /* Header */
  --color-bg-header: rgba(11, 15, 18, 0.80);

  /* Login button */
  --color-btn-login-bg: #FFEA9E;
  --color-btn-login-text: #00101A;
  --color-btn-login-bg-disabled: rgba(255, 234, 158, 0.5);

  /* Footer divider */
  --color-divider: #2E3940;

  /* Text */
  --color-text-primary: #FFFFFF;

  /* Typography */
  --font-primary: 'Montserrat', sans-serif;
  --font-alternate: 'Montserrat Alternates', sans-serif;
}
```

---

## 9. Typography

| Usage | Font family | Weight | Size | Line height | Letter spacing | Color |
|-------|------------|--------|------|-------------|----------------|-------|
| Language selector label | Montserrat | 700 | 16px | 24px | 0.15px | `#FFFFFF` |
| Hero tagline | Montserrat | 700 | 20px | 40px | 0.5px | `#FFFFFF` |
| Login button label | Montserrat | 700 | 22px | 28px | 0px | `#00101A` |
| Footer copyright | Montserrat Alternates | 700 | 16px | 24px | 0% | `#FFFFFF` |

---

## 10. Spacing & Layout

| Zone | Horizontal padding | Notes |
|------|--------------------|-------|
| Header | 144px | Left & right |
| Hero section | 144px | Left & right, `96px` top & bottom |
| Footer | 90px | Left & right |

---

## 11. Responsive Behavior

Following the project constitution's mobile-first approach:

| Breakpoint | Adjustments |
|------------|-------------|
| Mobile (`< 640px`) | Header padding `16px`; Hero text `16px`; Button full-width; Logo scaled down; Footer text `12px`; Key visual `object-position: center` |
| Tablet (`640px – 1023px`) | Header padding `32px`; Hero section padding `48px 32px`; Button `auto` width |
| Desktop (`≥ 1024px`) | Design spec applied as-is (`144px` padding) |

All touch targets (Language button, Login button) must be **minimum 44 × 44 px** on all breakpoints.

---

## 12. Accessibility (WCAG 2.1 AA)

| Item | Requirement |
|------|------------|
| Logo image | `alt="Sun Annual Awards 2025"` |
| Key visual background | `aria-hidden="true"` (decorative) |
| ROOT FURTHER logo image | `alt="ROOT FURTHER – Sun Annual Awards 2025"` |
| Language button | `aria-label="Select language"`, `aria-expanded` toggled on open/close, `aria-haspopup="listbox"` |
| Language dropdown | `role="listbox"`, each option has `role="option"` |
| Login button | `aria-label="Sign in with Google"`, `aria-busy="true"` while loading |
| Focus order | Header (Logo → Language) → Hero (Login button) → Footer |
| Keyboard nav | Dropdown navigable with Arrow keys; `Escape` closes dropdown |
| Color contrast | White text on `#00101A` background: ratio ≥ 7:1 ✅ |
| Color contrast | `#00101A` text on `#FFEA9E` button: ratio ≥ 4.5:1 ✅ |

---

## 13. Page Metadata

Per project constitution (§6 – Metadata & SEO), the login page must export:

```ts
// src/app/(auth)/login/page.tsx
export const metadata: Metadata = {
  title: 'Đăng nhập | Sun Annual Awards 2025',
  description: 'Đăng nhập vào SAA 2025 để khám phá hành trình ROOT FURTHER.',
};
```

---

## 14. Assets

| Asset name | File | Usage |
|-----------|------|-------|
| Sun Annual Awards Logo | `public/assets/login/logos/sun-annual-awards-logo.png` | Header – A.1 |
| ROOT FURTHER title image | `public/assets/login/images/root-further-logo.png` | Hero – B.1 |
| Key visual artwork | `public/assets/login/images/keyvisual-bg.jpg` | Background – C |
| Google icon | `public/assets/login/icons/google-icon.svg` | Login button – B.3 |
| Vietnam flag icon | `public/assets/login/icons/flag-vn.svg` | Language selector – A.2 (VN) |

---

## 15. Implementation Mapping

| Figma Node | Node ID | Tailwind classes (key) | React component |
|------------|---------|------------------------|-----------------|
| A_Header | `662:14391` | `flex justify-between items-center h-20 px-36 bg-[rgba(11,15,18,0.8)]` | `Header` (Server) |
| A.1 Logo | `I662:14391;186:2166` | `w-[52px] h-12` | `next/image` inside `Header` |
| A.2 Language Selector | `I662:14391;186:1601` | `flex items-center gap-1 px-4 py-4 rounded border-0 text-white font-bold` | `LanguageSelector` (Client) |
| B Hero section | `662:14393` | `flex flex-col gap-[120px] px-36 py-24` | `section` inside login `page.tsx` |
| B.1 ROOT FURTHER logo | `662:14395` | `w-[451px] h-[200px] object-contain` | `next/image` |
| B.2 Tagline text | `662:14753` | `text-white font-bold text-xl leading-10 tracking-[0.5px] w-[480px]` | `<p>` static |
| B.3 Login button | `662:14425` | `flex items-center gap-2 px-6 py-4 rounded-lg bg-[#FFEA9E] font-bold text-[22px] text-[#00101A]` | `LoginButton` (Client) |
| C Key visual | `662:14388` | `absolute inset-0 -z-10 bg-cover` | `next/image` with `fill` prop |
| D_Footer | `662:14447` | `flex justify-between items-center px-[90px] py-10 border-t border-[#2E3940]` | `Footer` (Server) |

---

## 16. File Structure (Implementation)

```
src/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx              ← Login Server Component (page) + metadata export
│   └── auth/
│       └── callback/
│           └── route.ts              ← OAuth callback route handler
├── features/
│   └── auth/
│       ├── components/
│       │   ├── LoginButton.tsx       ← "LOGIN With Google" button (Client)
│       │   ├── LoginPageContent.tsx  ← Client wrapper (header + hero, manages selectedLang)
│       │   └── LanguageSelector.tsx  ← Language dropdown button (Client, controlled)
│       └── types.ts                  ← Auth-related TypeScript types
└── components/
    ├── ui/
    │   └── Button.tsx                ← Base button primitive
    └── layout/
        ├── Header.tsx                ← App header shell (Server Component, children slot)
        ├── KeyVisualBackground.tsx   ← Background gradients (Server Component, z-index: -1)
        └── Footer.tsx                ← App footer (Server Component)
```

> **Note:** `features/auth/actions.ts` is **not used** — OAuth initiation is done client-side via `supabase.auth.signInWithOAuth()` in `LoginButton.tsx` (browser redirect, not a Server Action).
