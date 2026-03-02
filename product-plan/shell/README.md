# Application Shell

## Overview

CORE uses a sidebar + top bar layout pattern. The left sidebar provides persistent section navigation, while the top bar houses the current section title, search, and user menu. Navigation items are role-filtered.

## Design Decisions

- **Sidebar + Top Bar pattern** for data-heavy, multi-section workflows
- **Role-filtered navigation** — each role sees only relevant sections
- **Collapsed sidebar** on tablet (64px icons), slide-out drawer on mobile
- **Route protection** — unauthorized routes silently redirect to /dashboard

## Layout Pattern

- Sidebar: 256px fixed left (desktop), 64px collapsed (tablet), hidden drawer (mobile)
- Top bar: spans remaining width
- Content area: fills below top bar

## Components Provided

- `AppShell` — Main layout wrapper with sidebar and top bar
- `MainNav` — Navigation component with role-filtered items
- `UserMenu` — User menu with avatar, name, role badge, and logout
- `role-nav-config` — Centralized role-to-navigation mapping

## Navigation by Role

| Role | Visible Items |
|------|--------------|
| Scout | Dashboard, My Submissions, Wallet, Rewards |
| EIR | Dashboard, Pipeline, Startups, Theses |
| Thesis Owner | Dashboard, Pipeline, Startups, Theses |
| Program Manager | Dashboard, Startups, Programs |
| Investment Analyst | Dashboard, My Assignments |
| Admin | Dashboard, Pipeline, Startups, Theses, Scouts, Programs, Admin Panel |

All roles see Settings and Help in the bottom section.
