# Application Shell Specification

## Overview
CORE uses a sidebar + top bar layout pattern. The left sidebar provides persistent section navigation, while the top bar houses the current section title, search, and user menu. This pattern supports CORE's data-heavy, multi-section workflow where users need quick access to any area while maintaining context.

## Navigation Structure

Navigation items are filtered per user role. See `role-nav-config.ts` for the centralized config.

### Dashboard Route
The `/dashboard` route is a single route that renders different content based on the logged-in user's role. It is the default landing page for all roles. Each role sees only summary widgets relevant to their responsibilities — there is no global "all-sections" dashboard. The other sections (Pipeline, Startups, Theses, Programs, etc.) are independent routes accessible via the sidebar.

### Full Navigation Items
- Dashboard → Role-specific overview (default landing for all roles)
- Pipeline → Pipeline & Startup Management (kanban/list views)
- Startups → Startup View Page (search and browse all startups)
- Theses → Investment Theses & Roles (vertical configuration and dashboards)
- My Submissions → Scout's submitted startups
- Wallet → Scout's credit wallet
- Rewards → Scout's reward tracker
- My Assignments → Investment Analyst's analysis queue
- Scouts → Scout Programme admin (wallets, submissions, rewards, leaderboard)
- Programs → Program Management (cohort tracking, intake monitoring)
- Admin Panel → Platform administration
- ---
- Settings → Platform configuration (all roles)
- Help → Documentation and support (all roles)

### Role-to-Navigation Mapping

| Role | Visible Navigation Items |
|------|--------------------------|
| Scout | Dashboard, My Submissions, Wallet, Rewards |
| EIR | Dashboard, Pipeline, Startups, Theses |
| Thesis Owner | Dashboard, Pipeline, Startups, Theses |
| Program Manager | Dashboard, Startups, Programs |
| Investment Analyst | Dashboard, My Assignments |
| Admin | Dashboard, Pipeline, Startups, Theses, Scouts, Programs, Admin Panel |

All roles also see Settings and Help in the bottom section of the sidebar.

## Route Protection
Unauthorized route access silently redirects to `/dashboard`. No error pages — use a `ProtectedRoute` wrapper that calls `canAccessRoute(role, path)` and redirects via `<Navigate replace />`.

## Startups View Data Scoping
The Startups view shows different data based on role:
- **Scout** → Only startups they submitted
- **EIR** → Startups assigned to their investment thesis
- **Thesis Owner** → Startups under their investment thesis vertical
- **Program Manager** → Startups in their managed programs
- **Investment Analyst** → Startups assigned to them for analysis
- **Admin** → All startups across the platform

## Adding a New Role
1. Add the role to the `UserRole` type in `UserMenu.tsx`
2. Add an entry to `ROLE_CONFIGS` in `role-nav-config.ts`
3. Add the role to relevant `allowedRoles` arrays on nav items
4. Create a dashboard component for the new role

## User Menu
Located in the top-right of the top bar. Displays the user's avatar (initials fallback), full name, and current role badge (EIR, Thesis Owner, Program Manager, Investment Analyst, Scout, Admin). Dropdown contains profile link and logout action.

## Layout Pattern
Sidebar + Top Bar. The sidebar is fixed on the left at 256px width on desktop. The top bar spans the remaining width. Content area fills the remaining space below the top bar.

## Responsive Behavior
- **Desktop (lg+):** Full sidebar (256px) + top bar. Sidebar always visible.
- **Tablet (md):** Collapsed sidebar showing icons only (64px). Hover or click to expand overlay.
- **Mobile (sm and below):** Sidebar hidden. Hamburger menu in top bar triggers a slide-out drawer.

## Design Notes
- Uses zinc for primary actions, amber for accents and highlights, stone for neutrals
- Inter font family throughout, JetBrains Mono for IDs and metrics
- Active nav item uses zinc-900 text with a stone-200 background (light) or stone-700 background (dark)
- Sidebar background is stone-50 (light) / zinc-900 (dark) with a subtle right border
- Top bar is white (light) / zinc-950 (dark) with bottom border
- Role badge appears next to user name in amber tones
