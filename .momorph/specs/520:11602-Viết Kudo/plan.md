# Implementation Plan: Viet Kudo (Write Kudos)

**Frame**: `520:11602-Viết Kudo`
**Date**: 2026-03-16
**Spec**: `specs/520:11602-Viết Kudo/spec.md`
**Status**: Reviewed

---

## Summary

A modal form overlay that allows authenticated users to compose and send a Kudo (appreciation message) to a colleague. The form collects a recipient (autocomplete search), a custom title ("Danh hieu"), rich-text body with formatting toolbar (Bold, Italic, Strikethrough, Ordered List, Link, Blockquote), up to 5 hashtags from a hardcoded list, optional image attachments (max 5), and an anonymous toggle. The modal appears over the Homepage with a dark backdrop. Implementation follows the existing TheLePanel modal pattern, uses manual React `useState` for form state, Supabase for auth/DB/storage, and the existing feature-slice architecture.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router) / React 19
**Primary Dependencies**: React 19, Tailwind CSS v4, @supabase/ssr, sonner (toasts), Tiptap (rich text)
**Database**: Supabase (PostgreSQL) — tables: `kudos`, `hashtags`, `kudo_hashtags`, `kudo_images`, `users`
**Testing**: Vitest + @testing-library/react
**State Management**: React `useState` / `useRef` (no global state library)
**API Style**: Next.js Route Handlers (REST-like)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (Montserrat font, kebab-case modules, PascalCase components)
- [x] Uses approved libraries and patterns (React hooks, Supabase SSR, sonner toasts)
- [x] Adheres to folder structure guidelines (`src/features/kudos/`)
- [x] Meets security requirements (Zod validation, session checks, RLS, no `select('*')`, HTML sanitization)
- [x] Follows testing standards (Vitest + RTL)
- [x] No `any` types — all types explicit or narrowed from `unknown`
- [x] File length < 300 lines, function length < 30 lines — enforced by component splitting strategy
- [x] All images via `next/image`; all icons via `Icon` component pattern
- [x] `@/*` path aliases for imports; no deep relative chains

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| New library: Tiptap (rich text editor) | Spec requires bold/italic/strikethrough/list/link/quote toolbar (FR-004, US3). Tiptap is the lightest ProseMirror wrapper with React 19 support. | Plain `<textarea>` — cannot support inline formatting. Quill — heavier, jQuery legacy. Slate — more complex API, less stable. |
| New library: DOMPurify (HTML sanitizer) | Required to sanitize Tiptap HTML output server-side before DB storage (OWASP A03). | Manual regex sanitization — error-prone, incomplete. |
| New font: Noto Sans JP | Required for asterisk (*) on required fields per design-style.md. Currently not loaded. | Use Montserrat for asterisk — violates design spec pixel-accuracy. |
| New `title` column in `kudos` table | Spec defines "Danh hieu" (title) as required field (max 100 chars), not present in current schema. | Reusing `content` field — conflates two distinct data requirements. |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based slice under `src/features/kudos/`. Modal shell component wraps the form. Sub-components for each form section (recipient search, title input, rich-text editor, hashtag selector, image uploader, action buttons). Each component stays under 300 lines per constitution.
- **Modal Trigger Pattern**: `FloatingWidget` and `TheLePanel` both link to `/kudos/write`. Implement as a **client-side modal triggered by URL** — the `/kudos/write` route renders only the `WriteKudoModal` component. On close, navigate back to the homepage. This avoids intercepting routes (complex) while keeping the URL-based entry point. The modal itself is a `'use client'` component.
- **Modal Pattern**: Reuse the same pattern from `TheLePanel.tsx` — fixed overlay, `zIndex: 60` (inline style, matching TheLePanel), `role="dialog"`, `aria-modal="true"`, Escape key close, backdrop click close, scroll lock on body, focus trap within modal.
- **Styling Strategy**: Inline styles for pixel-exact Figma values (colors, sizes, spacing) + Tailwind for interactive states (hover, focus). CSS variables from existing `globals.css` tokens where they match (e.g., `--color-primary-gold`, `--color-bg-page`). Add new CSS variables only for tokens not already defined.
- **Form State**: Manual `useState` for each field (recipient, title, content, hashtags, images, isAnonymous) in `useWriteKudo` hook. No form library — consistent with existing codebase patterns.
- **Rich Text**: Tiptap with extensions: StarterKit (includes Bold, Italic, Strike, OrderedList, Blockquote, History), plus Underline, Link, Placeholder. Output stored as HTML string. Toolbar styled as segmented control matching design-style.md specs.
- **@ Mentions (US3 Scenario 7, FR-011)**: Deferred to Phase 8 (Polish). Use `@tiptap/extension-mention` with the same user search API (`/api/users/search`). This is a P1 requirement but depends on the search API from Phase 5 being complete first. Implementation: Tiptap Mention extension triggers on `@` character, shows autocomplete popup reusing user search logic from `useUserSearch` hook.
- **Toasts**: Use existing `sonner` Toaster (already in root layout at `<Toaster richColors position="top-center" />`) for success/error notifications.
- **Community Standards Link**: The "Tieu chuan cong dong" link in the toolbar area uses `<Link href="/community-standards">` (destination page TBD, out of scope). Styled per design-style.md: `#E46060`, underline, 16px/700.

### Backend Approach

- **API Design**: Next.js Route Handlers:
  - `src/app/api/kudos/route.ts` (POST) — create kudo with hashtags and image URLs
  - `src/app/api/users/search/route.ts` (GET) — user autocomplete search
  - `src/app/api/upload/image/route.ts` (POST) — upload image to Supabase Storage
- **Data Access**: Supabase server client via `createClient()` from `@/libs/supabase/server`. Direct SDK queries with explicit column selection (no `select('*')`).
- **Validation**: Zod schemas at `src/features/kudos/schemas/kudo-schema.ts` for both client-side form validation and server-side API request validation.
- **Image Upload**: Supabase Storage bucket (`kudo-images`). Upload via route handler. Validate file type (JPEG, PNG, GIF, WebP) and size (max 5MB) server-side with Zod.
- **Self-Send Prevention**: Server-side check comparing `sender_id` (from auth session) with `receiver_id`. Also filter self from search results client-side.
- **HTML Sanitization**: Use `isomorphic-dompurify` or `dompurify` to sanitize Tiptap HTML output in the POST /api/kudos handler before DB insert. Allow only: `<p>`, `<strong>`, `<em>`, `<s>`, `<u>`, `<a>`, `<ol>`, `<li>`, `<blockquote>`.
- **Transaction**: Kudo creation inserts into 3 tables (`kudos`, `kudo_hashtags`, `kudo_images`). Use Supabase RPC or sequential inserts with error rollback.

### Integration Points

- **Existing Services**: Supabase Auth (session from middleware), Supabase Storage (image bucket)
- **Shared Components**: `Icon` component (`src/components/ui/Icon.tsx`) — needs new icons added to ICON_MAP for toolbar and form icons
- **Existing Patterns**: `TheLePanel.tsx` modal pattern (z-index, ARIA, Escape, backdrop), `FloatingWidget` FAB trigger
- **Existing CSS Variables**: `globals.css` already defines `--color-primary-gold: #ffea9e`, `--color-bg-page: #00101a`, `--color-text-white`, `--font-montserrat`. Reuse these; only add feature-specific tokens.
- **Existing API Routes**: `src/app/api/kudos/promo/route.ts` already exists — new `route.ts` at `src/app/api/kudos/` will coexist (different path level).
- **Navigation**: `FloatingWidget.tsx:75` links to `/kudos/write`; `TheLePanel.tsx:394` also links to `/kudos/write`. Both are `<Link>` components.

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/520:11602-Viết Kudo/
├── spec.md              # Feature specification (Reviewed)
├── design-style.md      # Design style document (Reviewed)
├── plan.md              # This file (Reviewed)
└── tasks.md             # Task breakdown (next step)
```

### Source Code (new files)

```text
src/
├── app/
│   ├── api/
│   │   ├── kudos/
│   │   │   └── route.ts              # POST /api/kudos — create kudo
│   │   ├── users/
│   │   │   └── search/
│   │   │       └── route.ts          # GET /api/users/search?q= — user autocomplete
│   │   └── upload/
│   │       └── image/
│   │           └── route.ts          # POST /api/upload/image — upload kudo image
│   └── kudos/
│       └── write/
│           └── page.tsx              # /kudos/write route — renders WriteKudoModal
├── features/
│   └── kudos/
│       ├── components/
│       │   ├── WriteKudoModal.tsx     # Modal shell (overlay, backdrop, close, focus trap)
│       │   ├── WriteKudoForm.tsx      # Form container orchestrating all sections
│       │   ├── RecipientSearch.tsx    # Autocomplete search input + dropdown for recipient
│       │   ├── TitleInput.tsx         # "Danh hieu" text input with hint text
│       │   ├── RichTextEditor.tsx     # Tiptap editor with toolbar + community link
│       │   ├── HashtagSelector.tsx    # "+ Hashtag" button + dropdown multi-select + chips
│       │   ├── ImageUploader.tsx      # Image attachment grid (thumbnails + add/delete)
│       │   └── AnonymousCheckbox.tsx  # Anonymous toggle with label
│       ├── hooks/
│       │   ├── useWriteKudo.ts        # Form state, validation, submission logic
│       │   └── useUserSearch.ts       # Debounced user search API calls
│       ├── schemas/
│       │   └── kudo-schema.ts         # Zod schemas: createKudoSchema, userSearchSchema
│       ├── services/
│       │   └── kudo-service.ts        # Client-side API functions: createKudo(), searchUsers(), uploadImage()
│       ├── constants.ts               # HASHTAG_LIST array, validation limits (MAX_TITLE_LENGTH, MAX_IMAGES, etc.)
│       └── types.ts                   # Domain types: Kudo, Recipient, HashtagItem, WriteKudoFormState, etc.
```

### Modified Files

| File | Changes |
|------|---------|
| `src/components/ui/Icon.tsx` | Add new icons to ICON_MAP: `DropdownArrow`, `Bold`, `Italic`, `Strikethrough`, `NumberList`, `LinkIcon`, `Quote`, `Plus`, `Send`, `DeleteCircle`, `Checkmark` |
| `src/app/globals.css` | Add CSS variables for kudo form tokens not already defined (e.g., `--color-form-bg`, `--color-overlay`, `--color-border-gold`, `--color-link-red`, `--color-delete-btn`) |
| `src/app/layout.tsx` | Add `Noto_Sans_JP` font import from `next/font/google` for required field asterisks |
| `package.json` | Add Tiptap packages and DOMPurify to dependencies |
| `public/assets/kudos/icons/` | New SVG icons for toolbar buttons, dropdown arrow, send, plus, delete, checkmark |

### Dependencies to Install

| Package | Version | Purpose |
|---------|---------|---------|
| `@tiptap/react` | ^2 | React bindings for Tiptap editor |
| `@tiptap/starter-kit` | ^2 | Bold, Italic, Strike, OrderedList, Blockquote, History, etc. |
| `@tiptap/extension-underline` | ^2 | Underline formatting |
| `@tiptap/extension-link` | ^2 | Hyperlink insertion |
| `@tiptap/extension-placeholder` | ^2 | Placeholder text in editor |
| `@tiptap/extension-mention` | ^2 | @ mention autocomplete (Phase 8) |
| `isomorphic-dompurify` | ^2 | Server-side HTML sanitization |

---

## Implementation Strategy

### Phase Breakdown

1. **Phase 0 — Asset Preparation**: Download required icons from Figma for toolbar (B, I, S, 1., link, quote), form (dropdown arrow, plus, close/x, send triangle, delete circle, checkmark). Save to `public/assets/kudos/icons/`. Add new entries to `Icon.tsx` ICON_MAP.

2. **Phase 1 — Setup & Foundation**: Install Tiptap + DOMPurify dependencies. Create `src/features/kudos/` directory structure. Define TypeScript types (`types.ts`), constants (`constants.ts`), and Zod schemas (`kudo-schema.ts`). Add new CSS variables to `globals.css`. Add Noto Sans JP font to `layout.tsx`.

3. **Phase 2 — Modal Shell & Route (US7 — Cancel/Close, P1)**: Create `/kudos/write/page.tsx` that renders `WriteKudoModal.tsx`. Implement overlay, backdrop click close, Escape key close, scroll lock on body, focus trap. Include close/cancel button. On close, `router.back()` to return to homepage. Page exports `metadata` per constitution.

4. **Phase 3 — Core Form Layout (US8, US2 — P1)**: Implement `WriteKudoForm.tsx` as the form container with section layout matching design-style ASCII diagram. Implement `TitleInput.tsx` (Danh hieu with placeholder, hint text, character counter, error state). Implement `RecipientSearch.tsx` (search input with dropdown arrow, placeholder "Tim kiem"). Wire `useUserSearch` hook with 300ms debounce. Create `GET /api/users/search` route handler with Zod validation.

5. **Phase 4 — Rich Text Editor (US3 — P1)**: Implement `RichTextEditor.tsx` with Tiptap. Build segmented toolbar (B, I, S, 1., Link, Quote) matching design-style specs. Implement textarea area below toolbar with shared border. Add "Tieu chuan cong dong" link (red, underline) right-aligned in toolbar row. Add hint text below textarea. Load Tiptap via `next/dynamic` with `ssr: false`.

6. **Phase 5 — Hashtag Selector (US4 — P1)**: Implement `HashtagSelector.tsx` with "+ Hashtag Toi da 5" button. Build dropdown component (318px, dark bg `#00070C`, 8 items). Implement multi-select with gold highlight + checkmark for selected rows. Max 5 selection limit. Show selected hashtags as chips below with "x" remove. ARIA: `role="listbox"`, `role="option"`, `aria-selected`, keyboard navigation.

7. **Phase 6 — Form Submission & API (US1 — P1)**: Create `POST /api/kudos` route handler: validate with Zod, check auth session, prevent self-send, sanitize HTML, insert into `kudos` + `kudo_hashtags` + `kudo_images`. Implement `kudo-service.ts` with `createKudo()`. Wire `useWriteKudo` hook: form state, validation (all required fields), submit with loading state, success toast + close, error toast + stay open. Disable button during submission (prevent double-click).

8. **Phase 7 — Image Upload (US5 — P2)**: Implement `ImageUploader.tsx` with "+ Image Toi da 5" button triggering file picker. Create `POST /api/upload/image` route handler with Supabase Storage. Show 80x80 thumbnails with red delete button. Max 5 images, max 5MB each, validated file types. Hide add button when limit reached.

9. **Phase 8 — Anonymous Mode (US6 — P2)**: Implement `AnonymousCheckbox.tsx` with 24x24 checkbox, label "Gui loi cam on va ghi nhan an danh". Wire to form state. Send `is_anonymous: true` in API payload when checked.

10. **Phase 9 — Polish & @ Mentions (FR-011)**: Implement `@tiptap/extension-mention` for @ mentions in the rich text editor, reusing `useUserSearch` hook. Add focus trap refinement, keyboard navigation audit. Responsive behavior (mobile: full-width form, stacked buttons; tablet: 90% width). Animation transitions (fade-in/out per design-style). Error handling edge cases. Visual QA against design-style.md at 375px, 768px, 1440px.

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Tiptap bundle size on Cloudflare Workers edge | Medium | Medium | Load via `next/dynamic` with `ssr: false` — Tiptap only runs client-side. Monitor total bundle. StarterKit includes all needed extensions (Bold, Italic, Strike, OrderedList, Blockquote), avoiding separate imports. |
| `kudos` table missing `title` column | High | High | DB migration required before Phase 6 API can store title. Add `title VARCHAR(100)` column. Can be done in Phase 1 setup. If migration is blocked, store title in `content` field temporarily (concatenated). |
| Supabase Storage bucket `kudo-images` may not exist | Medium | Medium | Create bucket in Phase 7 setup. Document bucket creation in prerequisites. Can use Supabase CLI: `supabase storage create kudo-images`. |
| Rich text XSS via HTML content | Medium | High | Sanitize with `isomorphic-dompurify` in POST handler. Allowlist: `p, strong, em, s, u, a, ol, li, blockquote, span`. Strip all attributes except `href` on `<a>`. |
| User search performance | Low | Medium | Index already exists: `idx_users_name` on `users(name)` and `idx_users_email` on `users(email)`. Debounce 300ms + limit 10 results. |
| File size limits (300 lines per file) | Medium | Low | `WriteKudoForm.tsx` and `RichTextEditor.tsx` are complex. Mitigate by keeping each sub-component focused. Extract toolbar into a separate `EditorToolbar` sub-component within `RichTextEditor` if needed. |
| Noto Sans JP font adds to page weight | Low | Low | Only used for asterisk characters. Load with `weight: ["700"]` only, minimal subset. |

### Estimated Complexity

- **Frontend**: High (modal + rich text editor + autocomplete + image upload + hashtag dropdown + @ mentions)
- **Backend**: Medium (3 route handlers, Supabase queries, file upload, HTML sanitization)
- **Testing**: Medium (component tests, API route tests, form validation tests)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: WriteKudoForm orchestrates all sub-components; form state flows through useWriteKudo hook
- [x] **External dependencies**: Supabase Auth (session), Supabase DB (kudos insert), Supabase Storage (image upload)
- [x] **Data layer**: Insert into `kudos`, `kudo_hashtags`, `kudo_images` tables; query `users` for search
- [x] **User workflows**: Open modal → fill form → submit → close; Open modal → cancel → close

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Form validation prevents submit when required fields empty; Submit triggers API call with correct payload; Disabled state on Send button |
| Service ↔ Service | Yes | kudo-service calls route handler, which calls Supabase; upload-image returns URL used in kudo creation |
| App ↔ External API | Yes | Supabase Auth session validation; Supabase Storage upload; Supabase DB insert |
| App ↔ Data Layer | Yes | Kudo creation with hashtags and images (multi-table insert); User search query with filtering |
| Cross-platform | Yes | Modal responsive at 375px / 768px / 1440px breakpoints |

### Test Environment

- **Environment type**: Local (Vitest + jsdom for unit/component; dev server for manual QA)
- **Test data strategy**: Mock Supabase client responses; fixture data for users and hashtags
- **Isolation approach**: Mock external dependencies; fresh state per test via `beforeEach`

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase Auth | Mock | No real auth session in unit tests |
| Supabase DB queries | Mock | Avoid database dependency in component tests |
| Supabase Storage | Mock | No real file upload in unit tests |
| Tiptap editor | Shallow render / Mock | Complex DOM; test content output not editor internals |
| sonner toast | Spy | Verify toast calls without rendering toast UI |
| next/navigation | Mock | Mock `useRouter` for `router.back()` on close |

### Test Scenarios Outline

1. **Happy Path**
   - [ ] Fill all required fields and submit — kudo created, modal closes, success toast
   - [ ] Search for user — results appear, select one — recipient populated
   - [ ] Select 3 hashtags — tags displayed, can remove one
   - [ ] Upload 2 images — thumbnails shown, can delete one
   - [ ] Toggle anonymous checkbox — state changes

2. **Error Handling**
   - [ ] Submit with empty required fields — button disabled, no API call
   - [ ] API returns 500 — error toast, modal stays open
   - [ ] Image upload fails — error toast, other form data preserved
   - [ ] Search returns no results — "No results" message shown
   - [ ] Image exceeds 5MB — validation error before upload

3. **Edge Cases**
   - [ ] Try to select self as recipient — prevented (not in search results or blocked on select)
   - [ ] Try to select 6th hashtag — prevented (max 5)
   - [ ] Upload 6th image — add button hidden (max 5)
   - [ ] Title at 100 character limit — input stops accepting characters
   - [ ] Double-click submit — only one API call fires (button disabled during loading)
   - [ ] Escape key closes modal — form data discarded
   - [ ] Backdrop click closes modal — form data discarded

### Tooling & Framework

- **Test framework**: Vitest + @testing-library/react
- **Supporting tools**: @testing-library/user-event for user interaction simulation
- **CI integration**: `yarn test` in CI pipeline

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Form validation logic (useWriteKudo) | 90%+ | High |
| API route handlers | 85%+ | High |
| Component rendering & interactions | 80%+ | Medium |
| Edge cases (limits, errors) | 75%+ | Medium |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved (status: Reviewed)
- [x] `design-style.md` completed (status: Reviewed)
- [ ] Tiptap + DOMPurify packages installed (Phase 1)
- [ ] Noto Sans JP font added to layout.tsx (Phase 1)
- [ ] `kudos` table `title` column migration: `ALTER TABLE kudos ADD COLUMN title VARCHAR(100) NOT NULL DEFAULT '';` (Phase 1)
- [ ] Supabase Storage bucket `kudo-images` created (Phase 7)
- [ ] `hashtags` table pre-seeded with 8 hashtag records (Phase 6)
- [ ] New icon SVGs exported from Figma and saved to `public/assets/kudos/icons/` (Phase 0)

### External Dependencies

- Supabase project with Auth, Database, and Storage configured
- Figma asset export for toolbar and form icons (12 icons per Icon Specifications in design-style.md)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order

---

## Notes

- **Database migration needed**: The `kudos` table in `database-schema.sql` has no `title` column. The spec requires "Danh hieu" as a required field (max 100 chars). A migration adding `title VARCHAR(100) NOT NULL DEFAULT ''` is needed before the API can store it.
- **Hashtags are hardcoded**: The 8 English hashtags (#High-performing, #BE PROFESSIONAL, #BE OPTIMISTIC, #BE A TEAM, #THINK OUTSIDE THE BOX, #GET RISKY, #GO FAST, #WASSHOI) are hardcoded in `constants.ts`. No `/api/hashtags` endpoint is needed. The `hashtags` table in the DB should be pre-seeded with these values for the `kudo_hashtags` junction table.
- **Rich text storage**: Tiptap outputs HTML. Sanitize server-side with DOMPurify before DB insert. Store in `kudos.content` (TEXT column).
- **Image limit**: Max 5 images per kudo (corrected from earlier draft), max 5MB each. Accepted formats: JPEG, PNG, GIF, WebP.
- **No form library**: Consistent with existing codebase. All form state managed via `useState` in `useWriteKudo` hook.
- **Modal route**: `/kudos/write` is linked from `FloatingWidget.tsx:75` and `TheLePanel.tsx:394`. Implemented as a page route that renders the modal. On close, `router.back()` returns to homepage.
- **TheLePanel z-index**: Uses inline `zIndex: 60` (not Tailwind class). WriteKudoModal should use the same `zIndex: 60` since they don't coexist (TheLePanel closes when navigating to /kudos/write).
- **Existing CSS tokens reuse**: `globals.css` already defines `--color-primary-gold: #ffea9e`, `--color-bg-page: #00101a`, `--font-montserrat`. Only add tokens not already present.
- **@ Mentions**: Implemented in Phase 9 using `@tiptap/extension-mention`. Reuses the same `useUserSearch` hook and `/api/users/search` endpoint from Phase 3. The mention popup appears when user types `@` in the editor.
