# Milestone 4: Investment Theses & Roles

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Design system tokens (colors, typography)
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement loading, error, and empty states

The components are props-based — they accept data and fire callbacks. How you architect the backend, data layer, and business logic is up to you.

---

## Goal

Implement the Investment Theses & Roles feature — the unified screen for managing investment verticals with EIR assignments and pipeline dashboards.

## Overview

A single unified screen where both Thesis Owners and EIRs manage investment verticals. The layout is the same for all roles — differences are in smart filter defaults and which action buttons appear. Users can switch between theses, view metrics, manage EIR rosters, and interact with the startup pipeline.

**Key Functionality:**
- Switch between investment theses or view "All Theses" aggregate
- See thesis-level metrics (active startups, conversion rate, avg days to funded)
- View stage funnel distribution as a compact segmented bar
- Manage EIR team roster and workload
- Filter pipeline by stage, EIR, and action status
- Approve or reject startup stage progressions (TO role)
- Export investor-ready shortlist

## Components Provided

- `ThesesView` — Main component with thesis navigation, metrics, EIR roster, pipeline, and detail drawer

## Props Reference

**Data props:**
- `theses: InvestmentThesis[]` — All accessible theses with metrics, EIRs, and startups
- `currentUser: CurrentUser` — Logged-in user for role-based defaults

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onThesisChange` | User switches thesis |
| `onStartupClick` | User clicks a startup |
| `onApproveProgression` | TO approves stage advance |
| `onRejectProgression` | TO rejects stage advance |
| `onMoveStage` | User moves startup to stage |
| `onScheduleCall` | User schedules a call |
| `onWriteMemo` | User writes evaluation memo |
| `onAssignEir` | Admin assigns EIR to thesis |
| `onExportShortlist` | User exports investor-ready list |

## Expected User Flows

### Flow 1: View Thesis Dashboard

1. User navigates to Theses page
2. User sees thesis navigation bar with tabs for each thesis
3. User views metrics: active startups, conversion rate, avg days to funded
4. User sees stage funnel distribution
5. **Outcome:** User has thesis health overview

### Flow 2: Approve Stage Progression (TO)

1. TO sees startup with pending approval status
2. TO clicks "Approve" on the startup card
3. **Outcome:** Startup advances to next stage

### Flow 3: Filter by EIR

1. User clicks an EIR chip in the EIR Team section
2. Pipeline filters to show only that EIR's startups
3. User clicks again to clear filter
4. **Outcome:** Pipeline filtered by EIR assignment

## Testing

See `product-plan/sections/investment-theses-and-roles/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/investment-theses-and-roles/README.md` — Feature overview
- `product-plan/sections/investment-theses-and-roles/tests.md` — UI behavior test specs
- `product-plan/sections/investment-theses-and-roles/components/` — React components
- `product-plan/sections/investment-theses-and-roles/types.ts` — TypeScript interfaces
- `product-plan/sections/investment-theses-and-roles/sample-data.json` — Test data

## Done When

- [ ] Thesis navigation with "All Theses" aggregate works
- [ ] Metrics display correctly per thesis
- [ ] Stage funnel distribution renders
- [ ] EIR Team section shows/hides based on view (hidden in All Theses)
- [ ] Pipeline filtering by stage, EIR, and action works
- [ ] TO approval/rejection actions function
- [ ] Startup detail drawer opens with summary
- [ ] Empty states display properly
- [ ] Responsive on mobile
