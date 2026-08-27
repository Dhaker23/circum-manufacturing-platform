# Phase 0 — Consolidated Owner Decisions

> This document records the 11 owner decisions that conditionally approve Phase 0 and gate Phase 1.
> Each decision is ratified by an ADR (linked). No code changes were made in this turn — only documentation and ADRs.

**Phase 0 status:** Conditionally approved → decisions incorporated → awaiting final owner approval.

---

## Decision 1 — Database: PostgreSQL from Phase 1

**Decision:** Use PostgreSQL as the target database from Phase 1 onward. Do not build the CIRCUM domain on SQLite and migrate later. SQLite may remain only as a disposable scaffold artifact during the transition.

**Ratified by:** [ADR-0001](../adr/0001-stack-and-database.md)

**Execution timing:** First Phase 1 setup task — provision PostgreSQL, update `prisma/schema.prisma` datasource, replace demo `User`/`Post` models with CIRCUM identity schema, run `prisma migrate dev --name init`.

---

## Decision 2 — Architecture: Modular Next.js (no FastAPI unless justified)

**Decision:** Use a modular Next.js architecture: Presentation → API → Application Services → Domain → Infrastructure → PostgreSQL. Do not introduce FastAPI unless a concrete Phase 12/13 requirement justifies it.

**Ratified by:** [ADR-0002](../adr/0002-modular-architecture.md)

**Execution timing:** Phase 1 — establish `src/server/{services,domain,infrastructure}/` directory structure alongside the existing `src/app/` and `src/lib/`.

---

## Decision 3 — API: REST + Zod

**Decision:** REST resource routes with Zod schemas shared between client and server.

**Ratified by:** [ADR-0003](../adr/0003-api-strategy-rest-zod.md)

---

## Decision 4 — RBAC: User → Role → Permission → Scope

**Decision:** Normalized RBAC graph. Scope must support at minimum: Site, Department, Module, Action.

**Ratified by:** [ADR-0004](../adr/0004-rbac-model.md)

**Execution timing:** Phase 1 — `User`, `Role`, `Permission`, `RolePermission`, `UserRole` tables; `requirePermission(action, module, scope)` guard; `middleware.ts` route protection.

---

## Decision 5 — Traceability: Explicit relationships primary, controlled TraceLink secondary

**Decision:** Use explicit domain relationships (FKs) as the primary traceability model. `TraceLink` may provide controlled cross-domain genealogy. Do not create an unrestricted generic graph.

**Ratified by:** [ADR-0005](../adr/0005-traceability-model.md)

**Execution timing:** Phase 4 — design explicit FK chain for the Digital Thread; introduce `TraceLink` only for non-FK impact relationships (e.g. NCR → affected entities).

---

## Decision 6 — GitHub: `glm5.2-development` + `phase-XX/<scope>`, no autonomous merge

**Decision:**
- Create `glm5.2-development` as the development integration branch.
- Use `phase-XX/<scope>` feature branches off `glm5.2-development`.
- Do **not** autonomously merge into `main`. Owner approval is required before any merge to `main`.

**Ratified by:** [ADR-0006](../adr/0006-github-workflow.md), [docs/git/workflow.md](../git/workflow.md)

**Execution timing:** First Phase 1 setup task — create `glm5.2-development` from `main`.

---

## Decision 7 — Database file: untrack `db/custom.db`, use seed data

**Decision:** Untrack `db/custom.db`. Add `db/*.db` to `.gitignore`. Use deterministic DEMO/TEST seed data instead.

**Ratified by:** [ADR-0007](../adr/0007-database-file-and-seed.md)

**Execution timing:** Phase 1 setup — `git rm --cached db/custom.db`, update `.gitignore`, create `prisma/seed.ts`.

---

## Decision 8 — Phase 0 hygiene (foundation, not features)

**Decision:** Resolve approved technical hygiene items before Phase 1 implementation:
- `typescript.ignoreBuildErrors = false`
- `reactStrictMode = true`
- `noImplicitAny = true`
- production database query logging disabled
- fix Tailwind/OKLCH configuration mismatch
- establish documentation skeleton
- establish ADR process

These are foundation/hygiene changes, not product-feature implementation.

**Ratified by:** [ADR-0008](../adr/0008-phase-0-hygiene.md)

**Execution timing:** First Phase 1 setup task (after final Phase 0 approval). Documentation skeleton + ADR process established **in this turn** (Phase 0).

---

## Decision 9 — KPI Governance: full KpiDefinition field set

**Decision:** `KpiDefinition` must include: definition, formula, sources, frequency, owner, target, thresholds, exclusions, drill-down, version, validation status, data quality/freshness status.

**Ratified by:** [ADR-0009](../adr/0009-kpi-governance.md)

**Execution timing:** Phase 11 (Analytics) — but the data contract is defined now so earlier phases can populate source data correctly.

---

## Decision 10 — Live Preview: two approval gates, full state matrix

**Decision:** Maintain two approval gates per phase:
- **A. UX Preview Approval** (before implementation)
- **B. Implemented Phase Validation Approval** (after validation)

Every phase must have a browser-visible preview with: desktop, tablet, FR, EN, AR/RTL, loading, empty, error, permission-denied, success, workflow states, DEMO/TEST data.

**Ratified by:** [ADR-0010](../adr/0010-live-preview-gates.md)

---

## Decision 11 — Phase boundary: documentation first, then STOP

**Decision:** Do not start Phase 1 implementation yet. First update the Phase 0 architecture/decision documentation with these owner decisions and create/update the relevant ADRs. Then report and STOP.

**Status of this decision:** ✅ Completed in this turn — this document + 10 ADRs + `CONTEXT.md` + `DOMAIN_GLOSSARY.md` + `docs/` skeleton created.

---

## Summary of what was done in this turn

| Action | Status |
|---|---|
| Created `docs/` skeleton (11 subfolders) | ✅ |
| Created `CONTEXT.md` | ✅ |
| Created `DOMAIN_GLOSSARY.md` (with PENDING terms flagged for Phase 2) | ✅ |
| Created `docs/README.md` (index + ADR index) | ✅ |
| Created `docs/architecture/overview.md` (target architecture) | ✅ |
| Created `docs/architecture/phase-0-decisions.md` (this file) | ✅ |
| Created ADRs 0001–0010 | ✅ |
| Created `docs/git/workflow.md` | ✅ |
| Created `docs/phase-previews/phase-00.md` (Phase 0 preview record) | ✅ |
| Created placeholder `README.md` in remaining docs subfolders | ✅ |

## What was NOT done (per decision 11)

- ❌ No code changes (`next.config.ts`, `tsconfig.json`, `db.ts`, `globals.css`, `tailwind.config.ts` unchanged)
- ❌ No `glm5.2-development` branch created
- ❌ No PostgreSQL install / Prisma schema change
- ❌ No `db/custom.db` untracking
- ❌ No Phase 1 feature implementation
- ❌ No git commits (working tree will show new untracked docs files only)

These actions are queued for the first Phase 1 setup step, contingent on final Phase 0 approval.
