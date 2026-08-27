# ADR-0002: Modular Layered Architecture

- **Status:** Accepted
- **Date:** Phase 0
- **Decision owner:** Circum Life Sciences owner (decision 2)
- **Supersedes:** none
- **Superseded by:** none

## Context

The PRD (§11) mandates the architecture:
`Presentation → API → Application Services → Domain Logic → Infrastructure → Database/Cache/Events`.
"Critical business logic must not live only in the UI."

The scaffold baseline places everything in `src/app/` (presentation) and `src/lib/db.ts` (infrastructure) with no application/domain separation.

## Decision

Adopt a modular Next.js architecture with explicit layering:

```
src/app/                    PRESENTATION  (App Router pages, layouts, client components)
src/app/api/                API           (thin REST controllers; Zod in/out; auth + RBAC guard)
src/server/services/        APPLICATION   (workflow engines, KPI evaluators, authorization, audit writer)
src/server/domain/          DOMAIN        (entities, state machines, invariants, business rules)
src/server/infrastructure/  INFRASTRUCTURE (Prisma db client, rbac policy store, audit store, i18n, ai client)
prisma/                     DATABASE      (schema, migrations, seed)
```

### Layer rules

- **Presentation** may only call the API (via fetch) or server actions. It must not import domain services directly.
- **API** routes are thin: parse + validate (Zod) → authorize (`requirePermission`) → call an application service → return. No business logic in routes.
- **Application services** orchestrate domain calls + infrastructure (db, audit). They own workflow transitions.
- **Domain** contains pure business rules: state machines, invariants, calculations. No I/O.
- **Infrastructure** implements persistence and external concerns (Prisma, audit store, AI client).

### Why no FastAPI

Owner decision 2: "Do not introduce FastAPI unless a concrete Phase 12/13 requirement justifies it." A single TypeScript stack reduces operational complexity, keeps type-sharing (Zod) between client and server, and is sufficient for the regulated QMS workflows through Phase 11.

## Consequences

- **Positive:** Clear separation of concerns; business logic is testable in isolation; audit/authorization is centralized; validation evidence is straightforward (logic is not hidden in UI).
- **Negative:** More directories and files than a flat scaffold; requires discipline to keep layers clean.
- **Neutral:** Server-only code lives under `src/server/` (not importable by client components); Next.js App Router supports this naturally via `"use server"` and `"server-only"` packages if needed.

## Alternatives considered

- **Flat architecture (everything in `src/app/`):** Rejected — violates PRD §11 "critical business logic must not live only in the UI" and makes validation evidence difficult.
- **Next.js + separate FastAPI service from Phase 1:** Rejected by owner decision 2 — premature.

## References

- Owner decision 2 (Architecture).
- PRD §11 (Architecture), §19 (Validation-Minded Engineering).
- Master Prompt §12 (Medical Device Priority), §13 (Controlled Workflows).
- Related: ADR-0001 (Stack), ADR-0003 (API), ADR-0004 (RBAC).
