# ADR-0005: Traceability Model — Explicit Relationships + Controlled TraceLink

- **Status:** Accepted
- **Date:** Phase 0
- **Decision owner:** Circum Life Sciences owner (decision 5)
- **Supersedes:** none
- **Superseded by:** none

## Context

The PRD (§5, §27.11) and Master Prompt (§14, §32.13) require forward/backward genealogy across the full Digital Thread:

`Customer/Project → Product → Revision → BOM → Material Lot → Work Order → Batch/Device Lot → Operations → Equipment → Operators → Inspection/Testing → Packaging → Sterilization → Disposition → Shipment`

"Traceability errors are critical defects."

Phase 0 proposed either (a) a generic `TraceLink(sourceType, sourceId, targetType, targetId)` graph as the primary model, or (b) explicit FK relationships as the primary model with `TraceLink` as a controlled supplement. The owner chose (b): explicit relationships primary, controlled TraceLink secondary, **no unrestricted generic graph**.

## Decision

### Primary model: explicit FK relationships

Each step in the Digital Thread is a concrete Prisma entity with typed foreign keys to its neighbors:

```
Customer/Project ──< Product ──< ProductRevision ──< Bom ──< BomLine >── Material
                                                                      │
                                                                      ▼
                                                                 MaterialLot
                                                                      │
ProductRevision ──< WorkOrder ──< ManufacturingBatch ──< DeviceLot     │
                       │                  │                  │         │
                       ▼                  ▼                  ▼         │
                    Routing          BatchOperation      Inspection   │
                       │                  │              └───────────┘
                       ▼                  │
                  Operation         PackagingRecord
                                  │     │
                                  ▼     ▼
                          SterilizationCycle
                                  │
                                  ▼
                            BatchReview
                                  │
                                  ▼
                          ReleaseDecision ──> Shipment
```

- Every FK is `onDelete: Restrict` for controlled records (never cascade-delete traceability).
- A materialized `genealogyPath` (array of `{type, id}`) on `DeviceLot`/`ManufacturingBatch` enables O(1) traversal for impact analysis.

### Secondary model: controlled `TraceLink` for cross-domain impact

`TraceLink` is **not** an unrestricted generic graph. It is a controlled entity used only for non-FK impact relationships:

| Use case | Example |
|---|---|
| NCR → affected entities | `NCR #42 → DeviceLot #DL-2024-001`, `NCR #42 → WorkOrder #WO-553` |
| Deviation → affected entities | `Deviation #D-7 → Routing #R-12` |
| CAPA → affected entities | `CAPA #C-3 → Equipment #E-08` |
| Equipment → affected events/batches | `Equipment #E-08 → DowntimeEvent #DE-99`, `Equipment #E-08 → BatchOperation #BO-441` |
| Inspection result → affected lot/batch | `Result #R-202 → DeviceLot #DL-2024-001` |

`TraceLink` fields: `id, sourceType, sourceId, targetType, targetId, linkType (enum), reason, createdAt, createdBy`.
- `linkType` is an enum, not a free string — the set of allowed cross-domain link types is governed.
- Every `TraceLink` is audited.
- TraceLinks cannot replace FK relationships; they supplement them for impact analysis.

### Reverse impact analysis

- "Which batches used MaterialLot X?" → query `ManufacturingBatch.materialLotId` (FK) + `BomLine.materialId` (FK).
- "Which entities are affected by NCR Y?" → query `TraceLink` where `sourceType=NCR, sourceId=Y`.
- Both directions respect RBAC scope.

## Consequences

- **Positive:** Strong data integrity (FKs enforce referential validity); performant traversal (materialized path); TraceLink is auditable and bounded.
- **Negative:** Schema is more verbose than a generic graph; adding a new cross-domain link type requires a migration (acceptable for a regulated system).
- **Neutral:** A `GenealogyService` in `src/server/services/` encapsulates traversal logic so callers don't hand-build queries.

## Alternatives considered

- **Unrestricted generic graph (only `TraceLink`):** Rejected by owner decision 5 — loses referential integrity, harder to validate, risks orphan links.
- **No `TraceLink` at all (only FKs):** Rejected — cannot express NCR→entities or Equipment→events impact without polymorphic FKs (which Prisma handles poorly and which compromise integrity).

## References

- Owner decision 5 (Traceability).
- PRD §5 (Traceability), §27.11 (Factory Digital Thread), §27.12 (Manager drill-down).
- Master Prompt §14 (Traceability), §32.13 (Factory Digital Thread).
- Related: DOMAIN_GLOSSARY.md (Digital Thread chain), ADR-0002 (Architecture).
