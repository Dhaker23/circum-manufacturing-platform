// CIRCUM — legacy db client re-export.
//
// The canonical database boundary is now `src/server/infrastructure/db/client.ts`
// (per ADR-0002 repository boundary + ADR-0011 runtime-agnostic factory).
//
// This file is kept only for backward compatibility during the Phase 1 transition.
// New code should import from `@/server/infrastructure/db/client` instead.
//
// Note: this legacy export constructs a PrismaClient WITHOUT the driver adapter,
// which only works when DATABASE_URL points at a real PostgreSQL server (staging/prod).
// For sandbox dev/test (PGlite), use `getDb()` from the new boundary.

import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["warn", "error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
