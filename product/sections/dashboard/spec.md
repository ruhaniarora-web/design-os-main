# Dashboard Content Components

## Overview
Six role-specific content panels for the single `/dashboard` route. The dashboard is one route that renders different content based on the logged-in user's role — it is not a standalone section. Each panel surfaces relevant metrics, activity feeds, and quick-action cards tailored to that role's responsibilities. Sections like Pipeline, Startups, and Programs are separate independent routes — they are not embedded inside the dashboard.

## User Flows
- Scout lands on dashboard and sees wallet balance, recent submissions, and earnings summary
- EIR lands on dashboard and sees thesis-scoped pipeline activity, stage distribution, and pending memos
- Thesis Owner lands on dashboard and sees vertical health metrics, conversion rates, EIR roster, and stagnation alerts
- Program Manager lands on dashboard and sees program fill rates, application counts, and intake status
- Investment Analyst lands on dashboard and sees assigned startups, pending analysis queue, and turnaround metrics
- Admin lands on dashboard and sees platform-wide metrics, role breakdown, stage distribution, and activity feed

## UI Requirements
- Each dashboard displays 4 metric cards in a responsive grid (1-col mobile, 2-col tablet, 4-col desktop)
- Primary content area below metrics shows role-specific tables, lists, or charts
- Secondary content area shows activity feed or alerts
- All dashboards use the same visual language: card-based layout, stone/zinc palette, amber accents for alerts
- Responsive on mobile, tablet, and desktop
- Light and dark mode support

## Configuration
- shell: true
