# Milestone 2: Pipeline & Startup Management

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

Implement the Pipeline & Startup Management feature — the primary operational screen for tracking startups across the seven-stage funnel.

## Overview

The Pipeline is where EIRs, Thesis Owners, and Admins track all startups moving through IA's evaluation process. It provides list and kanban views, filtering, sorting, inline stage advancement, and a detail drawer for quick startup summaries.

**Key Functionality:**
- View all startups across seven evaluation stages in a sortable list (default view)
- Toggle to kanban view to see startups grouped by stage
- Filter by stage, status, program, source, EIR, thesis, and more
- Advance startups to next stage via inline quick actions
- Click a startup to open a side panel detail drawer
- Navigate from drawer to full Startup View Page
- See stagnation alerts on startups stuck too long at a stage

## Components Provided

Copy the section components from `product-plan/sections/pipeline-and-startup-management/components/`:

- `PipelineDashboard` — Main component with list/kanban views, filters, sorting, and stage management
- `StartupDrawer` — Slide-out detail panel with startup summary, stage history, AI thesis snippet, and notes
- `FilterDrawer` — Advanced filter side panel

## Props Reference

The components expect these data shapes (see `types.ts` for full definitions):

**Data props:**
- `startups: PipelineStartup[]` — All startups in the pipeline
- `stages: StageColumn[]` — Stage definitions with counts
- `statuses: StartupStatus[]` — Available status values
- `programs: string[]` — Program names for filtering
- `theses: string[]` — Thesis names for filtering

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onStartupClick` | User clicks a startup to open drawer |
| `onNavigateToStartup` | User clicks "View Full Page" in drawer |
| `onAdvanceStage` | User advances startup to next stage |
| `onMoveToStage` | User moves startup to a specific stage |
| `onFilterChange` | User changes filter criteria |
| `onViewModeChange` | User toggles list/kanban view |
| `onSortChange` | User changes sort column/direction |
| `onAddStartup` | User submits a new startup via modal |

## Expected User Flows

### Flow 1: Browse and Filter Pipeline

1. User navigates to Pipeline page
2. User sees all startups in list view (default)
3. User clicks stage filter pills to narrow by stage
4. User uses filter drawer for advanced criteria (source, EIR, thesis)
5. **Outcome:** Filtered list shows matching startups with active filter chips

### Flow 2: Advance a Startup

1. User hovers over a startup row to reveal action buttons
2. User clicks the advance button (arrow icon)
3. **Outcome:** Startup moves to the next pipeline stage

### Flow 3: View Startup Details

1. User clicks a startup row
2. Side panel drawer opens from the right
3. User sees signal score, days in stage, stage history, AI thesis snippet, and notes
4. User clicks "View Full Page" to navigate to the Startup View Page
5. **Outcome:** Full startup record opens

## Empty States

- **No startups:** Show empty state when pipeline has no entries
- **No filter results:** Show "No startups match your filters" with clear filters action

## Testing

See `product-plan/sections/pipeline-and-startup-management/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/pipeline-and-startup-management/README.md` — Feature overview
- `product-plan/sections/pipeline-and-startup-management/tests.md` — UI behavior test specs
- `product-plan/sections/pipeline-and-startup-management/components/` — React components
- `product-plan/sections/pipeline-and-startup-management/types.ts` — TypeScript interfaces
- `product-plan/sections/pipeline-and-startup-management/sample-data.json` — Test data

## Done When

- [ ] Components render with real data
- [ ] List and kanban views both work
- [ ] Filtering by stage, status, and other criteria works
- [ ] Inline advance/move stage actions function
- [ ] Startup detail drawer opens and displays data
- [ ] "View Full Page" navigates to Startup View Page
- [ ] Stagnation alerts display on stuck startups
- [ ] Empty states display properly
- [ ] Responsive on mobile
