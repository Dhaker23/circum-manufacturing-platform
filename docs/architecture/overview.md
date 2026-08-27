# CIRCUM — Architecture Overview

> Target architecture. Established in Phase 0, ratified by owner decisions.

## Layered architecture (per ADR-0002)

```
┌─────────────────────────────────────────────────────────────┐
│  PRESENTATION   src/app/*  (App Router pages, layouts,     │
│                            client components, role-aware shell)│
└──────────────────────────┬──────────────────────────────────┘
                           │  HTTP / RSC
┌──────────────────────────▼──────────────────────────────────┐
│  API            src/app/api/*  (thin REST controllers;     │
│                                 Zod in/out; auth + RBAC guard)│
└──────────────────────────┬──────────────────────────────────┘
                           │  function calls
┌──────────────────────────▼──────────────────────────────────┐
│  APPLICATION     src/server/services/*  (workflow engines,  │
│  SERVICES        KPI evaluators, authorization, audit writer)│
└──────────────────────────┬──────────────────────────────────┘
                           │  domain calls
┌──────────────────────────▼──────────────────────────────────┐
│  DOMAIN          src/server/domain/*  (entities, state      │
│                  machines, invariants, business rules)      │
└──────────────────────────┬──────────────────────────────────┘
                           │  repository calls
┌──────────────────────────▼──────────────────────────────────┐
│  INFRASTRUCTURE  src/server/infrastructure/*  (Prisma db,  │
│                  rbac policy, audit store, i18n, ai client) │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  POSTGRESQL      prisma/schema.prisma  (CIRCUM domain)     │
└─────────────────────────────────────────────────────────────┘
```

**Rule (PRD §11, Master Prompt §12):** Critical business logic must not live only in the UI. Every controlled workflow transition is authorized and executed server-side.

## Stack (per ADR-0001)

| Concern | Choice |
|---|---|
| Runtime | Next.js 16 (App Router) + React 19 + TypeScript 5 |
| Styling | Tailwind CSS 4 + shadcn/ui (New York) |
| Database | **PostgreSQL** + Prisma 6 (from Phase 1) |
| Auth | next-auth v4 (Credentials + JWT) |
| RBAC | User → Role → Permission → Scope (ADR-0004) |
| API | REST + Zod (ADR-0003) |
| i18n | next-intl (FR / EN / AR + RTL) |
| Theme | next-themes |
| Real-time | socket.io mini-service on port 3003 (Phase 3+) |
| AI | z-ai-web-dev-sdk, backend-only, governed (Phase 12) |
| Gateway | Caddy `:81` with `XTransformPort` |

FastAPI / Python is **not** introduced unless a concrete Phase 12/13 requirement justifies it (owner decision 2).

## Module map (per phase)

| Phase | Module group | Key aggregates |
|---|---|---|
| 1 | Identity & Org | Tenant, Site, Department, User, Role, Permission, AuditEvent |
| 2 | Product master | Product, ProductRevision, Bom, BomLine, Material, MaterialLot, Supplier |
| 3 | Execution | WorkOrder, Routing, Operation, Shift, Handover, ProductionRecord, DowntimeEvent |
| 4 | Traceability | DeviceLot, BatchGenealogy, TraceLink, ImpactAnalysis |
| 5 | Quality | InspectionPlan, Sample, Test, Method, Specification, Result, Review, Disposition |
| 6 | QMS records | NCR, Nonconformity, Deviation, RootCause, CAPA |
| 7 | Governance | ControlledDocument, TrainingRecord, Competency, ChangeControl, RiskItem, Audit |
| 8 | Assets | Equipment, MaintenanceOrder, CalibrationRecord, Qualification, ValidationProtocol |
| 9 | Sterile chain | Cleanroom, CleanroomReading, Excursion, PackagingRecord, SterilizationCycle, BatchReview, ReleaseDecision |
| 10 | Lean | OeeSnapshot, LossTree, LossEvent, Bottleneck, WipSnapshot, VsmMap, VsmScenario, SmedAnalysis, A3, Kaizen, DailyManagement |
| 11 | Intelligence | KpiDefinition, KpiSnapshot, Anomaly |
| 12 | AI | CopilotThread, CopilotMessage |
| 13 | Ops | IntegrationConfig, BackupRecord, HealthCheck |

## Cross-cutting concerns

- **Audit** — every controlled action writes an immutable `AuditEvent` via `src/server/infrastructure/audit/`.
- **RBAC** — `requirePermission(action, module, scope)` guard in every API route; `middleware.ts` for route protection.
- **State machines** — `src/server/domain/state-machine.ts` enforces allowed transitions per entity type (PRD §13, Master Prompt §13).
- **i18n** — no hard-coded user-facing strings; all text in `messages/{fr,en,ar}.json`.
- **DEMO/TEST data** — deterministic seed in `prisma/seed.ts`, clearly labeled, never presented as real.
- **Local-first** — core workflows operate on factory LAN without internet; AI/integrations degrade gracefully when offline.

## Deployment topology (target — Phase 13)

- Single Next.js process on port 3000 (factory LAN).
- PostgreSQL on the factory server (or co-located).
- Optional socket.io mini-service on port 3003 for real-time (shift board, live OEE).
- Caddy gateway `:81` exposing the app externally + routing to mini-services via `?XTransformPort=`.
- Optional cloud AI via `z-ai-web-dev-sdk` when internet is available (gated by `AI_ENABLED`).
