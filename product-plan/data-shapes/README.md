# UI Data Shapes

These types define the shape of data that the UI components expect to receive as props. They represent the **frontend contract** — what the components need to render correctly.

How you model, store, and fetch this data on the backend is an implementation decision. You may combine, split, or extend these types to fit your architecture.

## Entities

- **PipelineStartup** — A startup in the pipeline with stage, status, and metrics (used in: pipeline-and-startup-management)
- **StartupDrawerDetail** — Detailed startup info for the side panel drawer (used in: pipeline-and-startup-management)
- **StartupSummary** — Core startup record with profile and status (used in: startup-view-page)
- **Founder** — Founder profile with contact details and background (used in: startup-view-page)
- **AIThesis** — Auto-generated investment thesis with scoring (used in: startup-view-page)
- **InvestmentThesis** — Investment vertical configuration with EIRs and metrics (used in: investment-theses-and-roles)
- **ThesisStartup** — A startup within a thesis pipeline (used in: investment-theses-and-roles)
- **ScoutProfile** — Scout user with wallet balance and stats (used in: scout-programme)
- **ScoutSubmission** — A startup submitted by a scout (used in: scout-programme)
- **Reward** — Financial outcome from funded scout submissions (used in: scout-programme)
- **Program** — A cohort with intake windows and metrics (used in: program-management)
- **Contact** — A person/organization in the ecosystem (used in: contacts)
- **DashboardMetric** — Shared metric card data (used in: dashboard)

## Per-Section Types

Each section includes its own `types.ts` with the full interface definitions:

- `sections/pipeline-and-startup-management/types.ts`
- `sections/startup-view-page/types.ts`
- `sections/investment-theses-and-roles/types.ts`
- `sections/scout-programme/types.ts`
- `sections/program-management/types.ts`
- `sections/contacts/types.ts`
- `sections/dashboard/types.ts`

## Combined Reference

See `overview.ts` for all entity types aggregated in one file.
