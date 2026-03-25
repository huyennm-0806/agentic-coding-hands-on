# Implementation Plan: Hệ thống giải thưởng SAA 2025

**Frame**: `313:8436-Hệ thống giải`
**Date**: 2026-03-12
**Spec**: `specs/313:8436-Hệ thống giải/spec.md`

---

## Summary

Build the Awards Information page (`/awards-information`) — a read-only catalogue of all 6 SAA 2025 award categories. The page shares the dark navy + gold design system with the Homepage and reuses the existing `AppHeader`, `KudosSection`, and `HomepageFooter` components. The primary new interaction is a **sticky left nav with scroll-spy** that highlights the currently visible award section via `IntersectionObserver`.

Before any new files are created, two prerequisite refactors are needed:
1. Move `AwardCardImage` to `src/components/ui/` (shared component)
2. Extend `AwardCategory` type with `count`, `countUnit`, `prizeValue`, `prizeValueTeam?`

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 App Router
**Primary Dependencies**: React 19, Tailwind CSS v4, next/image, next/navigation
**Database**: N/A (static mock data; no DB changes)
**Testing**: Vitest (unit), Playwright (E2E — future)
**State Management**: `useState` + `IntersectionObserver` in `AwardsNavMenu` Client Component; all other state via Server Components
**API Style**: Page-level Server Component data fetch (same pattern as Homepage)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase components, kebab-case files, camelCase functions)
- [x] Uses approved libraries and patterns (next/image, Tailwind, Server/Client split)
- [x] Adheres to folder structure (`src/app/awards-information/`, `src/features/awards-information/`)
- [x] Meets security requirements (static read-only page, no user mutations, no raw SQL)
- [x] Follows testing standards (unit tests alongside components)

**Violations**: None. The page is a straightforward Server Component page with one Client Component island.

---

## Codebase Research Findings

### Reusable without modification
| Component | Path | Notes |
|-----------|------|-------|
| `AppHeader` | `src/components/layout/AppHeader.tsx` | Already uses `usePathname()` — "Awards Information" active state works automatically |
| `HomepageClientShell` | `src/app/HomepageClientShell.tsx` | Wraps `AppHeader` + `FloatingWidget` with `dynamic({ssr:false})`; reuse directly. `FloatingWidget` is site-wide (quick links to Kudos + Awards) — appropriate on this page |
| `KudosSection` | `src/features/homepage/components/KudosSection.tsx` | Accepts `KudosPromo` prop; no changes needed |
| `fetchKudosPromo()` | `src/features/homepage/services/kudos-service.ts` | Direct reuse |
| `src/app/error.tsx` | — | Reference for `awards-information/error.tsx` (same brand-aesthetic error boundary pattern) |
| `src/app/loading.tsx` | — | Reference for `awards-information/loading.tsx` (same animate-pulse skeleton pattern, awards-specific layout) |

### Needs modification
| File | Change | Reason |
|------|--------|--------|
| `src/features/homepage/types.ts` | Add `count`, `countUnit`, `prizeValue`, `prizeValueTeam?` to `AwardCategory` | Awards page needs these fields |
| `src/features/homepage/services/award-service.ts` | Add new field values to all 6 mock entries | Type extension requires data update |
| `src/features/homepage/components/AwardsSection.tsx` | Update `AwardCardImage` import path | After move to `src/components/ui/` |
| `src/components/layout/HomepageFooter.tsx` | Add `usePathname()` + active gold state for current page link | Footer has no active state yet; `AppHeader` uses this pattern — match it |

### Needs to move
| Current path | New path | Reason |
|-------------|----------|--------|
| `src/features/homepage/components/AwardCardImage.tsx` | `src/components/ui/AwardCardImage.tsx` | Shared by Homepage + Awards Information — must not cross-feature import |

### Already exists (no new API routes needed)
- `GET /api/awards/categories` — `src/app/api/awards/categories/route.ts` ✓
- `GET /api/kudos/promo` — `src/app/api/kudos/promo/route.ts` ✓

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based slice under `src/features/awards-information/components/`. Shared atoms in `src/components/ui/`.
- **Server/Client split**: Only `AwardsNavMenu` is `'use client'` (needs `IntersectionObserver` + `useState`). All other components are Server Components — keyvisual, section title, award detail blocks, layout wrapper.
- **Scroll-spy**: `IntersectionObserver` with `threshold: 0.4` and `rootMargin: '-80px 0px 0px 0px'`. Updates `activeAwardSlug` state in `AwardsNavMenu`. Nav items are `<a href="#slug">` — SSR-compatible.
- **Styling**: Inline styles for pixel-precise values matching Figma (same pattern as Homepage). Tailwind utility classes for interactive states (hover, focus-visible).
- **Data fetching**: Direct synchronous service calls (same pattern as Homepage — `fetchAwardCategories()`, `fetchKudosPromo()`). Wrapped in `Promise.all` for parallel resolution. No Suspense needed (static data).

### Backend Approach

No new backend work. The existing `award-service.ts` is a mock service returning static data. Extending it with new fields is sufficient. The API route at `/api/awards/categories` already exists and will automatically return the extended type.

### Integration Points

- **`HomepageClientShell`** — Reuse for sticky header + floating widget on this page.
- **`KudosSection`** — Direct reuse; pass `kudosPromo` data fetched with `fetchKudosPromo()`.
- **`HomepageFooter`** — Reuse after adding `usePathname()` active state logic.
- **`AwardCardImage`** — Move to `src/components/ui/`, import from there in both pages.

---

## Project Structure

### New Files

```text
src/
├── app/
│   └── awards-information/
│       ├── page.tsx                              # Server Component page + metadata
│       ├── loading.tsx                           # FR-012 — loading skeleton (animate-pulse, awards layout)
│       └── error.tsx                             # FR-013 — brand-aesthetic error boundary (copy pattern from src/app/error.tsx)
└── features/
    └── awards-information/
        └── components/
            ├── KeyvisualBanner.tsx               # Full-width hero image + gradient + wordmarks
            ├── AwardsSectionTitle.tsx            # "Sun* annual awards 2025" + divider + H1
            ├── AwardsLayout.tsx                  # flex-row wrapper: nav + award list + empty state
            ├── AwardsNavMenu.tsx                 # 'use client' — sticky nav + scroll-spy
            └── AwardDetailBlock.tsx              # One horizontal award card (image + content)
```

### Modified Files

```text
src/
├── features/
│   └── homepage/
│       ├── types.ts                              # Add count, countUnit, prizeValue, prizeValueTeam?
│       ├── services/
│       │   └── award-service.ts                  # Add new field values to all 6 mock entries
│       └── components/
│           └── AwardsSection.tsx                 # Update AwardCardImage import path
└── components/
    ├── ui/
    │   └── AwardCardImage.tsx                    # MOVED here (from features/homepage/components/)
    └── layout/
        └── HomepageFooter.tsx                    # Add usePathname() + active gold state
```

### Documentation

```text
.momorph/specs/313:8436-Hệ thống giải/
├── spec.md           ✓ Complete
├── design-style.md   ✓ Complete
├── plan.md           ← This file
└── tasks.md          ← Next step
```

---

## Implementation Strategy

### Phase 0 — Prerequisite Refactors (unblock shared components)

These changes affect existing code and must be done first to avoid TypeScript errors during new feature development.

1. **Move `AwardCardImage`** from `features/homepage/components/` → `src/components/ui/`
   - Move file to `src/components/ui/AwardCardImage.tsx`
   - Update import in `src/features/homepage/components/AwardsSection.tsx` (only consumer — barrel `index.ts` is empty, no other changes needed)
   - Verify `yarn tsc --noEmit` passes after move

2. **Confirm keyvisual image asset**
   - Check `public/assets/` — no `awards-information/` directory exists yet
   - The Awards page keyvisual uses the same background artwork as the Homepage (`hero-bg.jpg`) at a different crop. Use `/assets/homepage/images/hero-bg.jpg` with `objectPosition: 'center 23%'`
   - If a distinct image asset is required from Figma, download it to `public/assets/awards-information/images/keyvisual-bg.jpg` first. For now: reuse `hero-bg.jpg`.

3. **Extend `AwardCategory` type** in `features/homepage/types.ts`
   - Add: `count: number`, `countUnit: string`, `prizeValue: string`, `prizeValueTeam?: string`
   - Note: `count` is stored as `number` (e.g. `2`); `AwardDetailBlock` must display it padded: `String(award.count).padStart(2, '0')` → "02"

4. **Update mock data** in `award-service.ts`
   - Add `count`, `countUnit`, `prizeValue`, (and `prizeValueTeam` for Signature 2025) to all 6 entries per spec.md § Award Categories table:
     - Top Talent: `count:10, countUnit:'Đơn vị', prizeValue:'7.000.000 VNĐ'`
     - Top Project: `count:2, countUnit:'Tập thể', prizeValue:'15.000.000 VNĐ'`
     - Top Project Leader: `count:3, countUnit:'Cá nhân', prizeValue:'7.000.000 VNĐ'`
     - Best Manager: `count:1, countUnit:'Cá nhân', prizeValue:'10.000.000 VNĐ'`
     - Signature 2025: `count:1, countUnit:'Cá nhân / Tập thể', prizeValue:'5.000.000 VNĐ', prizeValueTeam:'8.000.000 VNĐ'`
     - MVP: `count:1, countUnit:'Cá nhân', prizeValue:'15.000.000 VNĐ'`

5. **Add active state to `HomepageFooter`**
   - Add `'use client'` directive + `usePathname()` from `next/navigation`
   - Match the `AppHeader` pattern: apply `color: '#FFEA9E', borderBottom: '1px solid #FFEA9E'` to the `<Link>` whose `href === pathname`
   - Note: converting to Client Component is safe — footer has no server-only imports

### Phase 1 — Page Scaffold + Keyvisual (US3 infrastructure)

6. **Create `src/app/awards-information/loading.tsx`** (FR-012)
   - Functional loading skeleton shown by Next.js while `page.tsx` renders server-side
   - Layout: header skeleton (80px) + keyvisual skeleton (627px) + two-column skeleton (left 216px column + right 856px with 6 row skeletons)
   - Use `animate-pulse` + `rgba(255,255,255,0.05/0.1)` fills — same pattern as `src/app/loading.tsx`

7. **Create `src/app/awards-information/error.tsx`** (FR-013)
   - Client Component error boundary (same structure as `src/app/error.tsx`)
   - Shows "Đã có lỗi xảy ra" + "Thử lại" button + "Quay về trang chủ" link
   - Dark navy background, gold accent line, Montserrat font — identical brand aesthetic

8. **Create `src/app/awards-information/page.tsx`**
   - Server Component; `export const metadata: Metadata` = `{ title: 'Hệ thống giải thưởng | SAA 2025', description: '...', openGraph: {...} }`
   - Fetch data in `Promise.all`: `fetchAwardCategories()`, `fetchKudosPromo()`, Supabase auth (same pattern as Homepage `page.tsx`)
   - Render layout shell with `HomepageClientShell`, `<main>`, `HomepageFooter`

9. **Create `KeyvisualBanner.tsx`**
   - `position: relative; width: 100%; height: 627px; overflow: hidden`
   - `<Image src="/assets/homepage/images/hero-bg.jpg" fill objectFit="cover" objectPosition="center 23%" priority />`
   - Gradient overlay: `position: absolute; inset: 0; zIndex: 1; background: linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0.00) 52.79%)`
   - "ROOT FURTHER" wordmark: `<Image src="/assets/homepage/images/root-further-content-logo.png" ... />` or text — match design screenshot. "Sun* Annual Award 2025": Montserrat 24px 700 white, overlaid at bottom of keyvisual (zIndex: 2)

10. **Create `AwardsSectionTitle.tsx`**
    - `<p>` "Sun* annual awards 2025" (24px 700 white, Montserrat)
    - `<div>` divider (height:1px, background:`#2E3940`, width:480px)
    - `<h1>` "Hệ thống giải thưởng SAA 2025" (57px 700 `#FFEA9E`, letter-spacing:-0.25px)

### Phase 2 — Awards Two-Column Layout (US1 core)

11. **Create `AwardDetailBlock.tsx`**
    - Props: `award: AwardCategory`
    - `<section id={award.slug} aria-labelledby={`award-title-${award.slug}`}>`
    - Horizontal flex: `<AwardCardImage src={award.imageUrl} alt={...} name={award.name} />` (336×336, flex-shrink:0) + content column (480px)
    - Content: `<h2 id="award-title-{slug}">` title (24px 400 `#FFEA9E`), `<p>` description (16px 700 white, text-align:justify), divider (1px `#2E3940`), metadata block
    - **Metadata block** (flex-col, gap:8px):
      - Count row: label "Số lượng giải thưởng:" (24px 700 white) + `String(award.count).padStart(2, '0')` (36px 700 white) + `award.countUnit` (14px 700 white)
      - Value row: label "Giá trị giải thưởng:" (24px 700 white) + `award.prizeValue` (36px 700 `#FFEA9E`) + optional `award.prizeValueTeam` (36px 700 `#FFEA9E`) when truthy
    - Import: `import AwardCardImage from '@/components/ui/AwardCardImage'` (new path)

12. **Create `AwardsNavMenu.tsx`** (`'use client'`)
    - Props: `awards: AwardCategory[]`
    - `useState<string>('')` for `activeAwardSlug`
    - `useEffect` → `IntersectionObserver`:
      ```ts
      const observer = new IntersectionObserver(callback, { threshold: 0.4, rootMargin: '-80px 0px 0px 0px' });
      awards.forEach(a => { const el = document.getElementById(a.slug); if (el) observer.observe(el); });
      return () => observer.disconnect(); // cleanup — required to prevent memory leak
      ```
    - Renders `<nav aria-label="Danh mục giải thưởng">` with `<a>` items for each award
    - Each `<a>` has `href="#slug"` for SSR-compatible anchor nav + **`onClick` handler**:
      ```ts
      onClick={(e) => {
        e.preventDefault();
        const el = document.getElementById(award.slug);
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
        el?.scrollIntoView({ behavior, block: 'start' });
      }}
      ```
      This handles both scroll + `prefers-reduced-motion` in one place (satisfies FR-005 + TR-003 + spec accessibility)
    - Anchor link to non-existent slug: handled natively (browser scrolls to top — no extra code needed per spec edge case)
    - Sticky: `position: sticky; top: 96px; align-self: flex-start; width: 216px`
    - Active: gold text + `textDecoration: 'underline'`; Hover: `rgba(255,234,158,0.1)` bg; Focus: `outline: 2px solid #FFEA9E; outline-offset: 2px`

13. **Create `AwardsLayout.tsx`**
    - Props: `awards: AwardCategory[]`
    - **Empty state**: if `awards.length === 0`, render `<p>` "Không có giải thưởng nào." (handles spec edge case "empty data API returns")
    - Otherwise: flex-row, gap 80px — `<AwardsNavMenu awards={awards} />` (216px sticky) + `<div>` award list column (856px, flex-col gap 80px) mapping `awards` → `<AwardDetailBlock award={a} key={a.id} />`

### Phase 3 — Page Assembly (US1 + US2 + US3 + US4 complete)

14. **Wire `page.tsx`**
    - Page structure:
      ```tsx
      <>
        <HomepageClientShell user={user} unreadNotificationCount={unreadCount} />
        <main style={{ background: '#00101A', minHeight: '100vh', color: '#FFFFFF' }}>
          <KeyvisualBanner />   {/* full-width, no horizontal padding */}
          <div style={{ padding: '96px 144px', display: 'flex', flexDirection: 'column', gap: 120 }}>
            <AwardsSectionTitle />
            <AwardsLayout awards={awards} />
          </div>
          <div style={{ padding: '0 144px 96px' }}>
            <KudosSection kudosPromo={kudosPromo} />
          </div>
        </main>
        <HomepageFooter />
      </>
      ```
    - `prefers-reduced-motion` is already handled inside `AwardsNavMenu` onClick (step 12) — no additional page-level work needed

### Phase 4 — Polish + Validation

15. **TypeScript + lint check**: `yarn tsc --noEmit && yarn lint` — zero errors
16. **Responsive CSS**: Add Tailwind responsive classes for tablet (md) and mobile (sm) breakpoints per design-style.md § Responsive Specifications
17. **Accessibility audit**: Verify `aria-*` labels, `h1`/`h2` heading hierarchy, focus rings, WCAG AA contrast
18. **Visual check**: Screenshot at 1440px vs Figma reference `.momorph/specs/313:8436-Hệ thống giải/assets/`

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| `AwardCategory` type extension breaks existing `AwardsSection` or API route types | Medium | Low | Phase 0 is atomic — type + mock data updated together; TypeScript catches mismatches immediately |
| `HomepageFooter` change (add `'use client'`) impacts SSR | Low | Low | Footer has no server-only imports; `usePathname()` is safe in Client Component; same pattern as `AppHeader` |
| `IntersectionObserver` not firing for last section at bottom of page | Medium | Medium | Last section may be shorter than viewport threshold — if last item never enters at 40%, reduce `threshold` to 0.2 for the last entry or set it active when all others are inactive |
| `AwardCardImage` move breaks imports | Low | Low | Only one current consumer (`AwardsSection.tsx`); moved atomically in Phase 0; barrel `index.ts` is empty so no barrel update needed |
| Keyvisual `objectPosition` approximation differs from design | Low | Low | Design screenshot in `assets/` available for visual comparison; fine-tune `objectPosition` value |
| `observer.disconnect()` missing in `AwardsNavMenu` `useEffect` | Low | Medium | Memory leak if component unmounts; step 12 explicitly includes the cleanup return |
| `count` display "02" vs number 2 | Low | Low | Use `String(award.count).padStart(2, '0')` in `AwardDetailBlock` — noted in step 11 |

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: `AwardsNavMenu` scroll-spy state updates when sections intersect
- [ ] **External dependencies**: None (static data, no external API calls)
- [ ] **Data layer**: No DB changes
- [x] **User workflows**: Anchor navigation, keyboard nav, scroll-spy auto-highlight

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Nav item click → scroll; scroll → nav highlight updates |
| Service ↔ Service | No | N/A |
| App ↔ External API | No | Static mock data |
| App ↔ Data Layer | No | No DB |
| Cross-platform | Yes | 375px / 768px / 1440px viewport rendering |

### Test Scenarios (Unit — Vitest)

1. **`AwardDetailBlock`**
   - Renders award name, description, count, unit, prize value
   - Renders dual prize values for `prizeValueTeam` present
   - Does NOT render second value when `prizeValueTeam` is absent

2. **`AwardsNavMenu`**
   - Renders 6 nav items with correct labels
   - Applies active class to the correct item when `activeAwardSlug` matches
   - Nav item `<a>` has correct `href="#slug"`

3. **`AwardCategory` type extension**
   - `fetchAwardCategories()` returns all 6 items with `count`, `countUnit`, `prizeValue`
   - Signature 2025 entry has `prizeValueTeam` defined

### Tooling

- **Test framework**: Vitest + `@testing-library/react`
- **CI**: Existing `yarn test` pipeline
- **Coverage goal**: 80% for new components

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed ✓
- [x] `spec.md` finalised (all clarifications resolved) ✓
- [x] `design-style.md` finalised ✓
- [x] Existing `AppHeader`, `KudosSection`, `HomepageFooter`, `HomepageClientShell` understood ✓
- [x] `AwardCardImage` exists and behaviour understood ✓
- [ ] Phase 0 refactors completed (blocks all new file creation)

### No External Dependencies

This is a frontend-only page using existing mock services. No new packages, no DB migrations, no new API routes required.

---

## Next Steps

After plan review:

1. **Run** `/momorph.tasks` to generate the task breakdown
2. **Begin** implementation following Phase 0 → 1 → 2 → 3 → 4 order
3. **Validate** visually at each phase against `assets/frame.png`

---

## Notes

- `AppHeader` does NOT need any changes — it already computes active nav state via `usePathname()`. The "Awards Information" link will be gold automatically when `pathname === '/awards-information'`.
- `HomepageClientShell` is reused directly — it also renders `FloatingWidget` (site-wide quick-action: "Gửi Kudos" + "Xem giải thưởng SAA"). Both links in `FloatingWidget` are appropriate on the Awards page, so no separate client shell is needed.
- The `prefers-reduced-motion` check is done in the `onClick` handler of each nav item using `window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'`. This overrides native CSS `scroll-behavior` and gives full programmatic control.
- There is no Figma mobile/tablet frame — responsive behaviour is derived from standard SAA patterns (horizontal scrollable tab bar replacing left nav). Implement in Phase 4 and validate visually.
- The `AwardDetailBlock` is a pure Server Component receiving an `AwardCategory` prop — no client-side logic. `AwardCardImage` (Client Component) can be a direct child — Next.js allows Server → Client Component composition.
- Barrel `src/features/homepage/components/index.ts` is empty — no barrel update needed when moving `AwardCardImage`.
- `count` is `number` in the type (e.g. `2`) but displayed as zero-padded string (e.g. `"02"`). Use `String(award.count).padStart(2, '0')` in `AwardDetailBlock` for display only; do not change the type to `string`.
