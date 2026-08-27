# ADR-0011: PGlite Development Runtime for PostgreSQL-First Implementation

- **Status:** Accepted
- **Date:** Phase 1, Slice 1
- **Decision owner:** Circum Life Sciences owner (Phase 1 implementation approval)
- **Supersedes:** none (refines ADR-0001)
- **Superseded by:** none

## Context

ADR-0001 mandates PostgreSQL as the CIRCUM database from Phase 1 onward, and the owner's Phase 1 approval explicitly forbids building the CIRCUM domain against SQLite. The CIRCUM Prisma schema must use `provider = "postgresql"` (not `sqlite`).

However, the GLM browser sandbox in which CIRCUM is currently being developed **cannot run or install a real PostgreSQL server**:
- No `psql`, `pg_ctl`, `initdb`, or `pg_isready` binaries present.
- No PostgreSQL service/process running.
- `apt-get install postgresql` requires sudo — **no passwordless sudo** available.
- Docker is not installed.
- No external managed PostgreSQL instance is reachable.

Falling back to SQLite (`provider = "sqlite"`) was explicitly rejected by the owner (ADR-0001 / Phase 1 approval): "Do NOT use Prisma provider `sqlite`. Do NOT build any CIRCUM domain entity against SQLite."

This is a conflict between ADR-0001 (PostgreSQL required) and the sandbox environment (no PostgreSQL installable). Per the Master Prompt conflict rule (STOP → identify conflict → explain impact → propose resolution → wait for owner approval), this was escalated, and the owner approved **Option B: PGlite as a controlled development/test runtime**.

## Decision

Use [`@electric-sql/pglite`](https://github.com/electric-sql/pglite) — PostgreSQL compiled to WebAssembly — as the **development and test runtime** for the CIRCUM database inside the GLM sandbox, while keeping the Prisma schema on `provider = "postgresql"`.

### Scope of approval (strict)

PGlite is approved **only** as a development/test runtime for the current GLM sandbox environment. **PGlite is NOT the production database.** Production and staging must use a real PostgreSQL server.

### What this means (owner's explicit framing — do not overstate)

- ✅ **PostgreSQL-native schema:** the Prisma schema uses `provider = "postgresql"`, real PostgreSQL types (`JSONB`, `TIMESTAMPTZ`, enums, array types, constraints, indexes).
- ✅ **PostgreSQL-compatible SQL semantics:** PGlite runs real PostgreSQL query planning and SQL execution, so the SQL the schema generates is genuine PostgreSQL DDL.
- ✅ **PGlite for sandbox development/testing:** in-process, no server install needed, runs in the GLM sandbox.
- ❌ **Real PostgreSQL mandatory for staging/production.** PGlite is **not** a production deployment target.
- ❌ **PGlite is NOT described as "zero migration risk" or "identical operationally" to production PostgreSQL.** Production/staging differences must be validated before deployment against a real PostgreSQL server.

### Implementation approach (verified working in this turn)

1. **Prisma schema** (`prisma/schema.prisma`) uses `provider = "postgresql"`, `url = env("DATABASE_URL")`, `previewFeatures = ["driverAdapters"]`.
2. **Driver adapter:** `pglite-prisma-adapter` wires `@electric-sql/pglite` into `@prisma/client` via Prisma's driver-adapter API. The `PrismaClient` instance is constructed with the adapter in dev/test.
3. **Migrations:** `prisma migrate diff --from-empty --to-schema-datamodel <schema> --script` generates real PostgreSQL DDL offline (no DB connection needed). The SQL is stored under `prisma/migrations/<timestamp>_<name>/migration.sql` and applied via `prisma db execute --file <sql> --url <url>`. `prisma migrate dev` (which needs a shadow database) is **not** used with PGlite; the diff+execute workflow is the documented Prisma approach for restricted-DB environments.
4. **Repository boundary (per owner's architecture requirement):** database access is behind the infrastructure/repository boundary so application/domain services are database-runtime agnostic. The runtime may be PGlite during sandbox development and real PostgreSQL in staging/production — switched by `DATABASE_URL` + the adapter factory.

### Architecture target (per owner decision)

```
Application Services  →  Domain  →  Repository Interfaces  →  Infrastructure  →  Prisma  →  PostgreSQL-compatible runtime
```

The runtime is PGlite in the sandbox; real PostgreSQL in staging/production. Application and domain code is **runtime-agnostic** — it depends on repository interfaces, not on PGlite or Prisma directly.

## Consequences

- **Positive:** Phase 1 can proceed in the GLM sandbox without violating ADR-0001 (no SQLite domain) and without requiring a real PostgreSQL server install (which the sandbox cannot do). The schema is 100% PostgreSQL-native; migrating to a real PostgreSQL server in staging/production is a `DATABASE_URL` + adapter-factory change at the infrastructure boundary, with no changes to application/domain code.
- **Negative / risk:** PGlite is **not operationally identical** to a real PostgreSQL server. Known limitations (verified in this turn):
  - `prisma migrate dev` (shadow database) is not usable — PGlite's wire-protocol server doesn't support `CREATE DATABASE`. The diff+execute workflow is used instead.
  - The `@electric-sql/pglite-socket` (Postgres wire-protocol server) was tested and found to have a prepared-statement reuse limitation that breaks Prisma's query engine in multi-statement transactions. The **driver-adapter** approach (`pglite-prisma-adapter`) is used instead, which bypasses the wire protocol.
  - PGlite is in-process (single Node.js process) — not suitable for multi-process or concurrent-production workloads. Acceptable for sandbox dev + automated tests.
  - `pglite-prisma-adapter@0.7.2` declares a peer dependency on `@prisma/client >=7.1.0`, but functions correctly with Prisma 6.19 used here (the driver-adapter API is stable across 6.x/7.x). This is a documented compatibility note; if a future Prisma upgrade breaks the adapter, the adapter is upgraded or replaced — application/domain code is unaffected because of the repository boundary.
- **Neutral:** The `DATABASE_URL` contract is environment-specific (see "Database configuration" below). The repository/infrastructure boundary absorbs the runtime difference.

## Database configuration (per environment)

| Environment | `DATABASE_URL` shape | Runtime | Notes |
|---|---|---|---|
| `development` (sandbox) | `pglite://<data-dir-path>` or a sentinel value triggering the PGlite adapter factory | PGlite (in-process) | Single Node.js process; file-backed for persistence across restarts |
| `test` (sandbox) | `pglite://memory` | PGlite (in-memory) | Fresh isolated DB per test run; fast, no file I/O |
| `staging` | `postgresql://user:pass@host:5432/db` | **Real PostgreSQL server** | Owner-provisioned |
| `production` | `postgresql://user:pass@host:5432/db` | **Real PostgreSQL server** | Owner-provisioned; real Postgres mandatory |

The `DATABASE_URL` contract: staging/production must provide a real PostgreSQL connection string. Dev/test may use the PGlite sentinel. The infrastructure layer's `createPrismaClient(env)` factory inspects `DATABASE_URL` and returns either a `PrismaClient` with the PGlite driver adapter (dev/test) or a standard `PrismaClient` connected to real PostgreSQL (staging/prod).

## Secrets

- `DATABASE_URL` (and `NEXTAUTH_SECRET` in Slice 2+) live in `.env` (gitignored, per ADR-0007). Never committed.
- `.env.example` documents the required variables without values.
- No credentials, tokens, or real Circum data in source or commits.

## Validation still required before staging/production

Before deploying to staging or production (Phase 13), the following must be validated against a **real PostgreSQL server**:
- `prisma migrate dev` shadow-database workflow (not used with PGlite).
- Full-text search, JSONB operator behavior, enum migrations, array types — if any phase introduces them.
- Connection pooling under concurrent load (PGlite is single-process).
- PostgreSQL extension availability (pgcrypto, etc.) — PGlite has a subset.
- Backup/restore (`pg_dump`/`pg_restore`) — PGlite is file-backed, not dump-compatible.

This validation is **not** possible in the current sandbox and is deferred to Phase 13 (per PRD §20).

## Alternatives considered

- **Option A — Owner provisions real PostgreSQL access:** Rejected for now (owner chose Option B); remains available if the owner later provisions a real PostgreSQL instance.
- **Option C — Fall back to SQLite:** Rejected by owner (ADR-0001 / Phase 1 approval forbids `provider = "sqlite"` and building the CIRCUM domain against SQLite).
- **`@electric-sql/pglite-socket` (wire-protocol server):** Tested and rejected — prepared-statement reuse limitation breaks Prisma's query engine. The driver-adapter approach is used instead.

## References

- Owner decision: "APPROVE OPTION B WITH CONTROLLED PGLITE DEVELOPMENT MODE" (Phase 1 implementation approval).
- ADR-0001 (Stack and Database Direction — PostgreSQL from Phase 1).
- ADR-0002 (Modular Layered Architecture — repository boundary).
- ADR-0007 (Database File and Seed Strategy).
- `docs/architecture/phase-1-implementation-scope.md` (Phase 1 scope).
- Packages: `@electric-sql/pglite@0.5.8`, `pglite-prisma-adapter@0.7.2`, Prisma 6.19.2, `@prisma/client` 6.19.2.
