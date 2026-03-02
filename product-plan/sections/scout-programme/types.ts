/** Submission pipeline status */
export type SubmissionStatus = 'Active' | 'Funded' | 'Rejected' | 'Withdrawn'

/** Reward type */
export type RewardType = 'upfront' | 'profit-share'

/** Payout status */
export type PayoutStatus = 'paid' | 'pending' | 'projected'

/** Wallet transaction type */
export type WalletTransactionType = 'initial-allocation' | 'submission' | 'refund' | 'top-up'

export interface ScoutProfile {
  id: string
  name: string
  role: 'Scout'
  walletTotal: number
  walletAllocated: number
  walletRemaining: number
  totalSubmissions: number
  fundedCount: number
  totalRewardsEarned: number
  leaderboardRank: number
  projectedProfitShare: number
}

export interface ScoutSubmission {
  id: string
  startupId: string
  startupName: string
  sector: string
  founderName: string
  creditsAllocated: number
  pipelineStage: string
  status: SubmissionStatus
  submittedAt: string
}

export interface Reward {
  id: string
  submissionId: string
  startupName: string
  type: RewardType
  amount: number
  triggeredAt: string | null
  payoutStatus: PayoutStatus
}

export interface WalletTransaction {
  id: string
  type: WalletTransactionType
  amount: number
  description: string
  date: string
  balanceAfter: number
}

export interface LeaderboardEntry {
  rank: number
  scoutId: string
  scoutName: string
  submissions: number
  funded: number
  totalAllocated: number
  totalRewards: number
  isCurrentUser: boolean
}

export interface SubmitStartupFormData {
  name: string
  sector: string
  fundingStage: string
  founderName: string
  founderContact: string
  url: string
  creditsToAllocate: number
}

export interface ScoutProgrammeProps {
  scoutProfile: ScoutProfile
  submissions: ScoutSubmission[]
  rewards: Reward[]
  walletHistory: WalletTransaction[]
  leaderboard: LeaderboardEntry[]

  /** Called when the scout submits a new startup */
  onSubmitStartup?: (data: SubmitStartupFormData) => void

  /** Called when the scout clicks a submission to view its status */
  onViewSubmission?: (submissionId: string) => void
}
