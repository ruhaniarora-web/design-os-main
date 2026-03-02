# Scout Programme Specification

## Overview
The Scout Programme is a unified dashboard where scouts manage their entire sourcing activity. A single scrollable page displays the credit wallet summary, a "Submit a Startup" action, the list of all submitted startups with live pipeline status, reward tracking (upfront and profit share), and an internal leaderboard. Scouts can allocate virtual credits to signal conviction when submitting startups, and rewards are triggered automatically when a submitted startup is funded.

## User Flows
- Land on the Scout Dashboard and see wallet balance, total submissions, active rewards, and leaderboard position at a glance
- Click "Submit a Startup" to open a lightweight submission form: startup name, sector, funding stage, founder name, founder contact/URL, and credit allocation from wallet
- Allocate credits from the virtual wallet to signal conviction (slider or input for amount)
- Submit the startup — it enters the intake queue and appears in My Submissions
- View My Submissions list with each startup's name, sector, credits allocated, current pipeline stage, and status (in pipeline, funded, rejected, withdrawn)
- Click a submission to see a read-only summary of the startup's progress (not the full Startup View Page — scouts don't have access to evaluation details)
- Receive notification when an EIR picks up a submitted startup
- Receive notification and see reward triggered when a startup reaches funded status
- View Reward Tracker: list of rewards with type (upfront ₹50K or profit share), startup name, amount, triggered date, and payout status
- View Credit Wallet history: initial allocation, credits spent per submission, remaining balance
- View Leaderboard: ranked list of scouts by submissions funded, total credits allocated, and reward earnings
- See projected profit share earnings for funded startups on the dashboard

## UI Requirements
- Top section: wallet summary card (total balance, allocated, remaining) and key stats (total submissions, funded count, total rewards earned, leaderboard rank)
- Prominent "Submit a Startup" button that opens a modal form
- Submission form: text inputs for startup details, credit allocation with slider showing remaining balance, submit button
- My Submissions section: table or card list with columns for startup name, sector, credits allocated, pipeline stage badge, submission date, and status badge
- Status badges: color-coded — Active (default), Funded (amber/gold), Rejected (muted), Withdrawn (muted)
- Reward Tracker section: list of reward events with type badge (Upfront / Profit Share), startup name, amount, date, and payout status
- Credit Wallet breakdown: visual bar or ring showing allocated vs remaining credits
- Leaderboard section: ranked table with scout name, submissions count, funded count, total credits allocated, and total rewards earned; current scout's row highlighted
- All amounts displayed in Indian Rupee format (₹)
- Responsive: cards stack vertically on mobile, table becomes card list

## Configuration
- shell: true
