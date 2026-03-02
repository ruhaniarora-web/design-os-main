# Milestone 5: Scout Programme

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

Implement the Scout Programme — the structured sourcing layer with virtual credit wallets, conviction signaling, and automated reward tracking.

## Overview

The Scout Dashboard is a single scrollable page where scouts manage their sourcing activity. It displays credit wallet summary, submission list with live pipeline status, reward tracking, stage distribution, and an internal leaderboard.

**Key Functionality:**
- View wallet balance (total, allocated, remaining) and key stats
- Submit new startups with credit allocation for conviction signaling
- Track all submissions with pipeline stage and status
- Monitor rewards (upfront cash and profit share projections)
- See leaderboard ranking among scouts
- View stage distribution of submissions

## Components Provided

- `ScoutDashboard` — Main dashboard with metrics, submissions table, rewards, and leaderboard

## Props Reference

**Data props:**
- `scoutProfile: ScoutProfile` — Scout's wallet and stats
- `submissions: ScoutSubmission[]` — All scout's submissions
- `rewards: Reward[]` — Reward events
- `walletHistory: WalletTransaction[]` — Credit transaction history
- `leaderboard: LeaderboardEntry[]` — Ranked scout list

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onSubmitStartup` | Scout submits a new startup |
| `onViewSubmission` | Scout clicks a submission |

## Expected User Flows

### Flow 1: Submit a Startup

1. Scout clicks "Submit a Startup" button
2. Modal opens with form: startup name, sector, stage, founder info, credit allocation
3. Scout allocates credits from wallet to signal conviction
4. Scout submits
5. **Outcome:** Submission appears in My Submissions, wallet balance updates

### Flow 2: Track Submission Progress

1. Scout views My Submissions list
2. Scout sees each startup's current pipeline stage and status badge
3. Funded startups show amber/gold badge
4. **Outcome:** Scout has visibility into their sourced startups' progress

### Flow 3: Monitor Rewards

1. Scout scrolls to Reward Tracker section
2. Scout sees upfront rewards (₹50K per funded startup) and profit share projections
3. **Outcome:** Scout understands their earnings from successful sourcing

## Testing

See `product-plan/sections/scout-programme/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/scout-programme/README.md` — Feature overview
- `product-plan/sections/scout-programme/tests.md` — UI behavior test specs
- `product-plan/sections/scout-programme/components/` — React components
- `product-plan/sections/scout-programme/types.ts` — TypeScript interfaces
- `product-plan/sections/scout-programme/sample-data.json` — Test data

## Done When

- [ ] Scout overview metrics display correctly
- [ ] Wallet balance shows allocated vs remaining
- [ ] My Submissions table renders with status badges
- [ ] Reward Tracker shows upfront and profit share rewards
- [ ] Leaderboard highlights current user
- [ ] Stage distribution renders
- [ ] Submit Startup modal works
- [ ] All amounts in Indian Rupee format (₹)
- [ ] Empty states display properly
- [ ] Responsive on mobile
