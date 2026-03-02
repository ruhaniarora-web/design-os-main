# Milestone 6: Program Management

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

Implement Program Management — read-only operational views for Program Managers to monitor cohort health.

## Overview

Program Management provides PMs with a unified view of all programs, their cohort fill rates, application sources, and intake status. The landing page shows a program card grid, and clicking a program opens a detail view with source breakdown, stage distribution, and application list.

**Key Functionality:**
- View all programs with status badges (Open/Closed), fill rates, and application counts
- Click a program for detailed cohort metrics
- See application source breakdown (direct, scout, referral, program, manual)
- View stage distribution of program applications
- Create/edit programs with intake windows and cohort targets
- Close intake when cohort is filled

## Components Provided

- `ProgramDashboard` — Main component with program cards and detail view

## Props Reference

**Data props:**
- `programs: Program[]` — All programs with metrics and applications

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onProgramClick` | User clicks a program card |
| `onApplicationClick` | User clicks an application to view startup |
| `onCreateProgram` | PM/Admin creates a new program |
| `onEditProgram` | PM/Admin edits program details |
| `onCloseIntake` | PM closes intake for a program |
| `onExportSummary` | PM exports program summary |

## Expected User Flows

### Flow 1: Browse Programs

1. User navigates to Programs page
2. User sees program cards grouped by Open and Closed status
3. Each card shows fill rate, application count, and intake dates
4. **Outcome:** PM has overview of all programs

### Flow 2: View Program Detail

1. PM clicks a program card
2. Detail view opens showing cohort fill progress, source breakdown, and stage distribution
3. PM reviews application list with startup names, stages, and sources
4. **Outcome:** PM understands program health

### Flow 3: Create Program

1. PM clicks "Create Program" button
2. Modal opens with fields: name, sector, intake dates, cohort size
3. PM fills in details and submits
4. **Outcome:** New program appears in the card grid

## Testing

See `product-plan/sections/program-management/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/program-management/README.md` — Feature overview
- `product-plan/sections/program-management/tests.md` — UI behavior test specs
- `product-plan/sections/program-management/components/` — React components
- `product-plan/sections/program-management/types.ts` — TypeScript interfaces
- `product-plan/sections/program-management/sample-data.json` — Test data

## Done When

- [ ] Program card grid renders with status badges
- [ ] Open/Closed program grouping works
- [ ] Program detail view shows all metrics
- [ ] Source breakdown chart renders
- [ ] Stage distribution chart renders
- [ ] Application list shows startup details
- [ ] Create Program modal functions
- [ ] Close Intake action works
- [ ] Empty states display properly
- [ ] Responsive on mobile
