// CIRCUM — Database infrastructure boundary (per ADR-0011, ADR-0002).
//
// This module is the SINGLE place that knows about the database runtime.
// Application/domain services depend on the exported `db` (PrismaClient) and
// repository interfaces — never on PGlite or Prisma internals directly.
//
// Runtime selection (per ADR-0011):
//   - dev / test (sandbox): PGlite (PostgreSQL via WebAssembly, in-process)
//   - staging / production : real PostgreSQL server (via @prisma/adapter-pg)
//
// The selection is driven by DATABASE_URL:
//   - host "pglite-dev" OR protocol "pglite:" → PGlite driver adapter
//   - otherwise                               → standard Prisma postgresql client
//
// Prisma schema provider stays "postgresql" in both modes — only the adapter
// differs. This keeps the schema 100% PostgreSQL-native (ADR-0001) while
// allowing sandbox development without a real Postgres server (ADR-0011).

import { PrismaClient } from "@prisma/client";

// ─────────────────────────────────────────────────────────────────────────────
// Runtime detection
// ─────────────────────────────────────────────────────────────────────────────

type DbRuntime = "pglite" | "postgres";

interface RuntimeConfig {
  runtime: DbRuntime;
  /** For pglite: the filesystem path (dev) or "memory" (test). */
  pgliteDataDir?: string;
  /** For postgres: the real connection URL. */
  postgresUrl?: string;
}

function detectRuntime(databaseUrl: string): RuntimeConfig {
  const url = databaseUrl.trim();
  // PGlite dev/test sentinels
  if (
    url.startsWith("pglite:") ||
    url.includes("@pglite-dev:") ||
    url.includes("@pglite-test:") ||
    url.includes("@pglite-memory:")
  ) {
    let pgliteDataDir: string | undefined;
    if (url.startsWith("pglite://memory") || url.includes("@pglite-memory:")) {
      pgliteDataDir = "memory";
    } else if (url.startsWith("pglite:")) {
      pgliteDataDir = url.replace(/^pglite:\/\//, "").replace(/\/$/, "");
    } else {
      // postgresql://user:pass@pglite-dev:5432/db — derive a stable path from db name
      const dbName = url.match(/\/([^/?]+)$/)?.[1] ?? "circum_dev";
      pgliteDataDir = `./db/${dbName}.pglite`;
    }
    return { runtime: "pglite", pgliteDataDir };
  }
  // Real PostgreSQL
  return { runtime: "postgres", postgresUrl: url };
}

// ─────────────────────────────────────────────────────────────────────────────
// Prisma client factory (runtime-aware)
// ─────────────────────────────────────────────────────────────────────────────

// We lazily import the PGlite adapter only when needed, so production builds
// don't pull PGlite (WASM) into the bundle when DATABASE_URL points at real Postgres.
let _client: PrismaClient | null = null;
let _pgliteInstance: unknown | null = null;

async function createPgliteClient(dataDir: string): Promise<PrismaClient> {
  // Dynamic imports — keeps PGlite out of production when not used.
  const { PGlite } = await import("@electric-sql/pglite");
  const { PrismaPGlite } = await import("pglite-prisma-adapter");

  const isMemory = dataDir === "memory";
  const pglite = isMemory
    ? new PGlite()
    : new PGlite(dataDir);
  _pgliteInstance = pglite;

  const adapter = new PrismaPGlite(pglite);
  return new PrismaClient({ adapter } as ConstructorParameters<typeof PrismaClient>[0]);
}

async function createPostgresClient(url: string): Promise<PrismaClient> {
  // Real PostgreSQL via the standard Prisma pg adapter.
  const { Pool } = await import("pg");
  const { PrismaPg } = await import("@prisma/adapter-pg");
  const pool = new Pool({ connectionString: url });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter } as ConstructorParameters<typeof PrismaClient>[0]);
}

/** Returns the PrismaClient singleton, creating it (with the right adapter) on first call. */
export async function getDb(): Promise<PrismaClient> {
  if (_client) return _client;
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set. Provide it in .env (dev/test) or the environment (staging/prod).");
  }
  const config = detectRuntime(databaseUrl);
  if (config.runtime === "pglite") {
    _client = await createPgliteClient(config.pgliteDataDir ?? "memory");
  } else {
    _client = await createPostgresClient(config.postgresUrl!);
  }
  return _client;
}

/**
 * Synchronous accessor for the already-initialized client (throws if not initialized).
 * Use `getDb()` for async initialization; use this in repository methods that assume
 * the client is already warm (the app server keeps it warm after startup).
 */
export function db(): PrismaClient {
  if (!_client) {
    throw new Error("Database not initialized. Call await getDb() during startup before using db().");
  }
  return _client;
}

/** Returns the raw PGlite instance (test-only, for direct SQL inspection / reset). */
export async function getPgliteInstance(): Promise<import("@electric-sql/pglite").PGlite | null> {
  if (!_pgliteInstance) {
    await getDb(); // triggers initialization
  }
  return _pgliteInstance as import("@electric-sql/pglite").PGlite | null;
}

/** Whether the current runtime is PGlite (dev/test) — used for conditional test logic. */
export function isPgliteRuntime(): boolean {
  const url = process.env.DATABASE_URL ?? "";
  return detectRuntime(url).runtime === "pglite";
}

/** Close the client + underlying PGlite instance (for graceful shutdown / test teardown). */
export async function closeDb(): Promise<void> {
  if (_pgliteInstance) {
    const pglite = _pgliteInstance as { close: () => Promise<void> };
    await pglite.close();
    _pgliteInstance = null;
  }
  if (_client) {
    await _client.$disconnect();
    _client = null;
  }
}

/** Reset the singleton (test-only: forces a fresh client on next getDb()). */
export function _resetForTesting(): void {
  _client = null;
  _pgliteInstance = null;
}
