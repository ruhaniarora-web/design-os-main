# Pipeline & Startup Management

## Overview

The Pipeline is the primary operational screen for tracking startups across the seven-stage funnel. Users can switch between list (default) and kanban views, filter by stage/status, and use inline quick actions to advance startups.

## User Flows

- View all startups in sortable list or kanban board
- Filter by stage, status, program, source, EIR, thesis
- Spot stagnating startups via amber/red indicators
- Advance startups to next stage with inline actions
- Open detail drawer for startup summary
- Navigate to full Startup View Page from drawer

## Design Decisions

- List view as default for dense data scanning
- Kanban view for stage-based visual management
- Side panel drawer (not full page navigation) for quick context
- Stagnation alerts built into row/card styling
- Filter drawer for advanced multi-criteria filtering

## Data Shapes

**Entities:** PipelineStartup, StartupDrawerDetail, StageColumn, ActiveFilters

## Components Provided

- `PipelineDashboard` — Main list/kanban view with filters and stage management
- `StartupDrawer` — Side panel detail drawer
- `FilterDrawer` — Advanced filter side panel

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onStartupClick` | User clicks a startup |
| `onNavigateToStartup` | User clicks "View Full Page" |
| `onAdvanceStage` | User advances startup to next stage |
| `onMoveToStage` | User moves startup to specific stage |
| `onFilterChange` | User changes filters |
| `onAddStartup` | User submits new startup |
