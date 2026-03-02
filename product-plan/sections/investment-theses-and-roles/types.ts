export type UserRole = 'thesis_owner' | 'eir' | 'admin'

export interface CurrentUser {
  id: string
  name: string
  role: UserRole
}

export interface StageDistribution {
  stage: string
  count: number
}

export interface MonthlyDataPoint {
  month: string
  count: number
}

export interface ThesisMetrics {
  totalActive: number
  conversionRate: number
  avgDaysToFunded: number
  intakeThisMonth: number
  stagnationAlerts: number
  stageDistribution: StageDistribution[]
  monthlyIntake: MonthlyDataPoint[]
  monthlyFunded: MonthlyDataPoint[]
}

export interface EirStageBreakdown {
  stage: string
  count: number
}

export interface EirProfile {
  id: string
  name: string
  avatarUrl: string | null
  activeStartups: number
  maxCapacity: number
  stageBreakdown: EirStageBreakdown[]
  pendingActions: number
  avgDaysPerStartup: number
}

export type InvestmentStage = 'accelerated' | 'seed' | 'pre-seed'

export type RevenueStreamType = 'operator_vc' | 'value_add' | 'mentor_equity' | 'invoice_equity'

export interface RevenueStream {
  type: RevenueStreamType
  amount: number
}

export interface StartupMentor {
  id: string
  name: string
}

export interface ThesisStartup {
  id: string
  name: string
  stage: string
  eirId: string
  eirName: string
  daysInStage: number
  founderSignalScore: number
  stagnationAlert: boolean
  lastActionDate: string
  nextStep: string
  aiThesisSummary: string
  toFeedback: string | null
  pendingApproval: boolean
  actionNeeded: string | null
  sector: string
  program: string
  evaluationStage: string
  poc: string
  startupSource: string
  startupStage: string
  createdBy: string
  createdAt: string

  // Investment fields
  is_funded: boolean
  investment_stage: InvestmentStage | null
  investment_amount: number | null
  investment_date: string | null
  top_line_revenue: number | null
  revenue_streams: RevenueStream[]
  mentors: StartupMentor[]
  mentor_equity_value: number | null
  follow_on_received: boolean
  follow_on_amount: number | null
  exit_status: 'active' | 'exited' | null
  exit_amount: number | null
}

export interface PendingApproval {
  startupId: string
  startupName: string
  eirId: string
  eirName: string
  fromStage: string
  toStage: string
  requestedAt: string
  eirNotes: string
  founderSignalScore: number
}

export interface InvestorReadyStartup {
  startupId: string
  startupName: string
  stage: string
  founderSignalScore: number
  eirName: string
  sector: string
  daysInStage: number
}

export interface InvestmentThesis {
  id: string
  name: string
  sectorTags: string[]
  ownerId: string
  ownerName: string
  createdAt: string
  metrics: ThesisMetrics
  eirs: EirProfile[]
  startups: ThesisStartup[]
  pendingApprovals: PendingApproval[]
  investorReady: InvestorReadyStartup[]
}

export interface InvestmentThesisPageProps {
  theses: InvestmentThesis[]
  currentUser: CurrentUser

  onThesisChange?: (thesisId: string) => void
  onStartupClick?: (startupId: string) => void

  /** Approve a startup's stage progression */
  onApproveProgression?: (startupId: string) => void
  /** Send a startup back with comments */
  onRejectProgression?: (startupId: string) => void
  /** Schedule a founder call */
  onScheduleCall?: (startupId: string) => void
  /** Move a startup to the next stage */
  onMoveStage?: (startupId: string, toStage: string) => void
  /** Flag a startup for review */
  onFlagForReview?: (startupId: string) => void
  /** Write an evaluation memo */
  onWriteMemo?: (startupId: string) => void
  /** Address TO feedback */
  onAddressToFeedback?: (startupId: string) => void
  /** Reassign a startup to another EIR */
  onReassignStartup?: (startupId: string, toEirId: string) => void
  /** Export investor-ready shortlist */
  onExportShortlist?: (startupIds: string[]) => void

  onAssignEir?: (thesisId: string, eirId: string) => void
  onRemoveEir?: (thesisId: string, eirId: string) => void
  onCreateThesis?: (thesis: { name: string; sectorTags: string[]; ownerId: string }) => void
  onEditThesis?: (thesisId: string, updates: { name?: string; sectorTags?: string[]; ownerId?: string }) => void
}
