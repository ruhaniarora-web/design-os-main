# Startup View Page

## Overview

The canonical single-page record for every startup in CORE. Uses a 7-tab interface: Overview, AI Thesis, Evaluation, Documents, Investment & Funding, Stage History, and Coordination. Every role lands on the same page with role-filtered contextual actions.

## User Flows

- Open startup from pipeline and land on Overview tab
- View AI-generated thesis with scoring, market sizing, and red flags
- Review founder profile with background and contact details
- Browse evaluation notes and memos chronologically
- Upload and download documents
- View stage transition audit trail
- Track mentor alignment, investor updates, and scout attribution

## Design Decisions

- Tabbed interface to organize dense information
- AI thesis card prominently displayed with scoring visualization
- Company Overview shown before Founder Profile in Overview tab
- AI Overview subsection between Category Scores and Market Sizing
- Role-filtered actions (EIR writes notes, TO approves stages)
- All timestamps in relative format with full date on hover

## Data Shapes

**Entities:** StartupSummary, Founder, AIThesis, CallNote, EvaluationMemo, Document, StageTransition, MentorAlignment, InvestorUpdate, ScoutAttribution, InvestmentFunding

## Components Provided

- `StartupViewPage` — Main component with 7-tab interface
- `AIThesisCard` — AI score display with category scores, overview, and market sizing

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onAddCallNote` | EIR adds call note |
| `onSubmitMemo` | EIR submits evaluation memo |
| `onUploadDocument` | User uploads a document |
| `onStageTransition` | User initiates stage change |
| `onApproveTransition` | TO approves transition |
| `onBack` | User navigates back |
