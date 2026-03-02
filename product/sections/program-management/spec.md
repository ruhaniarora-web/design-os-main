# Program Management Specification

## Overview
Program Management provides read-only operational views for Program Managers to monitor cohort health across investment theses. The landing page shows a program list with key metrics, and clicking a program opens a detail view with application source breakdown, stage distribution, intake status, and bottleneck alerts. PMs can create and configure programs (name, sector, intake window, cohort size) and close intake when the cohort is filled. They cannot evaluate startups or move stages.

## User Flows
- Land on the Programs page and see a list of all programs with status (open/closed), cohort fill rate, application count, and intake window dates
- Click a program to open its detail view
- View program detail: cohort fill rate (progress bar), application count vs target, intake window (open/close dates), and sector focus
- View applications by source: breakdown chart showing how many applications came from each channel (direct, scout, IB referral, program application, manual)
- View stage distribution: how many applications from this program are at each pipeline stage
- Spot bottlenecks: highlighted stages where applications are stalling (amber alerts)
- Filter the program's applications by thesis, stage, and source
- Admin/PM: create a new program with name, sector, intake open date, intake close date, and target cohort size
- Admin/PM: edit program details (update dates, adjust cohort size)
- PM: close intake when cohort is filled — toggles program status to closed and stops new applications
- PM: generate a program summary (exportable overview of the cohort's status)

## UI Requirements
- Programs list: card grid showing each program with name, status badge (Open/Closed), cohort fill progress bar, application count, and intake date range
- Program detail page: header with program name, status, and intake window
- Cohort fill section: large progress bar (applications received / target cohort size) with number labels
- Application source breakdown: horizontal bar chart or donut chart showing count per source channel
- Stage distribution: horizontal bar chart showing count per pipeline stage with amber highlight on stagnating stages
- Applications table: list of startups in this program with name, thesis, stage, source, EIR, and days in stage — read-only, with click to navigate to Startup View Page
- Bottleneck alerts: banner or inline callout when a significant number of applications are stalled at a stage
- "Create Program" button for Admin/PM that opens a modal with name, sector, intake dates, and cohort size fields
- "Close Intake" button on the program detail page (only visible when intake is open)
- Responsive: cards stack on mobile, charts resize, table becomes card list

## Configuration
- shell: true
