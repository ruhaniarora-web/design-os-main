# Milestone 8: Dashboard

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete, plus section milestones for referenced data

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

Implement the Dashboard — six role-specific content panels for the single `/dashboard` route.

## Overview

The dashboard is one route that renders different content based on the logged-in user's role. Each role sees only summary widgets relevant to their responsibilities. The dashboard provides at-a-glance metrics, recent activity, and quick actions — it does not replicate section functionality.

**Key Functionality:**
- Scout: wallet balance, recent submissions, earnings summary
- EIR: thesis-scoped pipeline activity, stage distribution, pending memos
- Thesis Owner: vertical health metrics, conversion rates, EIR roster, stagnation alerts
- Program Manager: program fill rates, application counts, intake status
- Investment Analyst: assigned startups, pending analysis queue, turnaround metrics
- Admin: platform-wide metrics, role breakdown, stage distribution, activity feed

## Components Provided

- `ScoutDashboardPanel` — Scout role dashboard
- `EirDashboardPanel` — EIR role dashboard
- `ThesisOwnerDashboardPanel` — Thesis Owner role dashboard
- `ProgramManagerDashboardPanel` — Program Manager role dashboard
- `InvestmentAnalystDashboardPanel` — Investment Analyst role dashboard
- `AdminDashboardPanel` — Admin role dashboard

## Props Reference

Each panel has its own Props interface (see `types.ts`):

- `ScoutDashboardProps` — data, onSubmitStartup, onViewSubmission
- `EirDashboardProps` — data, onStartupClick, onWriteMemo
- `ThesisOwnerDashboardProps` — data, onStartupClick, onViewPipeline
- `ProgramManagerDashboardProps` — data, onProgramClick, onCreateProgram
- `InvestmentAnalystDashboardProps` — data, onAssignmentClick, onStartAnalysis
- `AdminDashboardProps` — data, onViewRole, onStartupClick

## Expected User Flows

### Flow 1: Scout Reviews Dashboard

1. Scout logs in and lands on /dashboard
2. Scout sees wallet balance, submissions count, funded count, and earnings
3. Scout sees recent submission list
4. Scout clicks "Submit a Startup" for quick action
5. **Outcome:** Scout has full overview of sourcing activity

### Flow 2: TO Checks Pipeline Health

1. TO logs in and lands on /dashboard
2. TO sees conversion rate, stagnation alerts, and EIR count
3. TO sees top startups with signal scores
4. TO clicks "View Pipeline" for detailed view
5. **Outcome:** TO has thesis health at a glance

## Testing

See `product-plan/sections/dashboard/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/dashboard/README.md` — Feature overview
- `product-plan/sections/dashboard/tests.md` — UI behavior test specs
- `product-plan/sections/dashboard/components/` — React components
- `product-plan/sections/dashboard/types.ts` — TypeScript interfaces
- `product-plan/sections/dashboard/sample-data.json` — Test data

## Done When

- [ ] /dashboard route renders correct panel per role
- [ ] All six role panels display metrics correctly
- [ ] Recent activity feeds render
- [ ] Quick action buttons function
- [ ] 4-column metric grid is responsive (1-col mobile, 2-col tablet, 4-col desktop)
- [ ] Light and dark mode supported
- [ ] Empty states display properly
