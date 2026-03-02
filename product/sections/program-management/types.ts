/** Program intake status */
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

export interface ProgramManagementProps {
  programs: Program[]

  /** Called when the user clicks a program to view its detail */
  onProgramClick?: (programId: string) => void

  /** Called when the user clicks an application to navigate to the Startup View Page */
  onApplicationClick?: (applicationId: string) => void

  /** Called when PM/Admin creates a new program */
  onCreateProgram?: (data: CreateProgramFormData) => void

  /** Called when PM/Admin edits program details */
  onEditProgram?: (programId: string, updates: Partial<CreateProgramFormData>) => void

  /** Called when PM closes intake for a program */
  onCloseIntake?: (programId: string) => void

  /** Called when PM generates a program summary export */
  onExportSummary?: (programId: string) => void
}
