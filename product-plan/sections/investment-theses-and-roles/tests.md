# Test Specs: Investment Theses & Roles

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

Unified screen for managing investment verticals with thesis navigation, metrics, EIR roster, and startup pipeline.

---

## User Flow Tests

### Flow 1: Navigate Between Theses

**Steps:**
1. User sees thesis tab bar
2. User clicks a specific thesis tab
3. Content updates to show that thesis's data

**Expected Results:**
- [ ] Active tab is highlighted with border-bottom accent
- [ ] Metrics update to reflect selected thesis
- [ ] Pipeline shows only startups in that thesis
- [ ] EIR Team section renders (individual thesis view)

### Flow 2: View All Theses Aggregate

**Steps:**
1. User clicks "All Theses" tab

**Expected Results:**
- [ ] Metrics aggregate across all theses
- [ ] EIR Team section is hidden
- [ ] Pipeline shows startups from all theses

### Flow 3: Filter by EIR

**Steps:**
1. User clicks an EIR chip in EIR Team section
2. Pipeline filters to that EIR's startups
3. User clicks same chip again

**Expected Results:**
- [ ] Pipeline filters to selected EIR
- [ ] EIR chip shows active state
- [ ] Clicking again clears the filter

### Flow 4: Approve Progression (TO)

**Steps:**
1. TO sees startup with pending approval
2. TO clicks "Approve" button

**Expected Results:**
- [ ] `onApproveProgression` fires with startup ID

---

## Empty State Tests

### No Startups in Thesis

**Setup:** thesis.startups is empty

**Expected Results:**
- [ ] Empty pipeline message displays
- [ ] Metrics show zero values

---

## Edge Cases

- [ ] Handles single thesis (no tab switching needed)
- [ ] Search filters startups by name, EIR, or sector
- [ ] Current user's EIR chip shows "(You)" label
- [ ] Stage funnel handles stages with 0 count

---

## Sample Test Data

```typescript
const mockCurrentUser: CurrentUser = {
  id: "eir-001",
  name: "Sneha Rao",
  role: "eir",
};
```
