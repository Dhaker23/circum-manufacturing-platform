# ADR-0003: API Strategy — REST + Zod

- **Status:** Accepted
- **Date:** Phase 0
- **Decision owner:** Circum Life Sciences owner (decision 3)
- **Supersedes:** none
- **Superseded by:** none

## Context

The platform needs an API strategy that:
- Is validation-evidence friendly (every request/response shape is documented and testable).
- Supports controlled state transitions with authorization.
- Shares types between client and server (TypeScript end-to-end).
- Integrates cleanly with future ERP/MES/LIMS adapters (Phase 13) — REST is the lingua franca.

## Decision

Use **REST resource routes** with **Zod** for request/response validation, shared between client and server.

### Route conventions

```
GET    /api/<resource>            list (with pagination, filter, sort)
POST   /api/<resource>            create
GET    /api/<resource>/:id        read
PATCH  /api/<resource>/:id        update (partial)
DELETE /api/<resource>/:id        delete (only for non-controlled records; controlled records use status transitions)
POST   /api/<resource>/:id/:action   controlled state transition (e.g. /api/ncr/:id/close)
```

### Zod schema sharing

- Schemas live in `src/server/schemas/<resource>.ts`.
- Both the API route and the client form import the same schema → single source of truth.
- `react-hook-form` + `@hookform/resolvers/zod` (already installed) wire schemas to forms.

### Controlled transitions

- State transitions (e.g. NCR `Draft → Submitted`, Batch `Ready for Review → Approved`) are **not** generic `PATCH` updates.
- They are explicit `POST /:id/:action` endpoints that:
  1. Verify the caller is authenticated.
  2. Verify `requirePermission(action, resource, scope)`.
  3. Verify the current state allows the transition (via the domain state machine).
  4. Execute in a `db.$transaction`.
  5. Write an `AuditEvent`.
  6. Return the updated record.

### Error contract

- 400 → Zod validation error (structured `{ field, message }[]`).
- 401 → unauthenticated.
- 403 → permission denied (never reveals whether the resource exists).
- 404 → not found (only when the caller is authorized to know it doesn't exist).
- 409 → invalid state transition.
- 500 → unexpected (logged, no internal details leaked).

## Consequences

- **Positive:** Explicit, testable, documented; shared Zod schemas prevent client/server drift; REST is integration-friendly.
- **Negative:** More endpoints than a generic `PATCH`-everything approach; requires discipline to keep transition actions named consistently.
- **Neutral:** OpenAPI spec can be generated later (Phase 13) for external integrations.

## Alternatives considered

- **tRPC:** Rejected — excellent type-safety but less integration-friendly for Phase 13 ERP/MES/LIMS adapters that expect REST.
- **GraphQL:** Rejected — over-fetching risk and authorization complexity for a regulated multi-role system; harder to audit per-endpoint.

## References

- Owner decision 3 (API).
- PRD §10 (Security/Data Integrity), §11 (Architecture).
- Master Prompt §13 (Controlled Workflows), §15 (Data Integrity), §16 (Security).
- Related: ADR-0002 (Architecture), ADR-0004 (RBAC).
