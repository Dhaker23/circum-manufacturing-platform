# ADR-0009: KPI Dictionary Governance

- **Status:** Accepted
- **Date:** Phase 0
- **Decision owner:** Circum Life Sciences owner (decision 9)
- **Supersedes:** none
- **Superseded by:** none

## Context

The PRD (§27.10, §32.12) and Master Prompt (§32.12) require a governed KPI dictionary. "KPI calculations must be centrally governed and testable, not duplicated across individual UI screens." Phase 0 proposed a field set; the owner expanded it to include version, validation status, and data quality/freshness status.

## Decision

### `KpiDefinition` entity — required fields

| Field | Type | Description |
|---|---|---|
| `id` | String (cuid) | Primary key |
| `slug` | String @unique | Machine key (e.g. `oee`, `fpy`, `scrap-rate`) |
| `name` | String | Display name (i18n key) |
| `definition` | Text | Plain-language definition |
| `formula` | Text | Formula expression (e.g. `Availability × Performance × Quality`) |
| `sources` | Json | Array of source entities/fields (e.g. `[{entity:'DowntimeEvent', field:'duration'}]`) |
| `frequency` | String | Refresh frequency (e.g. `real-time`, `hourly`, `shift`, `daily`, `monthly`) |
| `owner` | String | Role responsible (e.g. `Lean Manager`) |
| `target` | Json | Target value(s) (scalar or by site/line) |
| `thresholds` | Json | Alert/warning thresholds (e.g. `{warning: 0.85, critical: 0.75}`) |
| `exclusions` | Json | Conditions excluded from calculation (e.g. planned maintenance windows) |
| `drillDown` | Json | Drill-down path (e.g. `['plant','area','line','machine','shift']`) |
| `version` | String | Semantic version of this definition (e.g. `1.2.0`) |
| `validationStatus` | Enum | `DRAFT` / `IN_REVIEW` / `VALIDATED` / `DEPRECATED` |
| `dataQualityStatus` | Enum | `GOOD` / `PARTIAL` / `DEGRADED` / `UNKNOWN` |
| `freshnessStatus` | Enum | `CURRENT` / `STALE` / `UNKNOWN` |
| `lastComputedAt` | DateTime? | Last snapshot timestamp |
| `createdAt` | DateTime | — |
| `updatedAt` | DateTime | — |

### `KpiSnapshot` entity — materialized values

| Field | Type | Description |
|---|---|---|
| `id` | String | — |
| `kpiDefinitionId` | String (FK) | — |
| `scopeType` | Enum | `PLANT` / `AREA` / `LINE` / `MACHINE` / `SHIFT` / `PRODUCT` |
| `scopeId` | String | The scoped entity's id |
| `periodStart` | DateTime | — |
| `periodEnd` | DateTime | — |
| `value` | Decimal | Computed value |
| `isSimulated` | Boolean | `false` for actual; `true` for VSM scenario (per PRD §27.13) |
| `computedAt` | DateTime | — |
| `computedBy` | String | Service/version that computed it |

### Governance rules

1. **Single source of truth** — KPI logic lives in `src/server/services/kpi/<slug>.ts`, unit-tested. UI components only render `KpiSnapshot` values; they never compute.
2. **Dictionary page** — an Administration page lists all `KpiDefinition` records; every KPI card in the app links to its dictionary entry.
3. **Versioning** — changing a formula creates a new `KpiDefinition` version; historical snapshots retain the version that computed them.
4. **Validation status** — a KPI marked `VALIDATED` has passed tests with known inputs; `DRAFT`/`IN_REVIEW` KPIs display a "draft" badge.
5. **Data quality/freshness** — if source data is partial or stale, the KPI card shows a degradation indicator (never silently hides the problem — PRD §27.4).
6. **VSM scenario rule** — scenario results are stored as `KpiSnapshot` with `isSimulated=true`; never mixed with actuals in the same view (PRD §27.13, Master Prompt §32.15).
7. **Cost-of-loss** — only where cost data is configured; never invented (PRD §27.9).

## Consequences

- **Positive:** KPIs are testable, auditable, and consistent across screens; users can trace any number back to its definition, formula, sources, and owner.
- **Negative:** Adding a new KPI requires a definition record + an evaluator service + tests — more ceremony than ad-hoc UI math; acceptable for governance.
- **Neutral:** The dictionary grows phase by phase; Phase 1 starts with identity-related KPIs (e.g. active users, audit events), Phase 10 adds the full Lean set.

## Alternatives considered

- **KPI logic in UI components:** Rejected — PRD §27.10 explicitly forbids; untestable, inconsistent.
- **External BI tool:** Rejected for governance — CIRCUM must own its KPI logic for validation evidence.

## References

- Owner decision 9 (KPI Governance).
- PRD §27.10 (KPI Dictionary), §27.13 (VSM scenario rule), §27.9 (Cost-of-loss), §32.12 (KPI dictionary and data contract).
- Master Prompt §32.12 (KPI dictionary and data contract).
- Related: ADR-0002 (Architecture — services layer).
