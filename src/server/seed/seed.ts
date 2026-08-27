// CIRCUM — Deterministic DEMO/TEST seed (Phase 1, Slice 1).
//
// Per PRD §24 / ADR-0007: deterministic synthetic data, clearly labeled DEMO,
// never presented as real Circum data. Idempotent — re-running produces the
// same state.
//
// Seed scope (Phase 1): Organization (sites, departments) + RBAC (roles,
// permissions, role-permission grants) + demo users (one per role + edge cases)
// + user-role grants scoped to site+department.
//
// Authentication (password hashes) are included here so Phase 1 Slice 2 (auth)
// can sign in with these demo accounts. The hashes are deterministic (bcrypt
// with a fixed dev salt) so the seed is reproducible.
//
// SAFETY: this seed is DEMO/TEST only. Never run against a production database.

import { getDb } from "../infrastructure/db/client";
import type { PrismaClient } from "@prisma/client";

// ─────────────────────────────────────────────────────────────────────────────
// DEMO organization (3 sites, 8 departments on site TN)
// ─────────────────────────────────────────────────────────────────────────────

const SITES = [
  { id: "site-tn", code: "TN", name: "DEMO Site — Tunisia", country: "Tunisia", timezone: "Africa/Tunis" },
  { id: "site-fr", code: "FR", name: "DEMO Site — France", country: "France", timezone: "Europe/Paris" },
  { id: "site-ch", code: "CH", name: "DEMO Site — Switzerland", country: "Switzerland", timezone: "Europe/Zurich" },
] as const;

const DEPARTMENTS = [
  { id: "dept-prod", siteId: "site-tn", code: "PROD", name: "Production" },
  { id: "dept-qual", siteId: "site-tn", code: "QUAL", name: "Quality" },
  { id: "dept-lab", siteId: "site-tn", code: "LAB", name: "Laboratory" },
  { id: "dept-maint", siteId: "site-tn", code: "MAINT", name: "Maintenance" },
  { id: "dept-wh", siteId: "site-tn", code: "WH", name: "Warehouse" },
  { id: "dept-val", siteId: "site-tn", code: "VAL", name: "Validation" },
  { id: "dept-lean", siteId: "site-tn", code: "LEAN", name: "Lean / Continuous Improvement" },
  { id: "dept-admin", siteId: "site-tn", code: "ADMIN", name: "Administration" },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// 19 roles (PRD §3) + their default permission slugs
// ─────────────────────────────────────────────────────────────────────────────

const ROLES = [
  { slug: "super-admin", name: "Super Administrator", description: "Full platform access, all sites", perms: ["*"] },
  { slug: "site-admin", name: "Site Administrator", description: "Site configuration, users, roles", perms: ["user.view", "user.create", "user.edit", "user.deactivate", "role.view", "role.create", "role.edit", "site.view", "dept.view", "audit.view"] },
  { slug: "plant-manager", name: "Plant Manager (Directeur)", description: "Command Center + Action Queue", perms: ["command-center.view", "action-queue.view", "oee.view", "quality.view"] },
  { slug: "production-manager", name: "Production Manager", description: "Production control + capacity", perms: ["production.view", "work-order.view", "work-order.transition", "capacity.view"] },
  { slug: "planner", name: "Production Planner", description: "Demand / capacity / material feasibility", perms: ["planning.view", "capacity.view"] },
  { slug: "supervisor", name: "Shift Supervisor", description: "Real-time shift board", perms: ["shift.view", "execution.view"] },
  { slug: "operator", name: "Operator", description: "My Work / execution", perms: ["my-work.view", "execution.confirm"] },
  { slug: "quality-manager", name: "Quality Manager", description: "QMS cockpit", perms: ["quality.view", "ncr.view", "ncr.create", "capa.view", "batch-review.view", "batch-review.review"] },
  { slug: "qa-reviewer", name: "QA Reviewer / Approver", description: "Batch review + release approval", perms: ["batch-review.view", "batch-review.review", "batch-review.approve"] },
  { slug: "quality-engineer", name: "Quality Engineer", description: "NCR / deviation / RCA / CAPA", perms: ["ncr.view", "ncr.create", "deviation.view", "capa.view"] },
  { slug: "lab-technician", name: "Laboratory Technician", description: "Samples / tests / results", perms: ["lab.view", "sample.view", "test.view"] },
  { slug: "validation-engineer", name: "Validation Engineer", description: "IQ/OQ/PQ + protocols", perms: ["validation.view", "protocol.view"] },
  { slug: "maintenance-manager", name: "Maintenance Manager", description: "Equipment health + MTBF/MTTR", perms: ["equipment.view", "maintenance.view"] },
  { slug: "maintenance-technician", name: "Maintenance Technician", description: "My Work / maintenance", perms: ["maintenance.view"] },
  { slug: "calibration-technician", name: "Calibration Technician", description: "Instrument status + calibration", perms: ["calibration.view"] },
  { slug: "warehouse-manager", name: "Warehouse / Logistics Manager", description: "Inventory / WIP / genealogy", perms: ["warehouse.view", "material.view"] },
  { slug: "lean-manager", name: "Lean Manager", description: "OEE / Loss Tree / VSM / A3 / Kaizen", perms: ["oee.view", "loss-tree.view", "vsm.view"] },
  { slug: "auditor", name: "Auditor", description: "Read-only evidence + traceability", perms: ["audit.view", "traceability.view"] },
  { slug: "executive-viewer", name: "Executive Viewer", description: "Read-only executive cockpit", perms: ["executive.view"] },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// Permissions (module × action) — the full dictionary referenced by roles above
// ─────────────────────────────────────────────────────────────────────────────

const PERMISSIONS = [
  { slug: "command-center.view", module: "command-center", action: "view", label: "View Command Center" },
  { slug: "action-queue.view", module: "action-queue", action: "view", label: "View Action Queue" },
  { slug: "user.view", module: "user", action: "view", label: "View Users" },
  { slug: "user.create", module: "user", action: "create", label: "Create User" },
  { slug: "user.edit", module: "user", action: "edit", label: "Edit User" },
  { slug: "user.deactivate", module: "user", action: "deactivate", label: "Deactivate User" },
  { slug: "role.view", module: "role", action: "view", label: "View Roles" },
  { slug: "role.create", module: "role", action: "create", label: "Create Role" },
  { slug: "role.edit", module: "role", action: "edit", label: "Edit Role" },
  { slug: "site.view", module: "site", action: "view", label: "View Sites" },
  { slug: "dept.view", module: "dept", action: "view", label: "View Departments" },
  { slug: "audit.view", module: "audit", action: "view", label: "View Audit Log" },
  { slug: "production.view", module: "production", action: "view", label: "View Production" },
  { slug: "work-order.view", module: "work-order", action: "view", label: "View Work Orders" },
  { slug: "work-order.transition", module: "work-order", action: "transition", label: "Transition Work Order" },
  { slug: "quality.view", module: "quality", action: "view", label: "View Quality" },
  { slug: "ncr.view", module: "ncr", action: "view", label: "View NCR" },
  { slug: "ncr.create", module: "ncr", action: "create", label: "Create NCR" },
  { slug: "deviation.view", module: "deviation", action: "view", label: "View Deviations" },
  { slug: "capa.view", module: "capa", action: "view", label: "View CAPA" },
  { slug: "batch-review.view", module: "batch-review", action: "view", label: "View Batch Review" },
  { slug: "batch-review.review", module: "batch-review", action: "review", label: "Review Batch" },
  { slug: "batch-review.approve", module: "batch-review", action: "approve", label: "Approve Batch Release" },
  { slug: "equipment.view", module: "equipment", action: "view", label: "View Equipment" },
  { slug: "maintenance.view", module: "maintenance", action: "view", label: "View Maintenance" },
  { slug: "calibration.view", module: "calibration", action: "view", label: "View Calibration" },
  { slug: "lab.view", module: "lab", action: "view", label: "View Laboratory" },
  { slug: "sample.view", module: "sample", action: "view", label: "View Samples" },
  { slug: "test.view", module: "test", action: "view", label: "View Tests" },
  { slug: "validation.view", module: "validation", action: "view", label: "View Validation" },
  { slug: "protocol.view", module: "protocol", action: "view", label: "View Protocols" },
  { slug: "oee.view", module: "oee", action: "view", label: "View OEE" },
  { slug: "loss-tree.view", module: "loss-tree", action: "view", label: "View Loss Tree" },
  { slug: "vsm.view", module: "vsm", action: "view", label: "View VSM" },
  { slug: "warehouse.view", module: "warehouse", action: "view", label: "View Warehouse" },
  { slug: "material.view", module: "material", action: "view", label: "View Materials" },
  { slug: "planning.view", module: "planning", action: "view", label: "View Planning" },
  { slug: "capacity.view", module: "capacity", action: "view", label: "View Capacity" },
  { slug: "shift.view", module: "shift", action: "view", label: "View Shifts" },
  { slug: "execution.view", module: "execution", action: "view", label: "View Execution" },
  { slug: "execution.confirm", module: "execution", action: "confirm", label: "Confirm Execution" },
  { slug: "my-work.view", module: "my-work", action: "view", label: "View My Work" },
  { slug: "traceability.view", module: "traceability", action: "view", label: "View Traceability" },
  { slug: "executive.view", module: "executive", action: "view", label: "View Executive Cockpit" },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// Demo users (21) — one per role + edge cases (pending, disabled)
// All have the same deterministic demo password hash (bcrypt, dev salt).
// ─────────────────────────────────────────────────────────────────────────────

// Deterministic bcrypt hash for password "demo1234" (dev-only, NOT for production).
// Generated with: bcrypt.hashSync("demo1234", 10) — salt is embedded in the hash.
const DEMO_PASSWORD_HASH = "$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy";

interface DemoUserSeed {
  id: string;
  email: string;
  name: string;
  roleSlug: string;
  departmentId: string;
  status: "ACTIVE" | "PENDING" | "DISABLED";
}

const USERS: DemoUserSeed[] = [
  { id: "u-001", email: "demo.admin@circum.demo", name: "Demo Admin", roleSlug: "super-admin", departmentId: "dept-admin", status: "ACTIVE" },
  { id: "u-002", email: "demo.siteadmin@circum.demo", name: "Demo Site Admin", roleSlug: "site-admin", departmentId: "dept-admin", status: "ACTIVE" },
  { id: "u-003", email: "demo.directeur@circum.demo", name: "Demo Directeur", roleSlug: "plant-manager", departmentId: "dept-admin", status: "ACTIVE" },
  { id: "u-004", email: "demo.prodmgr@circum.demo", name: "Demo Production Manager", roleSlug: "production-manager", departmentId: "dept-prod", status: "ACTIVE" },
  { id: "u-005", email: "demo.planner@circum.demo", name: "Demo Planner", roleSlug: "planner", departmentId: "dept-prod", status: "ACTIVE" },
  { id: "u-006", email: "demo.supervisor@circum.demo", name: "Demo Supervisor A", roleSlug: "supervisor", departmentId: "dept-prod", status: "ACTIVE" },
  { id: "u-007", email: "demo.operator@circum.demo", name: "Demo Operator", roleSlug: "operator", departmentId: "dept-prod", status: "ACTIVE" },
  { id: "u-008", email: "demo.qualmgr@circum.demo", name: "Demo Quality Manager", roleSlug: "quality-manager", departmentId: "dept-qual", status: "ACTIVE" },
  { id: "u-009", email: "demo.qareviewer@circum.demo", name: "Demo QA Reviewer", roleSlug: "qa-reviewer", departmentId: "dept-qual", status: "ACTIVE" },
  { id: "u-010", email: "demo.qualeng@circum.demo", name: "Demo Quality Engineer", roleSlug: "quality-engineer", departmentId: "dept-qual", status: "ACTIVE" },
  { id: "u-011", email: "demo.labtech@circum.demo", name: "Demo Lab Technician", roleSlug: "lab-technician", departmentId: "dept-lab", status: "ACTIVE" },
  { id: "u-012", email: "demo.valeng@circum.demo", name: "Demo Validation Engineer", roleSlug: "validation-engineer", departmentId: "dept-val", status: "ACTIVE" },
  { id: "u-013", email: "demo.maintmgr@circum.demo", name: "Demo Maintenance Manager", roleSlug: "maintenance-manager", departmentId: "dept-maint", status: "ACTIVE" },
  { id: "u-014", email: "demo.mainttech@circum.demo", name: "Demo Maintenance Tech", roleSlug: "maintenance-technician", departmentId: "dept-maint", status: "ACTIVE" },
  { id: "u-015", email: "demo.calibtech@circum.demo", name: "Demo Calibration Tech", roleSlug: "calibration-technician", departmentId: "dept-maint", status: "ACTIVE" },
  { id: "u-016", email: "demo.whmgr@circum.demo", name: "Demo Warehouse Manager", roleSlug: "warehouse-manager", departmentId: "dept-wh", status: "ACTIVE" },
  { id: "u-017", email: "demo.leanmgr@circum.demo", name: "Demo Lean Manager", roleSlug: "lean-manager", departmentId: "dept-lean", status: "ACTIVE" },
  { id: "u-018", email: "demo.auditor@circum.demo", name: "Demo Auditor", roleSlug: "auditor", departmentId: "dept-qual", status: "ACTIVE" },
  { id: "u-019", email: "demo.executive@circum.demo", name: "Demo Executive", roleSlug: "executive-viewer", departmentId: "dept-admin", status: "ACTIVE" },
  { id: "u-020", email: "demo.pending@circum.demo", name: "Demo Pending User", roleSlug: "operator", departmentId: "dept-prod", status: "PENDING" },
  { id: "u-021", email: "demo.disabled@circum.demo", name: "Demo Disabled User", roleSlug: "operator", departmentId: "dept-prod", status: "DISABLED" },
];

// ─────────────────────────────────────────────────────────────────────────────
// Seed execution
// ─────────────────────────────────────────────────────────────────────────────

export interface SeedResult {
  sites: number;
  departments: number;
  roles: number;
  permissions: number;
  rolePermissions: number;
  users: number;
  userRoles: number;
}

export async function seed(client?: PrismaClient): Promise<SeedResult> {
  const db = client ?? (await getDb());

  // 1. Sites — upsert by id (idempotent)
  for (const s of SITES) {
    await db.site.upsert({
      where: { id: s.id },
      create: { id: s.id, code: s.code, name: s.name, country: s.country, timezone: s.timezone },
      update: { code: s.code, name: s.name, country: s.country, timezone: s.timezone },
    });
  }

  // 2. Departments — upsert by id
  for (const d of DEPARTMENTS) {
    await db.department.upsert({
      where: { id: d.id },
      create: { id: d.id, siteId: d.siteId, code: d.code, name: d.name },
      update: { siteId: d.siteId, code: d.code, name: d.name },
    });
  }

  // 3. Permissions — upsert by slug
  for (const p of PERMISSIONS) {
    await db.permission.upsert({
      where: { slug: p.slug },
      create: { slug: p.slug, module: p.module, action: p.action, label: p.label },
      update: { module: p.module, action: p.action, label: p.label },
    });
  }

  // 4. Roles — upsert by slug; all marked isSystem=true (seeded roles are system)
  for (const r of ROLES) {
    await db.role.upsert({
      where: { slug: r.slug },
      create: { slug: r.slug, name: r.name, description: r.description, isSystem: true },
      update: { name: r.name, description: r.description, isSystem: true },
    });
  }

  // 5. Role-permission grants — for "*" roles, grant ALL permissions
  let rolePermissionsCount = 0;
  for (const r of ROLES) {
    const role = await db.role.findUniqueOrThrow({ where: { slug: r.slug } });
    if (r.perms.includes("*")) {
      const allPerms = await db.permission.findMany();
      for (const p of allPerms) {
        await db.rolePermission.upsert({
          where: { roleId_permissionId: { roleId: role.id, permissionId: p.id } },
          create: { roleId: role.id, permissionId: p.id },
          update: {},
        });
        rolePermissionsCount++;
      }
    } else {
      for (const slug of r.perms) {
        const p = await db.permission.findUniqueOrThrow({ where: { slug } });
        await db.rolePermission.upsert({
          where: { roleId_permissionId: { roleId: role.id, permissionId: p.id } },
          create: { roleId: role.id, permissionId: p.id },
          update: {},
        });
        rolePermissionsCount++;
      }
    }
  }

  // 6. Demo users — upsert by email; set passwordHash (dev-only)
  for (const u of USERS) {
    await db.user.upsert({
      where: { email: u.email },
      create: {
        id: u.id,
        email: u.email,
        name: u.name,
        passwordHash: DEMO_PASSWORD_HASH,
        status: u.status,
      },
      update: {
        name: u.name,
        passwordHash: DEMO_PASSWORD_HASH,
        status: u.status,
      },
    });
  }

  // 7. User-role grants — scoped to site TN + the user's department
  let userRolesCount = 0;
  for (const u of USERS) {
    const role = await db.role.findUniqueOrThrow({ where: { slug: u.roleSlug } });
    await db.userRole.upsert({
      where: {
        userId_roleId_siteId_departmentId: {
          userId: u.id,
          roleId: role.id,
          siteId: "site-tn",
          departmentId: u.departmentId,
        },
      },
      create: {
        userId: u.id,
        roleId: role.id,
        siteId: "site-tn",
        departmentId: u.departmentId,
        grantedBy: "seed",
      },
      update: {},
    });
    userRolesCount++;
  }

  return {
    sites: SITES.length,
    departments: DEPARTMENTS.length,
    roles: ROLES.length,
    permissions: PERMISSIONS.length,
    rolePermissions: rolePermissionsCount,
    users: USERS.length,
    userRoles: userRolesCount,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// CLI entrypoint: `bun run src/server/seed/seed.ts`
// ─────────────────────────────────────────────────────────────────────────────

async function main() {
  console.log("[seed] CIRCUM DEMO/TEST seed — starting");
  const result = await seed();
  console.log("[seed] DONE:", JSON.stringify(result, null, 2));
}

// ─────────────────────────────────────────────────────────────────────────────
// CLI entrypoint: `bun run src/server/seed/seed.ts`
// Only runs when invoked directly as a script (not when imported by tests).
// ─────────────────────────────────────────────────────────────────────────────

const isMain = typeof process !== "undefined" && process.argv[1] &&
  import.meta.url === new URL(`file://${process.argv[1]}`).href;

if (isMain) {
  main()
    .catch((err) => {
      console.error("[seed] FAILED:", err);
      process.exit(1);
    });
}
