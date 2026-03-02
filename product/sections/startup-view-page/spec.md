# Startup View Page Specification

## Overview
The Startup View Page is the canonical single-page record for every startup in CORE. It uses a tabbed interface to organize dense information into focused views: Overview (AI thesis, founder profile, product details), Evaluation (call notes, evaluation memos, analyst research), Documents, Stage History, and Coordination (mentor alignment, investor updates, scout attribution). Every role lands on the same page with role-filtered contextual actions within each section.

## User Flows
- Open a startup from the pipeline and land on the Overview tab
- View the AI-generated investment thesis at the top of Overview — opportunity narrative, competitor landscape, market sizing, founder signal score, and red flags
- Review founder profile and background details below the AI thesis
- View startup product details, sector, and current stage badge
- Switch to Evaluation tab to see all call notes, evaluation memos, and analyst research in chronological order
- EIR: add a new call note with date, summary, and follow-up actions via contextual button in the Evaluation tab
- EIR: write and submit an evaluation memo from the Evaluation tab
- EIR: tag an Investment Analyst for research assignment from the Evaluation tab
- Investment Analyst: upload research findings (background check, competitor mapping, market sizing) to the Evaluation tab
- EIR: annotate the AI thesis with inline comments (cannot delete AI-generated content)
- Switch to Documents tab to view and upload pitch decks, financial models, research reports, and term sheets
- Switch to Stage History tab to see every stage transition with timestamp, who triggered it, and the reason
- EIR: initiate stage transition from the Stage History tab — opens the Stage Transition Modal (same as pipeline)
- Switch to Coordination tab to view mentor alignment status, mentor meeting logs, investor coordination updates, and scout attribution (if scout-submitted)
- TO: approve or reject stage progression from the Stage History tab with inline controls
- TO: add comments when sending a startup back to the EIR
- Scout: view their submission status and reward state on the Coordination tab (read-only)
- Program Manager: view entire page in read-only mode

## UI Requirements
- Header area: startup name, sector tag, current stage badge, founder signal score, status indicator, and source badge
- Tab bar below the header with tabs: Overview, Evaluation, Documents, Stage History, Coordination
- Overview tab: AI thesis card (prominent, with annotation controls for EIR), founder profile card, product details card
- AI thesis card: structured sections for opportunity narrative, competitor landscape (list), market sizing, founder signal score (visual gauge or badge), and red flags (highlighted)
- Evaluation tab: chronological feed of notes and memos with type badges (Call Note, Evaluation Memo, Research), contextual "Add Note" and "Write Memo" buttons at the top, analyst assignment button
- Documents tab: file list with type, upload date, uploader name, and download action; upload button for permitted roles
- Stage History tab: timeline visualization showing each stage transition as a node with timestamp, triggering user, role badge, and reason text; contextual "Move Stage" button at the top for EIR; approval controls for TO on pending transitions
- Coordination tab: mentor alignment card (mentor name, domain, meeting log, fit status), investor coordination card (investor discussions, term sheet interest), scout attribution card (scout name, credits allocated, reward status — only shown if scout-submitted)
- Role-filtered actions: EIR sees add/edit controls; TO sees approve/reject controls; Analyst sees upload controls; Scout and PM see read-only views
- All timestamps displayed in relative format (e.g., "3 hours ago") with full date on hover
- Responsive: tabs collapse to a dropdown on mobile

## Configuration
- shell: true
