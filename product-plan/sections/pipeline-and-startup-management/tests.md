# Test Specs: Pipeline & Startup Management

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Pipeline is the primary screen for tracking startups across seven evaluation stages with list/kanban views, filtering, sorting, and inline actions.

---

## User Flow Tests

### Flow 1: Browse Pipeline in List View

**Scenario:** User views the default pipeline list

**Success Path:**

**Setup:**
- Provide array of PipelineStartup objects with various stages and statuses

**Steps:**
1. User navigates to Pipeline page
2. User sees list view (default)
3. Table displays columns: startup name, stage badge, days in stage, EIR, thesis, signal score

**Expected Results:**
- [ ] List view renders by default
- [ ] All startup rows display with correct data
- [ ] Stage badges are color-coded
- [ ] Signal scores display with color indicators (green ≥85, amber ≥70, neutral <70)
- [ ] Stagnation alert indicator appears on relevant rows

### Flow 2: Toggle to Kanban View

**Steps:**
1. User clicks kanban view toggle button
2. View switches to kanban board

**Expected Results:**
- [ ] Kanban board displays with one column per evaluation stage
- [ ] Each startup appears as a card in its correct stage column
- [ ] Card shows startup name, sector, EIR, days in stage, signal score

### Flow 3: Filter Pipeline

**Steps:**
1. User clicks a stage filter pill
2. Pipeline filters to show only startups in that stage
3. User opens filter drawer for advanced filtering
4. User selects source type and thesis name
5. User applies filters

**Expected Results:**
- [ ] Stage pills show counts and highlight when active
- [ ] Filtered results show only matching startups
- [ ] Active filter chips appear below filter bar
- [ ] "Clear all" removes all filters
- [ ] Result count updates

### Flow 4: Advance a Startup

**Steps:**
1. User hovers over a startup row
2. Action buttons appear
3. User clicks advance button

**Expected Results:**
- [ ] `onAdvanceStage` callback fires with startup ID
- [ ] Action buttons only visible on hover

### Flow 5: Open Startup Detail Drawer

**Steps:**
1. User clicks a startup row
2. Detail drawer slides in from right

**Expected Results:**
- [ ] Drawer displays startup name, sector, thesis
- [ ] Signal score, days in stage, and pitch deck button visible
- [ ] Stage history timeline renders
- [ ] AI thesis snippet displays
- [ ] Recent notes section shows notes
- [ ] "View Full Page" button triggers `onNavigateToStartup`

---

## Empty State Tests

### No Startups

**Setup:** `startups` array is empty

**Expected Results:**
- [ ] Empty state message displays
- [ ] No table rows or kanban cards render

### No Filter Results

**Setup:** Apply filters that match no startups

**Expected Results:**
- [ ] "No startups match your filters" message displays
- [ ] Clear filters action is visible and functional

---

## Edge Cases

- [ ] Handles 1 startup and 100+ startups gracefully
- [ ] Very long startup names truncate properly
- [ ] Sort toggles between ascending and descending
- [ ] Kanban columns handle 0 startups (empty column)

---

## Sample Test Data

```typescript
const mockStartup: PipelineStartup = {
  id: "test-1",
  name: "TestStartup",
  sector: "FinTech",
  evaluationStage: "initial-screening",
  status: "Active",
  source: "scout",
  thesisName: "FinTech & Payments",
  assignedEirName: "Sneha Rao",
  daysInStage: 5,
  founderSignalScore: 88,
  stagnationAlert: false,
  enteredAt: "2026-01-15T10:00:00Z",
  lastActivityDate: "2026-02-20T14:00:00Z",
  lastActivityBy: "Sneha Rao",
  program: "Cohort Alpha 2026",
  startupStage: "mvp",
  poc: "Ravi Kumar",
  createdBy: "Scout Team",
  createdAt: "2026-01-10T09:00:00Z",
};
```
