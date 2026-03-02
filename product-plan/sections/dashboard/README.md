# Dashboard

## Overview

Six role-specific content panels for the single `/dashboard` route. The dashboard renders different content based on the logged-in user's role — it is not a standalone section.

## User Flows

- Scout: wallet balance, recent submissions, earnings summary
- EIR: thesis-scoped pipeline activity, stage distribution, pending memos
- Thesis Owner: vertical health metrics, conversion rates, EIR roster
- Program Manager: program fill rates, application counts, intake status
- Investment Analyst: assigned startups, pending queue, turnaround metrics
- Admin: platform-wide metrics, role breakdown, activity feed

## Design Decisions

- Single route, multiple panels — renders based on user role
- 4 metric cards in responsive grid (1-col -> 2-col -> 4-col)
- Consistent card-based layout across all roles
- Quick actions for common role-specific tasks
- Activity feeds for recent events

## Data Shapes

**Entities:** DashboardMetric, ActivityItem, ScoutDashboardData, EirDashboardData, ThesisOwnerDashboardData, ProgramManagerDashboardData, InvestmentAnalystDashboardData, AdminDashboardData

## Components Provided

- `ScoutDashboardPanel` — Scout role dashboard
- `EirDashboardPanel` — EIR role dashboard
- `ThesisOwnerDashboardPanel` — Thesis Owner role dashboard
- `ProgramManagerDashboardPanel` — Program Manager role dashboard
- `InvestmentAnalystDashboardPanel` — Investment Analyst role dashboard
- `AdminDashboardPanel` — Admin role dashboard
