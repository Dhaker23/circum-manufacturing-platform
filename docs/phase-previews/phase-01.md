# Phase 1 — UX Preview Record

> Per [ADR-0010](../adr/0010-live-preview-gates.md). This is the **UX Preview** (Gate A) for Phase 1 — Identity & Administration.

## Phase objective

Establish the CIRCUM application shell, design system foundation, and the Phase 1 Identity & Administration UX surface (sign-in, session states, command center shell, role-aware navigation, site/department selectors, user/role administration, permission matrix, audit viewer) with deterministic DEMO/TEST data — **before** backend/database/auth implementation.

**No Phase 1 functionality is implemented.** This is UX only.

## Preview URL / route

- **Route:** `/` (the single user-visible route per project rules)
- **Mechanism:** `/` hosts a Phase Selector (Phase 0 → 14). Clicking "Phase 1 — Identity & Administration" → "Start preview" enters the sign-in flow → sign in → Command Center shell with role-aware navigation.
- **Dev server:** `bun run dev` on port 3000 (running, `GET / → 200`)
- **Browser preview:** accessible via the IDE Preview Panel / Caddy gateway `:81`

## Screens included

| # | Screen | States demonstrated |
|---|---|---|
| 1 | Phase Selector | desktop, tablet, FR/EN/AR, RTL, theme toggle, language switcher, PREVIEW/DEMO banner |
| 2 | Sign-in | session (signed-out), username/password inputs, password visibility toggle, remember-me, demo role quick-switcher (6 roles), forgot-password link |
| 3 | Command Center (Plant Manager) | KPI cards (4), Alerts panel, Action Queue panel, Batch Review workflow stepper |
| 4 | Command Center (Operator) | least-privilege nav (Command Center only), KPI cards |
| 5 | Command Center (Super Admin) | full nav (12 items) including Administration group |
| 6 | User Administration | table (21 demo users), search, status filters (all/active/pending/disabled), avatar+name+email+role+status+lastLogin, edit/deactivate actions |
| 7 | Role Administration | role cards (19 roles), system badge, user count, permission count |
| 8 | Permission Matrix | role × module × action grid (31 permissions × 7 sample roles), full/partial/none indicators |
| 9 | Audit Viewer | event table (12 audit events), timestamp, actor+IP, action code, entity, previous→new state, reason |
| 10 | Organization | sites (3) + departments (8) cards |
| 11 | Sign-out | returns to Phase Selector (session cleared) |

## User roles represented

All 19 PRD §3 roles seeded as demo data; quick-switcher exposes 6 (Super Administrator, Site Administrator, Plant Manager, Production Manager, Production Planner, Shift Supervisor). Email-based sign-in supports all 21 demo users (incl. Operator, Auditor, Executive Viewer, etc.).

Role-aware navigation verified:
- **Plant Manager** → Command Center, Production, Quality, Lean, Analytics (5 groups)
- **Operator** → Command Center only (least privilege)
- **Super Administrator** → all 12 nav items including Administration (Users, Roles, Permission matrix, Audit, Organization)
- **Auditor** → Command Center, Traceability, Administration (Audit only) — read-only evidence access

## Demo data (deterministic, clearly labeled)

| Dataset | Count | Source |
|---|---|---|
| Sites | 3 (DEMO TN/FR/CH) | `DEMO_ORG.sites` |
| Departments | 8 | `DEMO_ORG.departments` |
| Roles | 19 (all PRD §3 roles) | `DEMO_ROLES` |
| Users | 21 (1 per role + extra operator + pending + disabled) | `DEMO_USERS` |
| Permissions | 31 (module × action) | `DEMO_PERMISSIONS` |
| Audit events | 12 | `DEMO_AUDIT_EVENTS` |
| KPI cards | 4 | `DEMO_KPIS` |
| Alerts | 3 | `DEMO_ALERTS` |
| Action queue | 4 | `DEMO_ACTION_QUEUE` |

All data is synthetic, prefixed `DEMO`, and labeled via the `PreviewBanner` component on every screen. No real Circum data.

## Responsive verification

| Viewport | Width | Result |
|---|---|---|
| Desktop | 1440×900 | ✅ Full sidebar + header; all screens render correctly |
| Tablet | 768×1024 | ✅ Sidebar hidden, mobile menu (hamburger) appears, header adapts, tables horizontally scroll |

## FR / EN / AR verification

| Locale | Result |
|---|---|
| English (default) | ✅ All strings render in EN |
| Français | ✅ "Sélecteur de phase", "Connexion", "Centre de Commande", "Utilisateurs", "Rôles", "Journal d'audit", etc. |
| العربية | ✅ "محدد المرحلة", "تسجيل الدخول", "مركز القيادة", "المستخدمون", "الأدوار", "سجل التدقيق", etc. |

Language switching via header dropdown (Globe icon) and Phase Selector top bar (FR/EN/AR pills). Locale persisted to `localStorage` (`circum-locale`).

## RTL verification

| Check | Result |
|---|---|
| `dir="rtl"` on root wrapper | ✅ Applied when locale=ar |
| Logical properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`) | ✅ Used throughout (sidebar, header inputs, table cells, icons) |
| Sidebar position | ✅ Flips to right side in RTL |
| Icon direction | ✅ Arrow icons flip (`rtl:rotate-180`) |
| Text alignment | ✅ Right-aligned in RTL |

Verified via `document.querySelector('[dir]').getAttribute('dir') === "rtl"` and screenshot `preview-8-arabic-rtl.png`.

## Accessibility verification

| Check | Result |
|---|---|
| Semantic HTML (`<header>`, `<main>`, `<nav>`, `<aside>`) | ✅ |
| ARIA labels on icon-only buttons (`aria-label`, `aria-label="toggle password visibility"`) | ✅ |
| Heading hierarchy (h1 → h2 → h3) | ✅ |
| Focus-visible outlines (`outline: 2px solid var(--ring)`) | ✅ |
| Keyboard navigation (Tab through nav, inputs, buttons) | ✅ |
| `role="status"` on success banners | ✅ |
| Screen-reader-only titles (`sr-only` on SheetTitle) | ✅ |
| Color contrast (WCAG AA) — navy sidebar, blue primary, semantic statuses | ✅ OKLCH tokens tuned for contrast |
| `tabular-nums` on KPI values and timestamps | ✅ |

## Console / network verification

| Check | Result |
|---|---|
| Console errors | ✅ None (after fixing SheetTrigger-outside-Sheet bug) |
| Console warnings | ✅ Only dev-only (React DevTools suggestion, HMR) |
| Network errors | ✅ None (all requests 200) |
| Hydration mismatches | ⚠️ Minor: persisted locale store hydrates after first render (EN shows briefly before FR/AR on reload). Acceptable for preview; Phase 1 backend will use next-intl middleware to fix this properly. |
| Page errors (agent-browser `errors`) | ✅ None |

## States verification (per ADR-0010)

| State | Demonstrated on | Mechanism |
|---|---|---|
| Loading | User admin, Role admin, Audit viewer | Skeleton rows / spinner (PREVIEW STATE CONTROLS panel) |
| Empty | User admin, Role admin, Audit viewer | EmptyState component with guidance |
| Error | User admin, Role admin, Audit viewer | ErrorState component with retry button |
| Permission denied | Admin screens (when Operator/Plant Manager accesses admin) | PermissionDeniedState component (Lock icon + message) |
| Success | User admin (New user), Role admin (New role) | SuccessBanner component |
| Workflow states | Command Center (Batch Review stepper) | WorkflowStepper (Ready → Review → Approve → Release) |
| Signed-out | Phase Selector (after sign-out) | Session store cleared → returns to selector |

The PREVIEW STATE CONTROLS panel (clearly labeled, dashed border) lets the owner toggle ready/loading/empty/error on the current admin screen.

## Design decisions

1. **CIRCUM design tokens** (per ADR-0008 H4): CSS-first OKLCH in `globals.css` `@theme inline`. Removed legacy `hsl(var(--x))` mapping from `tailwind.config.ts`. Added: `--circum-navy`, `--circum-navy-deep`, `--circum-blue`, `--circum-blue-soft`, `--success/warning/critical/info/neutral`, `--kpi-positive/negative`.
2. **Navy sidebar** (`--sidebar: oklch(0.28 0.04 260)`) with blue active state (`--sidebar-primary`).
3. **Blue primary** (`--primary: oklch(0.55 0.18 255)`) per PRD §14.1 explicit request.
4. **shadcn/ui as primitive layer** — reused existing ~50 components; built CIRCUM layer on top (`src/components/circum/`): AppShell, KpiCard, StatusChip, WorkflowStepper, FilterBar, EmptyState, ErrorState, PermissionDeniedState, LoadingState, SuccessBanner, PreviewBanner.
5. **i18n** — lightweight zustand-persisted locale store + `useT()` hook (Phase 1 backend will replace with next-intl middleware + providers). FR/EN/AR messages in `src/lib/i18n/messages.ts`.
6. **Theme** — zustand-persisted `light`/`dark`; `.dark` class applied to root wrapper.
7. **RTL** — `dir` attribute on root + Tailwind logical properties (`ps/pe/ms/me/start/end`) throughout. No hardcoded left/right.
8. **Session simulation** — `useSession` zustand store (no real auth; Phase 1 backend will use next-auth).
9. **Role-aware navigation** — `navForRole(roleId)` returns allowed nav groups per a role-access map (simplified for preview; Phase 1 backend will use the RBAC policy from ADR-0004).
10. **PreviewBanner** — visible `PREVIEW · DEMO/TEST` marker on every authenticated screen.
11. **Phase Selector** — the `/` route hosts a Phase 0 → 14 selector so the owner can navigate to any phase's preview (per ADR-0010). Phase 0 = complete (discovery), Phase 1 = preview (clickable), Phases 2–14 = pending (disabled).

## Component / design-system changes

New files in `src/components/circum/`:
- `status.ts` — severity → class mapping, priority → severity, userStatusSeverity
- `status-chip.tsx` — semantic chip with dot
- `kpi-card.tsx` — numerical hierarchy + trend + icon
- `empty-state.tsx` — empty with guidance + icon + action
- `error-state.tsx` — recoverable error with retry
- `permission-denied-state.tsx` — 403 surface
- `loading-state.tsx` — spinner + skeleton rows
- `workflow-stepper.tsx` — state-machine visual
- `success-banner.tsx` — confirmation
- `filter-bar.tsx` — compact filter row + pills
- `preview-banner.tsx` — PREVIEW/DEMO marker
- `app-shell.tsx` — navy sidebar + header + role-aware nav + site/dept/lang/theme/notifications/user menu
- `sign-in-screen.tsx` — sign-in with demo role quick-switcher
- `phase1-preview.tsx` — Command Center + User/Role/Permission/Audit/Org admin screens + PREVIEW STATE CONTROLS

New files in `src/lib/`:
- `i18n/messages.ts` — FR/EN/AR message dictionaries
- `i18n/locale-store.ts` — zustand-persisted locale
- `i18n/use-t.ts` — translation hook
- `theme/theme-store.ts` — zustand-persisted theme
- `demo/data.ts` — deterministic DEMO/TEST data + useSession store

Modified files:
- `src/app/globals.css` — CIRCUM design tokens (OKLCH CSS-first)
- `src/app/layout.tsx` — CIRCUM metadata
- `src/app/page.tsx` — Phase Selector + sign-in flow + Phase 1 preview
- `tailwind.config.ts` — removed legacy hsl() mapping (CSS-first)
- `next.config.ts` — ignoreBuildErrors=false, reactStrictMode=true, allowedDevOrigins
- `tsconfig.json` — noImplicitAny=true
- `src/lib/db.ts` — query logging gated to warn/error only

## Known limitations

> **See [docs/architecture/phase-1-implementation-scope.md](../architecture/phase-1-implementation-scope.md) for the full Phase 1 implementation scope and the explicit preview-vs-production boundary (clarifications A–E).**

1. **No real authentication** — session is a zustand store, not next-auth. Phase 1 implementation (Gate B) will add next-auth v4 with Credentials provider + JWT sessions + `middleware.ts`. **(Clarification A)**
2. **No real database** — all data is in-memory DEMO/TEST. Phase 1 implementation will add PostgreSQL + Prisma schema (User/Role/Permission/UserRole/RolePermission/Site/Department/AuditEvent).
3. **No real RBAC enforcement** — role-access is a client-side map for preview. Phase 1 implementation will add `requirePermission(action, module, scope)` server-side guard. **(Clarification B)**
4. **Locale hydration** — persisted locale hydrates after first render (EN flashes briefly on reload when locale=ar/fr). next-intl middleware in Phase 1 will fix this.
5. **Permission Matrix** shows 7 sample roles (not all 19) for readability — full matrix in Phase 1 will be paginated/filterable.
6. **No real audit trail writes** — audit events are static demo data. Phase 1 will wire the audit writer.
7. **Batch Review workflow stepper is PREVIEW/DEMO ONLY** — no batch release/disposition implemented in Phase 1. That is Phase 9 scope. **(Clarification C)**
8. **No AI, QMS release, CAPA closure, controlled approval, or quality decision** implemented — these belong to their assigned future phases. **(Clarification D)**
9. **Phase Selector** — Phases 2–14 are disabled/pending (correctly; they don't exist yet).
10. **PREVIEW STATE CONTROLS panel** is preview-only and clearly labeled; it will not exist in production.

## Owner decision

- **Awaiting UX Preview Approval (Gate A).**
- If approved → proceed to Phase 1 implementation (Gate B): PostgreSQL provisioning, Prisma schema, next-auth, RBAC policy, audit writer, real data flow, tests (Vitest + Playwright), phase gate.
- If changes required → revise the preview first per ADR-0010.

## Revision history

| Rev | Date | Change |
|---|---|---|
| 0.1 | Phase 1 UX Preview | Initial preview built. Sign-in + Command Center shell + User/Role/Permission/Audit/Org admin screens + all states + FR/EN/AR + RTL + desktop/tablet. No backend. |
