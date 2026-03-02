/** Evaluation stage — the primary pipeline stage system */
export type EvaluationStage =
  | 'application-received'
  | 'initial-screening'
  | 'mentor-call'
  | 'due-diligence'
  | 'fund-deployment'
  | 'rejected'
  | 'on-hold'

/** Startup lifecycle status */
export type StartupStatus = 'Active' | 'Rejected' | 'On Hold' | 'Withdrawn'

/** Source channel for how the startup was sourced */
export type SourceType = 'eir' | 'website-inbound' | 'core-team' | 'scout' | 'ib-partnership' | 'program' | 'others'

/** Startup maturity stage */
export type StartupStage = 'idea' | 'mvp' | 'early-traction' | 'growth' | 'acceleration' | 'pre-revenue' | 'pre-product'

/** Pipeline view mode */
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

export interface PipelineStartupManagementProps {
  startups: PipelineStartup[]
  stages: StageColumn[]
  statuses: StartupStatus[]
  programs: string[]
  startupStages: string[]
  contacts: string[]
  theses: string[]

  /** Called when the user clicks a startup to open the detail drawer */
  onStartupClick?: (startupId: string) => void

  /** Called when the user clicks "View Full Page" in the drawer to navigate to the Startup View Page */
  onNavigateToStartup?: (startupId: string) => void

  /** Called when the user closes the detail drawer */
  onDrawerClose?: () => void

  /** Called when filters change */
  onFilterChange?: (filters: ActiveFilters) => void

  /** Called when the user advances a startup to the next stage via inline action */
  onAdvanceStage?: (startupId: string) => void

  /** Called when the user moves a startup to a specific stage via the stage picker */
  onMoveToStage?: (startupId: string, targetStage: EvaluationStage) => void

  /** Called when the user toggles between list and kanban view */
  onViewModeChange?: (mode: ViewMode) => void

  /** Called when the user changes the sort column or direction */
  onSortChange?: (column: string, direction: 'asc' | 'desc') => void

  /** Called when the user adds a new startup via the Add Startup modal */
  onAddStartup?: (startup: {
    name: string
    sector: string
    thesisName: string
    program: string
    startupStage: string
    source: string
    founderName: string
    founderContact: string
    notes: string
  }) => void
}
