# CIRCUM — Domain Glossary

> Authoritative terminology for the CIRCUM domain. Each term has a status:
> - **RESOLVED** — definition agreed and approved.
> - **PROPOSED** — definition suggested, awaiting owner confirmation.
> - **PENDING** — ambiguity flagged (per Master Prompt §11: STOP on ambiguity); must be resolved before the term is modeled.

---

## Architecture & process terms (RESOLVED in Phase 0)

| Term | Definition | Status |
|---|---|---|
| **Tenant** | The top-level owning organization (Circum Life Sciences deployment). Single-tenant with `Site` scoping. | RESOLVED |
| **Site** | A physical manufacturing location (e.g. Tunisia site). Scoping boundary for RBAC and data. | RESOLVED |
| **Department** | A functional unit within a Site (Production, Quality, Laboratory, Maintenance, Warehouse, Validation, etc.). | RESOLVED |
| **User** | An authenticated person. Has one or more Roles scoped to Site/Department. | RESOLVED |
| **Role** | A named collection of Permissions (e.g. Plant Manager, Operator, QA Reviewer). 19 configurable roles per PRD §3. | RESOLVED |
| **Permission** | A granular right to perform an Action on a Module, scoped to Site/Department. | RESOLVED |
| **Scope** | The authorization context: Site + Department + Module + Action. Compound scoping per owner decision 4. | RESOLVED |
| **Action** | A controlled verb (view, create, edit, transition, approve, release, delete). | RESOLVED |
| **AuditEvent** | Immutable record: User, Action, Entity, Timestamp, Previous state, New state, Reason, Session/IP. | RESOLVED |
| **Controlled Record** | Any record requiring unique ID, status, owner, evidence, approval history, audit trail, closure criteria (NCR, Deviation, CAPA, Change, Document, Batch Review, etc.). | RESOLVED |
| **DEMO/TEST data** | Synthetic deterministic data, clearly labeled, never presented as real Circum information. | RESOLVED |
| **OEE** | Overall Equipment Effectiveness = Availability × Performance × Quality. | RESOLVED |
| **Loss Tree** | Hierarchical classification of losses (Availability / Performance / Quality) with drill-down to root cause and action. | RESOLVED |
| **VSM** | Value Stream Map. Two modes: **Current State** (trusted measured data) and **Future State** (explicit scenario assumptions). Never mix. | RESOLVED |
| **A3** | Structured problem-solving record: Problem → Current → Target → Gap → Root Cause → Countermeasures → Action Plan → Verification → Standardization. | RESOLVED |
| **Kaizen** | Continuous-improvement item with baseline, target, before/after evidence, sustainment state. | RESOLVED |
| **SQDCP** | Daily Management board: Safety, Quality, Delivery, Cost, People. | RESOLVED |
| **Digital Thread** | The navigable traceability chain (see Traceability section below). | RESOLVED |
| **TraceLink** | A controlled cross-domain genealogy link (not an unrestricted generic graph). Used for non-FK impact relationships. | RESOLVED |
| **KpiDefinition** | Governed KPI record (see ADR-0009 for full field list). | RESOLVED |

---

## Manufacturing & traceability terms (PENDING — resolve before Phase 2)

These terms appear in the PRD (§5) and Master Prompt (§11, §14) and must be disambiguated before domain modeling in Phase 2.

| Term | Working definition | Status | Question for owner |
|---|---|---|---|
| **Product** | The manufactured item type (master record). | PROPOSED | Is a Product always a medical device, or can it be a non-device item (consumable, accessory)? |
| **Product Revision** | A controlled version of a Product (BOM, specs, routing). | PROPOSED | Confirm revision is the unit of BOM/spec/routing binding. |
| **Device** | A medical-device Product. | PENDING | Is "Device" a synonym for "Product" (when Product is a device), or a distinct subtype? PRD uses both. |
| **Manufacturing Batch** | A production run of a Product Revision. | PROPOSED | Confirm this is the planning/execution unit. |
| **Device Lot** | A specific produced lot of devices. | PENDING | Is a Device Lot a child of a Manufacturing Batch, or the same thing? PRD §5 lists both "manufacturing batches/device lots." |
| **Batch** | Generic term used in batch review/release. | PENDING | Does "Batch" = "Manufacturing Batch" = "Device Lot"? Or are they distinct levels? |
| **Material** | A raw or component input (master record). | PROPOSED | — |
| **Material Lot** | A specific received lot of a Material (traceable unit). | RESOLVED | — |
| **BOM** | Bill of Materials for a Product Revision. | RESOLVED | — |
| **Supplier** | Vendor of a Material. | RESOLVED | — |
| **Work Order** | A production order for a quantity of a Product Revision. | RESOLVED | — |
| **Routing** | The sequence of Operations to manufacture a Product Revision. | RESOLVED | — |
| **Operation** | A single step in a Routing. | RESOLVED | — |
| **Equipment** | A physical asset/machine that performs Operations. | RESOLVED | — |
| **Disposition** | The decision outcome for a batch/lot (Approved / Hold / Rework / Reject). | PROPOSED | Is Disposition the decision, and Release the action? Or synonymous? |
| **Release** | The authorized human action making a batch available for shipment. | PROPOSED | See above. PRD §6 says "Release/disposition requires authorized human action" — implies they may be one step. |
| **Hold** | A controlled status preventing further processing/shipment. | RESOLVED | — |
| **Rework** | A controlled reprocessing of a nonconforming item. | RESOLVED | — |
| **Scrap** | A controlled destruction/disposal of a nonconforming item. | RESOLVED | — |

### Digital Thread chain (RESOLVED — PRD §27.11)
Customer/Project → Product → Revision → BOM → Material Lot → Work Order → Batch/Device Lot → Operations → Equipment → Operators → Inspection/Testing → Packaging → Sterilization → Disposition → Shipment.

---

## Quality & QMS terms (PENDING — resolve before Phase 5/6)

| Term | Working definition | Status |
|---|---|---|
| **NCR** | Nonconformance Report — record of a product/process not meeting specification. | PROPOSED |
| **Nonconformity** | The actual nonconforming condition (may have multiple NCRs). | PROPOSED |
| **Deviation** | A controlled departure from an approved process/spec, with justification and approval. | PROPOSED |
| **Root Cause** | Verified underlying cause (distinct from hypothesis). | RESOLVED |
| **CAPA** | Corrective Action and Preventive Action. | RESOLVED |
| **Change Control** | Controlled process for modifying validated parameters/specs/processes. | RESOLVED |
| **Risk Item** | A risk registered, assessed, and managed (FMEA-style where applicable). | PROPOSED |

---

## Equipment, validation & sterile chain terms (PENDING — resolve before Phase 8/9)

| Term | Working definition | Status |
|---|---|---|
| **IQ / OQ / PQ** | Installation / Operational / Performance Qualification. | RESOLVED |
| **Validation Protocol** | A controlled document defining validation scope, method, acceptance criteria (never invented). | RESOLVED |
| **Cleanroom** | A classified environment with configurable alert/action limits per point/parameter. | RESOLVED |
| **Excursion** | A reading breaching a configured alert/action limit. | RESOLVED |
| **Sterilization Cycle** | A single sterilization run (EtO / Gamma / Beta / X-ray) with parameters and validation status. | RESOLVED |
| **Batch Review** | The pre-release review consolidating production/materials/traceability/equipment/operators/inspection/lab/deviations/NCR/CAPA/packaging/sterilization/documents. | RESOLVED |

---

## AI governance terms (RESOLVED)

| Term | Definition |
|---|---|
| **Copilot response structure** | Every AI response must contain: **Answer / Evidence / Interpretation / Recommendation / Limitations**. |
| **Human approval boundary** | The visible rule that AI may never autonomously perform controlled actions (release, approve, close, override, delete). |
| **Kill-switch** | `AI_ENABLED` env flag; core workflows must work when AI is unavailable. |

---

## Glossary maintenance rule

When a PENDING term blocks a phase, the master prompt (§11) requires: **STOP → explain ambiguity → propose definition → wait for owner decision.** This glossary is the single place where resolutions are recorded.
