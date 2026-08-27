# CIRCUM — Project Context

> Living context file. Read this first when resuming work on CIRCUM.

## What is CIRCUM

CIRCUM is a production-grade **Medical Device Manufacturing & Quality Management Platform** for a regulated CDMO environment (Circum Life Sciences — Switzerland / France / Tunisia).

It combines Manufacturing Execution, full Device/Batch/Lot Traceability, BOM/Material Lots, a regulated QMS (NCR / Deviation / CAPA / Change Control / Risk / Document Control / Training), Equipment/Maintenance/Calibration, Cleanroom Monitoring, Laboratory/Testing, IQ/OQ/PQ Validation, Packaging, Sterilization, Batch Review/Release, an integrated **Lean Operational Excellence** layer (OEE / Loss Tree / VSM / SMED / A3 / Kaizen / Daily Management / SQDCP), Analytics, and a **controlled** AI Copilot.

## Priority invariant (non-negotiable)

Safety > Quality > Traceability > Data Integrity > Controlled Workflows > Validation Evidence > Security > Operational Efficiency > Lean > AI.

No AI feature, dashboard, or UI shortcut may bypass controlled quality processes.

## Product operating loops

- **Product loop:** Sense → Understand → Decide → Act → Verify → Standardize.
- **Management loop:** Signal → Anomaly → Loss → Impact → Root Cause → Action → Owner → Result → Standardize.

## Repository

| Attribute | Value |
|---|---|
| GitHub remote | `https://github.com/Dhaker23/circum-manufacturing-platform.git` |
| Default / protected branch | `main` |
| Development branch | `glm5.2-development` (approved, to be created) |
| Feature branch pattern | `phase-XX/<scope>` |
| Baseline commit | `94ee637` (Z.ai scaffold baseline) |
| Owner approval required to merge | yes — never autonomous merge to `main` |

## Technology stack (target — per Phase 0 owner decisions)

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS 4 + shadcn/ui (New York) |
| Database | **PostgreSQL** (from Phase 1 onward) + Prisma 6 |
| Auth | next-auth v4 (Credentials + JWT sessions) |
| RBAC | User → Role → Permission → Scope (Site / Department / Module / Action) |
| API | REST + Zod (shared client/server schemas) |
| i18n | next-intl (FR / EN / AR + Arabic RTL) |
| Theme | next-themes (light / dark) |
| State | zustand (client) + @tanstack/react-query (server) |
| Real-time | socket.io mini-service on port 3003 (when Phase 3+ needs it) |
| AI | z-ai-web-dev-sdk (backend-only, governed, Phase 12) |
| Gateway | Caddy `:81` with `XTransformPort` routing |

> SQLite (`db/custom.db`) is a **disposable scaffold artifact** only. The CIRCUM domain is built on PostgreSQL from Phase 1.

## Architecture (modular Next.js — per owner decision 2)

```
Presentation (src/app)  →  API (src/app/api, thin)
                          →  Application Services (src/server/services)
                             →  Domain (src/server/domain: state machines, invariants)
                                →  Infrastructure (src/server/infrastructure: db, audit, rbac)
                                   →  PostgreSQL
```

Critical business logic must **not** live only in the UI.

## Current phase

**Phase 0 — Discovery & Blueprint.**
Status: conditionally approved; owner decisions incorporated into ADRs; awaiting final owner approval.

## Phase roadmap (0 → 14)

| Phase | Scope |
|---|---|
| 0 | Discovery / Architecture / Environment / GitHub / Preview capability |
| 1 | Identity / Organization / Sites / Departments / Roles / Permissions / Auth / Audit |
| 2 | Product / Device / Revision / BOM / Material / Suppliers |
| 3 | Production planning / Work orders / Routing / Operations / Shifts / Execution |
| 4 | Traceability / Genealogy / Impact analysis |
| 5 | Quality / Inspection / Laboratory / Specifications / Testing |
| 6 | NCR / Nonconformity / Deviation / RCA / CAPA |
| 7 | Document control / Training / Change control / Risk / Audits |
| 8 | Equipment / Maintenance / Calibration / Qualification / Validation |
| 9 | Cleanroom / Packaging / Sterilization / Batch review / Release-disposition |
| 10 | Lean / OEE / VSM / Downtime / Bottlenecks / SMED / A3 / Kaizen / SQDCP |
| 11 | Analytics / Reporting / Dashboards |
| 12 | AI assistant / RAG / Controlled intelligence |
| 13 | Integrations / Deployment / Backup / Recovery / Observability |
| 14 | Enterprise hardening / Performance / Security / Final validation |

## Two approval gates per phase (mandatory)

- **A. UX Preview Approval** — owner reviews the browser-visible preview before broad implementation.
- **B. Implemented Phase Validation Approval** — owner reviews the validated phase before the next phase begins.

The project stops at both gates. Never advance automatically.

## Live preview requirements (per phase)

Every phase preview must demonstrate: desktop + tablet viewports, FR + EN + AR (RTL), loading / empty / error / permission-denied / success / workflow states, deterministic DEMO/TEST data (clearly labeled), console/network review. Status values: `READY FOR OWNER APPROVAL` / `CHANGES REQUIRED` / `BLOCKED`.

## Authoritative source documents

1. `upload/CIRCUM_MASTER_PRD_FINAL_COMPLETE.md` — PRD (source of truth for scope)
2. `upload/CIRCUM_GLM5.2_MASTER_PROMPT_FINAL_COMPLETE.md` — engineering process
3. `upload/README_HANDOFF_COMPLETE.md` — operating model

## Non-negotiable rules

- Never claim GitHub sync without evidence.
- Never invent real operational data — use clearly labeled DEMO/TEST data.
- Never let AI release product, approve batch disposition, close CAPA, close critical problems, approve deviations/changes/documents, modify validated parameters, override specifications, delete quality records, or fabricate evidence.
- Never commit secrets, `.env*`, tokens, `db/*.db`, customer data, or real quality records.
- Local-first: core factory workflows must operate on the factory LAN without continuous internet.
- Traceability errors are critical defects.
- Controlled state transitions: verify authorization → verify current state → validate transition → record actor/timestamp → write audit event → preserve history.
