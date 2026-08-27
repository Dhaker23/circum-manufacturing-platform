# ADR-0007: Database File Tracking and Seed Strategy

- **Status:** Accepted
- **Date:** Phase 0
- **Decision owner:** Circum Life Sciences owner (decision 7)
- **Supersedes:** none
- **Superseded by:** none

## Context

The scaffold baseline commit `94ee637` **tracks `db/custom.db`** (a 24 KB SQLite binary) in git. This is wrong for a regulated application because:

1. Binary DB files cause unresolvable merge conflicts.
2. The DB will hold DEMO/TEST (and eventually real) data that should not be in version control.
3. Tracking a DB file risks leaking data and bloats the repo history.
4. The schema is the source of truth for the DB structure, not the DB file itself.

Owner decision 7: untrack `db/custom.db`, add it to `.gitignore`, use deterministic DEMO/TEST seed data instead.

Additionally, per ADR-0001, the database is migrating from SQLite to **PostgreSQL** in Phase 1, so the SQLite file is a disposable scaffold artifact.

## Decision

### 1. Untrack `db/custom.db`

```bash
git rm --cached db/custom.db
```

(The file remains on disk locally but is no longer tracked. Once PostgreSQL is the datasource in Phase 1, the SQLite file is no longer used at all.)

### 2. Update `.gitignore`

Add to `.gitignore`:
```
# Database files (binary, never tracked)
db/*.db
db/*.db-journal
db/*.db-wal
db/*.db-shm
```

### 3. Deterministic DEMO/TEST seed strategy

- Create `prisma/seed.ts` — a Prisma seed script that populates deterministic synthetic data.
- Seed data is **clearly labeled** as DEMO/TEST (e.g. site names `DEMO Site Tunisia`, user emails `demo.operator@circum.demo`).
- Seed is idempotent — re-running produces the same state.
- Seed is run via `bunx prisma db seed` (configured in `package.json` `prisma.seed`).
- Seed data covers: sites, departments, roles, permissions, demo users (one per role), demo products/materials (Phase 2+), demo work orders (Phase 3+), etc. — growing per phase.
- No real Circum data is ever seeded.

### 4. Environment-based DB URL

- `DATABASE_URL` is read from `.env` (never committed).
- `.env.example` documents the required variables without values.
- Production uses a real PostgreSQL connection string; dev/demo uses a local Postgres instance.

## Consequences

- **Positive:** No binary merge conflicts; no data leakage via git; deterministic demo state for preview consistency; clean separation of schema (tracked) vs data (not tracked).
- **Negative:** A fresh clone requires running `prisma migrate dev` + `prisma db seed` before the app has data — documented in the setup README.
- **Neutral:** The `db/` directory is kept (for any local SQLite experimentation during Phase 0→1 transition) but its contents are gitignored.

## Execution timing

- **Phase 1 setup (after final Phase 0 approval):** `git rm --cached db/custom.db`, update `.gitignore`, create `.env.example`, create `prisma/seed.ts`, configure `prisma.seed` in `package.json`.

## Alternatives considered

- **Keep tracking `db/custom.db`:** Rejected by owner decision 7 — binary, data-leak risk, merge conflicts.
- **Track an empty `db/.gitkeep` only:** Acceptable but unnecessary once `prisma/seed.ts` exists and `db/` is gitignored; the directory is created by Prisma automatically.

## References

- Owner decision 7 (Database file).
- PRD §24 (Demo Data), §16.4 (Security — never commit secrets/data).
- Master Prompt §30 (Demo Data), §9.3 (Change synchronization — no secrets).
- Related: ADR-0001 (Stack — PostgreSQL), ADR-0006 (GitHub Workflow).
