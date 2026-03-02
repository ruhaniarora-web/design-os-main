# Contacts

## Overview
Centralized contact directory for all people and organizations connected to India Accelerator's ecosystem. Manages founders, mentors, corporate partners, investors, EIRs, thesis owners, and other stakeholders.

## User Flows

### Browse Contacts
1. User navigates to Contacts page
2. Sees contact list table with category tabs (All, Founders, Mentors, etc.)
3. Can search by name, email, or company
4. Can open filter side panel for advanced filtering
5. Clicks a contact name to open detail side panel

### Add Contact
1. User clicks "Add Contact" button
2. Modal opens with form fields (name, type, email, phone, etc.)
3. Conditional fields appear based on contact type (Founder, Mentor, Investor)
4. User fills required fields and clicks "Save Contact"
5. Contact appears in the table

### Filter Contacts
1. User clicks filter icon to open side panel
2. Selects contact types, sectors, location, date range, and/or tags
3. Clicks "Apply Filters" to filter the list
4. Active filter count shown on filter button

### Bulk Actions
1. User selects multiple contacts via checkboxes
2. Bulk action bar appears with: Send Email, Add Tag, Export, Delete
3. User performs desired action on selected contacts

## UI Requirements
- Frozen left column (Name + Avatar) with scrollable data columns
- Category tabs for quick type filtering
- Filter side panel for advanced multi-criteria filtering
- Add Contact modal with conditional fields
- Contact detail side panel with activity timeline and notes
- Multi-select with bulk action toolbar
- Mobile card layout for small screens

## Configuration
- shell: true
- roles: EIR, Thesis Owner, Program Manager, Admin
