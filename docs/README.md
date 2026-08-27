# CIRCUM — Documentation Index

This directory holds the CIRCUM project documentation required by the PRD (§18) and Master Prompt (§24).

## Structure

| Path | Purpose |
|---|---|
| `docs/PRD/` | Product Requirements (references the authoritative source documents) |
| `docs/architecture/` | Architecture overview and phase decision records |
| `docs/adr/` | Architecture Decision Records (numbered, immutable once Accepted) |
| `docs/validation/` | Per-phase validation reports (phase-XX.md) |
| `docs/testing/` | Testing strategy, plans, and results |
| `docs/operations/` | Deployment, backup, recovery, observability runbooks |
| `docs/api/` | API contracts (OpenAPI where applicable) |
| `docs/user-guides/` | Role-based user guides |
| `docs/ui-ux/` | Design system, screen inventory, preview records |
| `docs/phase-previews/` | Per-phase UX preview records (phase-XX.md) |
| `docs/git/` | Branch strategy, commit conventions, sync evidence |

## Root files

| File | Purpose |
|---|---|
| `CONTEXT.md` | Living project context — read first when resuming work |
| `DOMAIN_GLOSSARY.md` | Domain terminology with resolved/proposed/pending status |

## Authoritative source documents (do not modify)

The three documents supplied by the owner are the source of truth:
- `upload/CIRCUM_MASTER_PRD_FINAL_COMPLETE.md` — PRD
- `upload/CIRCUM_GLM5.2_MASTER_PROMPT_FINAL_COMPLETE.md` — engineering process
- `upload/README_HANDOFF_COMPLETE.md` — operating model

These are referenced by `docs/PRD/README.md` but not duplicated.

## ADR index

| ADR | Title | Status |
|---|---|---|
| [0001](adr/0001-stack-and-database.md) | Stack and Database Direction (PostgreSQL + modular Next.js) | Accepted |
| [0002](adr/0002-modular-architecture.md) | Modular Layered Architecture | Accepted |
| [0003](adr/0003-api-strategy-rest-zod.md) | API Strategy — REST + Zod | Accepted |
| [0004](adr/0004-rbac-model.md) | RBAC Model — User → Role → Permission → Scope | Accepted |
| [0005](adr/0005-traceability-model.md) | Traceability Model — Explicit Relationships + Controlled TraceLink | Accepted |
| [0006](adr/0006-github-workflow.md) | GitHub Workflow — Branches, Commits, Merge Gates | Accepted |
| [0007](adr/0007-database-file-and-seed.md) | Database File Tracking and Seed Strategy | Accepted |
| [0008](adr/0008-phase-0-hygiene.md) | Phase 0 Technical Hygiene | Accepted |
| [0009](adr/0009-kpi-governance.md) | KPI Dictionary Governance | Accepted |
| [0010](adr/0010-live-preview-gates.md) | Live Preview Approval Gates | Accepted |
| [0011](adr/0011-pglite-development-runtime.md) | PGlite Development Runtime for PostgreSQL-First Implementation | Accepted |

## Current phase

Phase 1 — Identity & Administration (implementation, Slice 1: PostgreSQL + Prisma foundation). See `docs/architecture/phase-1-implementation-scope.md` and `docs/adr/0011-pglite-development-runtime.md`.
