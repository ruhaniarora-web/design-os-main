# Test Specs: Dashboard

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

Six role-specific dashboard panels rendered on a single /dashboard route based on user role.

---

## User Flow Tests

### Flow 1: Scout Dashboard

**Setup:** Logged-in user role = Scout

**Expected Results:**
- [ ] ScoutDashboardPanel renders
- [ ] Wallet balance, submissions count, funded count, earnings display
- [ ] Recent submissions list renders
- [ ] "Submit a Startup" quick action is visible

### Flow 2: EIR Dashboard

**Setup:** Logged-in user role = EIR

**Expected Results:**
- [ ] EirDashboardPanel renders
- [ ] Assigned thesis, active startups, pending memos display
- [ ] Stage distribution chart renders
- [ ] Recent activity feed shows events

### Flow 3: Thesis Owner Dashboard

**Setup:** Logged-in user role = Thesis Owner

**Expected Results:**
- [ ] ThesisOwnerDashboardPanel renders
- [ ] Conversion rate, stagnation alerts, EIR count display
- [ ] Top startups with signal scores render
- [ ] "View Pipeline" quick action visible

### Flow 4: Admin Dashboard

**Setup:** Logged-in user role = Admin

**Expected Results:**
- [ ] AdminDashboardPanel renders
- [ ] Platform-wide metrics display
- [ ] Role breakdown chart renders
- [ ] Activity feed shows recent events

---

## Empty State Tests

### New User With No Data

**Setup:** Dashboard data with all zero counts and empty arrays

**Expected Results:**
- [ ] Metrics show 0 values (not errors)
- [ ] Empty lists show appropriate messages
- [ ] Quick actions still functional

---

## Edge Cases

- [ ] Correct panel renders for each of 6 roles
- [ ] Invalid role shows fallback or redirect
- [ ] Metric cards responsive: 1-col mobile, 2-col tablet, 4-col desktop
- [ ] Dark mode support works

---

## Sample Test Data

```typescript
const mockScoutData: ScoutDashboardData = {
  walletBalance: 4150000,
  creditsAllocated: 5850000,
  totalSubmissions: 9,
  fundedCount: 2,
  totalEarnings: 100000,
  pendingEarnings: 340000,
  recentSubmissions: [],
};
```
