# CORE — Complete Implementation Instructions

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

## Testing

Each section includes a `tests.md` file with UI behavior test specs. These are **framework-agnostic** — adapt them to your testing setup.

**For each section:**
1. Read `product-plan/sections/[section-id]/tests.md`
2. Write tests for key user flows (success and failure paths)
3. Implement the feature to make tests pass
4. Refactor while keeping tests green

---

## Product Overview

CORE is India Accelerator's purpose-built internal operating system for managing the complete lifecycle of early-stage startups — from first contact through evaluation, mentorship, and funding. Every team member who touches a startup works inside CORE, replacing fragmented CRMs, spreadsheets, and repurposed project tools with a single unified platform built specifically for how an accelerator fund operates.

### Planned Sections

1. **Pipeline & Startup Management** — Seven-stage pipeline with list/kanban views
2. **Startup View Page** — Canonical single-page startup record with tabbed interface
3. **Investment Theses & Roles** — Investment vertical management with EIR roster
4. **Scout Programme** — Scout dashboard with credit wallets and rewards
5. **Program Management** — Cohort tracking and intake monitoring
6. **Contacts** — Contact directory with search, filtering, and bulk actions
7. **Dashboard** — Six role-specific dashboard panels

### Design System

- **Colors:** zinc (primary), amber (secondary), stone (neutral)
- **Typography:** Inter (heading + body), JetBrains Mono (mono/metrics)

### Product Entities

Startup, User, InvestmentThesis, Program, Application, StageTransition, Note, Document, AIThesis, Mentor, MentorMeeting, Scout, ScoutSubmission, Reward, InvestorCoordination

---

# Milestone 1: Shell

## Goal

Set up the design tokens and application shell — the persistent chrome that wraps all sections.

## What to Implement

### 1. Design Tokens

Configure your styling system with these tokens:

- See `product-plan/design-system/tokens.css` for CSS custom properties
- See `product-plan/design-system/tailwind-colors.md` for Tailwind configuration
- See `product-plan/design-system/fonts.md` for Google Fonts setup

**Colors:** zinc (primary), amber (secondary), stone (neutral)
**Fonts:** Inter (heading + body), JetBrains Mono (mono/metrics)

### 2. Application Shell

Copy the shell components from `product-plan/shell/components/` to your project:

- `AppShell.tsx` — Main layout wrapper (sidebar + top bar)
- `MainNav.tsx` — Navigation component with role-filtered items
- `UserMenu.tsx` — User menu with avatar, name, role badge

**Wire Up Navigation:**

| Role | Visible Navigation Items |
|------|--------------------------|
| Scout | Dashboard, My Submissions, Wallet, Rewards |
| EIR | Dashboard, Pipeline, Startups, Theses |
| Thesis Owner | Dashboard, Pipeline, Startups, Theses |
| Program Manager | Dashboard, Startups, Programs |
| Investment Analyst | Dashboard, My Assignments |
| Admin | Dashboard, Pipeline, Startups, Theses, Scouts, Programs, Admin Panel |

All roles also see Settings and Help in the bottom section.

**Layout Pattern:**
- Sidebar: 256px fixed left (desktop), 64px collapsed (tablet), hidden drawer (mobile)
- Top bar: spans remaining width with section title, search, and user menu
- Content area: fills remaining space below top bar

## Done When

- [ ] Design tokens configured
- [ ] Shell renders with sidebar navigation and top bar
- [ ] Navigation is role-filtered and links to correct routes
- [ ] User menu shows user info and role badge
- [ ] Responsive on mobile
- [ ] Unauthorized routes redirect to /dashboard

---

# Milestone 2: Pipeline & Startup Management

## Goal

Implement the primary operational screen for tracking startups across the seven-stage funnel.

## Overview

The Pipeline is where EIRs, Thesis Owners, and Admins track all startups. It provides list and kanban views, filtering, sorting, inline stage advancement, and a detail drawer.

**Key Functionality:**
- View startups in sortable list (default) or kanban board
- Filter by stage, status, program, source, EIR, thesis
- Advance startups via inline quick actions
- Open detail drawer for startup summary
- Navigate to full Startup View Page from drawer
- See stagnation alerts on stuck startups

## Components

- `PipelineDashboard` — Main list/kanban view with filters
- `StartupDrawer` — Side panel detail drawer
- `FilterDrawer` — Advanced filter panel

## Key Callbacks

`onStartupClick`, `onNavigateToStartup`, `onAdvanceStage`, `onMoveToStage`, `onFilterChange`, `onViewModeChange`, `onSortChange`, `onAddStartup`

## Done When

- [ ] List and kanban views work
- [ ] Filtering and sorting function
- [ ] Inline stage actions work
- [ ] Detail drawer opens with data
- [ ] Stagnation alerts display
- [ ] Empty states render
- [ ] Responsive on mobile

---

# Milestone 3: Startup View Page

## Goal

Implement the canonical single-page record for every startup.

## Overview

A 7-tab interface organizing dense information: Overview, AI Thesis, Evaluation, Documents, Investment & Funding, Stage History, and Coordination. Role-filtered contextual actions.

**Key Functionality:**
- View company overview and founder profile
- See AI-generated thesis with scoring, market sizing, red flags
- Browse evaluation notes and memos
- Upload/download documents
- View stage transition audit trail
- Track mentors, investors, and scout attribution

## Components

- `StartupViewPage` — Main 7-tab component
- `AIThesisCard` — AI score with category scores, overview, and market sizing

## Key Callbacks

`onAddCallNote`, `onSubmitMemo`, `onUploadDocument`, `onDownloadDocument`, `onAnnotateThesis`, `onStageTransition`, `onApproveTransition`, `onRejectTransition`, `onBack`

## Done When

- [ ] All 7 tabs render with data
- [ ] AI thesis card shows scores and overview
- [ ] Company Overview above Founder Profile in Overview tab
- [ ] Evaluation feed works
- [ ] Document upload/download works
- [ ] Stage history timeline renders
- [ ] Role-filtered actions work
- [ ] Responsive on mobile

---

# Milestone 4: Investment Theses & Roles

## Goal

Implement the unified screen for managing investment verticals.

## Overview

Both Thesis Owners and EIRs see the same layout — differences are smart filter defaults and action buttons. Thesis navigation, metrics, EIR roster, and startup pipeline.

**Key Functionality:**
- Switch between theses or "All Theses" aggregate
- View metrics (active startups, conversion rate, avg days to funded)
- Manage EIR roster and workload
- Filter pipeline by stage, EIR, action status
- Approve/reject stage progressions (TO)
- Export investor-ready shortlist

## Components

- `ThesesView` — Main component with all features

## Key Callbacks

`onThesisChange`, `onStartupClick`, `onApproveProgression`, `onRejectProgression`, `onMoveStage`, `onAssignEir`, `onExportShortlist`

## Done When

- [ ] Thesis navigation works with "All Theses" aggregate
- [ ] Metrics display per thesis
- [ ] EIR Team hidden in All Theses, shown in individual thesis
- [ ] Pipeline filtering works
- [ ] TO approval/rejection actions function
- [ ] Responsive on mobile

---

# Milestone 5: Scout Programme

## Goal

Implement the structured sourcing layer with credit wallets, conviction signaling, and reward tracking.

## Overview

Single scrollable dashboard for scouts: credit wallet, submissions with pipeline status, reward tracking, stage distribution, and leaderboard.

**Key Functionality:**
- View wallet balance and key stats
- Submit startups with credit allocation
- Track submissions with stage and status
- Monitor rewards (upfront and profit share)
- See leaderboard ranking

## Components

- `ScoutDashboard` — Main dashboard

## Key Callbacks

`onSubmitStartup`, `onViewSubmission`

## Done When

- [ ] Scout metrics display correctly
- [ ] Wallet shows allocated vs remaining
- [ ] Submissions table with status badges
- [ ] Reward tracker renders
- [ ] Leaderboard highlights current user
- [ ] All amounts in ₹ format
- [ ] Responsive on mobile

---

# Milestone 6: Program Management

## Goal

Implement read-only operational views for Program Managers.

## Overview

Program cards with detail views for cohort health, source breakdown, stage distribution, and application tracking. PMs can create/edit programs and close intake.

**Key Functionality:**
- View programs with status badges (Open/Closed)
- Detail view with charts and application list
- Create/edit programs
- Close intake when cohort is filled

## Components

- `ProgramDashboard` — Main component

## Key Callbacks

`onProgramClick`, `onApplicationClick`, `onCreateProgram`, `onEditProgram`, `onCloseIntake`, `onExportSummary`

## Done When

- [ ] Program cards render with status badges (indigo for Open, neutral for Closed)
- [ ] Detail view shows charts and application list
- [ ] Create/edit program modals work
- [ ] Close intake action functions
- [ ] Responsive on mobile

---

# Milestone 7: Contacts

## Goal

Implement the centralized contact directory.

## Overview

Table-based contact management with category tabs, search, advanced filtering, detail panel, and bulk actions.

**Key Functionality:**
- Browse contacts with category tabs
- Search by name, email, company
- Advanced filtering via side panel
- Add contacts with type-specific conditional fields
- View contact detail panel
- Bulk actions: email, tag, export, delete

## Components

- `ContactsDashboard` — Main table view
- `ContactDetailPanel` — Side panel
- `AddContactModal` — Create contact form
- `FilterSidePanel` — Advanced filters

## Key Callbacks

`onContactClick`, `onAddContact`, `onEditContact`, `onDeleteContact`, `onFilterChange`, `onExport`, `onBulkEmail`, `onBulkTag`, `onBulkDelete`

## Done When

- [ ] Contact table renders with tabs
- [ ] Search and filtering work
- [ ] Add contact modal creates contacts
- [ ] Detail panel shows profile and activity
- [ ] Bulk actions function
- [ ] Responsive on mobile

---

# Milestone 8: Dashboard

## Goal

Implement six role-specific dashboard panels for the /dashboard route.

## Overview

Single route that renders different content per user role. Each role sees relevant metrics, activity feeds, and quick actions.

**Panels:**
- Scout: wallet, submissions, earnings
- EIR: pipeline activity, stage distribution, pending memos
- Thesis Owner: health metrics, conversion rates, stagnation alerts
- Program Manager: fill rates, applications, intake status
- Investment Analyst: analysis queue, turnaround metrics
- Admin: platform metrics, role breakdown, activity feed

## Components

- `ScoutDashboardPanel`
- `EirDashboardPanel`
- `ThesisOwnerDashboardPanel`
- `ProgramManagerDashboardPanel`
- `InvestmentAnalystDashboardPanel`
- `AdminDashboardPanel`

## Done When

- [ ] Correct panel renders per role
- [ ] Metrics display correctly
- [ ] Activity feeds render
- [ ] Quick actions function
- [ ] 4-column grid responsive (1→2→4 columns)
- [ ] Light and dark mode supported
