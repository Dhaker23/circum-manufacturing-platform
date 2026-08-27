# Phase 1 — Implementation Scope & Clarifications

> **Gate A (UX Preview) approved.** This document defines the Phase 1 implementation scope and the explicit boundaries between **preview/demo behavior** (Gate A) and **production behavior** (Gate B).
>
> Ratified by the owner's "GATE A APPROVED / PREPARE PHASE 1 IMPLEMENTATION" decision. Branch: `phase-01/identity-rbac` (off `glm5.2-development`).

---

## Explicit clarifications (A–E)

### A. Sign-in / session behavior is PREVIEW ONLY

The sign-in screen and session state demonstrated in the Gate A preview use a **client-side zustand store** (`src/lib/demo/data.ts` → `useSession`). This is **not production authentication**.

- ❌ No password verification.
- ❌ No JWT/session token.
- ❌ No `middleware.ts` route protection.
- ❌ No httpOnly secure cookie.

**Phase 1 implementation (Gate B) must replace this with:**
- next-auth v4 (Credentials provider) — per ADR-0002/ADR-0004.
- JWT sessions (httpOnly, secure, sameSite).
- `middleware.ts` protecting every `/api/*` route and authenticated page.
- Real `User` records in PostgreSQL with hashed passwords (bcrypt/argon2).

### B. Role switching / RBAC behavior is PREVIEW ONLY

The role-aware navigation in the preview uses a **client-side `navForRole(roleId)` map** (`src/components/circum/app-shell.tsx`). This is **not authorization** — it only hides/shows nav items. A client-side map can be bypassed by anyone.

- ❌ Does not enforce API access.
- ❌ Does not scope database queries.
- ❌ Can be modified in the browser devtools.

**Phase 1 implementation (Gate B) must enforce authorization server-side:**
- `requirePermission(action, module, scope)` guard in every API route.
- Prisma `where` clauses augmented with the user's site/department grants (data scoping).
- Controlled state transitions verify the caller holds the specific action permission for the entity's scope.
- Client navigation remains role-aware (UX), but it is **never** the authorization boundary.

### C. Batch Review workflow stepper is PREVIEW/DEMO ONLY in Phase 1

The `WorkflowStepper` showing "Ready → Review → Approve → Release" on the Command Center is a **visual demo** of the workflow concept. It is wired to **no real data**.

- ❌ Phase 1 does NOT implement batch review, batch release, or disposition.
- ❌ Phase 1 does NOT create `BatchReview`, `ReleaseDecision`, or related entities.
- ❌ The `WorkflowStepper` component remains in the design system (reusable), but no batch-review state machine is built.

**Batch review / release / disposition is Phase 9 scope** (per the PRD §20 roadmap and ADR-0005). It must not appear as a functional feature before then.

### D. No cross-phase quality / AI features

Phase 1 implements **only** Identity, Organization, Sites, Departments, Roles, Permissions, Authentication, and Audit. The following are **strictly forbidden** in Phase 1 and belong to their assigned future phases:

| Forbidden in Phase 1 | Assigned phase |
|---|---|
| AI assistant / Copilot / RAG | Phase 12 |
| QMS release / batch disposition | Phase 9 |
| CAPA closure | Phase 6 |
| Controlled approval (documents, changes, deviations) | Phases 6–7 |
| Any quality decision (spec override, result approval, release) | Phases 5–9 |
| NCR / Deviation / RCA creation | Phase 6 |
| Equipment / maintenance / calibration | Phase 8 |
| Lean / OEE / VSM / A3 / Kaizen | Phase 10 |
| Traceability genealogy (beyond identity scoping) | Phase 4 |

The `WorkflowStepper`, `KpiCard`, `StatusChip`, and other design-system components may appear in the Phase 1 UI as **visual placeholders** demonstrating the design system, but they must not be wired to real non-identity workflows.

### E. Phase 1 branch contains only Phase 1 scope

The `phase-01/identity-rbac` branch:
- Inherits the approved baseline (scaffold + Phase 0 docs + Phase 1 UX preview) from `glm5.2-development`.
- Adds Phase 1 implementation work: PostgreSQL schema, next-auth, RBAC policy, audit writer, real data flow, tests.
- Does **not** include Phase 2+ feature code (product/BOM/work-order/quality/lean entities are not created).
- Does **not** modify `main` (no push, no merge to `main` without owner approval — per ADR-0006).

---

## Phase 1 implementation scope

### Functional areas (PRD §20, Phase 1)

1. **Identity** — User authentication (next-auth v4, Credentials provider, JWT sessions).
2. **Organization** — Tenant (single-tenant per owner decision 3), the owning organization.
3. **Sites** — Physical manufacturing locations (3 demo sites: TN/FR/CH).
4. **Departments** — Functional units within a Site (Production, Quality, Lab, Maintenance, Warehouse, Validation, Lean, Administration).
5. **Roles** — 19 configurable roles per PRD §3 (Super Administrator → Executive Viewer).
6. **Permissions** — Granular rights: `module.action` (e.g. `user.create`, `batch-review.approve`).
7. **Authentication** — Sign-in, sign-out, session management, password hashing.
8. **Audit** — Immutable `AuditEvent` records for every controlled action.

### Architecture (per ADR-0002 — owner decision 2)

```
Presentation (src/app)  →  API (src/app/api, thin, Zod in/out, auth+RBAC guard)
                          →  Application Services (src/server/services: auth, rbac, audit)
                             →  Domain (src/server/domain: state machines, invariants)
                                →  Infrastructure (src/server/infrastructure: db, rbac-policy, audit-store)
                                   →  PostgreSQL
```

Critical business logic must not live only in the UI. The approved CIRCUM UX from Gate A is preserved — no redesign unless a real implementation constraint requires it.

### RBAC model (per ADR-0004 — owner decision 4)

```
User ──< UserRole >── Role ──< RolePermission >── Permission
                                                      │
                                                      ▼
                                             Scope (Site + Department + Module + Action)
```

- **Scope** = 4-tuple: `(Site, Department, Module, Action)`.
- Authorization flow: route protection (`middleware.ts`) → permission check (`requirePermission`) → data scoping (Prisma `where`) → transition guard (for state changes).
- 19 seeded roles, each with a default permission set; site administrators can adjust grants within their site (audited).

### Authentication (per ADR-0002/ADR-0004)

- next-auth v4, Credentials provider (local-first, factory LAN).
- JWT sessions: httpOnly, secure, sameSite=Lax.
- Password hashing: bcrypt (or argon2).
- `middleware.ts` protects every `/api/*` route and authenticated page.
- Sign-out clears the session and redirects to sign-in.
- The Gate A sign-in screen is preserved; the zustand `useSession` store is replaced by next-auth's `useSession`.

### Database (per ADR-0001 — owner decision 1)

- **PostgreSQL** from Phase 1 onward. Do not build the CIRCUM domain on SQLite.
- Prisma schema (`prisma/schema.prisma`) with `postgresql` provider.
- Versioned migrations (`prisma migrate dev`) — not `db push` (validation evidence).
- `DATABASE_URL` from `.env` (gitignored, per ADR-0007). `.env.example` documents required vars.
- Phase 1 entities: `User`, `Role`, `Permission`, `RolePermission`, `UserRole`, `Site`, `Department`, `AuditEvent`.
- SQLite file `db/custom.db` untracked (per ADR-0007).
- Deterministic DEMO/TEST seed via `prisma/seed.ts`.

### Testing (per owner decision 10)

| Level | Framework | Scope |
|---|---|---|
| Unit | Vitest | RBAC policy, state machines, audit writer, password hashing |
| Integration | Vitest | Service-layer + Prisma (test DB) |
| API | Vitest + supertest-style | REST routes, Zod in/out, auth, RBAC |
| Database | Vitest + Prisma test DB | Constraints, transactions, migrations |
| Authorization | Vitest | Role × Action × Scope matrix |
| Workflow | Vitest | Sign-in/sign-out/session transitions |
| UI | Vitest + Testing Library | Component rendering, states |
| E2E | Playwright | Sign-in → authenticated → sign-out; permission-denied; FR/EN/AR; RTL; responsive |

TDD where appropriate: RED → GREEN → REFACTOR → REGRESSION. Never weaken tests to pass a build (Master Prompt §19).

### Audit (per owner decision + Master Prompt §17)

Every controlled action records:
- **User** — who performed the action.
- **Action** — what was done (e.g. `user.create`, `role.update`).
- **Entity** — what entity was affected (type + id).
- **Timestamp** — when (UTC ISO-8601).
- **Previous value/state** — before.
- **New value/state** — after.
- **Reason** — why (user-provided).
- **Session/IP** — session id + IP address where available.

`AuditEvent` is **immutable** — normal users cannot edit/delete audit history (enforced by DB constraints + application layer). The Gate A audit viewer screen is preserved; it will read from the real `AuditEvent` table.

### Security (per owner decision + Master Prompt §16)

- Authorization enforced **server-side**. Never trust client-side role state.
- `requirePermission(action, module, scope)` guard in every API route.
- Input validation via Zod on every request (shared with client).
- Passwords hashed (bcrypt/argon2), never stored in plaintext, never logged.
- `.env` gitignored (per ADR-0007); `.env.example` is the template.
- No secrets, tokens, or credentials in source code or commits.
- The `db.ts` query logging is gated to `warn`/`error` only (per ADR-0008 H3).

---

## Preservation of approved UX

The Gate A approved UX (per `docs/phase-previews/phase-01.md`) is preserved:
- CIRCUM design system (navy sidebar, blue primary, semantic statuses, KPI cards).
- AppShell, sign-in screen, Command Center, User/Role/Permission/Audit/Org admin screens.
- FR/EN/AR + Arabic RTL.
- Loading/empty/error/permission-denied/success/workflow states.
- Role-aware navigation (client-side, as UX layer — server enforces the real boundary).

The only UX change in Phase 1 implementation: the zustand `useSession` store is replaced by next-auth's `useSession`. The sign-in form posts to the next-auth credentials endpoint instead of the demo store. All other screens remain visually identical, now wired to real PostgreSQL data.

If a real implementation constraint requires a UX change, it will be documented as an ADR and flagged to the owner before proceeding.

---

## Phase 1 exit criteria (Gate B)

Before Phase 1 can be declared complete:
- PostgreSQL provisioned; Prisma schema migrated; seed runs cleanly.
- next-auth sign-in/sign-out/session working with real `User` records.
- RBAC `requirePermission` enforced server-side on every API route.
- `AuditEvent` written for every controlled action; audit viewer reads real data.
- All required tests pass (unit/integration/API/database/authorization/workflow/UI/E2E).
- Regression suite green.
- Browser review: FR/EN/AR + RTL + responsive (desktop/tablet) + permission boundaries + audit behavior.
- Phase Validation Report produced (per PRD §23).
- `PHASE GATE STATUS: READY FOR OWNER REVIEW`.
- No merge to `main` without owner approval.
