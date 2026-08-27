# Phase 0 — UX Preview Record

> Per [ADR-0010](../adr/0010-live-preview-gates.md), every phase keeps a lightweight preview record here.

## Phase 0 — Shell & Design Foundation

- **Phase objective:** Establish the application shell, design system foundation, and preview mechanics before Phase 1 (Identity/RBAC) implementation.
- **Status:** Phase 0 is a discovery/blueprint phase. Per owner decision 11, **no preview surface is built in Phase 0** — only documentation, ADRs, and the architecture blueprint. The first browser-visible preview will be the **Phase 1 UX Preview** (identity/admin/RBAC screens).

## Phase 0 deliverables (this phase)

- ✅ Phase 0 Project Discovery & Product Blueprint Report (delivered in conversation)
- ✅ Owner decisions incorporated (11 decisions)
- ✅ ADRs 0001–0010 created
- ✅ `CONTEXT.md`, `DOMAIN_GLOSSARY.md`
- ✅ `docs/` skeleton (11 subfolders)
- ✅ `docs/architecture/overview.md`, `docs/architecture/phase-0-decisions.md`
- ✅ `docs/git/workflow.md`, this file

## Phase 0 UX preview scope (proposed — not yet built)

Per PRD §21 (Phase 0 preview scope): "Preview application shell, navigation/sidebar, header, site/context selector, global search, grid/layout system, typography, cards, table style, status language, responsive behavior, RTL support and preview mechanics."

This preview is **deferred to the start of Phase 1** (combined with the Phase 1 shell) because:
1. Owner decision 11 explicitly limits Phase 0 to documentation + ADRs, then STOP.
2. The shell is a foundation artifact that naturally accompanies Phase 1 (Identity/Admin) — building it standalone would create a throwaway preview.

The Phase 1 UX preview will include the Phase 0 shell scope as its first deliverable.

## Proposed Phase 1 UX preview (next gate)

**Scope:** sign-in/session states, role-aware navigation, site/department administration, user/role screens, permission matrix, audit views — plus the application shell (sidebar, header, site/context selector, global search, theme toggle, language switcher FR/EN/AR).

**States to demonstrate:** loading, empty, error, permission-denied, success, workflow transitions (sign-in → authenticated; role assignment).

**Viewports:** desktop (1440px), tablet (768px), Arabic RTL.

**Data:** deterministic DEMO/TEST seed (3 sites, 5 departments, 19 roles, one demo user per role).

**Route:** `/` (Phase Selector) → Phase 1 preview surface.

## Phase 0 owner decision

- Phase 0 conditionally approved (owner review of the blueprint).
- Owner decisions incorporated into ADRs (this turn).
- **Awaiting final Phase 0 approval** to begin Phase 1 setup (hygiene code changes + branch creation + PostgreSQL provisioning).

## Revision history

| Rev | Date | Change |
|---|---|---|
| 0.1 | Phase 0 | Initial record created. Phase 0 produces no browser preview per owner decision 11; Phase 1 will carry the shell + identity preview. |
