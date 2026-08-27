# CIRCUM FINAL HANDOFF — GLM-5.2 BROWSER AGENT
## UPDATED FOR LIVE PHASE PREVIEWS + GITHUB CONTINUOUS DELIVERY

Give GLM-5.2:
1. `CIRCUM_MASTER_PRD_FINAL.md`
2. `CIRCUM_GLM5.2_MASTER_PROMPT_FINAL.md`
3. The existing Circum project/repository

Use the updated versions from this package when replacing the original documents.

## 1. NON-NEGOTIABLE OPERATING MODEL
Do not ask GLM to build the whole application immediately.

The implementation must move strictly through:

**Phase 0 → UI/UX Preview → Owner Approval → Implementation → Validation → GitHub Sync → Owner Approval → next phase**

Repeat this process through **Phase 14**.

Never skip a phase.
Never advance automatically.
Never claim a GitHub push or browser preview that did not actually happen.

## 2. PHASE 0 FIRST
First instruct GLM-5.2 to execute **PHASE 0 ONLY**:

- Read the complete PRD and master engineering prompt.
- Inspect the existing Circum project before proposing architecture changes.
- Inspect the environment and available browser/terminal/filesystem capabilities.
- Verify whether Git, GitHub access and the documented Matt Pocock skills are available.
- Inspect repository/remotes/branches/working tree.
- Inspect the current design system and existing live-preview/development-server capability.
- Analyze architecture, domain, database, security and tests.
- Compare the existing project against the PRD.
- Analyze the visual direction from the supplied Circum/LeanFactory references.
- Produce the complete Phase 0 Project Discovery Report.
- Include a GitHub connectivity assessment and a Live UI/UX Preview capability assessment.
- Include the proposed Phase 1 UI/UX preview scope.
- **STOP and wait for owner approval.**

Required final line:
`PHASE 0 STATUS: WAITING FOR OWNER APPROVAL`

## 3. LIVE UI/UX PREVIEW CONTRACT
For **every phase 0–14**, GLM must create a real browser-visible preview before broad implementation.

Minimum requirements:
- Phase-specific preview route/view.
- Real running app/dev server when technically available.
- Synthetic deterministic DEMO/TEST data.
- Desktop-first layout.
- Responsive behavior where relevant.
- French, English and Arabic UI where relevant.
- Arabic RTL preview.
- Loading/empty/error/permission states where relevant.
- Console/network review.
- Reusable design-system components.
- Clear PREVIEW/DEMO labeling for non-production surfaces.
- Owner can review the layout and UX before implementation continues.

Each phase must finish its preview stage with exactly one of:

`UX PREVIEW STATUS: READY FOR OWNER APPROVAL`

`UX PREVIEW STATUS: CHANGES REQUIRED`

`UX PREVIEW STATUS: BLOCKED`

Do not continue implementation from `CHANGES REQUIRED` or `BLOCKED`.

## 4. VISUAL DIRECTION
Use the supplied screenshots as **visual references**, not as a source of business data.

Target direction:
- Modern industrial enterprise dashboard.
- Dark navy sidebar/navigation rail.
- Clean light workspace.
- Blue primary interaction language.
- Restrained semantic colors for statuses.
- KPI cards with clear numerical hierarchy.
- Compact filter/header controls.
- Data-rich but readable tables.
- Charts for OEE, quality, production and downtime.
- Alert/action panels.
- Quick-access actions.
- Strong spacing/alignment/grid discipline.
- Minimal useful motion.

The Circum reference emphasizes QMS/manufacturing governance, traceability and critical alerts.
The LeanFactory reference emphasizes OEE, availability, performance, quality, downtime causes, current alerts, actions and production activity.

Do not copy the screenshots pixel-for-pixel. Reinterpret the design for the actual Circum workflows and permissions.

## 5. GITHUB REPOSITORY CONTRACT
The owner's GitHub repository should become the controlled development destination.

Repository placeholder until the real URL is available:
`<GITHUB_REPOSITORY_URL>`

During Phase 0 GLM should inspect:
- Git remote.
- Default/protected branch.
- Current branch.
- Working-tree changes.
- Existing branch/PR conventions.
- Whether authenticated GitHub browser/connector or terminal Git is available.

Recommended default:
- Protected/default branch: `main` (or the repo's current default branch).
- GLM development branch: `glm5.2-development`.

For each coherent accepted change set:
1. Check Git state.
2. Make a small controlled change.
3. Run the relevant tests.
4. Commit with phase/scope in the message.
5. Push to the approved development branch when access is available.
6. Record branch + commit hash + push result.
7. Refresh the live preview for UI changes.

Use these truthful statuses:
- `GITHUB SYNC: PUSHED`
- `GITHUB SYNC: COMMIT CREATED — PUSH BLOCKED`
- `GITHUB SYNC: UNAVAILABLE`

Never commit or expose:
- passwords
- GitHub tokens
- API keys
- `.env` secrets
- PLC credentials
- customer secrets
- real confidential manufacturing/quality records

Do not force-push or rewrite protected history without explicit owner approval.

## 6. PHASE 0–14 ROADMAP
### Phase 0
Discovery / existing-project analysis / architecture / environment / skills / GitHub / preview capability.

### Phase 1
Identity / organization / sites / departments / roles / permissions / authentication / audit.

### Phase 2
Product / device / revision / BOM / material / suppliers.

### Phase 3
Production planning / work orders / routing / operations / shifts / execution.

### Phase 4
Traceability / genealogy / impact analysis.

### Phase 5
Quality / inspection / laboratory / specifications / testing.

### Phase 6
NCR / nonconformity / deviation / RCA / CAPA.

### Phase 7
Document control / training / change control / risk / audits.

### Phase 8
Equipment / maintenance / calibration / qualification / validation.

### Phase 9
Cleanroom / packaging / sterilization / batch review / release-disposition.

### Phase 10
Lean / OEE / VSM / downtime / bottlenecks.

### Phase 11
Analytics / reporting / dashboards.

### Phase 12
AI assistant / RAG / controlled intelligence.

### Phase 13
Integrations / deployment / backup / recovery / observability.

### Phase 14
Enterprise hardening / performance / security / final validation.

## 7. PHASE GATE
At the end of every phase, GLM must stop feature development and execute:

Build → Unit Tests → Integration Tests → API Tests → Database Tests → Authorization Tests → Workflow Tests → UI Tests → E2E Tests → Regression → Security Review → Data Integrity Review → Audit Review → Domain Review → UX/Accessibility Review → Code Review → Performance Review → Browser/Console Review → Git Status Review → GitHub Sync → Phase Validation Report → STOP → Owner Approval.

A critical failure means:
`PHASE FAIL` → remain in the current phase → fix → retest.

Required final report marker:
`PHASE GATE STATUS: READY FOR OWNER REVIEW`

## 8. PHASE PREVIEW DELIVERABLES
Each phase should leave a lightweight record under:
`docs/phase-previews/phase-XX.md`

Record:
- Phase objective.
- Preview route/URL.
- Screens covered.
- Component/design-system changes.
- Demo data.
- Accessibility/RTL notes.
- Owner decision.
- Revision history.

Also maintain:
- `CONTEXT.md`
- `DOMAIN_GLOSSARY.md`
- `docs/architecture/`
- `docs/adr/`
- `docs/validation/`
- `docs/testing/`
- `docs/operations/`
- `docs/api/`
- `docs/user-guides/`
- `docs/ui-ux/`
- `docs/git/`

## 9. MATT POCOCK SKILLS
Repository:
https://github.com/mattpocock/skills

Treat skills as engineering methodology/tooling, not Circum business modules.
Use only skills actually available/documented in the GLM environment.
Never invent skill names.
The Circum PRD remains authoritative.

## 10. OWNER DECISION MODEL
There are two approvals per phase:

**A. UX Preview Approval**  
The owner confirms the proposed visual/interaction design before broad implementation.

**B. Phase Validation Approval**  
The owner confirms the implemented/tested phase before the next phase begins.

This is intentional: the owner gets to see the design live before the engineering work becomes large, then receives a fully validated result afterwards.


## 12. CIRCUM PRODUCT BLUEPRINT — USE THIS TO JUDGE IMPLEMENTATION

CIRCUM must be treated as:
**Manufacturing & QMS + Lean Operational Excellence Management Platform**
not merely as a management dashboard.

### Product operating loop
**Sense → Understand → Decide → Act → Verify → Standardize**

### Management loop
**Signal → Anomaly → Loss → Impact → Root Cause → Action → Owner → Result → Standardize**

### Three experience levels
- **Executive:** plant/business health, risks, decisions and priorities.
- **Management:** performance, causes, capacity, quality, equipment and improvement actions.
- **Operations:** current work, execution, checks and escalation.

### Role experiences
- Directeur / Plant Manager → Command Center + Management by Exception.
- Production Manager → Production control + capacity + bottlenecks.
- Planner → demand/capacity/material feasibility.
- Supervisor → live shift/line abnormalities and handover.
- Operator → My Work / execution.
- Quality → QMS/NCR/Deviation/CAPA/Batch Review.
- Maintenance → equipment health, breakdowns, MTBF/MTTR.
- Lean Manager → OEE/Loss Tree/VSM/SMED/A3/Kaizen/Daily Management.
- Laboratory → samples/tests/results.
- Warehouse → material/WIP/genealogy.
- Validation → protocols/evidence/qualification.
- Auditor → evidence/history/traceability.
- Executive Viewer → read-only executive summary.

### Flagship CIRCUM capabilities
1. Command Center.
2. Management-by-Exception Action Queue.
3. Loss Tree / Loss Analysis.
4. Factory Digital Thread.
5. Lean Intelligence cockpit.
6. VSM current-state + future-state scenario simulation.
7. A3 / Kaizen improvement loop.
8. Daily Management / SQDCP.
9. Before/After/Sustainment verification.
10. Controlled Lean/QMS Copilot.

### Lean Intelligence chain
**OEE → Loss Tree → Pareto → Bottleneck → WIP/Flow → VSM → Future State → SMED → A3 → Kaizen → Impact → Sustainment.**

### Standard manager drill-down
**Plant → Area → Line → Machine/Process → Shift → Product/Revision → Work Order/Batch → Event/Record → Evidence → Action.**

### VSM rule
Current-state values must come from trusted data. Future-state values must be explicitly labeled as scenario assumptions/results. Never represent simulations as historical actuals.

### KPI rule
Governed KPIs must have a dictionary containing definition, formula, source, frequency, owner, target, thresholds, exclusions, drill-down and version/validation status.

### Improvement rule
An improvement should be traceable from baseline → target → countermeasure → owner → result → sustainment.

### Phase 10 rule
Treat Phase 10 as the flagship Lean Operational Excellence phase, covering OEE, Loss Tree, downtime Pareto, bottlenecks, WIP/flow, VSM current/future state, scenario simulation, SMED, A3, Kaizen, Daily Management and improvement verification.

### UI rule
Every phase gets a browser-visible preview before broad implementation. The preview must demonstrate role experience, states, responsive/RTL behavior where relevant, accessibility and representative workflows—not only static mockups.

### GitHub rule
Every accepted change should have branch/commit/push evidence. Never claim GitHub synchronization without evidence.

### Engineering rule
The PRD remains authoritative. These product-blueprint additions improve how the scope is experienced and connected; they do not override safety, quality, traceability, data-integrity, validation, security or AI-governance requirements.

## 11. FINAL HANDOFF COMMAND
Use this operating sequence with GLM-5.2 Browser Agent:

**READ → DISCOVER → PHASE 0 REPORT → STOP → OWNER APPROVAL → CREATE PHASE UI/UX PREVIEW → OWNER APPROVAL → SPECIFY → IMPLEMENT → LIVE PREVIEW → TEST → REVIEW → GITHUB SYNC → PHASE VALIDATION REPORT → STOP → OWNER APPROVAL → NEXT PHASE**

Continue this exact pattern through Phase 14.

Do not start Phase 1 automatically.
Do not skip live preview approval.
Do not claim GitHub synchronization without evidence.

