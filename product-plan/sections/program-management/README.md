# Program Management

## Overview

Read-only operational views for Program Managers to monitor cohort health. Landing page shows program cards, clicking opens detail with source breakdown, stage distribution, and application list.

## User Flows

- View all programs with status, fill rates, and application counts
- Click program for detailed metrics
- See application source breakdown chart
- View stage distribution chart
- Create/edit programs with intake windows
- Close intake when cohort is filled

## Design Decisions

- Card grid layout for program overview
- Programs grouped by Open (indigo badge) and Closed (neutral badge)
- Detail view with charts for source breakdown and stage distribution
- Application table for individual startup tracking
- Create/Edit via modal forms

## Data Shapes

**Entities:** Program, ProgramApplication, ProgramMetrics, SourceBreakdown, StageCount

## Components Provided

- `ProgramDashboard` — Main component with program cards and detail view

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onProgramClick` | User clicks a program |
| `onApplicationClick` | User clicks an application |
| `onCreateProgram` | PM creates a program |
| `onEditProgram` | PM edits program details |
| `onCloseIntake` | PM closes intake |
| `onExportSummary` | PM exports summary |
