# Tasks: Viet Kudo (Write Kudos)

**Frame**: `520:11602-Viết Kudo`
**Prerequisites**: plan.md (Reviewed), spec.md (Reviewed), design-style.md (Reviewed)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1-US8)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install dependencies, create directory structure, define shared types and constants

- [ ] T001 Install Tiptap packages (`@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-underline`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-mention`) and `isomorphic-dompurify` via `yarn add` | package.json
- [ ] T002 Create `src/features/kudos/` directory structure with subdirectories: `components/`, `hooks/`, `schemas/`, `services/` | src/features/kudos/
- [ ] T003 [P] Define domain types (Kudo, Recipient, HashtagItem, WriteKudoFormState, FieldErrors, etc.) | src/features/kudos/types.ts
- [ ] T004 [P] Define constants: HASHTAG_LIST array (8 items), MAX_TITLE_LENGTH (100), MAX_IMAGES (5), MAX_IMAGE_SIZE_MB (5), ALLOWED_IMAGE_TYPES, SEARCH_DEBOUNCE_MS (300) | src/features/kudos/constants.ts
- [ ] T005 [P] Create Zod schemas: `createKudoSchema` (API request validation), `userSearchQuerySchema` (search param), `imageUploadSchema` (file validation) | src/features/kudos/schemas/kudo-schema.ts
- [ ] T006 Download icon SVGs from Figma for kudo form (DropdownArrow, Bold, Italic, Strikethrough, NumberList, LinkIcon, Quote, Plus, Send, DeleteCircle, Checkmark) and save to `public/assets/kudos/icons/` | public/assets/kudos/icons/
- [ ] T007 Add new icon entries to ICON_MAP for all kudo form icons (DropdownArrow, Bold, Italic, Strikethrough, NumberList, LinkIcon, Quote, Plus, Send, DeleteCircle, Checkmark) | src/components/ui/Icon.tsx
- [ ] T008 Add Noto Sans JP font import (weight 700 only) to root layout for required field asterisks | src/app/layout.tsx
- [ ] T009 Add new CSS variables to globals.css for kudo form tokens not already defined: `--color-form-bg`, `--color-overlay`, `--color-border-kudo`, `--color-link-red`, `--color-delete-btn`, `--color-required-asterisk`, `--color-dropdown-bg`, `--color-selected-highlight`, `--color-secondary-btn` | src/app/globals.css

**Checkpoint**: All shared infrastructure in place. Feature directory, types, schemas, icons, and CSS tokens ready.

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Modal shell and route — the container for all form content. Must complete before any UI story work.

**CRITICAL**: No user story UI work can begin until this phase is complete.

- [ ] T010 [US7] Create `WriteKudoModal.tsx`: fixed overlay (`zIndex: 60`, `rgba(0,16,26,0.8)` backdrop), centered flex container, `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing to title. Implement: Escape key close, backdrop click close, body scroll lock (`overflow: hidden`), focus trap (Tab cycles within modal). On close: call `router.back()`. Match design-style overlay specs exactly. | src/features/kudos/components/WriteKudoModal.tsx
- [ ] T011 [US7] Create `/kudos/write` page route that renders `WriteKudoModal` as a client component. Export `metadata` object per constitution. Use `next/dynamic` with `ssr: false` for the modal import (since it contains Tiptap). | src/app/kudos/write/page.tsx
- [ ] T012 [US7] Create `WriteKudoForm.tsx`: form container (752px width, `#FFF8E1` bg, 24px radius, 40px padding, flex-col, gap 32px, max-height `min(1012px, 90vh)`, overflow-y auto). Render form title "Gui loi cam on va ghi nhan den dong doi" (32px/700 Montserrat, centered). Render placeholder sections for each form area. Include Cancel button ("Huy" with close icon, secondary style per design-style) and Send button ("Gui" with send icon, 502px wide, `#FFEA9E` bg, disabled state at `opacity: 0.4`). | src/features/kudos/components/WriteKudoForm.tsx

**Checkpoint**: Modal opens at `/kudos/write`, displays form shell with title and Cancel/Send buttons. Escape/backdrop/Cancel all close and return to homepage.

---

## Phase 3: User Story 7 — Cancel/Close (Priority: P1)

**Goal**: User can close the modal via Cancel button, Escape key, or backdrop click without submitting data.

**Independent Test**: Navigate to `/kudos/write` -> modal opens -> press Escape -> returns to homepage. Click "Huy" -> same. Click backdrop -> same.

> Note: US7 is structurally complete after Phase 2. This phase is a validation checkpoint only — no additional tasks needed. Mark complete after verifying Phase 2 works.

**Checkpoint**: US7 complete. Modal close behavior verified.

---

## Phase 4: User Story 8 — Enter Title / Danh Hieu (Priority: P1)

**Goal**: User enters a custom title ("Danh hieu") with placeholder, hint text, and 100-character limit.

**Independent Test**: Open modal -> type in Danh hieu field -> see hint text below -> verify 100 char limit.

- [ ] T013 [US8] Create `TitleInput.tsx`: text input with placeholder "Danh tang mot danh hieu cho dong doi", border `1px solid #998C5F`, radius 8px, padding `16px 24px`, bg `#FFF`. Section label "Danh hieu" (22px/700 Montserrat) with red asterisk (*) in Noto Sans JP (#CF1322). Hint text below: "Vi du: Nguoi truyen dong luc cho toi. Danh hieu se hien thi lam tieu de Kudos cua ban." (16px/700, #999). Max length 100 chars. States: Default, Focus (border #FFEA9E), Error (border #CF1322 + error text). Accept `value`, `onChange`, `error` props. | src/features/kudos/components/TitleInput.tsx
- [ ] T014 [US8] Wire TitleInput into WriteKudoForm: add `title` state via useState, pass value/onChange/error to TitleInput. Position after recipient section per ASCII layout. | src/features/kudos/components/WriteKudoForm.tsx

**Checkpoint**: US8 complete. Danh hieu input works with placeholder, hint, and character limit.

---

## Phase 5: User Story 2 — Select Recipient (Priority: P1)

**Goal**: User searches for and selects a colleague as Kudo recipient via autocomplete.

**Independent Test**: Open modal -> type in "Nguoi nhan" field -> see filtered user suggestions -> select one -> field shows selected name.

### Backend (US2)

- [ ] T015 [US2] Create `GET /api/users/search` route handler: parse `q` query param with Zod, require auth session via Supabase server client, query `users` table with `ilike` on `name` and `email` columns, exclude current user (self-send prevention), select only `id, name, email, avatar_url, department_id`, limit 10 results. Return JSON array. | src/app/api/users/search/route.ts

### Frontend (US2)

- [ ] T016 [US2] Create `useUserSearch` hook: accepts search query string, debounces by 300ms, calls `/api/users/search?q=` via fetch, returns `{ results, isSearching, error }`. Clears results when query is empty. | src/features/kudos/hooks/useUserSearch.ts
- [ ] T017 [US2] Create `RecipientSearch.tsx`: section label "Nguoi nhan" (22px/700) with red asterisk. Search input (height 56px, border `1px solid #998C5F`, radius 8px, padding `16px 24px`, placeholder "Tim kiem" in #999). Dropdown arrow icon (24x24) right-aligned. On type: show autocomplete dropdown with user results (name, email). On select: display selected user name, hide dropdown. On clear: reset to empty. States: Default, Focus (border #FFEA9E), Error (border #CF1322). Dropdown arrow click shows all users. "No results" message when search returns empty. ARIA: `role="combobox"`, `aria-expanded`, dropdown with `role="listbox"`, items with `role="option"`. | src/features/kudos/components/RecipientSearch.tsx
- [ ] T018 [US2] Wire RecipientSearch into WriteKudoForm: add `recipient` state (User | null), pass value/onChange/error to RecipientSearch. Position as first form section after title. | src/features/kudos/components/WriteKudoForm.tsx

**Checkpoint**: US2 complete. Recipient search, selection, and self-send filtering work.

---

## Phase 6: User Story 3 — Rich Text Editor (Priority: P1)

**Goal**: User writes formatted message with toolbar (Bold, Italic, Strikethrough, Ordered List, Link, Blockquote).

**Independent Test**: Open modal -> click toolbar buttons -> type text -> formatting applied -> community standards link visible.

- [ ] T019 [US3] Create `RichTextEditor.tsx` with Tiptap: initialize editor with StarterKit (Bold, Italic, Strike, OrderedList, Blockquote, History), Underline, Link (openOnClick: false), Placeholder ("Hay gui gam loi cam on va ghi nhan den dong doi tai day nhe!"). Load via `next/dynamic` with `ssr: false`. Build segmented toolbar row (height 40px): 6 buttons [B, I, S, 1., Link, Quote] with border `1px solid #998C5F`, segmented border-radius (first: `8px 0 0 0`, middle: `0`, last: `0 8px 0 0`). Each button: padding `10px 16px`, transparent bg, uses Icon component. Active toggle: `rgba(153,140,95,0.2)` bg. Hover: `rgba(0,0,0,0.05)` bg. Right side: "Tieu chuan cong dong" link (`#E46060`, underline, 16px/700) as `<Link href="/community-standards">`. Textarea area below toolbar: width 100%, height 200px, min-height 120px, padding-left 24px, padding-top 16px, bg #FFF, border `1px solid #998C5F`, border-radius `0 0 8px 8px`. Link button: prompt for URL via dialog. Hint text below: 'Ban co the "@ + ten" de nhac toi dong nghiep khac' (16px/700, #00101A, center). States: Focus (border #FFEA9E), Error (border #CF1322). Accept `content`, `onContentChange`, `error` props. | src/features/kudos/components/RichTextEditor.tsx
- [ ] T020 [US3] Wire RichTextEditor into WriteKudoForm: add `bodyHtml` state (string), pass content/onContentChange/error to RichTextEditor. Position after TitleInput section per ASCII layout. | src/features/kudos/components/WriteKudoForm.tsx

**Checkpoint**: US3 complete. Rich text editing with all 6 toolbar actions works. Community standards link visible.

---

## Phase 7: User Story 4 — Select Hashtags (Priority: P1)

**Goal**: User selects 1-5 hashtags from dropdown with hardcoded 8-item list.

**Independent Test**: Open modal -> click "+ Hashtag" button -> dropdown opens -> select items (gold highlight + checkmark) -> chips appear -> can remove via "x" -> max 5 enforced.

- [ ] T021 [US4] Create `HashtagSelector.tsx`: section label "Hashtag" (22px/700) with red asterisk. "+ Hashtag Toi da 5" button (116x48px, bg #FFF, border `1px solid #998C5F`, radius 8px, flex-col center, "+ Hashtag" 14px/700 #00101A, "Toi da 5" 11px/700 #999, Plus icon 24x24). On click: toggle dropdown. Dropdown component (318px wide, bg #00070C, border `1px solid #998C5F`, radius 8px, padding 6px, flex-col). Each row: 40px height, padding `0 16px`, flex, align-center, justify space-between. Unselected: transparent bg. Selected: `rgba(255,234,158,0.2)` bg, radius 2px, Checkmark icon (24x24 white) right-aligned. Hover: `rgba(255,234,158,0.1)` bg. Text: Montserrat 16px/700 #FFF. Max 5 selection — block 6th. Selected hashtags shown as chips below button (flex-row, gap 8px) with "x" to remove. Close dropdown on outside click. ARIA: `role="listbox"`, items `role="option"`, `aria-selected`, Arrow keys navigate, Space/Enter toggles. Accept `selectedHashtags`, `onHashtagsChange`, `error` props. | src/features/kudos/components/HashtagSelector.tsx
- [ ] T022 [US4] Wire HashtagSelector into WriteKudoForm: add `selectedHashtags` state (HashtagItem[]), pass value/onChange/error to HashtagSelector. Position after RichTextEditor section. | src/features/kudos/components/WriteKudoForm.tsx

**Checkpoint**: US4 complete. Hashtag dropdown with multi-select, max 5, chips, and keyboard navigation works.

---

## Phase 8: User Story 1 — Send Kudo / Form Submission (Priority: P1) MVP

**Goal**: User submits a complete Kudo with all required fields. API creates kudo in database.

**Independent Test**: Fill all required fields (recipient, title, message, 1+ hashtag) -> click "Gui" -> loading state -> success toast -> modal closes.

### Backend (US1)

- [ ] T023 [US1] Create `POST /api/kudos` route handler: validate request body with `createKudoSchema` (Zod), require auth session, verify sender != receiver (self-send prevention), sanitize HTML body with `isomorphic-dompurify` (allow: p, strong, em, s, u, a, ol, li, blockquote), insert into `kudos` table (sender_id, receiver_id, title, content, is_anonymous), insert into `kudo_hashtags` for each hashtag_id, insert into `kudo_images` for each image_url. Return 201 with created kudo ID. Handle errors: 400 validation, 401 unauthorized, 422 self-send, 500 server error. | src/app/api/kudos/route.ts

### Frontend (US1)

- [ ] T024 [P] [US1] Create `kudo-service.ts` with client-side API functions: `createKudo(payload)` calls `POST /api/kudos`, `searchUsers(query)` calls `GET /api/users/search`, `uploadImage(file)` calls `POST /api/upload/image`. All return typed responses with error handling. | src/features/kudos/services/kudo-service.ts
- [ ] T025 [US1] Create `useWriteKudo` hook: manage full form state (recipient, title, bodyHtml, selectedHashtags, images, isAnonymous), fieldErrors record, isSubmitting boolean. Expose: field setters, `isFormValid` (computed: recipient set, title non-empty, bodyHtml non-empty, hashtags >= 1), `canSubmit` (isFormValid && !isSubmitting), `handleSubmit()` that validates all fields, calls `createKudo()`, shows success toast via sonner on success + calls onClose, shows error toast on failure + keeps modal open, sets isSubmitting to prevent double-click. | src/features/kudos/hooks/useWriteKudo.ts
- [ ] T026 [US1] Integrate useWriteKudo hook into WriteKudoForm: replace individual useState calls with hook. Wire all sub-components (RecipientSearch, TitleInput, RichTextEditor, HashtagSelector) to hook state and setters. Wire Send button to `handleSubmit()`, disable when `!canSubmit`, show loading state when `isSubmitting`. Wire Cancel button to `onClose` prop. Add field error display for required fields on submit attempt. | src/features/kudos/components/WriteKudoForm.tsx

**Checkpoint**: US1 MVP complete. Full kudo creation flow works end-to-end: fill form -> submit -> API creates record -> success toast -> modal closes.

---

## Phase 9: User Story 5 — Attach Images (Priority: P2)

**Goal**: User optionally attaches up to 5 images with thumbnail preview and delete.

**Independent Test**: Open modal -> click "+ Image" -> select files -> thumbnails appear (80x80) -> click red "x" to remove -> max 5 enforced.

### Backend (US5)

- [ ] T027 [US5] Create `POST /api/upload/image` route handler: validate file with Zod (max 5MB, JPEG/PNG/GIF/WebP), require auth session, upload to Supabase Storage bucket `kudo-images` with unique filename (uuid + extension), return public URL. Handle errors: 400 invalid file, 401 unauthorized, 413 too large, 500 upload failure. | src/app/api/upload/image/route.ts

### Frontend (US5)

- [ ] T028 [US5] Create `ImageUploader.tsx`: section label "Image" (22px/700, no asterisk — optional field). Thumbnail row (flex-row, gap 16px): each 80x80px, border-radius 4px, border `1px solid #FFEA9E`, object-fit cover, using `next/image`. Red delete button (20x20, bg #D4271D, border-radius 50%, positioned absolute top-right, white "x"). "+ Image Toi da 5" add button (80x48px, bg #FFF, border `1px solid #998C5F`, radius 8px, flex-col center, "+ Image" 14px/700 #00101A, "Toi da 5" 11px/700 #999). Click triggers hidden `<input type="file" accept="image/*" multiple>`. On select: call `uploadImage()` per file, show loading state on thumbnail, add URL to images array on success. Hide add button when 5 images attached. Show error toast for invalid files. Accept `images`, `onImagesChange`, `isUploading` props. | src/features/kudos/components/ImageUploader.tsx
- [ ] T029 [US5] Wire ImageUploader into WriteKudoForm and useWriteKudo hook: add `images` state (string[] of URLs), `isUploadingImage` boolean. Pass to ImageUploader. Include image URLs in `createKudo` API payload. Position after HashtagSelector per ASCII layout. | src/features/kudos/components/WriteKudoForm.tsx, src/features/kudos/hooks/useWriteKudo.ts

**Checkpoint**: US5 complete. Image upload, thumbnail preview, delete, and max 5 limit work.

---

## Phase 10: User Story 6 — Anonymous Mode (Priority: P2)

**Goal**: User optionally sends Kudo anonymously via checkbox toggle.

**Independent Test**: Open modal -> check anonymous checkbox -> submit -> Kudo sent with is_anonymous=true.

- [ ] T030 [US6] Create `AnonymousCheckbox.tsx`: custom checkbox (24x24, bg #FFF, border `1px solid #999`, radius 4px). Checked state: bg #FFEA9E with checkmark icon. Label: "Gui loi cam on va ghi nhan an danh" (Montserrat 22px/700, #999). Hover: border-color #998C5F. Focus: outline `2px solid #FFEA9E`, offset 2px. Flex-row, align-center, gap 12px. Accept `checked`, `onChange` props. Use native checkbox with `sr-only` and custom visual. | src/features/kudos/components/AnonymousCheckbox.tsx
- [ ] T031 [US6] Wire AnonymousCheckbox into WriteKudoForm: add `isAnonymous` state (boolean, default false), pass to AnonymousCheckbox. Include `is_anonymous` in createKudo API payload. Position before footer buttons per ASCII layout. | src/features/kudos/components/WriteKudoForm.tsx

**Checkpoint**: US6 complete. Anonymous toggle works and sends correct flag to API.

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: @ Mentions, accessibility refinement, responsive behavior, animations, visual QA

- [ ] T032 [P] Implement `@tiptap/extension-mention` in RichTextEditor: on `@` character trigger, show autocomplete popup reusing `useUserSearch` hook. Popup matches user search dropdown style. Insert mention as styled inline element. | src/features/kudos/components/RichTextEditor.tsx
- [ ] T033 [P] Add modal open/close animations: overlay fade-in 200ms ease-out, form container fade+scale 200ms ease-out. Dropdown open/close: 150ms ease-out. Use CSS transitions or React state-driven class toggles. | src/features/kudos/components/WriteKudoModal.tsx
- [ ] T034 [P] Implement responsive behavior: Mobile (<768px) — form width 100%, padding 24px, radius 16px, footer buttons flex-col full-width, image thumbnails 60x60, section labels stack above inputs. Tablet (768-1023px) — form width 90% max-width 752px. Desktop (>=1024px) — form 752px fixed centered. | src/features/kudos/components/WriteKudoForm.tsx
- [ ] T035 [P] Audit and fix accessibility: verify focus trap cycles correctly within modal, verify `aria-labelledby` links to title, verify all required fields have `aria-required="true"`, verify error messages use `aria-live="polite"`, verify all touch targets >= 44x44px, verify hashtag dropdown keyboard navigation (Arrow keys, Space, Enter, Escape). | src/features/kudos/components/
- [ ] T036 Visual QA against design-style.md: verify all colors, typography, spacing, borders, radii, and component states match documented values at 375px, 768px, and 1440px viewports. Fix any discrepancies. | src/features/kudos/components/

**Checkpoint**: All user stories complete. Feature polished, accessible, and responsive.

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ──> Phase 2 (Foundation/Modal Shell)
                        │
                        ├──> Phase 3 (US7 - Cancel/Close) ── validation only
                        │
                        ├──> Phase 4 (US8 - Title Input)
                        │         │
                        ├──> Phase 5 (US2 - Recipient Search)
                        │         │
                        ├──> Phase 6 (US3 - Rich Text Editor)
                        │         │
                        ├──> Phase 7 (US4 - Hashtag Selector)
                        │         │
                        └──────> Phase 8 (US1 - Form Submission) ← depends on US8, US2, US3, US4
                                  │
                                  ├──> Phase 9 (US5 - Image Upload)
                                  │
                                  ├──> Phase 10 (US6 - Anonymous Mode)
                                  │
                                  └──> Phase 11 (Polish & @ Mentions)
```

### Parallel Opportunities

**Within Phase 1**: T003, T004, T005 can run in parallel (different files). T006+T007 sequential (icons then ICON_MAP). T008, T009 parallel.

**Phases 4-7 (US8, US2, US3, US4)**: These create independent sub-components and can be built in parallel — each touches a different component file. However, they each modify `WriteKudoForm.tsx`, so integration wiring (T014, T018, T020, T022) must be sequential or carefully merged.

**Phase 8 (US1)**: T024 (kudo-service) can run in parallel with T023 (API route) since they're different files. T025-T026 depend on both.

**Phase 9-10 (US5, US6)**: Can run in parallel — different components, different API endpoints.

**Phase 11**: All tasks are parallel (different files/concerns).

### Within Each User Story

1. Backend API route (if applicable)
2. Hooks / services
3. UI component
4. Integration wiring into WriteKudoForm

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 (Setup) + Phase 2 (Modal Shell)
2. Complete Phases 4-7 (US8, US2, US3, US4 — form fields)
3. Complete Phase 8 (US1 — form submission + API)
4. **STOP and VALIDATE**: Full kudo creation flow works end-to-end
5. Then: Phase 9 (images), Phase 10 (anonymous), Phase 11 (polish)

### Incremental Delivery

1. Setup + Foundation → Modal shell works
2. Add form fields (US8, US2, US3, US4) → Form renders with all inputs
3. Add submission (US1) → **MVP: Full kudo creation**
4. Add images (US5) → Enhanced kudos with images
5. Add anonymous (US6) → Full feature set
6. Polish (mentions, responsive, a11y) → Production-ready

---

## Notes

- **DB migration prerequisite**: `kudos` table needs `title VARCHAR(100) NOT NULL DEFAULT ''` column before Phase 8 API can store titles. Run migration before starting Phase 8.
- **Supabase Storage prerequisite**: Create `kudo-images` bucket before starting Phase 9. Use `supabase storage create kudo-images` or Supabase dashboard.
- **Hashtag seeding prerequisite**: The 8 hashtags must exist in the `hashtags` table before Phase 8 API can link kudo_hashtags. Seed the table with the 8 entries from constants.ts.
- **Icon assets**: Phase 0 (T006) downloads SVGs from Figma. If Figma export is unavailable, create simple SVG icons manually or use an icon library as fallback.
- Commit after each phase or logical group of tasks.
- Run `yarn tsc --noEmit` and `yarn lint` after each phase to catch errors early.
- Mark tasks complete as you go: `- [x]`
