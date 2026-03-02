# Investment Theses & Roles Specification

## Overview
A single unified screen for managing investment theses. Both Thesis Owners and EIRs see the same layout — the difference is in smart filter defaults and which action buttons appear, not in the page structure.

## Layout

```
┌──────────────────────────────────────────────────────────────┐
│ Header: Thesis name (dropdown) · Owner · Sector tags         │
│ Metrics: Active | EIRs | Conversion% | Avg time | [Stalled] │
│ Stage funnel: compact segmented bar with clickable legend    │
├──────────────────────────────────────────────┬───────────────┤
│ Filter bar: [Stage pills] [EIR▾] [Action▾]  │ Quick Filters │
│ ──────────────────────────────────────────── │  · Pending    │
│ Startup list (filtered)                      │  · Actions    │
│  ┌ PayBridge                          91 › ┐ │  · Feedback   │
│  │ TO Review · Sneha · 3d · Today          │ │  · Inv. Ready │
│  │ ✨ Strong B2B payments infra...         │ │  · Stalled    │
│  │ Next: Awaiting TO approval              │ │ ────────────  │
│  │ [✓ Approve] [✕ Send Back]              │ │ EIR Workload  │
│  └─────────────────────────────────────────┘ │  Sneha 5/8    │
│                                              │  Ravi  4/8    │
│  ┌ FinLedger                          87 › ┐ │  Pooja 5/8    │
│  │ ...                                     │ │               │
│  └─────────────────────────────────────────┘ │               │
└──────────────────────────────────────────────┴───────────────┘
```

## Smart Defaults
- **Thesis Owner** lands with action filter set to "Pending approval"
- **EIR** lands with EIR filter set to their own name ("Assigned to me")
- **Admin** lands with no filters (sees everything)
- All users can clear filters to see the full thesis pipeline

## Top Section — Thesis Overview
- Thesis name as a dropdown selector (if multiple theses accessible)
- Owner name and sector tags displayed inline
- Metrics row: Active startups, EIR count, conversion rate (amber accent), avg days to funded, stagnation alert count (amber, only shown when > 0)
- Compact stage funnel: horizontal segmented bar with color-coded stages. Legend below shows abbreviated stage names and counts. Clicking a stage in the legend filters the pipeline.

## Main Section — Startup Pipeline
- Filter bar with:
  - Stage pills (All + one per stage with count)
  - EIR dropdown
  - Action dropdown (All / Pending approval / Needs action / Has feedback / Stalled / Investor ready)
  - Search input
  - Clear button when filters are active
- Result count displayed below filter bar
- Each startup rendered as a row with:
  - Stage color dot
  - Startup name (clickable, opens startup view)
  - Stage name (color-coded text)
  - Assigned EIR name
  - Days in stage (monospace)
  - Last activity relative date
  - Signal score badge (emerald ≥85, amber ≥70, stone <70)
  - AI thesis summary (one line, truncated, with sparkle icon)
  - Next step
  - TO feedback banner (amber, if present)
  - EIR notes banner (violet, if pending approval)
  - Inline action buttons (context-sensitive)
- Left border accent: violet for pending approval, amber for stalled, transparent otherwise

## Right Sidebar (collapsible)
- Toggle via icon button in header (desktop only, hidden on mobile)
- **Quick Filters**: Clickable rows that set the action filter
  - Pending approvals (count) — violet dot
  - Needs action (count) — sky dot
  - Has TO feedback (count) — amber dot
  - Investor ready (count) — emerald dot, with export button
  - Stalled (count) — red dot
- **EIR Workload**: Capacity bars per EIR
  - Name + count/max (monospace)
  - Color-coded bar (emerald <50%, amber 50-80%, rose ≥80%)
  - Clicking an EIR filters the pipeline to their startups
  - Current user highlighted in sky blue with "(You)" label

## Inline Actions
Actions shown on each startup card based on context and available callbacks:
- **Pending approval**: Approve (emerald) + Send Back
- **Has TO feedback**: Address Feedback (amber)
- **Needs call**: Schedule Call (sky)
- **Needs memo**: Write Memo (violet)
- **Generic**: Move to [Next Stage], Flag for Review
- **Awaiting TO**: Badge shown (no actions) when approval callbacks absent

## Pipeline Stages
1. Sourced (stone)
2. Under Review (sky)
3. Due Diligence (amber)
4. TO Review (violet)
5. Mentor Alignment (teal)
6. Investor Coordination (rose)
7. Onboarded (emerald)

## Responsive Behavior
- **Desktop (lg+)**: Full layout with right sidebar visible
- **Tablet/Mobile (<lg)**: Sidebar hidden, full-width pipeline. Stage pills scroll horizontally. Action button labels hidden on smallest screens (icons only)

## Configuration
- shell: true
