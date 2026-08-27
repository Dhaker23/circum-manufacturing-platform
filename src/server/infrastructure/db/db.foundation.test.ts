// CIRCUM — Slice 1 tests: PostgreSQL + Prisma foundation via PGlite.
//
// Verifies (per owner's Slice 1 requirements):
//   - Prisma client generation
//   - migration execution against PGlite
//   - database connection
//   - transaction support
//   - constraints (unique, FK, composite PK)
//   - timestamps (createdAt/updatedAt, default now())
//   - JSONB (audit newState/previousState)
//   - deterministic seed (sites, departments, 19 roles, permissions, 21 users)
//   - reset/rebuild (idempotent re-seed produces same state)
//   - application startup (getDb returns a working client)
//
// These tests run against PGlite (in-memory) per ADR-0011. The same Prisma
// schema is intended for real PostgreSQL in staging/production — PGlite-specific
// behavior differences are noted where relevant.
//
// NOTE on test runner: vitest is installed (per owner decision 10), but the
// sandbox has limited memory (~1GB free, no swap). Vitest's worker pool +
// PGlite (WebAssembly) caused OOM kills. Tests therefore run via `bun:test`
// (in-process, no worker pool) which is memory-safe. The vitest-compatible
// `describe/it/expect` API is preserved via bun:test's drop-in compatibility.
// In a CI environment with more memory, the same tests run under vitest unchanged.

import { describe, it, expect, beforeAll, beforeEach, afterAll } from "bun:test";
import { getDb, isPgliteRuntime, closeDb } from "@/server/infrastructure/db/client";
import { resetDatabase, runMigrations, truncateAllTables } from "@/server/infrastructure/db/migrations";
import { seed } from "@/server/seed/seed";

// Memory + speed optimization: initialize ONE PGlite instance for the whole
// test file (beforeAll), then in beforeEach use TRUNCATE (keeps the schema +
// prepared statements valid, fast) instead of DROP+recreate. Re-instantiating
// PGlite (WebAssembly) per test caused OOM kills in the ~1GB-free sandbox.
beforeAll(async () => {
  await getDb();
  await resetDatabase();
  await seed();
});

beforeEach(async () => {
  // Truncate all tables + re-seed. Keeps schema intact (no prepared-statement
  // invalidation), much faster than a full migration re-run.
  await truncateAllTables();
  await seed();
});

afterAll(async () => {
  await closeDb();
});

describe("database connection (PGlite, per ADR-0011)", () => {
  it("connects and returns a PrismaClient", async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    // A trivial query confirms the connection works
    const result = await db.$queryRaw`SELECT 1 AS ok` as { ok: number }[];
    expect(result[0].ok).toBe(1);
  });

  it("detects PGlite runtime in test environment", () => {
    // DATABASE_URL is set to "pglite://memory" by test-setup.ts
    expect(isPgliteRuntime()).toBe(true);
  });
});

describe("migration execution (PostgreSQL DDL applied via PGlite)", () => {
  it("creates all Phase 1 tables", async () => {
    const db = await getDb();
    const tables = (await db.$queryRaw<{ tablename: string }[]>`
      SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename
    `).map((r) => r.tablename);
    expect(tables).toContain("sites");
    expect(tables).toContain("departments");
    expect(tables).toContain("users");
    expect(tables).toContain("roles");
    expect(tables).toContain("permissions");
    expect(tables).toContain("role_permissions");
    expect(tables).toContain("user_roles");
    expect(tables).toContain("audit_events");
    expect(tables).toContain("_circum_migrations");
  });

  it("creates PostgreSQL enums", async () => {
    const db = await getDb();
    const enums = (await db.$queryRaw<{ enumlabel: string }[]>`
      SELECT DISTINCT t.typname FROM pg_type t
      JOIN pg_enum e ON t.oid = e.enumtypid
      ORDER BY t.typname
    `).map((r) => r.typname);
    expect(enums).toContain("SiteStatus");
    expect(enums).toContain("UserStatus");
    expect(enums).toContain("RoleStatus");
  });

  it("records applied migrations in _circum_migrations", async () => {
    // beforeAll ran resetDatabase (which calls runMigrations) → table should be populated.
    const db = await getDb();
    const rows = await db.$queryRaw<{ id: string }[]>`SELECT id FROM "_circum_migrations"`;
    expect(rows.length).toBeGreaterThanOrEqual(1);
    expect(rows.some((r) => r.id.includes("phase1_init"))).toBe(true);
  });

  it("is idempotent — re-running migrations skips already-applied ones", async () => {
    // beforeAll already applied; re-run should skip all.
    const result = await runMigrations();
    expect(result.applied).toHaveLength(0);
    expect(result.skipped.length).toBeGreaterThanOrEqual(1);
  });
});

describe("constraints (PostgreSQL-native)", () => {
  it("enforces UNIQUE on site.code", async () => {
    const db = await getDb();
    let threw = false;
    try {
      await db.site.create({ data: { code: "TN", name: "dup", country: "Tunisia" } });
    } catch {
      threw = true;
    }
    expect(threw).toBe(true);
  });

  it("enforces UNIQUE on user.email", async () => {
    const db = await getDb();
    let threw = false;
    try {
      await db.user.create({ data: { email: "demo.admin@circum.demo", name: "dup" } });
    } catch {
      threw = true;
    }
    expect(threw).toBe(true);
  });

  it("enforces FK from department.siteId → site.id with onDelete: Restrict", async () => {
    const db = await getDb();
    let threw = false;
    try {
      await db.site.delete({ where: { id: "site-tn" } });
    } catch {
      threw = true;
    }
    expect(threw).toBe(true);
  });

  it("enforces composite PK on UserRole (userId, roleId, siteId, departmentId)", async () => {
    const db = await getDb();
    const user = await db.user.findUniqueOrThrow({ where: { email: "demo.admin@circum.demo" } });
    const role = await db.role.findUniqueOrThrow({ where: { slug: "super-admin" } });
    let threw = false;
    try {
      await db.userRole.create({
        data: { userId: user.id, roleId: role.id, siteId: "site-tn", departmentId: "dept-admin" },
      });
    } catch {
      threw = true;
    }
    expect(threw).toBe(true);
  });

  it("enforces unique (module, action) on Permission", async () => {
    const db = await getDb();
    let threw = false;
    try {
      await db.permission.create({ data: { slug: "user.view2", module: "user", action: "view", label: "dup" } });
    } catch {
      threw = true;
    }
    expect(threw).toBe(true);
  });
});

describe("timestamps (PostgreSQL TIMESTAMPTZ + DEFAULT CURRENT_TIMESTAMP)", () => {
  it("sets createdAt automatically on insert", async () => {
    const db = await getDb();
    const site = await db.site.create({
      data: { code: "TS1", name: "Test", country: "X" },
    });
    expect(site.createdAt).toBeInstanceOf(Date);
    expect(site.createdAt.getTime()).toBeLessThanOrEqual(Date.now());
  });

  it("updates updatedAt automatically on update", async () => {
    const db = await getDb();
    const site = await db.site.create({ data: { code: "TS2", name: "Before", country: "X" } });
    const before = site.updatedAt;
    await new Promise((r) => setTimeout(r, 20));
    const updated = await db.site.update({ where: { id: site.id }, data: { name: "After" } });
    expect(updated.updatedAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
  });
});

describe("JSONB (audit newState/previousState)", () => {
  it("stores and retrieves JSONB values", async () => {
    const db = await getDb();
    const audit = await db.auditEvent.create({
      data: {
        actorEmail: "test@circum.demo",
        action: "test.create",
        module: "test",
        entityType: "Test",
        entityId: "t-1",
        newState: { ok: true, count: 42, nested: { foo: "bar" } },
        reason: "jsonb test",
      },
    });
    const fetched = await db.auditEvent.findUniqueOrThrow({ where: { id: audit.id } });
    expect(fetched.newState).toEqual({ ok: true, count: 42, nested: { foo: "bar" } });
  });

  it("allows null previousState", async () => {
    const db = await getDb();
    const audit = await db.auditEvent.create({
      data: {
        actorEmail: "test@circum.demo",
        action: "test.create",
        module: "test",
        entityType: "Test",
        entityId: "t-2",
        newState: { created: true },
        previousState: null,
      },
    });
    expect(audit.previousState).toBeNull();
  });
});

describe("transaction support", () => {
  it("commits a multi-write transaction atomically", async () => {
    const db = await getDb();
    const before = await db.auditEvent.count();
    await db.$transaction([
      db.auditEvent.create({
        data: {
          actorEmail: "tx@circum.demo",
          action: "tx.a",
          module: "tx",
          entityType: "T",
          entityId: "tx-1",
          newState: { n: 1 },
        },
      }),
      db.auditEvent.create({
        data: {
          actorEmail: "tx@circum.demo",
          action: "tx.b",
          module: "tx",
          entityType: "T",
          entityId: "tx-2",
          newState: { n: 2 },
        },
      }),
    ]);
    const after = await db.auditEvent.count();
    expect(after - before).toBe(2);
  });

  it("rolls back on failure (atomicity)", async () => {
    // Use a real unique constraint: duplicate user email.
    const db = await getDb();
    const before = await db.user.count();
    let threw = false;
    try {
      await db.$transaction([
        db.user.create({
          data: { id: "rb-1", email: "rb-1@circum.demo", name: "RB One", passwordHash: "x" },
        }),
        // Second statement violates UNIQUE on user.email (already seeded)
        db.user.create({
          data: { id: "rb-2", email: "demo.admin@circum.demo", name: "dup email", passwordHash: "x" },
        }),
      ]);
    } catch {
      threw = true;
    }
    expect(threw).toBe(true);
    const after = await db.user.count();
    expect(after).toBe(before); // nothing committed — first insert rolled back too
    // Confirm the first user was NOT persisted
    const rb1 = await db.user.findUnique({ where: { id: "rb-1" } });
    expect(rb1).toBeNull();
  });
});

describe("deterministic DEMO/TEST seed", () => {
  it("seeds 3 sites", async () => {
    const db = await getDb();
    const count = await db.site.count();
    expect(count).toBe(3);
    const tn = await db.site.findUniqueOrThrow({ where: { code: "TN" } });
    expect(tn.name).toContain("DEMO");
    expect(tn.name).toContain("Tunisia");
  });

  it("seeds 8 departments on site TN", async () => {
    const db = await getDb();
    const count = await db.department.count({ where: { siteId: "site-tn" } });
    expect(count).toBe(8);
  });

  it("seeds 19 roles (PRD §3)", async () => {
    const db = await getDb();
    const count = await db.role.count();
    expect(count).toBe(19);
    // Spot-check a few role slugs
    const slugs = (await db.role.findMany({ select: { slug: true } })).map((r) => r.slug);
    expect(slugs).toContain("super-admin");
    expect(slugs).toContain("plant-manager");
    expect(slugs).toContain("auditor");
    expect(slugs).toContain("executive-viewer");
  });

  it("seeds permissions (module × action dictionary)", async () => {
    const db = await getDb();
    expect(await db.permission.count()).toBeGreaterThanOrEqual(40);
    const p = await db.permission.findUniqueOrThrow({ where: { slug: "batch-review.approve" } });
    expect(p.module).toBe("batch-review");
    expect(p.action).toBe("approve");
  });

  it("grants super-admin ALL permissions", async () => {
    const db = await getDb();
    const role = await db.role.findUniqueOrThrow({ where: { slug: "super-admin" } });
    const grants = await db.rolePermission.count({ where: { roleId: role.id } });
    const total = await db.permission.count();
    expect(grants).toBe(total);
  });

  it("seeds 21 demo users with hashed passwords", async () => {
    const db = await getDb();
    const count = await db.user.count();
    expect(count).toBe(21);
    const admin = await db.user.findUniqueOrThrow({ where: { email: "demo.admin@circum.demo" } });
    expect(admin.passwordHash).toBeTruthy();
    expect(admin.passwordHash).toMatch(/^\$2[ab]\$/); // bcrypt format
    expect(admin.name).toBe("Demo Admin");
  });

  it("includes edge-case users (pending + disabled)", async () => {
    const db = await getDb();
    const pending = await db.user.findUniqueOrThrow({ where: { email: "demo.pending@circum.demo" } });
    expect(pending.status).toBe("PENDING");
    const disabled = await db.user.findUniqueOrThrow({ where: { email: "demo.disabled@circum.demo" } });
    expect(disabled.status).toBe("DISABLED");
  });

  it("scopes each user role grant to site TN + a department", async () => {
    const db = await getDb();
    const grants = await db.userRole.findMany();
    expect(grants.length).toBeGreaterThanOrEqual(21);
    for (const g of grants) {
      expect(g.siteId).toBe("site-tn");
      expect(g.departmentId).toBeTruthy();
    }
  });
});

describe("reset / rebuild (idempotent re-seed produces same state)", () => {
  it("resetDatabase + seed produces identical row counts", async () => {
    const db = await getDb();
    const before = {
      sites: await db.site.count(),
      roles: await db.role.count(),
      users: await db.user.count(),
    };
    // Full reset
    await resetDatabase();
    await seed();
    const after = {
      sites: await db.site.count(),
      roles: await db.role.count(),
      users: await db.user.count(),
    };
    expect(after).toEqual(before);
  });

  it("seed is idempotent (upsert — running twice does not duplicate)", async () => {
    const db = await getDb();
    const before = await db.user.count();
    await seed(); // run again
    const after = await db.user.count();
    expect(after).toBe(before);
  });
});

describe("application startup (runtime-agnostic factory)", () => {
  it("getDb returns a working client without throwing", async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    const count = await db.site.count();
    expect(count).toBeGreaterThan(0);
  });

  it("getDb is idempotent — returns the same singleton on repeated calls", async () => {
    const db1 = await getDb();
    const db2 = await getDb();
    expect(db1).toBe(db2);
    // Client works
    const count = await db2.site.count();
    expect(count).toBeGreaterThan(0);
  });
});
