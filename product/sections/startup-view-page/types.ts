/** Pipeline stage identifiers */
export type StageId =
  | 'sourced'
  | 'under-review'
  | 'due-diligence'
  | 'to-review'
  | 'mentor-alignment'
  | 'investor-coordination'
  | 'onboarded'

export type StartupStatus = 'Active' | 'Rejected' | 'On Hold' | 'Withdrawn'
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

export interface StartupViewPageProps {
  startup: StartupSummary
  founder: Founder
  aiThesis: AIThesis
  callNotes: CallNote[]
  evaluationMemos: EvaluationMemo[]
  researchFindings: ResearchFinding[]
  documents: Document[]
  stageHistory: StageTransition[]
  mentorAlignment: MentorAlignment | null
  investorCoordination: InvestorUpdate[]
  scoutAttribution: ScoutAttribution | null
  scheduledCalls: ScheduledCall[]
  structuredNotes: StructuredNote[]
  investmentFunding: InvestmentFunding

  /** Current user's role for role-based display */
  userRole?: UserRole

  /** Called when the user adds a new call note */
  onAddCallNote?: (note: { date: string; summary: string; followUpActions: string[] }) => void

  /** Called when the user submits an evaluation memo */
  onSubmitMemo?: (memo: { title: string; content: string }) => void

  /** Called when the user uploads a document */
  onUploadDocument?: (file: File, type: DocumentType) => void

  /** Called when the user downloads a document */
  onDownloadDocument?: (documentId: string) => void

  /** Called when an EIR annotates the AI thesis */
  onAnnotateThesis?: (text: string) => void

  /** Called when the user initiates a stage transition */
  onStageTransition?: (targetStage: StageId, reason: string) => void

  /** Called when a TO approves a stage transition */
  onApproveTransition?: (transitionId: string) => void

  /** Called when a TO rejects a stage transition with comments */
  onRejectTransition?: (transitionId: string, reason: string) => void

  /** Called when an EIR assigns an analyst for research */
  onAssignAnalyst?: (analystId: string, researchType: string) => void

  /** Called when the user schedules a call */
  onScheduleCall?: (call: { date: string; time: string; participants: string; agenda: string }) => void

  /** Called when the user rejects the startup */
  onRejectStartup?: () => void

  /** Called when the user puts the startup on hold */
  onPutOnHold?: () => void

  /** Called when the user adds a structured note */
  onAddStructuredNote?: (note: { type: StructuredNoteType; content: string }) => void

  /** Called when the user saves investment & funding details */
  onSaveInvestmentFunding?: (data: InvestmentFunding) => void

  /** Called when the user navigates back to the pipeline */
  onBack?: () => void

  /** Called when the user switches tabs */
  onTabChange?: (tab: TabId) => void
}
