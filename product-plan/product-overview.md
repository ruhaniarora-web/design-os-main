# CORE — Product Overview

## Summary

CORE is India Accelerator's purpose-built internal operating system for managing the complete lifecycle of early-stage startups — from first contact through evaluation, mentorship, and funding. Every team member who touches a startup works inside CORE, replacing fragmented CRMs, spreadsheets, and repurposed project tools with a single unified platform built specifically for how an accelerator fund operates.

## Planned Sections

1. **Pipeline & Startup Management** — The kanban and list views showing all startups across the seven-stage pipeline, with filtering by investment thesis, role, and stage, plus stagnation alerts and exit path tracking.
2. **Startup View Page** — The canonical single-page record for every startup — including AI-generated investment thesis, founder profile, product details, competitor landscape, stage history, call notes, evaluation memos, documents, mentor alignment, investor coordination, and scout attribution.
3. **Investment Theses & Roles** — Configuration and management of investment verticals, each with its own Thesis Owner, EIR roster, and pipeline view, plus role-based dashboards showing thesis-level health metrics and conversion analytics.
4. **Scout Programme** — The structured sourcing layer with virtual credit wallets, conviction-based allocation on submissions, automated reward triggers on funded outcomes, profit share tracking, scout dashboards, and an internal leaderboard.
5. **Program Management** — Read-only operational views for Program Managers to monitor cohort fill rates, track applications by source across theses, spot bottlenecks, and manage intake open/close status.
6. **Contacts** — Centralized contact directory for all people and organizations connected to India Accelerator's ecosystem — founders, mentors, corporate partners, investors, EIRs, thesis owners, and other stakeholders — with search, filtering, bulk actions, and detailed contact profiles.
7. **Dashboard** — Six role-specific content panels for the single `/dashboard` route that renders different content based on the logged-in user's role: Scout, EIR, Thesis Owner, Program Manager, Investment Analyst, and Admin.

## Product Entities

- **Startup** — The central record. Represents a single company in IA's pipeline.
- **User** — A person operating within CORE with one role (EIR, Thesis Owner, Program Manager, Investment Analyst, Scout, or Admin).
- **InvestmentThesis** — A configured investment vertical with one Thesis Owner, EIR roster, and its own pipeline view.
- **Program** — A structured cohort or batch with defined intake windows and capacity limits.
- **Application** — The intake record created when a startup enters CORE through any channel.
- **StageTransition** — An immutable audit record for every pipeline stage change.
- **Note** — A timestamped entry attached to a startup (call summaries, memos, research).
- **Document** — A file attached to a startup record (pitch decks, financials, research).
- **AIThesis** — Auto-generated investment thesis with opportunity narrative, competitors, market sizing, founder signal score, and red flags.
- **Mentor** — A member of IA's mentor network matched with startups.
- **MentorMeeting** — A logged interaction between a mentor and a startup.
- **Scout** — A user in the Scout Programme with a virtual credit wallet.
- **ScoutSubmission** — A record linking a scout to a startup they sourced with credit allocation.
- **Reward** — A financial outcome triggered when a scout-submitted startup is funded.
- **InvestorCoordination** — A record tracking investor discussions and funding progress.

## Design System

**Colors:**
- Primary: zinc
- Secondary: amber
- Neutral: stone

**Typography:**
- Heading: Inter
- Body: Inter
- Mono: JetBrains Mono

## Implementation Sequence

Build this product in milestones:

1. **Shell** — Set up design tokens and application shell (sidebar + top bar layout)
2. **Pipeline & Startup Management** — Seven-stage pipeline with list/kanban views and detail drawer
3. **Startup View Page** — Canonical single-page startup record with tabbed interface
4. **Investment Theses & Roles** — Investment vertical management with EIR roster and dashboards
5. **Scout Programme** — Scout dashboard with credit wallets, submissions, and rewards
6. **Program Management** — Program cohort tracking and intake monitoring
7. **Contacts** — Contact directory with search, filtering, and bulk actions
8. **Dashboard** — Six role-specific dashboard panels

Each milestone has a dedicated instruction document in `product-plan/instructions/`.
