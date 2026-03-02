# Test Specs: Contacts

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

Contact directory with table view, category tabs, search, filtering, detail panel, and bulk actions.

---

## User Flow Tests

### Flow 1: Browse and Search Contacts

**Steps:**
1. User navigates to Contacts page
2. User sees contact table
3. User types in search box

**Expected Results:**
- [ ] Table renders with name, type, email, company, sectors, location
- [ ] Category tabs show counts per type
- [ ] Search filters by name, email, or company in real-time

### Flow 2: Add a Contact

**Steps:**
1. User clicks "Add Contact"
2. Modal opens
3. User selects contact type
4. Conditional fields appear for that type
5. User fills required fields and saves

**Expected Results:**
- [ ] `onAddContact` fires with contact data
- [ ] Conditional fields change based on contact type
- [ ] Form validates required fields

### Flow 3: View Contact Detail

**Steps:**
1. User clicks a contact name
2. Detail panel opens from right

**Expected Results:**
- [ ] Contact profile shows name, email, phone, company, LinkedIn
- [ ] Activity timeline renders
- [ ] Notes section displays

### Flow 4: Bulk Actions

**Steps:**
1. User selects multiple contacts via checkboxes
2. Bulk action bar appears
3. User clicks "Export"

**Expected Results:**
- [ ] `onExport` fires with selected contact IDs
- [ ] Bulk action bar shows count of selected

---

## Empty State Tests

### No Contacts

**Setup:** `contacts` array is empty

**Expected Results:**
- [ ] Empty state with "Add Contact" CTA

---

## Edge Cases

- [ ] Handles contacts with no activity timeline
- [ ] Very long email addresses truncate
- [ ] Filter side panel applies multiple criteria

---

## Sample Test Data

```typescript
const mockContact: Contact = {
  id: "contact-001",
  name: "Kavitha Sundaram",
  contactType: "Founder",
  email: "kavitha@paybridge.in",
  phone: "+91 98765 43210",
  profilePicture: null,
  company: "PayBridge",
  role: "CEO & Co-Founder",
  linkedinUrl: "linkedin.com/in/kavitha",
  location: "Bangalore",
  associatedStartups: [{ id: "s-1", name: "PayBridge", stage: "MVP" }],
  sectors: ["FinTech"],
  addedDate: "2025-06-15",
  lastInteraction: "2026-02-20",
  tags: ["founder", "fintech"],
  notes: [],
  activityTimeline: [],
};
```
