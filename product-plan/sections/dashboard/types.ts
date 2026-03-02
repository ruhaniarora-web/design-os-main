/** Shared dashboard metric card */
export interface DashboardMetric {
  label: string
  value: string | number
  change?: string
  trend?: 'up' | 'down' | 'neutral'
}

/** Shared recent activity item */
export interface ActivityItem {
  id: string
  action: string
  subject: string
  actor: string
  actorRole: string
  timestamp: string
}

// ---------------------------------------------------------------------------
// Scout Dashboard
// ---------------------------------------------------------------------------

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

export interface ScoutDashboardProps {
  data: ScoutDashboardData
  /** Called when scout clicks "Submit a Startup" */
  onSubmitStartup?: () => void
  /** Called when scout clicks a submission row */
  onViewSubmission?: (submissionId: string) => void
}

// ---------------------------------------------------------------------------
// EIR Dashboard
// ---------------------------------------------------------------------------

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

export interface EirDashboardProps {
  data: EirDashboardData
  /** Called when EIR clicks a startup in the activity feed */
  onStartupClick?: (startupId: string) => void
  /** Called when EIR clicks "Write Memo" */
  onWriteMemo?: (startupId: string) => void
}

// ---------------------------------------------------------------------------
// Thesis Owner Dashboard
// ---------------------------------------------------------------------------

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

export interface ThesisOwnerDashboardProps {
  data: ThesisOwnerDashboardData
  /** Called when TO clicks a startup */
  onStartupClick?: (startupId: string) => void
  /** Called when TO clicks "View Pipeline" */
  onViewPipeline?: () => void
}

// ---------------------------------------------------------------------------
// Program Manager Dashboard
// ---------------------------------------------------------------------------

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

export interface ProgramManagerDashboardProps {
  data: ProgramManagerDashboardData
  /** Called when PM clicks a program row */
  onProgramClick?: (programId: string) => void
  /** Called when PM clicks "Create Program" */
  onCreateProgram?: () => void
}

// ---------------------------------------------------------------------------
// Investment Analyst Dashboard
// ---------------------------------------------------------------------------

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

export interface InvestmentAnalystDashboardProps {
  data: InvestmentAnalystDashboardData
  /** Called when analyst clicks an assignment */
  onAssignmentClick?: (assignmentId: string) => void
  /** Called when analyst clicks "Start Analysis" */
  onStartAnalysis?: (assignmentId: string) => void
}

// ---------------------------------------------------------------------------
// Admin Dashboard
// ---------------------------------------------------------------------------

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

export interface AdminDashboardProps {
  data: AdminDashboardData
  /** Called when admin clicks a user/role in breakdown */
  onViewRole?: (role: string) => void
  /** Called when admin clicks a startup in activity feed */
  onStartupClick?: (startupId: string) => void
}
