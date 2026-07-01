# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Next.js version warning

This project uses **Next.js 16 / React 19**, which has breaking changes from older
versions. APIs, conventions, and file structure may differ from your training
data. Read the relevant guide in `node_modules/next/dist/docs/` before writing
Next.js code, and heed deprecation notices. (See `AGENTS.md`.)

## Commands

Package manager is **pnpm** (see `pnpm-lock.yaml` / `pnpm-workspace.yaml`).

```bash
pnpm dev      # Dev server (Turbopack) at http://localhost:3000
pnpm build    # Production build — type-checks + prerenders all routes
pnpm start    # Serve the production build
pnpm lint     # Biome check (lint + format + import-organize diagnostics)
pnpm format   # Biome format --write
```

There is **no test suite**. The build (`pnpm build`) is the primary
correctness gate: it runs the TypeScript type-checker (strict mode, no `any`)
and prerenders every route, so it catches most regressions.

## Architecture

ContractFlow is a **frontend-only** freelance-marketplace/escrow SaaS UI. There
is no backend, database, API layer, or network fetching — every screen is wired
to typed mock data in `src/data/`, and all interactions are React state. Treat
this as a navigable design/UX reference and component library. See `README.md`
for the full feature tour.

### Three roles, one app shell (no auth)

A local **role switcher** (Client / Talent / Admin) replaces authentication.
Role is the central axis of the app:

- `SessionProvider` (`src/components/providers/session-provider.tsx`) holds the
  current `role` and derives the active `user` via `DEMO_USER_IDS[role]` →
  `getUserOrThrow`. Persisted to `localStorage` under `cf-role`.
- `src/config/nav.ts` — `navByRole` maps each `Role` to its sidebar sections.
  Nav items may carry a `badgeKey` (`messages` | `notifications` | `disputes` |
  `withdrawals`).
- `useBadgeCounts` (`src/hooks/use-badge-counts.ts`) computes those badge
  numbers per role from mock data (admins see platform-wide queues; client/talent
  see their own).
- Many feature components render role-aware actions (e.g. milestone lifecycle
  buttons differ for client/talent/admin viewing the same contract).

### Route groups (`src/app/`)

- `(marketing)/` — public pages, own header/footer layout.
- `(auth)/` — sign in/up, onboarding, reset, 2FA.
- `(app)/` — authenticated shell. `layout.tsx` renders `<AppShell>`
  (sidebar + header + mobile nav). Subtrees: `client/`, `talent/`, `admin/`,
  `contracts/`, `messages/`, `wallet/`, `disputes/`, `notifications/`,
  `settings/`.

### Providers

`AppProviders` (`src/components/providers/index.tsx`) nests, outer→inner:
`ThemeProvider` → `SessionProvider` → `DemoStateProvider` → `ToastProvider` →
`CommandPaletteProvider`.

- `DemoStateProvider` holds all demo mutations (saved projects, shortlist, read
  notifications, saved talent) in `localStorage` via `useLocalStorage`. This is
  where "actions" persist; base entity data in `src/data/` is immutable.
- `ThemeProvider` — class-based dark mode (`.dark` on `<html>`), Tailwind v4.
  A blocking inline `themeScript` (injected in `src/app/layout.tsx`) applies the
  theme before paint to avoid a flash; `<html>` uses `suppressHydrationWarning`.

### Data layer (`src/data/`)

Each file exports a typed array plus lookup helpers and pre-filtered slices
(e.g. `users.ts` exports `users`, `getUser`, `getUserOrThrow`, `clients`,
`talents`, `admins`, `DEMO_USER_IDS`). Domain types live in `src/types/index.ts`.
Cross-entity queries are colocated with data (e.g. `getConversationsByUser`,
`getDisputesByUser`).

### Conventions

- Import alias `@/*` → `src/*`.
- `cn()` (`src/lib/utils.ts`) = `clsx` + `tailwind-merge`; use for conditional
  classes. Same file has all money/number/date/relative-time formatters.
- **SSR-stable time**: relative-time formatting uses a fixed `NOW` constant
  (`src/lib/utils.ts`) so server and client render identical strings — do not
  replace it with `new Date()`.
- Status → label/tone mapping is centralized in `src/lib/status.ts`
  (`getStatusMeta`, `statusConfig`); render via the `StatusBadge` component.
- UI primitives in `src/components/ui/`; charts are hand-rolled SVG in
  `src/components/charts/` (no charting library).
- Icons: `lucide-react` **1.22** — note it lacks brand icons.
- Biome caveat: `--unsafe` fixes can strip `role`/aria props; avoid it.
