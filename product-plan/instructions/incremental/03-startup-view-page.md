# Milestone 3: Startup View Page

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

Implement the Startup View Page — the canonical single-page record for every startup in CORE.

## Overview

The Startup View Page is where users see everything about a startup in one place. A tabbed interface organizes dense information: Overview (company details, founder profile), AI Thesis (AI-generated analysis, scoring, market sizing), Evaluation (call notes, memos, research), Documents, Investment & Funding, Stage History, and Coordination (mentors, investors, scout attribution). Role-based actions appear contextually.

**Key Functionality:**
- View company overview, founder profile, and product details
- See AI-generated investment thesis with scoring, market sizing, and red flags
- Browse call notes, evaluation memos, and research findings
- Upload and download documents (pitch decks, financials, etc.)
- View full stage transition history with audit trail
- Track mentor alignment, investor coordination, and scout attribution
- Role-filtered actions (EIR adds notes, TO approves stages, etc.)

## Components Provided

- `StartupViewPage` — Main component with 7-tab interface and all sub-sections
- `AIThesisCard` — AI score display with category scores, AI overview, and market sizing

## Props Reference

**Data props:**
- `startup: StartupSummary` — Core startup record
- `founder: Founder` — Founder profile with contact details
- `aiThesis: AIThesis` — AI-generated investment thesis
- `callNotes: CallNote[]` — Call note entries
- `evaluationMemos: EvaluationMemo[]` — Evaluation memo entries
- `documents: Document[]` — Attached files
- `stageHistory: StageTransition[]` — Stage transition audit trail
- `investmentFunding: InvestmentFunding` — Investment and funding details
- `mentorAlignment: MentorAlignment | null` — Mentor match info
- `investorCoordination: InvestorUpdate[]` — Investor discussions
- `scoutAttribution: ScoutAttribution | null` — Scout sourcing info

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onAddCallNote` | EIR adds a call note |
| `onSubmitMemo` | EIR submits evaluation memo |
| `onUploadDocument` | User uploads a document |
| `onDownloadDocument` | User downloads a document |
| `onAnnotateThesis` | EIR annotates AI thesis |
| `onStageTransition` | User initiates stage change |
| `onApproveTransition` | TO approves a transition |
| `onRejectTransition` | TO rejects a transition |
| `onBack` | User navigates back |

## Expected User Flows

### Flow 1: Review Startup Overview

1. User opens a startup from the pipeline
2. User sees company overview with description, founded date, and stage
3. User scrolls to founder profile with background and contact details
4. **Outcome:** User has full context on the startup

### Flow 2: Review AI Thesis

1. User clicks the "AI Thesis" tab
2. User sees AI score, category scores (Founders, Traction, Product, Market, Financials)
3. User reads AI Overview with opportunity narrative
4. User checks red flags
5. User reviews market sizing (TAM, SAM, SOM)
6. **Outcome:** User has AI-powered analysis to inform evaluation

### Flow 3: Add Evaluation Notes

1. EIR clicks the "Evaluation" tab
2. EIR clicks "Add Call Note" button
3. EIR fills in date, summary, and follow-up actions
4. EIR submits the note
5. **Outcome:** Call note appears in chronological feed

## Testing

See `product-plan/sections/startup-view-page/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/startup-view-page/README.md` — Feature overview
- `product-plan/sections/startup-view-page/tests.md` — UI behavior test specs
- `product-plan/sections/startup-view-page/components/` — React components
- `product-plan/sections/startup-view-page/types.ts` — TypeScript interfaces
- `product-plan/sections/startup-view-page/sample-data.json` — Test data

## Done When

- [ ] All 7 tabs render with real data
- [ ] Company overview and founder profile display correctly
- [ ] AI thesis card shows scores, overview, and market sizing
- [ ] Evaluation tab shows chronological feed of notes and memos
- [ ] Documents tab allows upload and download
- [ ] Stage history shows transition timeline
- [ ] Coordination tab shows mentor, investor, and scout info
- [ ] Role-filtered actions work correctly
- [ ] Empty states display properly
- [ ] Responsive on mobile (tabs collapse to dropdown)
