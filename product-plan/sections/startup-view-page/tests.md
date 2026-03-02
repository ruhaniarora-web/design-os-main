# Test Specs: Startup View Page

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Startup View Page is the canonical single-page record with a 7-tab interface showing all startup data.

---

## User Flow Tests

### Flow 1: View Overview Tab

**Setup:** Provide StartupSummary, Founder, and Document data

**Steps:**
1. User opens startup page
2. Overview tab is active by default

**Expected Results:**
- [ ] Company Overview section renders first (above Founder Profile)
- [ ] Startup description, founded date, stage, and website display
- [ ] Founder name, title, email, phone, LinkedIn render
- [ ] Co-founder info displays if present

### Flow 2: View AI Thesis Tab

**Setup:** Provide AIThesis with scores, narrative, and red flags

**Steps:**
1. User clicks "AI Thesis" tab
2. AI thesis card renders

**Expected Results:**
- [ ] Overall AI score displays prominently
- [ ] 5 category scores render (Founders, Traction, Product, Market, Financials)
- [ ] Score bars fill to correct percentage
- [ ] AI Overview section shows opportunity narrative
- [ ] Red flags display with red dot indicators
- [ ] Market sizing shows TAM, SAM, SOM values

### Flow 3: Add Call Note (EIR)

**Setup:** userRole = "EIR"

**Steps:**
1. User clicks "Evaluation" tab
2. User clicks "Add Call Note" button
3. User fills in date, summary, follow-up actions
4. User clicks save

**Expected Results:**
- [ ] `onAddCallNote` fires with note data
- [ ] Form validates required fields

### Flow 4: Upload Document

**Steps:**
1. User clicks "Documents" tab
2. User clicks upload button
3. User selects file and document type

**Expected Results:**
- [ ] `onUploadDocument` fires with file and type
- [ ] Document list shows existing documents with download action

### Flow 5: View Stage History

**Steps:**
1. User clicks "Stage History" tab

**Expected Results:**
- [ ] Timeline shows all stage transitions
- [ ] Each node shows stage name, who triggered it, timestamp, and reason
- [ ] Transitions are in chronological order

---

## Empty State Tests

### No Call Notes

**Setup:** `callNotes` array is empty

**Expected Results:**
- [ ] Evaluation tab shows empty state for call notes section
- [ ] "Add Call Note" button is still visible for EIR role

### No Documents

**Setup:** `documents` array is empty

**Expected Results:**
- [ ] Documents tab shows empty state message
- [ ] Upload button is still visible

---

## Edge Cases

- [ ] Tabs switch correctly without losing data
- [ ] Role-filtered actions: Scout sees read-only view
- [ ] Very long opportunity narratives render with proper wrapping
- [ ] Handles null mentorAlignment and scoutAttribution gracefully

---

## Sample Test Data

```typescript
const mockStartup: StartupSummary = {
  id: "startup-001",
  name: "PayBridge",
  sector: "FinTech & Payments",
  description: "B2B payments infrastructure for cross-border transactions.",
  website: "paybridgepay.in",
  founded: "2023",
  stage: "MVP",
  currentPipelineStage: "to-review",
  status: "Active",
  source: "scout",
  thesisId: "thesis-fintech",
  thesisName: "FinTech & Payments",
  assignedEirId: "eir-001",
  assignedEirName: "Sneha Rao",
  enteredAt: "2025-06-15T00:00:00Z",
};
```
