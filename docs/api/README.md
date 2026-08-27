# docs/api — API Contracts

REST + Zod (per [ADR-0003](../adr/0003-api-strategy-rest-zod.md)).

## Convention

```
GET    /api/<resource>            list (pagination, filter, sort)
POST   /api/<resource>            create
GET    /api/<resource>/:id        read
PATCH  /api/<resource>/:id        update (non-controlled)
POST   /api/<resource>/:id/:action   controlled state transition
```

## Planned content

- Per-resource endpoint documentation (generated from Zod schemas where possible).
- OpenAPI spec (Phase 13, for external integrations).
- Error contract (per ADR-0003): 400/401/403/404/409/500 semantics.

## Status

- Empty — populated per phase as resources are introduced (Phase 1: `/api/users`, `/api/roles`, `/api/audit-events`).
