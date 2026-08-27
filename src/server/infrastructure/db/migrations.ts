// CIRCUM — Migration runner (Phase 1, Slice 1).
//
// Applies versioned Prisma migration SQL files to the database via the
// infrastructure boundary. Works against both PGlite (dev/test) and real
// PostgreSQL (staging/prod) because it uses Prisma's `$executeRawUnsafe`.
//
// Why not `prisma migrate dev`? It requires a shadow database (CREATE DATABASE),
// which PGlite cannot do (ADR-0011). The diff+execute workflow is the documented
// Prisma approach for restricted-DB environments:
//   - `prisma migrate diff --from-empty --to-schema-datamodel schema.prisma --script`
//     generates the SQL offline (no DB connection).
//   - This runner applies the generated SQL files in order.
//
// In staging/production (real Postgres), `prisma migrate deploy` is preferred;
// this runner is the dev/test path. Both produce the same schema state.

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { getDb, getPgliteInstance } from "./client";

const MIGRATIONS_DIR = join(process.cwd(), "prisma", "migrations");

/**
 * Applied-migrations tracking table. We create it if missing, so we can skip
 * already-applied migrations on re-run (idempotent). Mirrors Prisma's own
 * `_prisma_migrations` table conceptually but is CIRCUM-owned and transparent.
 */
const ENSURE_TRACKING_TABLE = `
  CREATE TABLE IF NOT EXISTS "_circum_migrations" (
    "id"            TEXT        NOT NULL PRIMARY KEY,
    "applied_at"    TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "checksum"      TEXT        NOT NULL
  );
`;

interface MigrationFile {
  name: string;
  sql: string;
  checksum: string;
}

async function listMigrations(): Promise<MigrationFile[]> {
  let entries: string[];
  try {
    entries = await readdir(MIGRATIONS_DIR);
  } catch {
    return [];
  }
  const dirs = entries.filter((e) => !e.startsWith(".")).sort();
  const migrations: MigrationFile[] = [];
  for (const dir of dirs) {
    const sqlPath = join(MIGRATIONS_DIR, dir, "migration.sql");
    let sql: string;
    try {
      sql = await readFile(sqlPath, "utf8");
    } catch {
      continue; // skip dirs without migration.sql
    }
    migrations.push({
      name: dir,
      sql,
      checksum: simpleHash(sql),
    });
  }
  return migrations;
}

function simpleHash(s: string): string {
  // Simple deterministic checksum (not cryptographic — used only to detect drift).
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return (h >>> 0).toString(16);
}

export interface MigrationResult {
  applied: string[];
  skipped: string[];
  total: number;
}

/**
 * Apply all pending migrations in order. Idempotent: migrations already recorded
 * in `_circum_migrations` are skipped.
 */
export async function runMigrations(): Promise<MigrationResult> {
  const db = await getDb();

  // Ensure tracking table exists (single statement — safe).
  await db.$executeRawUnsafe(ENSURE_TRACKING_TABLE);

  // Read already-applied migrations
  const appliedRows = (await db.$queryRaw<{ id: string; checksum: string }[]>`
    SELECT id, checksum FROM "_circum_migrations"
  `) as { id: string; checksum: string }[];
  const appliedMap = new Map(appliedRows.map((r) => [r.id, r.checksum]));

  const migrations = await listMigrations();
  const result: MigrationResult = { applied: [], skipped: [], total: migrations.length };

  for (const migration of migrations) {
    const already = appliedMap.get(migration.name);
    if (already) {
      if (already !== migration.checksum) {
        throw new Error(
          `Migration drift detected: "${migration.name}" was applied with checksum ${already} but the file now has checksum ${migration.checksum}. ` +
            `Database migrations must not be edited after being applied (per ADR-0006 controlled-change rule).`
        );
      }
      result.skipped.push(migration.name);
      continue;
    }

    // Split the migration SQL into individual statements. PGlite (via the
    // driver adapter) cannot execute multi-statement strings in a single
    // prepared statement ("cannot insert multiple commands into a prepared
    // statement"). Real PostgreSQL via pg also prefers single statements.
    // We split on `;` at the end of lines, respecting comments and strings.
    const statements = splitSqlStatements(migration.sql);
    for (const stmt of statements) {
      const trimmed = stmt.trim();
      if (!trimmed) continue;
      await db.$executeRawUnsafe(trimmed);
    }

    // Record the applied migration
    await db.$executeRawUnsafe(
      `INSERT INTO "_circum_migrations" ("id", "checksum") VALUES ($1, $2)`,
      migration.name,
      migration.checksum
    );

    result.applied.push(migration.name);
  }

  return result;
}

/**
 * Split a multi-statement SQL string into individual statements.
 * Respects:
 *   - `--` line comments (skip to end of line)
 *   - `/* ... *\/` block comments
 *   - single-quoted strings ('')
 *   - dollar-quoted strings ($tag$ ... $tag$)
 * Statements are delimited by `;` at the top level (not inside strings/comments).
 */
function splitSqlStatements(sql: string): string[] {
  const statements: string[] = [];
  let current = "";
  let i = 0;
  let inSingleQuote = false;
  let inLineComment = false;
  let inBlockComment = false;
  let dollarTag: string | null = null;

  while (i < sql.length) {
    const ch = sql[i];
    const next = sql[i + 1] ?? "";

    if (inLineComment) {
      current += ch;
      if (ch === "\n") inLineComment = false;
      i++;
      continue;
    }
    if (inBlockComment) {
      current += ch;
      if (ch === "*" && next === "/") {
        current += next;
        i += 2;
        inBlockComment = false;
        continue;
      }
      i++;
      continue;
    }
    if (dollarTag !== null) {
      current += ch;
      if (ch === "$") {
        // Check if the following chars match the closing tag
        const tagEnd = sql.indexOf("$" + dollarTag + "$", i);
        if (tagEnd === i) {
          current += dollarTag + "$";
          i += 1 + dollarTag.length + 1;
          dollarTag = null;
          continue;
        }
      }
      i++;
      continue;
    }
    if (inSingleQuote) {
      current += ch;
      if (ch === "'") {
        // Escaped quote is ''
        if (next !== "'") inSingleQuote = false;
        else {
          current += next;
          i += 2;
          continue;
        }
      }
      i++;
      continue;
    }

    // Not inside any string/comment
    if (ch === "-" && next === "-") {
      inLineComment = true;
      current += ch + next;
      i += 2;
      continue;
    }
    if (ch === "/" && next === "*") {
      inBlockComment = true;
      current += ch + next;
      i += 2;
      continue;
    }
    if (ch === "'") {
      inSingleQuote = true;
      current += ch;
      i++;
      continue;
    }
    if (ch === "$") {
      // Try to read a dollar-tag: $identifier$
      const match = /^\$(\w*)\$/.exec(sql.slice(i));
      if (match) {
        dollarTag = match[1];
        current += match[0];
        i += match[0].length;
        continue;
      }
    }
    if (ch === ";") {
      current += ch;
      statements.push(current);
      current = "";
      i++;
      continue;
    }

    current += ch;
    i++;
  }

  // Trailing statement without `;`
  if (current.trim()) {
    statements.push(current);
  }
  return statements;
}

/**
 * Drop all CIRCUM tables (test-only, for clean rebuild). Uses PGlite's direct
 * exec when available; otherwise drops via Prisma raw queries.
 *
 * NOTE: After dropping the schema, prepared statements cached by the Prisma
 * driver adapter may reference non-existent tables. For test-reset purposes,
 * prefer `truncateAllTables()` (TRUNCATE keeps the schema intact).
 */
export async function dropAllTables(): Promise<void> {
  const pglite = await getPgliteInstance();
  if (pglite) {
    await pglite.exec(`
      DROP SCHEMA IF EXISTS "public" CASCADE;
      CREATE SCHEMA "public";
    `);
    return;
  }
  const db = await getDb();
  const tables = [
    "audit_events",
    "user_roles",
    "role_permissions",
    "permissions",
    "roles",
    "users",
    "departments",
    "sites",
    "_circum_migrations",
  ];
  for (const t of tables) {
    await db.$executeRawUnsafe(`DROP TABLE IF EXISTS "${t}" CASCADE;`);
  }
}

/**
 * Truncate all CIRCUM **domain** tables (test-only, faster than drop+recreate).
 * Keeps the schema AND the `_circum_migrations` tracking table intact, so
 * prepared statements remain valid and migration-idempotency assertions hold.
 *
 * Implementation note: PGlite's driver adapter has an internal state bug when
 * running multi-table `TRUNCATE ... CASCADE` via Prisma's `$executeRawUnsafe`
 * (the `_PostgresSendReadyForQueryIfNecessary` WASM symbol becomes undefined
 * after the first multi-table TRUNCATE). We therefore run the TRUNCATE via
 * PGlite's direct `exec` API when available (dev/test), which bypasses the
 * adapter's extended-query protocol. On real PostgreSQL (staging/prod), the
 * standard Prisma raw query path works fine.
 */
export async function truncateAllTables(): Promise<void> {
  const pglite = await getPgliteInstance();
  const tables = [
    "audit_events",
    "user_roles",
    "role_permissions",
    "permissions",
    "roles",
    "users",
    "departments",
    "sites",
    // NOTE: _circum_migrations intentionally NOT truncated — it's metadata.
  ];
  const sql = `TRUNCATE TABLE ${tables.map((t) => `"${t}"`).join(", ")} CASCADE;`;
  if (pglite) {
    await pglite.exec(sql);
    return;
  }
  const db = await getDb();
  await db.$executeRawUnsafe(sql);
}

/**
 * Full reset: drop everything, re-run migrations. Used by tests and the seed
 * script for deterministic rebuilds.
 */
export async function resetDatabase(): Promise<MigrationResult> {
  await dropAllTables();
  return runMigrations();
}
