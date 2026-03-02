# Test Specs: Program Management

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

Program cards with detail views for monitoring cohort health, source breakdown, and intake status.

---

## User Flow Tests

### Flow 1: Browse Programs

**Steps:**
1. User navigates to Programs page

**Expected Results:**
- [ ] Open programs display with indigo "Open" badge
- [ ] Closed programs display with neutral "Closed" badge
- [ ] Each card shows fill rate, application count, intake dates
- [ ] Programs grouped by Open Intake and Closed sections

### Flow 2: View Program Detail

**Steps:**
1. User clicks a program card
2. Detail view opens

**Expected Results:**
- [ ] Cohort fill progress bar renders
- [ ] Source breakdown chart shows application sources
- [ ] Stage distribution chart shows pipeline stages
- [ ] Application list shows startup details

### Flow 3: Create Program

**Steps:**
1. PM clicks "Create Program" button
2. Modal opens with form
3. PM fills name, sector, dates, cohort size
4. PM submits

**Expected Results:**
- [ ] `onCreateProgram` fires with form data
- [ ] Form validates required fields

### Flow 4: Close Intake

**Steps:**
1. PM opens an open program detail
2. PM clicks "Close Intake" button

**Expected Results:**
- [ ] `onCloseIntake` fires with program ID
- [ ] Badge changes from "Open" to "Closed"

---

## Empty State Tests

### No Programs

**Setup:** `programs` array is empty

**Expected Results:**
- [ ] Empty state message with "Create Program" CTA

---

## Edge Cases

- [ ] Handles programs with 0 applications
- [ ] Fill rate progress bar handles 0% and 100%
- [ ] Long program names truncate properly

---

## Sample Test Data

```typescript
const mockProgram: Program = {
  id: "prog-001",
  name: "Cohort Alpha 2026",
  sector: "FinTech",
  status: "open",
  intakeOpen: "2026-01-01",
  intakeClose: "2026-03-31",
  targetCohortSize: 15,
  applicationCount: 8,
  managerId: "pm-001",
  managerName: "Priya Sharma",
  createdAt: "2025-12-01T00:00:00Z",
  metrics: { sourceBreakdown: [], stageDistribution: [], bottleneckStages: [] },
  applications: [],
};
```
