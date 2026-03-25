# Project Constitution

> **Scope:** Next.js 15 · React 19 · Cloudflare Workers (OpenNext) · Supabase · TypeScript · Tailwind CSS v4
> **Last updated:** 2026-03-10

---

## 1. Core Principles

| # | Principle | Summary |
|---|-----------|---------|
| 1 | **Clarity over cleverness** | Code must be readable at a glance. Prefer explicit, descriptive names over terse shortcuts. |
| 2 | **Single Responsibility** | Every file, module, function, and component has one clear purpose. |
| 3 | **Security by Default** | Treat all external input as untrusted. Follow OWASP Top 10 at every layer. |
| 4 | **Responsive-First** | Every UI component is mobile-first and tested across mobile / tablet / desktop breakpoints. |
| 5 | **No Magic** | No unexplained hard-coded values, no implicit globals, no silent side effects. |

---

## 2. Project Structure

```
src/
├── app/                        # Next.js App Router pages & layouts
│   ├── (auth)/                 # Route group: authentication flows
│   ├── (dashboard)/            # Route group: protected pages
│   ├── api/                    # Route handlers (controllers only)
│   ├── globals.css             # Global styles & CSS variables (design tokens)
│   └── layout.tsx              # Root layout
├── components/                 # Shared UI components
│   ├── ui/                     # Primitive / headless components (Button, Input, …)
│   └── [feature]/              # Feature-scoped composite components
├── features/                   # Feature slices (co-locate logic per domain)
│   └── [feature]/
│       ├── actions.ts          # Server Actions for this feature
│       ├── components/         # Feature-specific components
│       ├── hooks/              # Client-side hooks
│       ├── schemas/            # Zod validation schemas
│       ├── services/           # Business logic (pure functions / classes)
│       └── types.ts            # Domain types & interfaces
├── libs/                       # Third-party integrations & utilities
│   ├── supabase/               # Supabase client factories
│   └── cloudflare/             # Cloudflare Workers helpers
├── middleware.ts               # Edge middleware (auth guard, headers)
└── types/                      # Global TypeScript types & ambient declarations
```

**Rules:**
- Route handlers (`app/api/**`) are **controllers only** — no business logic.
- Business logic lives in `features/[feature]/services/`.
- Never import from `app/` into `features/` or `libs/` (dependency flows downward).
- Avoid deep barrel (`index.ts`) re-exports that can cause circular imports.

---

## 3. Naming Conventions

| Entity | Convention | Example |
|--------|-----------|---------|
| React components | PascalCase | `UserProfile.tsx` |
| Non-component modules | kebab-case | `user-service.ts`, `auth-schema.ts` |
| CSS / asset files | kebab-case | `hero-image.png`, `google-icon.svg` |
| Environment variables | `SCREAMING_SNAKE_CASE` | `NEXT_PUBLIC_SUPABASE_URL` |
| Functions & variables | camelCase | `getUserById`, `isLoading` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_RETRY_COUNT` |
| Types & Interfaces | PascalCase | `UserProfile`, `ApiResponse<T>` |
| Zod schemas | camelCase + `Schema` suffix | `loginSchema`, `userProfileSchema` |

---

## 4. TypeScript Standards

- `strict: true` is required (already set in `tsconfig.json`). Never disable strict checks.
- Prefer `type` for object shapes; use `interface` only when declaration merging is needed.
- Use explicit return types for all exported functions and Server Actions.
- Never use `any`; use `unknown` and narrow with type guards.
- Use Zod for all runtime validation at API boundaries and form inputs.

```ts
// ✅ Good
export async function getUser(id: string): Promise<User | null> { … }

// ❌ Bad
export async function getUser(id) { … }
```

---

## 5. Clean Code Rules

### General
- Maximum **function length: 30 lines**. Extract helpers if exceeded.
- Maximum **file length: 300 lines**. Split into modules if exceeded.
- Maximum **function parameters: 3**. Use an options object for more.
- No commented-out code committed. Use Git history instead.
- No `console.log` in production code. Use a structured logger.

### Imports
- Use path alias `@/*` for `src/*` imports. No relative `../../../` chains beyond 2 levels.
- Group imports: (1) React/Next.js, (2) third-party, (3) internal `@/` — separated by a blank line.

```ts
import { useState } from 'react';
import { z } from 'zod';

import { createClient } from '@/libs/supabase/server';
import { userProfileSchema } from '@/features/user/schemas';
```

### Comments
- Write self-documenting code; comments explain **why**, not **what**.
- Use JSDoc for all exported public APIs.

---

## 6. Next.js Best Practices

### Server vs Client Components
- Default to **Server Components**. Add `'use client'` only when browser APIs, event handlers, or React hooks are required.
- Never fetch data inside Client Components directly — pass data as props from Server Components or use Server Actions.

### Data Fetching
- Use **Server Actions** (`'use server'`) for mutations. Co-locate them in `features/[feature]/actions.ts`.
- Use `fetch` with explicit `cache` options in Server Components for reads.
- Always validate inputs with Zod before any DB operation.

```ts
// features/auth/actions.ts
'use server';
import { z } from 'zod';
import { loginSchema } from './schemas';

export async function loginAction(formData: FormData): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.flatten() };
  // … call service
}
```

### Route Handlers (API Routes)
- Keep route handlers thin: parse → validate → call service → respond.
- Return typed `NextResponse.json()` with explicit HTTP status codes.
- Apply rate limiting middleware for public endpoints.

### Metadata & SEO
- Every page must export a `metadata` object or `generateMetadata` function.
- Images in `<Image />` must always have `alt`, `width`, and `height`.

### Performance
- Use `next/image` for all images; never raw `<img>`.
- Use `next/font` for fonts (already configured in `layout.tsx`).
- Lazy-load heavy Client Components with `next/dynamic`.
- Avoid large Client Component bundles — split by route group.

---

## 7. Cloudflare Workers Best Practices

### Compatibility
- `compatibility_date` must remain `2025-12-01` or later; do not downgrade.
- `nodejs_compat` and `global_fetch_strictly_public` flags are required — do not remove.

### Bindings
- Access Cloudflare bindings exclusively via `getCloudflareContext()` from `@opennextjs/cloudflare`.
- Never access `process.env` for Cloudflare-specific bindings; use the context object.
- Define all bindings in `wrangler.jsonc` and type them in `cloudflare-env.d.ts`.

```ts
import { getCloudflareContext } from '@opennextjs/cloudflare';

export async function getKVValue(key: string) {
  const { env } = await getCloudflareContext();
  return env.MY_KV.get(key);
}
```

### Edge Constraints
- No Node.js built-ins unavailable on the edge (e.g., `fs`, `path` with file I/O).
- Keep Worker bundle size minimal — avoid heavy server-side libraries.
- All secrets must be stored as Cloudflare Worker secrets, not in source code.

---

## 8. Supabase Best Practices

### Client Usage

| Context | Factory | Notes |
|---------|---------|-------|
| Server Component / Route Handler | `createClient()` from `@/libs/supabase/server` | Uses `cookies()` from `next/headers` |
| Middleware | `createClient(request)` from `@/libs/supabase/middleware` | Refreshes session cookies |
| Client Component | `createClient()` from `@/libs/supabase/client` | Browser only |

- Never use the service-role key in client-side code.
- Always check `{ data, error }` from Supabase calls; never silently ignore `error`.

### Row-Level Security (RLS)
- **RLS must be enabled** on every table that stores user data.
- Write explicit RLS policies for SELECT / INSERT / UPDATE / DELETE.
- Never bypass RLS by using the service-role key in user-facing routes.
- Test RLS policies in `supabase/tests/` with `pgTAP`.

### Session Management
- Always use middleware (`src/middleware.ts`) to refresh sessions on every request.
- Do not store session tokens in `localStorage`; rely on HttpOnly cookies via `@supabase/ssr`.

### Database Queries
- Use parameterized queries (Supabase SDK handles this by default — never use raw string interpolation).
- Select only the columns you need (no `select('*')` in production).
- Paginate large queries with `.range()`.

---

## 9. Responsive Design

### Breakpoints (Tailwind defaults)

| Token | Min-width | Target devices |
|-------|-----------|---------------|
| `sm` | 640 px | Large phones / small tablets |
| `md` | 768 px | Tablets |
| `lg` | 1024 px | Small laptops |
| `xl` | 1280 px | Desktops |
| `2xl` | 1536 px | Wide screens |

### Rules
- Build **mobile-first**: style the smallest viewport first, then use `sm:`, `md:`, `lg:`, `xl:` modifiers to progressively enhance.
- All interactive touch targets must be at least **44 × 44 px** (WCAG 2.5.5).
- Use fluid typography where appropriate (`text-sm md:text-base lg:text-lg`).
- Avoid fixed pixel widths on containers; prefer `max-w-*` + `w-full`.
- Test every new UI screen at 375 px (iPhone SE), 768 px (iPad), and 1440 px (desktop) before merging.

### Layout Patterns
```tsx
// ✅ Responsive container pattern
<div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
  …
</div>

// ✅ Responsive grid
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  …
</div>
```

---

## 10. Security (OWASP Top 10 Compliance)

### A01 – Broken Access Control
- All authenticated routes protected in `middleware.ts` via Supabase session check.
- RLS enabled on all Supabase tables; never trust client-supplied user IDs.
- Server Actions verify the session before any mutation.

### A02 – Cryptographic Failures
- Never store plaintext secrets in source code or `.env` committed to Git.
- Use `.env.example` for documentation; real secrets go in Cloudflare Worker secrets or local `.env` (gitignored).
- Rely on Supabase's built-in bcrypt-based password hashing.
- All traffic served over HTTPS (Cloudflare handles TLS termination).

### A03 – Injection
- Use Supabase SDK parameterized queries exclusively — never raw SQL string interpolation.
- Validate and sanitize all user input with Zod before it reaches services or DB.
- Escape HTML in dynamic content; use React's JSX escaping (never `dangerouslySetInnerHTML` with user data).

### A04 – Insecure Design
- Apply the **principle of least privilege** to all Supabase roles and Cloudflare bindings.
- Threat-model new features before implementation; document trust boundaries in feature specs.

### A05 – Security Misconfiguration
- Disable debug endpoints and verbose error messages in production.
- Set `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` in response headers (configure in `public/_headers` or middleware).
- CORS must be explicitly configured on API routes — no wildcard `*` for authenticated endpoints.

### A06 – Vulnerable & Outdated Components
- Run `yarn audit` on every dependency update; remediate high/critical findings before merging.
- Pin major dependency versions; use Dependabot or Renovate for automated updates.

### A07 – Authentication Failures
- Session tokens stored in HttpOnly, Secure, SameSite=Lax cookies via `@supabase/ssr`.
- Implement account lockout / rate limiting on authentication endpoints (use Cloudflare Rate Limiting or a server action guard).
- Refresh tokens rotated on every use (Supabase default behaviour — do not disable).

### A08 – Software & Data Integrity
- Verify integrity of third-party scripts loaded via `<script>` with Subresource Integrity (SRI) hashes.
- All Server Actions use CSRF protection via Supabase session validation and Next.js built-in CSRF mitigations.

### A09 – Logging & Monitoring
- Log authentication events (login, logout, failed attempts) to a server-side logger — never to the browser console.
- Do not log sensitive data (passwords, tokens, PII) even at DEBUG level.
- Expose only generic error messages to the client; log full stack traces server-side.

```ts
// ✅ Safe error response
return NextResponse.json({ error: 'Authentication failed' }, { status: 401 });

// ❌ Never expose internals
return NextResponse.json({ error: err.message, stack: err.stack }, { status: 500 });
```

### A10 – Server-Side Request Forgery (SSRF)
- Validate and allowlist all URLs before making server-side HTTP requests.
- Never expose internal Cloudflare binding URLs or Supabase service URLs to client input.

---

## 11. Code Quality Gates

Before every pull request is merged, the following must pass:

- [ ] `yarn lint` — no ESLint errors or warnings
- [ ] `yarn tsc --noEmit` — no TypeScript errors
- [ ] All new UI components tested at 375 px, 768 px, 1440 px viewports
- [ ] No `any` types introduced
- [ ] No secrets or API keys in source code
- [ ] RLS policies written and reviewed for new Supabase tables
- [ ] Server Actions validate inputs with Zod
- [ ] Accessibility: interactive elements have `aria-label` or visible label; images have `alt`

---

## 12. Environment Variables

| Variable | Required | Scope | Purpose |
|----------|----------|-------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | ✅ | Public | Supabase anon/publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | Server-only | Admin operations (never expose to client) |

**Rules:**
- Variables prefixed `NEXT_PUBLIC_` are exposed to the browser — never put secrets there.
- Document all variables in `.env.example` with descriptions but no real values.
- Access server-only variables only within Server Components, Route Handlers, or Server Actions.

---

## 13. Git & Collaboration

- **Conventional Commits**: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`, `perf:`.
- Branch naming: `feat/short-description`, `fix/issue-number-short-desc`.
- No direct pushes to `main`; all changes via pull request with at least one reviewer.
- Keep commits atomic and focused; one logical change per commit.

---

## 14. References

- [Next.js 15 Docs](https://nextjs.org/docs)
- [OpenNext Cloudflare Docs](https://opennext.js.org/cloudflare)
- [Supabase SSR Docs](https://supabase.com/docs/guides/auth/server-side)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [WCAG 2.1 AA Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
