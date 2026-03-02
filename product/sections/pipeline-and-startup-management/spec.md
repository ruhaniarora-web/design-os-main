# Pipeline & Startup Management Specification

## Overview
The Pipeline is the primary operational screen for tracking startups across the seven-stage funnel. Users can switch between a list view (default) and a kanban board, filter by stage and status, and use inline quick actions to advance startups through the pipeline. Clicking a startup opens a detail drawer for a quick summary, with a link to navigate to the full Startup View Page.

## User Flows
- View all startups across the full seven-stage pipeline in a sortable list (default view)
- Toggle to kanban view to see startups grouped by stage as cards in columns
- Filter the pipeline by current stage and status (Active, Rejected, On Hold, Withdrawn)
- View active filter chips below the filter controls with a clear-all option
- See moderate detail on each startup at a glance: name, current stage badge, days in stage, sector/thesis, assigned EIR, and founder signal score
- Spot stagnating startups via amber/red visual indicators on cards and rows
- Use inline quick action buttons on each row or card to advance a startup to the next stage or move it to a specific stage
- Click a startup to open a slide-out detail drawer with key information (stage history, AI thesis snippet, recent activity)
- From the detail drawer, click a dedicated button to navigate to the full Startup View Page
- Sort the list by startup name, stage, days in stage, or founder signal score

## UI Requirements
- List view as default with a toggle button to switch to kanban
- List view: table with columns for startup name, sector, current stage (badge), assigned EIR, thesis, days in stage, founder signal score, and inline action buttons
- Kanban view: seven columns (one per stage) with compact startup cards showing name, sector, EIR, days in stage, and founder signal score
- Filter controls for stage (dropdown or pills) and status (multi-select)
- Active filter chips below the filter controls with clear-all option
- Stagnation indicator: amber badge or highlight on startups exceeding time threshold for their current stage
- Inline quick action buttons on each row/card: "Advance" (next stage) and a stage picker dropdown for arbitrary moves
- Detail drawer: slides in from the right with startup summary, stage history timeline, AI thesis snippet, recent notes, and a "View Full Page" button
- Responsive: full table on desktop, simplified card stack on mobile
- Empty state for when filters return no results

## Configuration
- shell: true
