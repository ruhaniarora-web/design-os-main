// =============================================================================
// UI Data Shapes — Combined Reference
//
// These types define the data that UI components expect to receive as props.
// They are a frontend contract, not a database schema. How you model, store,
// and fetch this data is an implementation decision.
// =============================================================================

// -----------------------------------------------------------------------------
// From: sections/pipeline-and-startup-management
// -----------------------------------------------------------------------------

export type EvaluationStage =
  | 'application-received'
  | 'initial-screening'
  | 'mentor-call'
  | 'due-diligence'
  | 'fund-deployment'
  | 'rejected'
  | 'on-hold'

export type StartupStatus = 'Active' | 'Rejected' | 'On Hold' | 'Withdrawn'

export type SourceType = 'eir' | 'website-inbound' | 'core-team' | 'scout' | 'ib-partnership' | 'program' | 'others'

export type StartupStage = 'idea' | 'mvp' | 'early-traction' | 'growth' | 'acceleration' | 'pre-revenue' | 'pre-product'

export type ViewMode = 'list' | 'kanban'

export interface StageColumn {
  id: EvaluationStage
  name: string
  order: number
  count: number
}

export interface PipelineStartup {
  id: string
  name: string
  sector: string
  evaluationStage: EvaluationStage
  status: StartupStatus
  source: SourceType
  thesisName: string
  assignedEirName: string
  daysInStage: number
  founderSignalScore: number
  stagnationAlert: boolean
  enteredAt: string
  lastActivityDate: string
  lastActivityBy: string
  program: string
  startupStage: StartupStage
  poc: string
  createdBy: string
  createdAt: string
}

export interface StageHistoryEntry {
  stage: string
  enteredAt: string
  daysSpent: number | null
}

export interface DrawerNote {
  author: string
  date: string
  text: string
}

export interface StartupDrawerDetail {
  id: string
  name: string
  sector: string
  description: string
  founderName: string
  founderSignalScore: number
  evaluationStage: EvaluationStage
  status: StartupStatus
  thesisName: string
  assignedEirName: string
  daysInStage: number
  stagnationAlert: boolean
  aiThesisSnippet: string
  stageHistory: StageHistoryEntry[]
  recentNotes: DrawerNote[]
}

export interface ActiveFilters {
  evaluationStage?: EvaluationStage
  program?: string
  poc?: string
  source?: SourceType
  startupStage?: StartupStage
  createdBy?: string
  createdAtFrom?: string
  createdAtTo?: string
  thesisName?: string
  statuses?: StartupStatus[]
  sector?: string
  assignedEir?: string
  signalMin?: number
  signalMax?: number
}

// -----------------------------------------------------------------------------
// From: sections/startup-view-page
// -----------------------------------------------------------------------------

export type StageId =
  | 'sourced'
  | 'under-review'
  | 'due-diligence'
  | 'to-review'
  | 'mentor-alignment'
  | 'investor-coordination'
  | 'onboarded'

export type SourceChannel = 'direct' | 'scout' | 'ib-referral' | 'program' | 'manual'
export type UserRole = 'EIR' | 'Thesis Owner' | 'Program Manager' | 'Investment Analyst' | 'Scout' | 'Admin'
export type NoteType = 'call' | 'evaluation-memo' | 'research'
export type StructuredNoteType = 'call-note' | 'evaluation-note' | 'analyst-research' | 'internal-comment'
export type CallStatus = 'Scheduled' | 'Completed' | 'Cancelled'
export type DocumentType = 'pitch-deck' | 'financial-model' | 'research-report' | 'legal' | 'term-sheet' | 'other'
export type CompetitorThreat = 'Low' | 'Medium' | 'High'
export type RewardStatus = 'pending' | 'triggered' | 'paid'
export type ApprovalStatus = 'pending' | 'approved' | 'rejected'
export type TabId = 'overview' | 'ai-thesis' | 'evaluation' | 'documents' | 'investment-funding' | 'stage-history' | 'coordination'

export type InvestmentStage = 'not-invested' | 'pre-seed' | 'seed' | 'accelerated' | 'series-a' | 'series-b-plus'
export type FundingRound = 'seed' | 'series-a' | 'series-b' | 'series-c-plus'
export type RevenueStreamType = 'operator-vc-revenue' | 'value-add-services' | 'mentor-equity' | 'invoice-equity'
export type ExitStatusType = 'active' | 'exited' | 'acquired' | 'failed'
export type ExitType = 'ipo' | 'acquisition' | 'secondary-sale' | 'merger'

export interface RevenueStream {
  id: string
  type: RevenueStreamType
  amount: number
  dateRecorded: string
  notes?: string
}

export interface InvestmentFunding {
  investmentStage: InvestmentStage
  investmentAmount: number | null
  investmentDate: string | null
  hasFollowOn: boolean
  followOnAmount: number | null
  followOnDate: string | null
  followOnRound: FundingRound | null
  leadInvestor: string | null
  annualRevenue: number | null
  revenueStreams: RevenueStream[]
  exitStatus: ExitStatusType
  exitDate: string | null
  exitAmount: number | null
  exitType: ExitType | null
}

export interface StartupSummary {
  id: string
  name: string
  sector: string
  description: string
  website: string
  founded: string
  stage: string
  currentPipelineStage: StageId
  status: StartupStatus
  source: SourceChannel
  thesisId: string
  thesisName: string
  assignedEirId: string
  assignedEirName: string
  enteredAt: string
}

export interface CoFounder {
  name: string
  title: string
  background: string
}

export interface Founder {
  name: string
  title: string
  email: string
  phone: string
  linkedin: string
  background: string
  previousExits: string
  coFounder?: CoFounder
}

export interface Competitor {
  name: string
  positioning: string
  threat: CompetitorThreat
}

export interface MarketSizing {
  tam: string
  sam: string
  som: string
}

export interface FounderSignalBreakdown {
  domainExpertise: number
  executionTrackRecord: number
  teamCompleteness: number
  networkStrength: number
}

export interface EirAnnotation {
  id: string
  author: string
  authorRole: UserRole
  text: string
  createdAt: string
}

export interface AIThesis {
  id: string
  generatedAt: string
  opportunityNarrative: string
  competitors: Competitor[]
  marketSizing: MarketSizing
  founderSignalScore: number
  founderSignalBreakdown: FounderSignalBreakdown
  redFlags: string[]
  suggestedThesis: string
  eirAnnotations: EirAnnotation[]
}

export interface CallNote {
  id: string
  type: 'call'
  authorId: string
  authorName: string
  authorRole: UserRole
  date: string
  summary: string
  followUpActions: string[]
}

export interface EvaluationMemo {
  id: string
  authorId: string
  authorName: string
  authorRole: UserRole
  createdAt: string
  title: string
  content: string
}

export interface ResearchFinding {
  id: string
  type: 'competitor-mapping' | 'background-check' | 'market-sizing' | 'legal-screening'
  authorId: string
  authorName: string
  authorRole: UserRole
  createdAt: string
  title: string
  summary: string
  documentId: string
}

export interface Document {
  id: string
  name: string
  type: DocumentType
  uploadedBy: string
  uploadedAt: string
  sizeKb: number
}

export interface StageTransition {
  id: string
  fromStage: StageId | null
  toStage: StageId
  triggeredBy: string
  triggeredByRole: string
  reason: string
  timestamp: string
}

export interface MentorAlignment {
  mentorId: string
  mentorName: string
  domain: string
  matchedAt: string
  meetings: Array<{
    id: string
    date: string
    summary: string
    fitAssessment: 'strong' | 'moderate' | 'poor' | 'pending'
  }>
  fitConfirmed: boolean
}

export interface InvestorUpdate {
  id: string
  investorName: string
  firm: string
  status: 'introduced' | 'in-discussion' | 'term-sheet' | 'committed' | 'declined'
  notes: string
  updatedAt: string
}

export interface ScoutAttribution {
  scoutId: string
  scoutName: string
  submittedAt: string
  creditsAllocated: number
  rewardStatus: RewardStatus
  upfrontReward: number | null
  profitShareActive: boolean
}

export interface ScheduledCall {
  id: string
  date: string
  time: string
  participants: string
  agenda: string
  status: CallStatus
  createdBy: string
  createdAt: string
}

export interface StructuredNote {
  id: string
  type: StructuredNoteType
  author: string
  authorRole: UserRole
  timestamp: string
  content: string
}

// -----------------------------------------------------------------------------
// From: sections/investment-theses-and-roles
// -----------------------------------------------------------------------------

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
  is_funded: boolean
  investment_stage: InvestmentStage | null
  investment_amount: number | null
  investment_date: string | null
  top_line_revenue: number | null
  revenue_streams: RevenueStream[]
  mentors: Array<{ id: string; name: string }>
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

export interface CurrentUser {
  id: string
  name: string
  role: 'thesis_owner' | 'eir' | 'admin'
}

// -----------------------------------------------------------------------------
// From: sections/scout-programme
// -----------------------------------------------------------------------------

export type SubmissionStatus = 'Active' | 'Funded' | 'Rejected' | 'Withdrawn'
export type RewardType = 'upfront' | 'profit-share'
export type PayoutStatus = 'paid' | 'pending' | 'projected'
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

// -----------------------------------------------------------------------------
// From: sections/program-management
// -----------------------------------------------------------------------------

export type ProgramStatus = 'open' | 'closed'

export interface SourceBreakdown {
  source: string
  count: number
}

export interface StageCount {
  stage: string
  count: number
}

export interface ProgramMetrics {
  sourceBreakdown: SourceBreakdown[]
  stageDistribution: StageCount[]
  bottleneckStages: string[]
}

export interface ProgramApplication {
  id: string
  startupName: string
  thesis: string
  stage: string
  source: string
  eirName: string
  daysInStage: number
  founderName: string
  website: string | null
  startupStage: string
}

export interface Program {
  id: string
  name: string
  sector: string
  status: ProgramStatus
  intakeOpen: string
  intakeClose: string
  targetCohortSize: number
  applicationCount: number
  managerId: string
  managerName: string
  createdAt: string
  metrics: ProgramMetrics
  applications: ProgramApplication[]
}

export interface CreateProgramFormData {
  name: string
  sector: string
  intakeOpen: string
  intakeClose: string
  targetCohortSize: number
}

// -----------------------------------------------------------------------------
// From: sections/contacts
// -----------------------------------------------------------------------------

export type ContactType =
  | 'Founder'
  | 'Mentor'
  | 'Corporate Partner'
  | 'Investor'
  | 'EIR'
  | 'Thesis Owner'
  | 'Other'

export type SectorTag =
  | 'FinTech'
  | 'EdTech'
  | 'HealthTech'
  | 'CleanTech'
  | 'AI/ML'
  | 'SaaS'
  | 'AgriTech'
  | 'DeepTech'
  | 'D2C'
  | 'Logistics'

export interface AssociatedStartup {
  id: string
  name: string
  stage?: string
}

export interface ContactNote {
  id: string
  author: string
  date: string
  text: string
}

export interface ActivityEntry {
  id: string
  description: string
  date: string
  type: 'meeting' | 'investment' | 'assignment' | 'note' | 'email' | 'general'
}

export interface Contact {
  id: string
  name: string
  contactType: ContactType
  email: string
  phone: string
  profilePicture: string | null
  company: string
  role: string
  linkedinUrl: string
  location: string
  associatedStartups: AssociatedStartup[]
  sectors: SectorTag[]
  addedDate: string
  lastInteraction: string | null
  tags: string[]
  notes: ContactNote[]
  activityTimeline: ActivityEntry[]
}

export interface ContactFilters {
  contactTypes?: ContactType[]
  sectors?: SectorTag[]
  associatedStartup?: string
  location?: string
  dateFrom?: string
  dateTo?: string
  tags?: string[]
}

// -----------------------------------------------------------------------------
// From: sections/dashboard
// -----------------------------------------------------------------------------

export interface DashboardMetric {
  label: string
  value: string | number
  change?: string
  trend?: 'up' | 'down' | 'neutral'
}

export interface ActivityItem {
  id: string
  action: string
  subject: string
  actor: string
  actorRole: string
  timestamp: string
}

export interface ScoutSubmissionSummary {
  id: string
  startupName: string
  sector: string
  status: 'Active' | 'Under Review' | 'Funded' | 'Rejected'
  date: string
  creditsAllocated: number
}

export interface ScoutDashboardData {
  walletBalance: number
  creditsAllocated: number
  totalSubmissions: number
  fundedCount: number
  totalEarnings: number
  pendingEarnings: number
  recentSubmissions: ScoutSubmissionSummary[]
}

export interface EirStageCount {
  stage: string
  count: number
  color: string
}

export interface EirDashboardData {
  assignedThesis: string
  activeStartups: number
  underReview: number
  pendingMemos: number
  avgDaysInStage: number
  stageDistribution: EirStageCount[]
  recentActivity: ActivityItem[]
}

export interface ThesisTopStartup {
  id: string
  name: string
  stage: string
  founderSignalScore: number
  daysInStage: number
  stagnationAlert: boolean
}

export interface ThesisMonthlyIntake {
  month: string
  count: number
}

export interface ThesisOwnerDashboardData {
  thesisName: string
  totalStartups: number
  conversionRate: number
  eirCount: number
  stagnationAlerts: number
  avgDaysToFunded: number
  monthlyIntake: ThesisMonthlyIntake[]
  topStartups: ThesisTopStartup[]
}

export interface ProgramSummary {
  id: string
  name: string
  sector: string
  status: 'Open' | 'Closed' | 'Upcoming'
  capacity: number
  filled: number
  intakeCloseDate: string
}

export interface ProgramManagerDashboardData {
  activePrograms: number
  totalApplications: number
  fillRate: number
  pendingReview: number
  programSummaries: ProgramSummary[]
}

export interface AnalystAssignment {
  id: string
  startupName: string
  sector: string
  analysisType: 'Financial' | 'Market' | 'Technical' | 'Full'
  deadline: string
  status: 'Pending' | 'In Progress' | 'Completed' | 'Overdue'
}

export interface InvestmentAnalystDashboardData {
  assignedStartups: number
  pendingAnalysis: number
  completedThisWeek: number
  avgTurnaroundDays: number
  assignments: AnalystAssignment[]
}

export interface RoleBreakdown {
  role: string
  count: number
}

export interface AdminStageCount {
  stage: string
  count: number
  color: string
}

export interface AdminDashboardData {
  totalStartups: number
  activeUsers: number
  totalFunded: number
  platformHealthScore: number
  roleBreakdown: RoleBreakdown[]
  stageDistribution: AdminStageCount[]
  recentActivity: ActivityItem[]
}
