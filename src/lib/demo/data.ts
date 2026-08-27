// CIRCUM Phase 1 UX Preview — Deterministic DEMO/TEST data.
// All data is synthetic and clearly labeled. No real Circum data.
// Per PRD §24 / ADR-0007: deterministic so preview comparisons stay stable across revisions.

export const DEMO_ORG = {
  organization: "Circum Life Sciences (DEMO)",
  sites: [
    { id: "site-tn", code: "TN", name: "DEMO Site — Tunisia", country: "Tunisia", timezone: "Africa/Tunis" },
    { id: "site-fr", code: "FR", name: "DEMO Site — France", country: "France", timezone: "Europe/Paris" },
    { id: "site-ch", code: "CH", name: "DEMO Site — Switzerland", country: "Switzerland", timezone: "Europe/Zurich" },
  ],
  departments: [
    { id: "dept-prod", siteId: "site-tn", code: "PROD", name: "Production" },
    { id: "dept-qual", siteId: "site-tn", code: "QUAL", name: "Quality" },
    { id: "dept-lab", siteId: "site-tn", code: "LAB", name: "Laboratory" },
    { id: "dept-maint", siteId: "site-tn", code: "MAINT", name: "Maintenance" },
    { id: "dept-wh", siteId: "site-tn", code: "WH", name: "Warehouse" },
    { id: "dept-val", siteId: "site-tn", code: "VAL", name: "Validation" },
    { id: "dept-lean", siteId: "site-tn", code: "LEAN", name: "Lean / Continuous Improvement" },
    { id: "dept-admin", siteId: "site-tn", code: "ADMIN", name: "Administration" },
  ],
} as const;

// 19 configurable roles per PRD §3
export type DemoRole = {
  id: string;
  name: string;
  description: string;
  isSystem: boolean;
  userCount: number;
  permissions: string[];
};

export const DEMO_ROLES: DemoRole[] = [
  { id: "role-super-admin", name: "Super Administrator", description: "Full platform access, all sites", isSystem: true, userCount: 1, permissions: ["*"] },
  { id: "role-site-admin", name: "Site Administrator", description: "Site configuration, users, roles", isSystem: true, userCount: 2, permissions: ["user.*", "role.*", "site.view", "dept.*"] },
  { id: "role-plant-mgr", name: "Plant Manager (Directeur)", description: "Command Center + Action Queue", isSystem: true, userCount: 1, permissions: ["command-center.view", "action-queue.view", "oee.view", "quality.view"] },
  { id: "role-prod-mgr", name: "Production Manager", description: "Production control + capacity", isSystem: true, userCount: 2, permissions: ["production.view", "work-order.*", "capacity.view"] },
  { id: "role-planner", name: "Production Planner", description: "Demand / capacity / material feasibility", isSystem: true, userCount: 1, permissions: ["planning.view", "capacity.view"] },
  { id: "role-supervisor", name: "Shift Supervisor", description: "Real-time shift board", isSystem: true, userCount: 4, permissions: ["shift.view", "execution.view"] },
  { id: "role-operator", name: "Operator", description: "My Work / execution", isSystem: true, userCount: 24, permissions: ["my-work.view", "execution.confirm"] },
  { id: "role-qual-mgr", name: "Quality Manager", description: "QMS cockpit", isSystem: true, userCount: 1, permissions: ["quality.view", "ncr.*", "capa.*", "batch-review.*"] },
  { id: "role-qa-reviewer", name: "QA Reviewer / Approver", description: "Batch review + release approval", isSystem: true, userCount: 2, permissions: ["batch-review.review", "batch-review.approve"] },
  { id: "role-qual-eng", name: "Quality Engineer", description: "NCR / deviation / RCA / CAPA", isSystem: true, userCount: 2, permissions: ["ncr.*", "deviation.*", "capa.*"] },
  { id: "role-lab-tech", name: "Laboratory Technician", description: "Samples / tests / results", isSystem: true, userCount: 3, permissions: ["lab.view", "sample.*", "test.*"] },
  { id: "role-val-eng", name: "Validation Engineer", description: "IQ/OQ/PQ + protocols", isSystem: true, userCount: 1, permissions: ["validation.view", "protocol.*"] },
  { id: "role-maint-mgr", name: "Maintenance Manager", description: "Equipment health + MTBF/MTTR", isSystem: true, userCount: 1, permissions: ["equipment.view", "maintenance.*"] },
  { id: "role-maint-tech", name: "Maintenance Technician", description: "My Work / maintenance", isSystem: true, userCount: 3, permissions: ["maintenance.view", "maintenance.execute"] },
  { id: "role-calib-tech", name: "Calibration Technician", description: "Instrument status + calibration", isSystem: true, userCount: 1, permissions: ["calibration.view", "calibration.execute"] },
  { id: "role-wh-mgr", name: "Warehouse / Logistics Manager", description: "Inventory / WIP / genealogy", isSystem: true, userCount: 1, permissions: ["warehouse.view", "material.view"] },
  { id: "role-lean-mgr", name: "Lean Manager", description: "OEE / Loss Tree / VSM / A3 / Kaizen", isSystem: true, userCount: 1, permissions: ["oee.view", "loss-tree.view", "vsm.*", "a3.*", "kaizen.*"] },
  { id: "role-auditor", name: "Auditor", description: "Read-only evidence + traceability", isSystem: true, userCount: 1, permissions: ["audit.view", "traceability.view"] },
  { id: "role-exec-viewer", name: "Executive Viewer", description: "Read-only executive cockpit", isSystem: true, userCount: 2, permissions: ["executive.view"] },
];

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  roleId: string;
  roleName: string;
  siteId: string;
  siteName: string;
  departmentId: string;
  departmentName: string;
  status: "active" | "disabled" | "pending";
  lastLogin: string | null;
  createdAt: string;
};

export const DEMO_USERS: DemoUser[] = [
  { id: "u-001", name: "Demo Admin", email: "demo.admin@circum.demo", roleId: "role-super-admin", roleName: "Super Administrator", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-admin", departmentName: "Administration", status: "active", lastLogin: "2025-01-15T08:30:00Z", createdAt: "2024-09-01T00:00:00Z" },
  { id: "u-002", name: "Demo Site Admin", email: "demo.siteadmin@circum.demo", roleId: "role-site-admin", roleName: "Site Administrator", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-admin", departmentName: "Administration", status: "active", lastLogin: "2025-01-14T17:45:00Z", createdAt: "2024-09-02T00:00:00Z" },
  { id: "u-003", name: "Demo Directeur", email: "demo.directeur@circum.demo", roleId: "role-plant-mgr", roleName: "Plant Manager", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-admin", departmentName: "Administration", status: "active", lastLogin: "2025-01-15T07:15:00Z", createdAt: "2024-09-03T00:00:00Z" },
  { id: "u-004", name: "Demo Production Manager", email: "demo.prodmgr@circum.demo", roleId: "role-prod-mgr", roleName: "Production Manager", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-prod", departmentName: "Production", status: "active", lastLogin: "2025-01-15T06:00:00Z", createdAt: "2024-09-04T00:00:00Z" },
  { id: "u-005", name: "Demo Planner", email: "demo.planner@circum.demo", roleId: "role-planner", roleName: "Production Planner", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-prod", departmentName: "Production", status: "active", lastLogin: "2025-01-14T16:20:00Z", createdAt: "2024-09-05T00:00:00Z" },
  { id: "u-006", name: "Demo Supervisor A", email: "demo.supervisor@circum.demo", roleId: "role-supervisor", roleName: "Shift Supervisor", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-prod", departmentName: "Production", status: "active", lastLogin: "2025-01-15T05:30:00Z", createdAt: "2024-09-06T00:00:00Z" },
  { id: "u-007", name: "Demo Operator", email: "demo.operator@circum.demo", roleId: "role-operator", roleName: "Operator", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-prod", departmentName: "Production", status: "active", lastLogin: "2025-01-15T04:00:00Z", createdAt: "2024-09-07T00:00:00Z" },
  { id: "u-008", name: "Demo Quality Manager", email: "demo.qualmgr@circum.demo", roleId: "role-qual-mgr", roleName: "Quality Manager", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-qual", departmentName: "Quality", status: "active", lastLogin: "2025-01-15T07:45:00Z", createdAt: "2024-09-08T00:00:00Z" },
  { id: "u-009", name: "Demo QA Reviewer", email: "demo.qareviewer@circum.demo", roleId: "role-qa-reviewer", roleName: "QA Reviewer / Approver", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-qual", departmentName: "Quality", status: "active", lastLogin: "2025-01-14T18:00:00Z", createdAt: "2024-09-09T00:00:00Z" },
  { id: "u-010", name: "Demo Quality Engineer", email: "demo.qualeng@circum.demo", roleId: "role-qual-eng", roleName: "Quality Engineer", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-qual", departmentName: "Quality", status: "active", lastLogin: "2025-01-15T06:30:00Z", createdAt: "2024-09-10T00:00:00Z" },
  { id: "u-011", name: "Demo Lab Technician", email: "demo.labtech@circum.demo", roleId: "role-lab-tech", roleName: "Laboratory Technician", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-lab", departmentName: "Laboratory", status: "active", lastLogin: "2025-01-14T19:15:00Z", createdAt: "2024-09-11T00:00:00Z" },
  { id: "u-012", name: "Demo Validation Engineer", email: "demo.valeng@circum.demo", roleId: "role-val-eng", roleName: "Validation Engineer", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-val", departmentName: "Validation", status: "active", lastLogin: "2025-01-14T15:00:00Z", createdAt: "2024-09-12T00:00:00Z" },
  { id: "u-013", name: "Demo Maintenance Manager", email: "demo.maintmgr@circum.demo", roleId: "role-maint-mgr", roleName: "Maintenance Manager", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-maint", departmentName: "Maintenance", status: "active", lastLogin: "2025-01-15T06:15:00Z", createdAt: "2024-09-13T00:00:00Z" },
  { id: "u-014", name: "Demo Maintenance Tech", email: "demo.mainttech@circum.demo", roleId: "role-maint-tech", roleName: "Maintenance Technician", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-maint", departmentName: "Maintenance", status: "active", lastLogin: "2025-01-15T03:30:00Z", createdAt: "2024-09-14T00:00:00Z" },
  { id: "u-015", name: "Demo Calibration Tech", email: "demo.calibtech@circum.demo", roleId: "role-calib-tech", roleName: "Calibration Technician", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-maint", departmentName: "Maintenance", status: "active", lastLogin: "2025-01-13T11:00:00Z", createdAt: "2024-09-15T00:00:00Z" },
  { id: "u-016", name: "Demo Warehouse Manager", email: "demo.whmgr@circum.demo", roleId: "role-wh-mgr", roleName: "Warehouse / Logistics Manager", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-wh", departmentName: "Warehouse", status: "active", lastLogin: "2025-01-15T05:00:00Z", createdAt: "2024-09-16T00:00:00Z" },
  { id: "u-017", name: "Demo Lean Manager", email: "demo.leanmgr@circum.demo", roleId: "role-lean-mgr", roleName: "Lean Manager", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-lean", departmentName: "Lean / Continuous Improvement", status: "active", lastLogin: "2025-01-15T07:00:00Z", createdAt: "2024-09-17T00:00:00Z" },
  { id: "u-018", name: "Demo Auditor", email: "demo.auditor@circum.demo", roleId: "role-auditor", roleName: "Auditor", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-qual", departmentName: "Quality", status: "active", lastLogin: "2025-01-12T10:30:00Z", createdAt: "2024-09-18T00:00:00Z" },
  { id: "u-019", name: "Demo Executive", email: "demo.executive@circum.demo", roleId: "role-exec-viewer", roleName: "Executive Viewer", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-admin", departmentName: "Administration", status: "active", lastLogin: "2025-01-14T20:00:00Z", createdAt: "2024-09-19T00:00:00Z" },
  { id: "u-020", name: "Demo Pending User", email: "demo.pending@circum.demo", roleId: "role-operator", roleName: "Operator", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-prod", departmentName: "Production", status: "pending", lastLogin: null, createdAt: "2025-01-10T00:00:00Z" },
  { id: "u-021", name: "Demo Disabled User", email: "demo.disabled@circum.demo", roleId: "role-operator", roleName: "Operator", siteId: "site-tn", siteName: "DEMO Site — Tunisia", departmentId: "dept-prod", departmentName: "Production", status: "disabled", lastLogin: "2024-12-20T14:00:00Z", createdAt: "2024-10-01T00:00:00Z" },
];

export type DemoAuditEvent = {
  id: string;
  timestamp: string;
  actor: string;
  actorEmail: string;
  action: string;
  module: string;
  entity: string;
  entityId: string;
  previousState: string | null;
  newState: string;
  reason: string;
  ipAddress: string;
};

export const DEMO_AUDIT_EVENTS: DemoAuditEvent[] = [
  { id: "ae-001", timestamp: "2025-01-15T08:30:12Z", actor: "Demo Admin", actorEmail: "demo.admin@circum.demo", action: "user.create", module: "user", entity: "User", entityId: "u-020", previousState: null, newState: "pending", reason: "New operator onboarding", ipAddress: "10.0.1.24" },
  { id: "ae-002", timestamp: "2025-01-15T08:15:03Z", actor: "Demo Admin", actorEmail: "demo.admin@circum.demo", action: "role.update", module: "role", entity: "Role", entityId: "role-qual-eng", previousState: "permissions:12", newState: "permissions:14", reason: "Added deviation.approve to Quality Engineer", ipAddress: "10.0.1.24" },
  { id: "ae-003", timestamp: "2025-01-15T07:45:55Z", actor: "Demo Quality Manager", actorEmail: "demo.qualmgr@circum.demo", action: "batch-review.transition", module: "batch-review", entity: "BatchReview", entityId: "BR-2025-0018", previousState: "ready_for_review", newState: "in_review", reason: "Started QA review", ipAddress: "10.0.2.11" },
  { id: "ae-004", timestamp: "2025-01-15T07:30:22Z", actor: "Demo Directeur", actorEmail: "demo.directeur@circum.demo", action: "action-queue.prioritize", module: "action-queue", entity: "ActionItem", entityId: "AI-0042", previousState: "priority:normal", newState: "priority:high", reason: "OEE drop on Line 3 escalated", ipAddress: "10.0.1.05" },
  { id: "ae-005", timestamp: "2025-01-15T07:15:40Z", actor: "Demo Directeur", actorEmail: "demo.directeur@circum.demo", action: "session.start", module: "auth", entity: "Session", entityId: "sess-9f3a2b", previousState: null, newState: "active", reason: "Sign-in", ipAddress: "10.0.1.05" },
  { id: "ae-006", timestamp: "2025-01-15T06:30:18Z", actor: "Demo Quality Engineer", actorEmail: "demo.qualeng@circum.demo", action: "ncr.create", module: "ncr", entity: "NCR", entityId: "NCR-2025-0107", previousState: null, newState: "draft", reason: "Dimensional nonconformance on Lot DL-2025-0042", ipAddress: "10.0.2.18" },
  { id: "ae-007", timestamp: "2025-01-15T06:00:01Z", actor: "Demo Production Manager", actorEmail: "demo.prodmgr@circum.demo", action: "work-order.transition", module: "work-order", entity: "WorkOrder", entityId: "WO-2025-0233", previousState: "planned", newState: "in_progress", reason: "Started production on Line 3", ipAddress: "10.0.3.02" },
  { id: "ae-008", timestamp: "2025-01-14T19:15:44Z", actor: "Demo Lab Technician", actorEmail: "demo.labtech@circum.demo", action: "test.result.enter", module: "test", entity: "TestResult", entityId: "TR-2025-1187", previousState: "pending", newState: "entered", reason: "Bioburden result entered for sample S-9921", ipAddress: "10.0.4.07" },
  { id: "ae-009", timestamp: "2025-01-14T18:00:09Z", actor: "Demo QA Reviewer", actorEmail: "demo.qareviewer@circum.demo", action: "batch-review.approve", module: "batch-review", entity: "BatchReview", entityId: "BR-2025-0017", previousState: "in_review", newState: "approved", reason: "All acceptance criteria met, sterile load confirmed", ipAddress: "10.0.2.12" },
  { id: "ae-010", timestamp: "2025-01-14T17:45:30Z", actor: "Demo Site Admin", actorEmail: "demo.siteadmin@circum.demo", action: "user.deactivate", module: "user", entity: "User", entityId: "u-021", previousState: "active", newState: "disabled", reason: "Maternity leave", ipAddress: "10.0.1.30" },
  { id: "ae-011", timestamp: "2025-01-14T16:20:55Z", actor: "Demo Planner", actorEmail: "demo.planner@circum.demo", action: "planning.publish", module: "planning", entity: "Plan", entityId: "PLAN-2025-W03", previousState: "draft", newState: "published", reason: "Weekly plan published for site TN", ipAddress: "10.0.3.15" },
  { id: "ae-012", timestamp: "2025-01-14T15:00:12Z", actor: "Demo Validation Engineer", actorEmail: "demo.valeng@circum.demo", action: "protocol.approve", module: "validation", entity: "ValidationProtocol", entityId: "VP-2025-0021", previousState: "in_review", newState: "approved", reason: "OQ protocol approved for equipment E-08", ipAddress: "10.0.5.04" },
];

export const DEMO_PERMISSIONS = [
  { slug: "command-center.view", module: "command-center", action: "view", label: "View Command Center" },
  { slug: "action-queue.view", module: "action-queue", action: "view", label: "View Action Queue" },
  { slug: "action-queue.assign", module: "action-queue", action: "assign", label: "Assign Action" },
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
  { slug: "oee.view", module: "oee", action: "view", label: "View OEE" },
  { slug: "loss-tree.view", module: "loss-tree", action: "view", label: "View Loss Tree" },
  { slug: "vsm.view", module: "vsm", action: "view", label: "View VSM" },
  { slug: "traceability.view", module: "traceability", action: "view", label: "View Traceability" },
  { slug: "executive.view", module: "executive", action: "view", label: "View Executive Cockpit" },
] as const;

export const DEMO_KPIS = [
  { slug: "total-users", label: "Total users", value: 21, target: 25, unit: "", trend: 2, trendDir: "up" as const, delta: "+2 this week" },
  { slug: "active-users", label: "Active users", value: 19, target: 21, unit: "", trend: 1, trendDir: "up" as const, delta: "+1 today" },
  { slug: "total-roles", label: "Roles", value: 19, target: 19, unit: "", trend: 0, trendDir: "flat" as const, delta: "stable" },
  { slug: "audit-events-24h", label: "Audit events (24h)", value: 47, target: 50, unit: "", trend: 8, trendDir: "down" as const, delta: "-8 vs yesterday" },
];

export const DEMO_ALERTS = [
  { id: "al-1", severity: "critical" as const, title: "Calibration expired", detail: "Instrument INS-023 on Line 3 — calibration expired", time: "10 min ago" },
  { id: "al-2", severity: "warning" as const, title: "Pending user approval", detail: "Demo Pending User awaits activation", time: "2 h ago" },
  { id: "al-3", severity: "info" as const, title: "New role configured", detail: "Quality Engineer role updated with deviation.approve", time: "5 h ago" },
];

export const DEMO_ACTION_QUEUE = [
  { id: "ai-1", title: "Approve calibration renewal INS-023", owner: "Demo Calibration Tech", priority: "high" as const, due: "Today", module: "calibration" },
  { id: "ai-2", title: "Review NCR-2025-0107", owner: "Demo Quality Engineer", priority: "high" as const, due: "Today", module: "ncr" },
  { id: "ai-3", title: "Approve batch BR-2025-0018", owner: "Demo QA Reviewer", priority: "medium" as const, due: "Tomorrow", module: "batch-review" },
  { id: "ai-4", title: "Publish weekly plan W04", owner: "Demo Planner", priority: "medium" as const, due: "Fri", module: "planning" },
];

// Session store — simulates auth state for the preview (no real auth)
import { create } from "zustand";

type SessionState = {
  signedIn: boolean;
  user: DemoUser | null;
  signIn: (user: DemoUser) => void;
  signOut: () => void;
};

export const useSession = create<SessionState>((set) => ({
  signedIn: false,
  user: null,
  signIn: (user) => set({ signedIn: true, user }),
  signOut: () => set({ signedIn: false, user: null }),
}));
