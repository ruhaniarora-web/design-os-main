# Scout Programme

## Overview

The Scout Programme is a unified dashboard where scouts manage their entire sourcing activity. Displays credit wallet summary, submission list with live pipeline status, reward tracking, and an internal leaderboard.

## User Flows

- View wallet balance and key stats at a glance
- Submit startups with credit allocation for conviction signaling
- Track submissions with pipeline stage and status
- Monitor rewards (upfront and profit share projections)
- View leaderboard ranking among scouts

## Design Decisions

- Single scrollable page with logical sections
- Two-column Scout Overview + Wallet & Earnings layout
- Stage Distribution alongside Top Conviction Startups
- My Submissions table with left-border status indicators
- Reward Tracker as full-width section below submissions
- All amounts in Indian Rupee format

## Data Shapes

**Entities:** ScoutProfile, ScoutSubmission, Reward, WalletTransaction, LeaderboardEntry

## Components Provided

- `ScoutDashboard` — Main dashboard with all sections

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onSubmitStartup` | Scout submits a new startup |
| `onViewSubmission` | Scout clicks a submission |
