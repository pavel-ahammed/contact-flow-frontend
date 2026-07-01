<p align="center">
  <img src="public/contact-flow-logo.png" alt="ContractFlow" width="88" />
</p>

<h1 align="center">ContractFlow</h1>

<p align="center">
  A premium freelance marketplace and contract/escrow platform — client + talent
  workspaces, milestone-based contracts, escrow wallet, disputes, messaging, and
  an admin console — built as a fully-featured, frontend-only Next.js application.
</p>

---

## Overview

ContractFlow is a production-quality SaaS UI for a freelance marketplace with
built-in escrow, contract management, and dispute resolution — in the spirit of
Upwork/Deel/Wise combined. The entire app is **frontend-only**: every screen is
wired to local, typed mock data in `src/data/`, with all interactions handled
via React state. There is no backend, database, API layer, or third-party data
fetching — this repo is meant as a complete, navigable design/UX reference and
component library that a real backend could be plugged into later.

A local **role switcher** (Client / Talent / Admin) lets you explore all three
workspaces without authentication.

## Key Features

### 🏠 Marketing site
Home, Features, How it Works, Pricing (with plan comparison + monthly/annual
toggle), Security, About, Contact, Terms, and Privacy — fully responsive
public pages with a shared header/footer.

### 🔐 Auth & onboarding
Sign in / sign up, forgot/reset password, email verification, two-factor
challenge, and multi-step guided onboarding flows for both **Client** and
**Talent** accounts.

### 📁 Client workspace
- Project dashboard with KPIs, activity, and shortcuts
- Post/edit projects, manage listings (grid & table views, filters, search)
- Review incoming proposals, side-by-side proposal comparison, hire flow
- Talent discovery and searchable freelancer profiles
- Client analytics (spend, hiring funnel, project outcomes)

### 💼 Talent workspace
- Find-work feed with filters and saved searches
- Proposal submission flow with an AI writing assistant (mock)
- My Proposals tracker, public profile management + live preview
- Talent analytics (earnings, win rate, activity)

### 📄 Contracts & milestones
Full milestone lifecycle UI — fund, start, submit deliverable, request
revision, approve, and release payment — with role-aware actions and
confirmation modals for Client, Talent, and Admin perspectives.

### 💬 Messaging
Conversation UI with a desktop split view and a distinct full-screen mobile
chat flow, attachments, and unread badges.

### 💰 Wallet & payments
Balance overview, transaction history, payment method & withdrawal method
management, and a guided withdrawal flow — all backed by mock ledger data.

### ⚖️ Disputes
Open a dispute, track status, and resolve through role-aware detail views
(client, talent, and admin resolution actions).

### 🛠️ Admin console
Platform overview, user management & moderation, project moderation, contract
oversight, payments & withdrawal review/approval, dispute queue, reports, and
platform-wide analytics.

### ⚙️ Settings
Account, security, billing, notifications, privacy, and appearance
(light/dark theme) — per-user preference screens for every role.

### 🎨 Design system
- Light & dark mode with CSS-variable design tokens (Tailwind v4, class-based
  dark mode)
- Reusable UI primitives: buttons, dialogs, drawers, dropdowns, data tables,
  toasts, command palette (⌘K), skeleton loaders, empty states
- Lightweight custom SVG charts (area, bar, donut, funnel, sparkline) — no
  charting library dependency
- Fully responsive layouts: sidebar → mobile drawer, tables → cards, filter
  drawers, bottom navigation
- Accessible, keyboard-navigable components with strict TypeScript (no `any`)

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | [Next.js](https://nextjs.org) 16 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| UI | React 19 |
| Styling | Tailwind CSS v4 (CSS-based config, design tokens) |
| Icons | [Lucide](https://lucide.dev) |
| Linting/Formatting | [Biome](https://biomejs.dev) |
| Data | Local, typed mock data (`src/data/`) — no network requests |

> **Note:** This is intentionally a frontend-only prototype. There is no API
> layer, database, authentication service, payment gateway, or WebSocket
> connection — all state is local to the browser session.

## Project Structure

```
src/
├─ app/
│  ├─ (marketing)/     # Public marketing pages
│  ├─ (auth)/          # Sign in/up, onboarding, password reset, 2FA
│  └─ (app)/           # Authenticated app shell
│     ├─ client/       # Client dashboard, projects, proposals, talent search
│     ├─ talent/       # Talent dashboard, find-work, proposals, profile
│     ├─ admin/        # Admin console (users, moderation, payments, reports)
│     ├─ contracts/    # Contract + milestone management
│     ├─ messages/     # Conversations & chat
│     ├─ wallet/       # Balance, transactions, payment/withdrawal methods
│     ├─ disputes/     # Dispute list, detail, resolution
│     ├─ notifications/
│     └─ settings/
├─ components/
│  ├─ ui/              # Reusable primitives (button, dialog, table, etc.)
│  ├─ layout/          # App shell: sidebar, header, notification dropdown
│  ├─ shared/          # Cross-feature components (logo, command palette…)
│  ├─ charts/          # Custom SVG chart components
│  ├─ marketing/       # Marketing site sections
│  └─ providers/       # Theme, session/role, toast, demo-state context
├─ data/                # Typed mock data (users, projects, contracts…)
├─ types/                # Domain type definitions
├─ lib/                  # Formatting/date/status utilities
└─ config/               # Navigation config per role
```

## Getting Started

Install dependencies and start the dev server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Use the role switcher in
the app shell to preview the Client, Talent, and Admin experiences.

### Scripts

```bash
pnpm dev      # Start the dev server (Turbopack)
pnpm build    # Production build (type-checks + prerenders all routes)
pnpm start    # Serve the production build
pnpm lint     # Run Biome checks
pnpm format   # Format with Biome
```

## Design Notes

- Dark mode is class-based (`.dark`) and toggled via the appearance settings
  or theme provider; preference persists to `localStorage`.
- Dates/relative-time formatting use a fixed reference timestamp so
  server-rendered and client-rendered output always match (no hydration
  mismatches).
- All demo mutations (marking notifications read, approving milestones,
  saving talent, etc.) are held in React context/state and reset on reload.
