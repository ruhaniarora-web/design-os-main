# Investment Theses & Roles

## Overview

A single unified screen for managing investment theses. Both Thesis Owners and EIRs see the same layout — the difference is in smart filter defaults and which action buttons appear.

## User Flows

- Switch between theses or view "All Theses" aggregate
- View thesis-level metrics and stage funnel
- Manage EIR team roster and workload
- Filter pipeline by stage, EIR, action status
- Approve/reject stage progressions (TO)
- Export investor-ready shortlist

## Design Decisions

- Thesis navigation bar with tab-per-thesis pattern
- "All Theses" view hides EIR Team section for cleaner aggregate
- Individual thesis view shows full EIR roster
- Smart defaults: TO lands on "Pending approval", EIR on "Assigned to me"
- Startup detail drawer with inline actions
- Right sidebar with quick filters and EIR workload

## Data Shapes

**Entities:** InvestmentThesis, ThesisStartup, EirProfile, ThesisMetrics, PendingApproval, CurrentUser

## Components Provided

- `ThesesView` — Main component with thesis navigation, metrics, EIR roster, and pipeline

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onThesisChange` | User switches thesis |
| `onStartupClick` | User clicks a startup |
| `onApproveProgression` | TO approves stage advance |
| `onRejectProgression` | TO rejects stage advance |
| `onMoveStage` | User moves startup to stage |
| `onAssignEir` | Admin assigns EIR |
| `onExportShortlist` | User exports investor-ready list |
