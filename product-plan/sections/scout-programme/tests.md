# Test Specs: Scout Programme

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

Scout dashboard with credit wallet, submissions tracking, rewards, and leaderboard.

---

## User Flow Tests

### Flow 1: View Dashboard Overview

**Steps:**
1. Scout navigates to Scout Programme page

**Expected Results:**
- [ ] Scout Overview shows total submissions, under review, funded, rejected
- [ ] Wallet & Earnings shows allocated amount, credit balance, total earned
- [ ] Stage distribution renders
- [ ] Top conviction startups display

### Flow 2: Submit a Startup

**Steps:**
1. Scout clicks "Submit a Startup" button
2. Modal opens with form
3. Scout fills in startup details and allocates credits
4. Scout clicks submit

**Expected Results:**
- [ ] `onSubmitStartup` fires with form data including credit allocation
- [ ] Wallet balance shown during credit allocation

### Flow 3: Track Submissions

**Steps:**
1. Scout scrolls to My Submissions section

**Expected Results:**
- [ ] All submissions display with startup name, sector, credits, stage, date, status
- [ ] Funded submissions show green left border and badge
- [ ] Rejected submissions show red left border and badge

### Flow 4: Monitor Rewards

**Steps:**
1. Scout scrolls to Reward Tracker section

**Expected Results:**
- [ ] Upfront rewards show with paid status
- [ ] Profit share projections display
- [ ] All amounts in ₹ format

---

## Empty State Tests

### No Submissions

**Setup:** `submissions` array is empty

**Expected Results:**
- [ ] My Submissions shows empty state
- [ ] Submit button is still visible

---

## Edge Cases

- [ ] Leaderboard highlights current user's row
- [ ] Very large credit amounts format correctly in ₹
- [ ] Handles 0 wallet remaining gracefully

---

## Sample Test Data

```typescript
const mockProfile: ScoutProfile = {
  id: "scout-003",
  name: "Ananya Iyer",
  role: "Scout",
  walletTotal: 10000000,
  walletAllocated: 5850000,
  walletRemaining: 4150000,
  totalSubmissions: 9,
  fundedCount: 2,
  totalRewardsEarned: 100000,
  leaderboardRank: 2,
  projectedProfitShare: 340000,
};
```
