# Milestone 1: Shell

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None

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

Set up the design tokens and application shell — the persistent chrome that wraps all sections.

## What to Implement

### 1. Design Tokens

Configure your styling system with these tokens:

- See `product-plan/design-system/tokens.css` for CSS custom properties
- See `product-plan/design-system/tailwind-colors.md` for Tailwind configuration
- See `product-plan/design-system/fonts.md` for Google Fonts setup

**Colors:** zinc (primary), amber (secondary), stone (neutral)
**Fonts:** Inter (heading + body), JetBrains Mono (mono/metrics)

### 2. Application Shell

Copy the shell components from `product-plan/shell/components/` to your project:

- `AppShell.tsx` — Main layout wrapper (sidebar + top bar)
- `MainNav.tsx` — Navigation component with role-filtered items
- `UserMenu.tsx` — User menu with avatar, name, role badge

**Wire Up Navigation:**

Connect navigation to your routing. Navigation items by role:

| Role | Visible Navigation Items |
|------|--------------------------|
| Scout | Dashboard, My Submissions, Wallet, Rewards |
| EIR | Dashboard, Pipeline, Startups, Theses |
| Thesis Owner | Dashboard, Pipeline, Startups, Theses |
| Program Manager | Dashboard, Startups, Programs |
| Investment Analyst | Dashboard, My Assignments |
| Admin | Dashboard, Pipeline, Startups, Theses, Scouts, Programs, Admin Panel |

All roles also see Settings and Help in the bottom section.

**Layout Pattern:**
- Sidebar (256px) fixed left on desktop
- Top bar spans remaining width
- Content area fills below top bar
- Collapsed sidebar (64px icons) on tablet
- Slide-out drawer on mobile

**User Menu:**
The user menu expects:
- User name
- Avatar URL (optional, initials fallback)
- Current role badge
- Logout callback

## Files to Reference

- `product-plan/design-system/` — Design tokens
- `product-plan/shell/README.md` — Shell design intent
- `product-plan/shell/components/` — Shell React components

## Done When

- [ ] Design tokens are configured (zinc/amber/stone colors, Inter + JetBrains Mono fonts)
- [ ] Shell renders with sidebar navigation and top bar
- [ ] Navigation links to correct routes
- [ ] Navigation is role-filtered
- [ ] User menu shows user info and role badge
- [ ] Responsive on mobile (hamburger → slide-out drawer)
- [ ] Unauthorized routes redirect to /dashboard
