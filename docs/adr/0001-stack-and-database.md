# ADR-0001: Stack and Database Direction

- **Status:** Accepted
- **Date:** Phase 0
- **Decision owner:** Circum Life Sciences owner
- **Supersedes:** none
- **Superseded by:** none

## Context

The PRD (§11) preferred stack is Next.js/React/TypeScript + Tailwind + **PostgreSQL** + Python/FastAPI + Docker/Docker Compose + Redis (where justified) + Keycloak (or equivalent) + provider-agnostic AI/RAG.

The Z.ai scaffold baseline provides Next.js 16 + React 19 + TypeScript + Tailwind + shadcn/ui, but uses **SQLite** (`db/custom.db` via Prisma) and has **no Python service, no Docker, no Keycloak**.

Phase 0 identified that building the CIRCUM domain on SQLite and migrating to PostgreSQL later would:
- Require rework of constraints (SQLite lacks JSONB, full-text, concurrent writes, row-level security).
- Risk data-integrity regressions during migration of controlled quality records.
- Defer validation evidence until a migration event.

## Decision

1. **PostgreSQL is the target database from Phase 1 onward.** The CIRCUM domain is built directly on PostgreSQL. SQLite (`db/custom.db`) is a disposable scaffold artifact only.
2. **Modular Next.js** is the application architecture (see ADR-0002). FastAPI / Python is **not** introduced unless a concrete Phase 12 (AI) or Phase 13 (integrations) requirement justifies it.
3. next-auth v4 (already installed) is the authentication library; Keycloak is deferred unless SSO/federation is later required (tracked as a Phase 13 option).

## Consequences

- **Positive:** Single-language stack (TypeScript) reduces operational complexity; PostgreSQL provides the data-integrity primitives (constraints, transactions, JSONB for audit payloads) that regulated QMS records require; no migration event later.
- **Negative:** PostgreSQL must be provisioned before Phase 1 schema work. Local-first factory deployment needs a PostgreSQL instance on the factory server (or co-located). Prisma datasource must be reconfigured (`postgresql` provider, `DATABASE_URL` pointing to Postgres).
- **Neutral:** `z-ai-web-dev-sdk` (already installed) satisfies the provider-agnostic AI layer for Phase 12; an interface abstraction will keep it swappable.

## Alternatives considered

- **SQLite through Phase 9, migrate to PostgreSQL before Phase 10:** Rejected by owner decision 1. Building the domain on SQLite risks constraint divergence and a costly migration of controlled records.
- **Full PRD polyglot stack now (Postgres + FastAPI + Docker + Keycloak):** Rejected by owner decision 2. FastAPI is not justified until Phase 12/13; introducing it now adds operational complexity without near-term value.

## References

- Owner decision 1 (Database) and 2 (Architecture), Phase 0 conditional approval.
- PRD §11 (Architecture), §12 (Local-First).
- Master Prompt §3 (Environment Capability Check), §16 (Security).
- Related: ADR-0002 (Modular Architecture), ADR-0007 (Database File and Seed).
