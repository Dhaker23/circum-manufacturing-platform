# ADR-0004: RBAC Model — User → Role → Permission → Scope

- **Status:** Accepted
- **Date:** Phase 0
- **Decision owner:** Circum Life Sciences owner (decision 4)
- **Supersedes:** none
- **Superseded by:** none

## Context

The PRD (§3) defines 19 configurable roles and requires "least privilege, site/department/module access and controlled workflow transitions." The scaffold has a demo `User` with no role, no permission model, no site scoping.

Phase 0 proposed either (a) an enum role on `User`, or (b) a normalized `User → Role → Permission` graph. The owner approved the normalized graph with explicit compound scoping.

## Decision

Adopt a normalized RBAC graph with compound scope:

```
User ──< UserRole >── Role ──< RolePermission >── Permission
                                                      │
                                                      ▼
                                             Scope (Site + Department + Module + Action)
```

### Entities (Phase 1)

| Entity | Fields |
|---|---|
| `User` | id, email, name, status (ACTIVE/DISABLED), siteId (primary), createdAt, updatedAt |
| `Role` | id, name, description, isSystem (seeded roles cannot be deleted) |
| `Permission` | id, action, module, description |
| `RolePermission` | roleId, permissionId (composite PK) |
| `UserRole` | userId, roleId, siteId, departmentId (composite PK) — grants a role scoped to a site+department |
| `Site` | id, name, code, country, timezone |
| `Department` | id, siteId, name, code |

### Scope definition

A **Scope** is the 4-tuple: `(Site, Department, Module, Action)`.

- **Site** — which physical location.
- **Department** — which functional unit (Production, Quality, Lab, Maintenance, Warehouse, Validation, etc.).
- **Module** — which feature area (e.g. `ncr`, `batch_review`, `oee`).
- **Action** — which controlled verb (`view`, `create`, `edit`, `transition`, `approve`, `release`).

### Authorization flow

1. **Route protection** — `middleware.ts` checks session for every `/api/*` and protected page.
2. **Permission check** — every API route calls `requirePermission(action, module, scope)` where `scope` is derived from the route + the user's `UserRole` grants.
3. **Data scoping** — Prisma `where` clauses are augmented with the user's site/department grants so a user only sees records they are scoped to.
4. **Transition guard** — controlled state transitions additionally verify the user holds the specific action permission for the entity's scope.

### 19 seeded roles (PRD §3)

Super Administrator, Site Administrator, Plant Manager, Production Manager, Production Planner, Shift Supervisor, Operator, Quality Manager, QA Reviewer/Approver, Quality Engineer, Laboratory Technician, Validation Engineer, Maintenance Manager, Maintenance Technician, Calibration Technician, Warehouse/Logistics Manager, Lean Manager, Auditor, Executive Viewer.

Each role is seeded with a default permission set; site administrators can adjust grants within their site (audited).

## Consequences

- **Positive:** Least privilege is enforceable per site/department/module/action; role changes are auditable; no hardcoded role checks scattered in code.
- **Negative:** More complex than an enum; requires a permission policy file (`src/server/infrastructure/rbac/policy.ts`) as the single source of truth for action×module combinations.
- **Neutral:** `Auditor` and `Executive Viewer` roles are read-only (no transition/approve/release actions).

## Alternatives considered

- **Enum role on `User`:** Rejected — cannot express per-site/per-department scoping; role changes require migrations; cannot grant fine-grained actions.
- **Attribute-based access control (ABAC) with policy engine:** Rejected as premature — RBAC with compound scope is sufficient for Phase 1–14; ABAC can be layered later if needed.

## References

- Owner decision 4 (RBAC).
- PRD §3 (Users and RBAC), §10 (Security), §31 (GitHub Development — auth context).
- Master Prompt §13 (Controlled Workflows), §16 (Security), §17 (Audit Trail).
- Related: ADR-0002 (Architecture), ADR-0003 (API).
