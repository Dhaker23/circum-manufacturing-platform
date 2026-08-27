# CIRCUM LIFE SCIENCES — MASTER PRODUCT REQUIREMENTS DOCUMENT
## UPDATED CONSOLIDATED EDITION — LIVE UI/UX PREVIEW + GITHUB DELIVERY

**Status:** MASTER SOURCE OF TRUTH  
**Purpose:** Medical Device Manufacturing & Quality Management Platform

> **Owner-requested engineering additions in this edition:** (1) a live browser-visible UI/UX preview for every phase before implementation approval, and (2) a controlled GitHub delivery workflow for accepted development changes. These additions extend the delivery method; they do not replace or weaken the existing product requirements.

### 1. Product Vision
Build a production-grade Medical Device Manufacturing & Quality Management Platform for a regulated manufacturing/CDMO environment.

The platform combines Production, Device/Batch/Lot Traceability, BOM/Material Lots, Quality Management, NCR, Deviations, CAPA, Change Control, Risk Management, Document Control, Training, Equipment/Maintenance/Calibration, Cleanroom Monitoring, Laboratory/Testing, IQ/OQ/PQ and validation workflows, Packaging, Sterilization, Batch Review/Release, Lean/OEE/VSM, Analytics, controlled AI assistance, and Enterprise Security.

Priority:
1. Safety
2. Quality
3. Traceability
4. Data integrity
5. Controlled workflows
6. Validation evidence
7. Security
8. Operational efficiency
9. Lean/OEE/VSM
10. AI assistance

### 2. Circum Context
The supplied company context describes Circum Life Sciences as a vertically integrated CDMO focused on medical devices and life sciences, established between Switzerland, France and Tunisia, with Circum Medtech Pharma supporting activities before manufacturing and Circum Life Sciences focusing on manufacturing.

Do not invent real operational data. Sites, products, customers, employees, equipment, cleanroom limits, sterilization parameters, laboratory specifications, regulatory acceptance criteria and capacities must be configurable. Use clearly labelled DEMO/TEST data where real data is unavailable.

### 3. Users and RBAC
Configurable roles include Super Administrator, Site Administrator, Plant Manager, Production Manager, Production Planner, Shift Supervisor, Operator, Quality Manager, QA Reviewer/Approver, Quality Engineer, Laboratory Technician, Validation Engineer, Maintenance Manager, Maintenance Technician, Calibration Technician, Warehouse/Logistics Manager, Lean Manager, Auditor and Executive Viewer.

Permissions must support least privilege, site/department/module access and controlled workflow transitions.

### 4. Languages
Initial UI: French, English and Arabic. Arabic must support RTL. No hard-coded user-facing strings.

### 5. Core Modules
**Manufacturing:** sites/departments, product/device master, revisions, BOM/materials, suppliers, process routing, manufacturing instructions, production planning, work orders, manufacturing batches/device lots, production execution, shifts/handover.

**Traceability:** forward and backward genealogy:
Customer/Project → Product → Revision → BOM → Material Lot → Work Order → Batch/Device Lot → Operations → Equipment → Operators → Inspection/Testing → Packaging → Sterilization → Disposition → Shipment.

**Quality/QMS:** inspection, NCR/nonconformity, deviations, RCA, CAPA, change control, risk management, supplier quality, audits, batch review, release/disposition.

Controlled records require unique ID, status, owner, evidence, approval history, audit trail and closure criteria.

**Document Control:** Draft → Review → Approval → Effective → Revision → Obsolete/Retired.

**Training:** Employee → Required Training → Training → Assessment → Competency → Authorization.

**Equipment:** equipment master, maintenance, calibration and status tracking. Calibration statuses: VALID / EXPIRING / EXPIRED / OUT OF SERVICE.

**Validation:** IQ, OQ, PQ, process validation, equipment qualification, cleanroom qualification and test-method validation where applicable. Workflow: Requirement → Protocol → Execution → Result → Deviation → Approval → Report. Never invent acceptance criteria.

**Cleanroom:** configurable room, classification, point, parameter, unit, alert/action limits, results and excursions. Never hard-code limits.

**Laboratory:** Product/Lot → Sample → Test → Method → Specification → Result → Review → Disposition. Never invent specifications.

**Packaging:** packaging materials/lots, configuration, process, equipment, operators, parameters and inspection.

**Sterilization:** configurable support for applicable processes such as EtO, Gamma, Beta/e-beam or X-ray. Track device lot, sterilization lot, cycle, equipment, parameters, validation status, routine cycle, testing, deviations and release status. Software must never autonomously release sterile product.

### 6. Batch Review / Release
Batch review may include production, materials, traceability, equipment, operators, inspection, laboratory, deviations, NCR, CAPA, packaging, sterilization and controlled documents.

Workflow: Ready for Review → QA Review → Approved / Hold / Rework / Reject.

Release/disposition requires authorized human action.

### 7. Lean / OEE / VSM
Lean/OEE/VSM remains part of Circum, but is built on trusted manufacturing and quality data.

OEE = Availability × Performance × Quality.

Support takt time, cycle time, FPY, scrap, rework, downtime, MTBF, MTTR, Pareto and bottleneck analysis.

VSM: Supplier → Material → Process → Inventory → Process → Customer. Calculate lead time, value-added time, non-value-added time and value-added ratio.

### 8. Analytics
Dashboards: planned vs actual production, OEE, availability, performance, quality, downtime, reject rate, delivery performance, critical problems, overdue actions and bottlenecks.

Reports: shift, daily, weekly, monthly, OEE trends, quality trends, downtime Pareto, equipment performance, recurrence and action effectiveness.

### 9. AI Assistant
AI may assist with factory/QMS Q&A, approved-document Q&A, batch investigation, root-cause hypotheses, recurrence detection, trend explanation, KPI analysis, report drafting and recommendations.

Responses must distinguish Answer / Evidence / Interpretation / Recommendation / Limitations.

AI must NEVER release product, approve batch disposition, close CAPA, close critical problems, approve deviations/changes/documents, modify validated parameters, override specifications, delete quality records or fabricate evidence.

Human approval remains mandatory. Core factory workflows must continue if AI is unavailable.

### 10. Security / Data Integrity
Implement authentication, RBAC, least privilege, secure sessions, API authorization, input validation, applicable injection/XSS/CSRF protection, secrets management, audit logs, backup/recovery and monitoring.

Database constraints and transactions must prevent duplicates, broken references, impossible quantities/timestamps and unauthorized state transitions.

Normal users cannot edit/delete controlled audit history.

### 11. Architecture
Preferred stack: Next.js/React/TypeScript, Tailwind CSS, Python/FastAPI, PostgreSQL, Docker/Docker Compose, Redis only where justified, Keycloak or equivalent, Python analytics and a provider-agnostic AI/RAG layer.

Architecture:
Presentation → API → Application Services → Domain Logic → Infrastructure → Database/Cache/Events.

Critical business logic must not live only in the UI.

The existing project must be inspected before imposing architectural changes.

### 12. Local-First
Core factory workflows must operate on the internal factory LAN without continuous Internet access. Internet may be used for cloud AI, authorized integrations, updates and remote administration.

### 13. Integrations
Use controlled adapters for ERP, MES, PLC, SCADA, IoT, Barcode/RFID, LIMS, PLM, HR and maintenance systems. Avoid tight coupling to one vendor.

### 14. UI/UX — MODERN INDUSTRIAL ENTERPRISE DIRECTION
Professional industrial enterprise interface: clear, fast, trustworthy, accessible, data-dense but readable, desktop-first with selected tablet/mobile workflows. Use KPI cards, tables, charts, timelines, status indicators, drill-downs, workflow views, VSM, notifications, search and filters. Motion must improve usability, not distract.

#### 14.1 Reference visual direction
The owner supplied Circum and LeanFactory dashboard references. They establish visual direction, not business data or literal page requirements.

Target characteristics:
- Dark navy application navigation/sidebar.
- Clean light workspace and strong content hierarchy.
- Blue primary action/selection language with restrained semantic colors for quality and operational status.
- Compact KPI cards with prominent values, supporting objectives and trend context.
- Rounded cards, subtle borders and restrained shadows.
- Top header with site/context, search and user controls.
- Filter controls near the start of data-heavy pages.
- Data-dense tables with progress indicators and status chips.
- Bar, line and donut/Pareto-style charts where they improve operational decisions.
- Alert and action panels for critical conditions and overdue work.
- Quick-access actions for high-frequency factory workflows.
- Clear drill-down from executive KPI to operational record and evidence.
- Modern spacing and typography with strong alignment/grid discipline.
- Minimal decorative motion.

Do not clone the reference screenshots pixel-for-pixel. Reinterpret the visual language inside Circum terminology, workflows, authorization rules and data model.

#### 14.2 Reusable design system
Create or extend a reusable design system covering:
- Typography and numerical hierarchy.
- Spacing and layout grid.
- Surface/card/border/radius/elevation rules.
- Semantic statuses: success, warning, critical, info, neutral.
- Buttons, inputs, selects, date/range filters and search.
- Tables, pagination, sorting and density modes.
- KPI/metric cards.
- Charts and legends.
- Alerts, notifications and activity feeds.
- Timelines, workflow steppers and approval states.
- Modals/drawers and record-detail panels.
- Loading/skeleton, empty, error and permission-denied states.
- Keyboard/focus/accessibility behavior.
- RTL-safe layout primitives.

Prefer the existing project's component library when it already satisfies these needs.

### 15. LIVE UI/UX PREVIEW REQUIREMENT — NEW OWNER REQUEST
A browser-visible live preview is required for every Phase 0–14.

The preview is a delivery gate, not a decorative design artifact.

#### 15.1 Per-phase flow
For each phase:
UX objective → screen inventory → design system/component plan → live browser preview → owner review → UX approval → implementation → browser verification.

#### 15.2 Minimum preview capabilities
Where the environment supports them, the preview must include:
- Phase selector or clearly documented phase route.
- Real running application/dev-server view.
- Synthetic deterministic DEMO/TEST data.
- Interactive evaluation of navigation, forms, tables, charts and workflow states relevant to the phase.
- Loading, empty, error and permission states where relevant.
- Desktop-first view plus relevant tablet/mobile behavior.
- French, English and Arabic strings where relevant.
- RTL preview for Arabic screens.
- No production data in previews.
- No hidden preview-only state that could bypass real authorization/workflow rules.

#### 15.3 Preview record
Store a lightweight design record under `docs/phase-previews/` containing:
- Phase number.
- Preview route/URL.
- Screens covered.
- Design decisions.
- Component/system changes.
- DEMO/TEST data used.
- Accessibility/RTL notes.
- Owner decision.
- Revision history.

Required status values:
`UX PREVIEW STATUS: READY FOR OWNER APPROVAL`  
`UX PREVIEW STATUS: CHANGES REQUIRED`  
`UX PREVIEW STATUS: BLOCKED`

### 16. GITHUB SOURCE-CONTROL / DELIVERY REQUIREMENT — NEW OWNER REQUEST
The project should be connected to the owner's GitHub repository whenever the environment is authorized and technically capable.

Repository placeholder until the actual URL is known:
`<GITHUB_REPOSITORY_URL>`

#### 16.1 Discovery
Phase 0 must inspect Git remotes, branches, working tree, existing conventions and GitHub access.

#### 16.2 Recommended branch strategy
- Keep the repository's protected/default production branch unchanged.
- Recommended GLM development branch: `glm5.2-development`.
- Use feature branches where the existing repository convention requires them.
- Never force-push or rewrite protected history without owner approval.

#### 16.3 Continuous accepted-change sync
After each coherent, tested change set:
1. Check Git state.
2. Run relevant validation.
3. Commit the change.
4. Push to the approved development branch when GitHub access is available.
5. Record branch, commit hash and push status.
6. For UI changes, refresh/review the live preview.

This means accepted work should be continuously reflected in GitHub rather than accumulating as an untracked local-only project.

#### 16.4 Security
Never commit passwords, GitHub tokens, API keys, `.env` secrets, PLC credentials, customer secrets, real patient information or confidential operational data.

If GitHub access is unavailable, do not claim that synchronization occurred. Preserve local commits and report the exact status.

### 17. Matt Pocock Engineering Skills
Repository: https://github.com/mattpocock/skills

These skills are ENGINEERING PROCESS TOOLS, not Circum business modules. Use available/documented skills for requirements analysis, documentation review, domain modeling, codebase design, TDD, debugging, code review, architecture improvement, specification, ticket decomposition and implementation.

The exact installed version and available skill names are authoritative. Never invent a skill name.

Skills never override this PRD. If a skill conflicts with an approved Circum requirement:
STOP → identify conflict → propose resolution → wait for owner approval.

### 18. Documentation
Maintain:
docs/PRD/
docs/architecture/
docs/adr/
docs/validation/
docs/testing/
docs/operations/
docs/api/
docs/user-guides/
docs/ui-ux/
docs/phase-previews/
docs/git/
CONTEXT.md
DOMAIN_GLOSSARY.md

### 19. Validation-Minded Engineering
For controlled features:
Intended Use → Requirement → Risk → Design → Implementation → Test → Evidence → Review → Approval → Change History.

For UI/UX-controlled delivery also use:
UX Requirement → Design → Live Preview → Owner Review → Approved Design Evidence → Implementation → Browser Verification → Change History.

Do not claim automatic ISO/FDA/GxP compliance merely because software features exist. Compliance depends on applicable requirements, intended use, procedures, validated configuration, infrastructure, security and evidence.

### 20. Consolidated Development Roadmap — PHASE 0 TO PHASE 14
**Phase 0:** Discovery / existing-project analysis / architecture / engineering environment / skills capability / GitHub connectivity / live-preview capability  
**Phase 1:** Identity / organization / sites / departments / roles / permissions / authentication / audit  
**Phase 2:** Product / device / revision / BOM / material master / suppliers  
**Phase 3:** Production planning / work orders / routing / operations / shifts / execution  
**Phase 4:** Traceability / genealogy / impact analysis  
**Phase 5:** Quality / inspection / laboratory / specifications / testing  
**Phase 6:** NCR / nonconformity / deviation / RCA / CAPA  
**Phase 7:** Document control / training / change control / risk / audits  
**Phase 8:** Equipment / maintenance / calibration / qualification / validation  
**Phase 9:** Cleanroom / packaging / sterilization / batch review / release-disposition  
**Phase 10:** Lean / OEE / VSM / downtime / bottlenecks  
**Phase 11:** Analytics / reporting / dashboards  
**Phase 12:** AI assistant / RAG / controlled intelligence  
**Phase 13:** Integrations / deployment / backup / recovery / observability  
**Phase 14:** Enterprise hardening / performance / security / final validation

### 21. Per-Phase UI/UX Preview Scope
The exact screen set must be derived from the PRD and existing project. The following preview goals are mandatory guidance for each phase:

**Phase 0 — Shell & Design Foundation**  
Preview application shell, navigation/sidebar, header, site/context selector, global search, grid/layout system, typography, cards, table style, status language, responsive behavior, RTL support and preview mechanics.

**Phase 1 — Identity & Administration**  
Preview sign-in/session states, role-aware navigation, site/department administration, user/role screens, permissions and audit views.

**Phase 2 — Product & Materials**  
Preview product/device master, revisions, BOM, material lots, suppliers, search/filter and record detail/comparison patterns.

**Phase 3 — Production Execution**  
Preview planning board, work-order detail, routing/operations, shift handover, execution status, progress and operator workflows.

**Phase 4 — Traceability**  
Preview forward/backward genealogy explorer, trace links, impact analysis and drill-down to evidence.

**Phase 5 — Quality & Laboratory**  
Preview inspection plans, sample/test screens, specification/result comparison, review/disposition states and quality dashboards.

**Phase 6 — NCR / Deviation / RCA / CAPA**  
Preview queues, severity/status, investigation timeline, root-cause evidence, actions, approvals, effectiveness and overdue indicators.

**Phase 7 — Documents / Training / Change / Risk / Audits**  
Preview lifecycle states, controlled-document viewer, training matrix, change impact/risk, audit planning and evidence.

**Phase 8 — Equipment / Maintenance / Calibration / Validation**  
Preview equipment health/status, maintenance queue, calibration status, qualification/validation plans and evidence.

**Phase 9 — Cleanroom / Packaging / Sterilization / Batch Review**  
Preview monitoring/excursion screens, packaging execution, sterilization trace, batch review checklist and human release/disposition workflow.

**Phase 10 — Lean / OEE / VSM**  
Preview executive/plant OEE cockpit, availability/performance/quality, downtime Pareto, bottleneck analysis and VSM.

**Phase 11 — Analytics / Reporting**  
Preview KPI dashboards, trend views, report builder/filters, exports where applicable and drill-downs.

**Phase 12 — AI Intelligence**  
Preview controlled AI assistant with Answer / Evidence / Interpretation / Recommendation / Limitations, source/evidence panel and visible human-approval boundaries.

**Phase 13 — Integrations / Deployment / Recovery / Observability**  
Preview integration status, connector configuration, deployment/health, backups/recovery status and observability views.

**Phase 14 — Hardening / Performance / Security / Final Validation**  
Preview enterprise administration, security posture, performance/health, validation evidence and final operational readiness.

### 22. Mandatory Phase Gate
At every phase:
STOP FEATURE DEVELOPMENT → Build → Unit tests → Integration tests → API tests → Database tests → Authorization tests → Workflow tests → UI tests → E2E tests → Regression → Security review → Data-integrity review → Audit review → Domain-language review → UX/accessibility review → Code review → Performance review → Browser/console review → Git status review → GitHub sync when authorized/available → Fix → Retest → Final regression → Phase Validation Report → STOP → Owner approval.

Never advance automatically.

Critical failure = PHASE FAIL; remain in the current phase until fixed and retested.

### 23. Phase Validation Report
Produce:
Phase; Objective; Requirements covered; Features completed; Files changed; Database changes; API changes; UI changes; UX preview route; UX preview revision; Owner UX decision; Design-system changes; Domain-model changes; ADR changes; Tests/results; Bugs found/fixed; Regression results; Security review; Data-integrity review; Audit review; Performance review; Browser/console review; Git branch; Commit hashes; GitHub sync status; Known limitations; Remaining issues; Final status PASS / CONDITIONAL / FAIL.

Then:
`PHASE GATE STATUS: READY FOR OWNER REVIEW`

STOP.

### 24. Demo Data
Use synthetic DEMO/TEST data where real Circum data is unavailable. Label it clearly. Never present invented information as real Circum information. Never include confidential information or secrets.

For phase previews, use deterministic synthetic data so preview comparisons remain stable between revisions.

### 27. Product Blueprint — Manufacturing & QMS + Lean Operational Excellence

#### 27.1 Product positioning
CIRCUM is a connected operational management platform, not only a dashboard. It combines:
**Manufacturing Execution + QMS + Traceability + Equipment + Lean Operational Excellence + Analytics + Controlled AI.**

The product operating loop is:
**Sense → Understand → Decide → Act → Verify → Standardize.**

The management data loop is:
**Signal → Anomaly → Loss → Impact → Root Cause → Action → Owner → Result → Standardize.**

The platform must support three layers of use:
- **Executive:** what is happening, what is risky, and what decision is needed.
- **Management:** why it is happening, what should be done, and who owns it.
- **Operations:** what must be executed, recorded, verified or escalated now.

#### 27.2 Role-based experience model
The existing configurable RBAC list remains authoritative. CIRCUM should provide role-specific experiences without creating isolated data silos.

| Role | Main question | Primary experience |
|---|---|---|
| Executive Viewer | What is the business/site health? | Read-only executive cockpit |
| Plant Manager / Directeur | What needs my decision today? | Command Center + Action Queue |
| Production Manager | Will we hit plan? Why not? | Production control |
| Planner | Can demand be met with available capacity/material? | Planning/capacity board |
| Shift Supervisor | What is happening on my lines now? | Real-time shift board |
| Operator | What do I do now? | My Work / execution |
| Quality Manager / QA | Is quality under control? | QMS cockpit |
| Quality Engineer | Is this problem properly investigated? | NCR/deviation/RCA/CAPA |
| Laboratory | Which samples/tests need action? | Lab workbench |
| Maintenance Manager | Why are assets failing? | Equipment health |
| Maintenance/Calibration Technician | What work is due now? | My Work / maintenance |
| Lean Manager | Where is the waste and which problem should we attack? | Lean Intelligence |
| Warehouse/Logistics | Do we have the right material at the right place? | Inventory/WIP/genealogy |
| Validation Engineer | Is validated evidence complete? | Validation workbench |
| Auditor | Can I trace the evidence? | Audit/evidence view |
| Site/Super Administrator | Is the platform configured and controlled? | Administration |

Role-specific UX must follow least privilege and controlled workflow permissions. No role should receive unnecessary navigation or actions.

#### 27.3 Command Center and Management by Exception
The Plant Manager/Directeur Command Center should provide:
- plant/site health
- OEE and production attainment
- quality health
- delivery risk
- safety indicators where configured
- WIP and flow health
- equipment constraints
- critical quality events
- top losses
- overdue actions
- active improvement portfolio

The Command Center must distinguish:
- **Alerts:** events requiring awareness.
- **Action Queue:** prioritized work/decisions requiring an owner.

Prioritization should consider configured risk, impact, urgency, frequency and recurrence. This prioritization is advisory and must never override controlled quality/safety workflows.

#### 27.4 Lean Intelligence and Loss Tree
Expand Phase 10 to provide an integrated Lean Intelligence layer:
**OEE → Loss Tree → Pareto → Bottleneck → WIP/Flow → VSM → Future State → SMED → A3 → Kaizen → Impact → Sustainment.**

Support loss categories for OEE:
- Availability: breakdowns, setup/changeover, waiting, shortages, stops as configured.
- Performance: slow cycles, minor stops, speed loss/reduced rate.
- Quality: scrap, rework, startup rejects and defects.

Preferred drill-down:
Plant → Area → Line → Machine → Loss Category → Loss Reason → Event → Root Cause → Action → KPI/Cost Impact.

All loss analysis must use trusted operational data. Missing or uncertain data must be visible to the user.

#### 27.5 A3 / structured problem solving
Add Lean problem solving as a first-class controlled workflow:
**Problem → Current Condition → Target → Gap → Root Cause → Countermeasures → Action Plan → Verification → Standardization.**

A3 records should be able to reference:
- OEE losses
- downtime events
- quality records
- equipment events
- production performance
- traceability evidence
- existing NCR/CAPA/Deviations when relevant.

Hypothesis must remain distinct from verified root cause.

#### 27.6 Kaizen / Continuous Improvement
Provide an improvement portfolio for Lean teams and managers.
Each improvement may contain:
- unique ID
- problem/opportunity
- owner
- area/line
- baseline
- target
- expected impact
- actual impact
- affected KPI
- due date
- implementation evidence
- before/after evidence
- verification period
- sustainment state.

Suggested state progression:
Idea → Assessment → Approved → In Progress → Verification → Standardized → Closed.

#### 27.7 Daily Management / SQDCP
Provide a daily management board for configured factory use, covering:
Safety • Quality • Delivery • Cost • People.

Include:
- target vs actual
- abnormalities
- action owners
- due dates
- escalation
- shift handover
- recent activity
- tier visibility.

#### 27.8 Capacity, demand and bottlenecks
Connect:
**Demand → Available Capacity → Planned Production → Actual Production.**

Explain feasibility gaps through configured constraints such as:
- machine capacity
- material availability
- labor/shift capacity
- maintenance windows
- quality holds
- bottlenecks.

Do not silently “optimize” a production plan without a controlled user action and appropriate permissions.

#### 27.9 Cost-of-loss and business impact
Where reliable cost data is configured, allow operational events and improvements to carry:
- estimated loss
- realized loss
- avoided loss
- capacity released
- throughput benefit
- quality cost impact
- estimated/realized savings.

Never invent financial values. If cost data is not configured, show operational impact instead.

#### 27.10 KPI Dictionary
Create a governed KPI dictionary for metrics used throughout the application.
Each KPI should record:
- Name
- Definition
- Formula
- Source data
- Refresh frequency
- Owner
- Target
- Thresholds
- Exclusions
- Drill-down path
- Version/validation status.

KPI calculations must be centrally governed and testable, not duplicated across individual UI screens.

#### 27.11 Factory Digital Thread
Make the core traceability chain directly navigable:
**Customer/Project → Product → Revision → BOM → Material Lot → Work Order → Batch/Device Lot → Operations → Equipment → Operators → Inspection/Testing → Packaging → Sterilization → Disposition → Shipment.**

Where appropriate, enable reverse impact analysis:
- material lot → affected work orders/batches
- equipment → affected events/batches
- inspection result → affected lot/batch
- NCR/deviation/CAPA → affected entities.

Every link must respect authorization and data integrity.

#### 27.12 Manager drill-down
For supported metrics, standard drill-down should be:
**Plant → Area → Line → Machine/Process → Shift → Product/Revision → Work Order/Batch → Event/Record → Evidence → Action.**

No major KPI should be a dead end if underlying data supports further inspection.

#### 27.13 VSM current state + future state simulation
Phase 10 VSM must support:
1. Current State, based on measured trusted data.
2. Future State, based on explicit assumptions.
3. Scenario comparison.

Potential scenario controls:
- WIP reduction
- changeover reduction
- cycle-time improvement
- waiting-time reduction
- line balancing
- capacity change.

Always label:
**ACTUAL DATA / SCENARIO ASSUMPTION / SIMULATED RESULT.**

Scenario outcomes are decision-support calculations, not historical facts.

#### 27.14 Standard Work
Where applicable, connect production execution with controlled standard work:
- standard cycle time
- work sequence
- standard WIP
- work instruction
- skill requirement
- equipment requirement
- quality checkpoints.

Measure Standard vs Actual without bypassing controlled work instructions.

#### 27.15 CIRCUM flagship differentiators
The platform should visibly differentiate itself through:
1. Factory Command Center.
2. Management by Exception.
3. Loss Tree / Loss Analysis.
4. Factory Digital Thread.
5. Integrated Lean Intelligence.
6. Future-State VSM scenario planning.
7. A3 / Kaizen improvement management.
8. Daily Management / SQDCP.
9. Before/After/Sustainment verification.
10. Controlled Lean/QMS AI Copilot.

These are differentiators, not permission to weaken the original PRD's safety, quality, traceability or data-integrity priorities.

### 28. Information Architecture
Preferred top-level navigation:
- Command Center
- Production
  - Planning
  - Work Orders
  - Execution
  - Shifts / Handover
- Quality / QMS
  - Inspection
  - NCR
  - Deviations
  - CAPA
  - Batch Review / Release
  - Laboratory
- Traceability
- Equipment
  - Maintenance
  - Calibration
  - Qualification / Validation
- Lean
  - OEE
  - Loss Analysis
  - VSM
  - Bottlenecks
  - SMED
  - A3
  - Kaizen
  - Daily Management
- Analytics / Reporting
- Documents / Training
- Integrations
- Administration

Actual navigation remains role-aware and must be derived from the project's existing modules and permissions.

### 29. User Journey Requirements
Every phase must document at least one role journey that crosses screens/workflows. Required journey families include:

**Production abnormality:** Operator → Supervisor → Maintenance/Quality → Production impact → escalation/closure.

**Quality event:** Inspection/Test → NCR/Deviation → Investigation → CAPA → Effectiveness → batch impact/review.

**Lean improvement:** KPI anomaly → Loss Tree → A3/Kaizen → action → before/after → sustainment.

**Material constraint:** shortage → Warehouse → Planner → production schedule → delivery risk.

**Traceability investigation:** Batch/Lot → source material/equipment/operators/results → impacted entities → evidence.

Previews must demonstrate these journeys where the phase scope allows them, rather than showing isolated static pages.

### 30. UI/UX Design System and Preview Requirements
The target UX is a modern industrial enterprise interface inspired by the supplied Circum and LeanFactory references while remaining original to CIRCUM.

Design-system rules:
- clean light workspace with strong navy navigation
- blue primary interaction language
- restrained semantic status colors
- KPI cards with strong numerical hierarchy
- compact filter/context controls
- dense but readable tables
- operational charts with clear decision purpose
- action and alert surfaces
- timeline/evidence panels for controlled workflows
- reusable forms and state patterns
- responsive tablet/mobile patterns where relevant
- Arabic RTL support
- keyboard/focus/accessibility behavior
- minimal purposeful motion.

Every phase preview must include relevant states for:
loading, empty, error, disabled, unauthorized/permission-denied, success and controlled workflow transitions.

### 31. GitHub Development and Evidence Contract
The project should be continuously traceable to the owner's GitHub repository when authorization/access is available.

Phase 0 must record:
- repository URL/remote
- default branch
- current branch
- working tree status
- branch conventions
- PR conventions if present
- authentication/access capability.

Recommended development branch when no existing convention conflicts:
`glm5.2-development`

Each coherent accepted change should record:
- branch
- commit hash
- commit message
- files changed
- tests run
- preview route/evidence for UI changes
- push result.

Use explicit statuses:
- `GITHUB SYNC: PUSHED`
- `GITHUB SYNC: COMMIT CREATED — PUSH BLOCKED`
- `GITHUB SYNC: UNAVAILABLE`

Never commit secrets, `.env` files containing secrets, access tokens, customer secrets, PLC credentials or confidential operational/quality data.

### 32. Two-Level Phase Approval
Every phase has two separate owner decisions:

**A. UX Preview Approval**
Confirms that the visual hierarchy, navigation, role experience and interaction model are acceptable before broad implementation.

**B. Phase Validation Approval**
Confirms that the implemented phase has passed the required technical/domain/security/data-integrity/browser checks.

The project must stop at both gates.

### 33. Expanded Phase 10 Scope — Lean Operational Excellence
Phase 10 is the signature Lean phase and should include, as supported by the existing project/domain model:
- OEE cockpit
- Availability / Performance / Quality drill-down
- Loss Tree
- Downtime Pareto
- bottleneck/constraint analysis
- WIP and flow
- VSM Current State
- VSM Future State
- scenario simulation
- SMED/changeover analytics
- A3 problem solving
- Kaizen portfolio
- Daily Management / SQDCP
- action queue
- before/after improvement verification
- sustainment tracking.

### 34. Expanded Phase 11–12 Management Intelligence
Phase 11 should unify operational and improvement analytics without duplicating governed KPI logic.

Phase 12 should make AI useful as a controlled Lean/QMS Copilot for:
- KPI explanation
- anomaly interpretation
- loss-pattern detection
- evidence retrieval
- similar-event discovery
- root-cause hypotheses
- action recommendations
- report drafting.

AI must remain advisory and evidence-aware. It must never autonomously make controlled product-quality decisions.

### 35. Updated Success Criteria
In addition to the existing success criteria, success requires:
- each role has an appropriate experience rather than a generic dashboard
- operational data can flow into management analysis and improvement workflows
- major KPI anomalies can lead to traceable action where appropriate
- Lean tools are interconnected rather than isolated reports
- VSM supports both current-state visibility and future-state scenario planning
- improvement actions have measurable before/after verification where data permits
- every phase has a browser-visible UX preview and owner decision
- accepted changes have truthful Git/GitHub evidence
- the system preserves the original safety, quality, traceability, data-integrity, validation and AI-governance priorities.


### 25. Success Criteria
The platform must be reliable, secure, maintainable, scalable, testable, observable, multilingual, traceable, audit-ready, validation-minded, usable by factory personnel, capable of controlled QMS workflows, capable of production analytics and safe AI usage.

Additional delivery success criteria:
- Every phase 0–14 has a browser-visible UI/UX preview and owner decision record.
- The visual system is consistent across modules instead of being rebuilt page-by-page.
- Accepted engineering changes are traceable to Git commits.
- GitHub synchronization status is explicit and truthful.
- UI previews do not bypass authentication, authorization, controlled workflows or data-integrity rules.

### 26. Owner Approval Rule
The project has two explicit approval gates per phase:
1. **UX Preview Gate** before broad implementation.
2. **Phase Validation Gate** after implementation and validation.

The system must stop at both gates and wait for owner approval. Never advance automatically.

END OF CIRCUM MASTER PRD
