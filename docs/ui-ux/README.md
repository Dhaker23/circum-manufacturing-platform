# docs/ui-ux — Design System & Screen Inventory

## Design direction (per PRD §14, §30; Master Prompt §6, §7, §35)

- Modern industrial enterprise UI.
- Dark navy navigation/sidebar.
- Clean light workspace.
- Blue primary action color (PRD explicitly requests blue; overrides default avoid-blue).
- Restrained semantic statuses: success / warning / critical / info / neutral.
- KPI cards with strong numerical hierarchy (tabular-nums).
- Compact filters, dense-but-readable tables, decision-purpose charts.
- Alert/action surfaces, timeline/evidence panels, workflow steppers.
- Drill-down: Plant → Area → Line → Machine → Shift → Product → WO/Batch → Event → Evidence → Action.
- Responsive tablet where relevant; Arabic RTL; keyboard/focus/a11y; minimal purposeful motion.

## Design-system layers (proposed)

1. **Primitives** — shadcn/ui (already installed, ~50 components). Use as-is.
2. **CIRCUM layer** — `src/components/circum/`: `KpiCard`, `StatusChip`, `WorkflowStepper`, `Timeline`, `FilterBar`, `DensityTable`, `DrillPath`, `EvidencePanel`, `EmptyState`, `ErrorState`, `PermissionDeniedState`, `AppShell`.
3. **Tokens** — extend `globals.css` `@theme`: `--circum-navy`, `--circum-blue`, `--status-success/warning/critical/info/neutral`, `--kpi-positive/negative`.

## States required per preview

loading · empty · error · permission-denied · success · workflow transitions (per ADR-0010).

## Status

- Design system not yet implemented — Phase 1 setup (after final Phase 0 approval) will create the CIRCUM component layer + tokens.
- Tailwind/OKLCH mismatch to be fixed first (per [ADR-0008](../adr/0008-phase-0-hygiene.md) H4).
