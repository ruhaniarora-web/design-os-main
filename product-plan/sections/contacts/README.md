# Contacts

## Overview

Centralized contact directory for all people and organizations in India Accelerator's ecosystem — founders, mentors, corporate partners, investors, EIRs, thesis owners, and others.

## User Flows

- Browse contacts in table with category tabs
- Search by name, email, or company
- Advanced filtering via side panel
- Add contacts with conditional type-specific fields
- View contact detail with activity timeline and notes
- Bulk actions: email, tag, export, delete

## Design Decisions

- Frozen left column (Name + Avatar) with scrollable data columns
- Category tabs for quick type filtering
- Side panel (not modal) for contact details
- Conditional form fields based on contact type
- Multi-select with floating bulk action toolbar

## Data Shapes

**Entities:** Contact, ContactNote, ActivityEntry, ContactFilters

## Components Provided

- `ContactsDashboard` — Main table view with tabs and search
- `ContactDetailPanel` — Side panel with profile and activity
- `AddContactModal` — Modal form for creating contacts
- `FilterSidePanel` — Advanced filter side panel

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onContactClick` | User clicks a contact |
| `onAddContact` | User saves new contact |
| `onEditContact` | User edits contact |
| `onDeleteContact` | User deletes contact |
| `onFilterChange` | User applies filters |
| `onExport` | User exports contacts |
| `onBulkEmail` | User bulk emails selected |
| `onBulkTag` | User bulk tags selected |
| `onBulkDelete` | User bulk deletes selected |
