# Milestone 7: Contacts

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

Implement the Contacts feature — a centralized contact directory for India Accelerator's ecosystem.

## Overview

The Contacts page manages all people and organizations connected to IA — founders, mentors, corporate partners, investors, EIRs, thesis owners, and other stakeholders. Users can search, filter, add, and manage contacts with detailed profiles and activity timelines.

**Key Functionality:**
- Browse contacts in a table with category tabs (All, Founders, Mentors, etc.)
- Search by name, email, or company
- Advanced filtering by type, sector, location, date range, and tags
- Add new contacts with conditional fields based on contact type
- View contact detail side panel with notes and activity timeline
- Bulk actions: email, tag, export, delete

## Components Provided

- `ContactsDashboard` — Main table view with tabs, search, and filtering
- `ContactDetailPanel` — Side panel with contact profile and activity timeline
- `AddContactModal` — Modal form for creating new contacts
- `FilterSidePanel` — Advanced filter side panel

## Props Reference

**Data props:**
- `contacts: Contact[]` — All contacts
- `contactTypes: ContactType[]` — Available categories
- `sectors: SectorTag[]` — Sector filter options
- `locations: string[]` — Location filter options
- `allTags: string[]` — Available tags

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onContactClick` | User clicks a contact to view details |
| `onAddContact` | User saves a new contact |
| `onEditContact` | User edits contact details |
| `onDeleteContact` | User deletes a contact |
| `onFilterChange` | User applies filters |
| `onExport` | User exports contacts |
| `onBulkEmail` | User bulk emails selected contacts |
| `onBulkTag` | User bulk tags selected contacts |
| `onBulkDelete` | User bulk deletes selected contacts |

## Expected User Flows

### Flow 1: Browse and Search Contacts

1. User navigates to Contacts page
2. User sees contact table with category tabs
3. User types in search box to filter by name or email
4. User clicks a contact to open detail panel
5. **Outcome:** User finds and reviews contact details

### Flow 2: Add a Contact

1. User clicks "Add Contact" button
2. Modal opens with form fields
3. User selects contact type (conditional fields appear)
4. User fills in required fields and saves
5. **Outcome:** New contact appears in the table

### Flow 3: Bulk Actions

1. User selects multiple contacts via checkboxes
2. Bulk action bar appears
3. User clicks desired action (Email, Tag, Export, Delete)
4. **Outcome:** Action applied to all selected contacts

## Testing

See `product-plan/sections/contacts/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/contacts/README.md` — Feature overview
- `product-plan/sections/contacts/tests.md` — UI behavior test specs
- `product-plan/sections/contacts/components/` — React components
- `product-plan/sections/contacts/types.ts` — TypeScript interfaces
- `product-plan/sections/contacts/sample-data.json` — Test data

## Done When

- [ ] Contact table renders with all columns
- [ ] Category tabs filter by contact type
- [ ] Search works across name, email, company
- [ ] Advanced filter panel functions
- [ ] Add Contact modal creates new contacts
- [ ] Contact detail panel shows profile and activity
- [ ] Bulk selection and actions work
- [ ] Empty states display properly
- [ ] Responsive on mobile (card layout)
