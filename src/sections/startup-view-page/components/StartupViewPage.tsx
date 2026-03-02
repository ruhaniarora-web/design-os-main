import { useState } from 'react'
import {
  ArrowLeft,
  ExternalLink,
  Globe,
  Mail,
  Phone,
  Linkedin,
  FileText,
  Upload,
  Download,
  Users,
  DollarSign,
  Award,
  ChevronDown,
  Plus,
  User,
  X,
  Calendar,
  PhoneCall,
  XCircle,
  ChevronRight,
  StickyNote,
  BookOpen,
  BarChart3,
  Sparkles,
  Pencil,
  TrendingUp,
  CircleDollarSign,
  LogOut,
  Trash2,
  Check,
  IndianRupee,
} from 'lucide-react'
import type {
  StartupViewPageProps,
  TabId,
  StageId,
  CallNote,
  EvaluationMemo,
  ResearchFinding,
  ScheduledCall,
  StructuredNote,
  StructuredNoteType,
  InvestmentFunding,
  InvestmentStage,
  FundingRound,
  RevenueStreamType,
  ExitStatusType,
  ExitType,
  RevenueStream,
  UserRole,
} from '@/../product/sections/startup-view-page/types'
import { AIThesisCard } from './AIThesisCard'

const STAGE_NAMES: Record<StageId, string> = {
  sourced: 'Sourced',
  'under-review': 'Under Review',
  'due-diligence': 'Due Diligence',
  'to-review': 'TO Review',
  'mentor-alignment': 'Mentor Alignment',
  'investor-coordination': 'Investor Coordination',
  onboarded: 'Onboarded',
}

const STAGE_CLASSES: Record<StageId, string> = {
  sourced: 'bg-[#F0F0F6] text-[#64648C]',
  'under-review': 'bg-[#2665F1]/[0.08] text-[#2665F1]',
  'due-diligence': 'bg-[#D97706]/[0.08] text-[#D97706]',
  'to-review': 'bg-[#7C3AED]/[0.08] text-[#7C3AED]',
  'mentor-alignment': 'bg-[#0D9488]/[0.08] text-[#0D9488]',
  'investor-coordination': 'bg-[#E11D48]/[0.08] text-[#E11D48]',
  onboarded: 'bg-[#059669]/[0.08] text-[#059669]',
}

const STATUS_DOT: Record<string, string> = {
  Active: 'bg-[#059669]',
  Rejected: 'bg-[#DC2626]',
  'On Hold': 'bg-[#D97706]',
  Withdrawn: 'bg-[#9494B0]',
}

const SOURCE_LABELS: Record<string, string> = {
  direct: 'Direct',
  scout: 'Scout',
  'ib-referral': 'IB Referral',
  program: 'Program',
  manual: 'Manual',
}

const DOC_TYPE_LABELS: Record<string, string> = {
  'pitch-deck': 'Pitch Deck',
  'financial-model': 'Financial Model',
  'research-report': 'Research',
  legal: 'Legal',
  'term-sheet': 'Term Sheet',
  other: 'Other',
}

const ALL_TABS: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'ai-thesis', label: 'AI Score' },
  { id: 'evaluation', label: 'Evaluation' },
  { id: 'documents', label: 'Documents' },
  { id: 'investment-funding', label: 'Investment & Funding' },
  { id: 'stage-history', label: 'Stage History' },
  { id: 'coordination', label: 'Coordination' },
]

const STAGE_ORDER: StageId[] = [
  'sourced',
  'under-review',
  'due-diligence',
  'to-review',
  'mentor-alignment',
  'investor-coordination',
  'onboarded',
]

const NOTE_TYPE_LABELS: Record<StructuredNoteType, string> = {
  'call-note': 'Call Note',
  'evaluation-note': 'Evaluation Note',
  'analyst-research': 'Analyst Research',
  'internal-comment': 'Internal Comment',
}

const NOTE_TYPE_BADGE: Record<StructuredNoteType, string> = {
  'call-note': 'bg-[#2665F1]/[0.08] text-[#2665F1] border-[#2665F1]/20',
  'evaluation-note': 'bg-[#7C3AED]/[0.08] text-[#7C3AED] border-[#7C3AED]/20',
  'analyst-research': 'bg-[#059669]/[0.08] text-[#059669] border-[#059669]/20',
  'internal-comment': 'bg-[#F0F0F6] text-[#64648C] border-[#E8E8F0]',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

function formatDateGroupKey(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

function relativeTime(iso: string) {
  const ms = Date.now() - new Date(iso).getTime()
  const hours = Math.floor(ms / 3600000)
  if (hours < 1) return 'Just now'
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days}d ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`
  return `${Math.floor(days / 30)}mo ago`
}

function formatSize(kb: number) {
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`
  return `${kb} KB`
}

function formatCredits(amount: number) {
  if (amount >= 100000) return `${(amount / 100000).toFixed(1)}L`
  if (amount >= 1000) return `${(amount / 1000).toFixed(0)}K`
  return amount.toString()
}

export function StartupViewPage({
  startup,
  founder,
  aiThesis,
  callNotes,
  evaluationMemos,
  researchFindings,
  documents,
  stageHistory,
  mentorAlignment,
  investorCoordination,
  scoutAttribution,
  scheduledCalls,
  structuredNotes,
  investmentFunding,
  userRole = 'Admin',
  onAddCallNote,
  onSubmitMemo,
  onUploadDocument,
  onDownloadDocument,
  onAnnotateThesis,
  onStageTransition,
  onApproveTransition,
  onRejectTransition,
  onAssignAnalyst,
  onScheduleCall,
  onRejectStartup,
  onAddStructuredNote,
  onSaveInvestmentFunding,
  onPutOnHold,
  onBack,
  onTabChange,
}: StartupViewPageProps) {
  const canEditInvestment = userRole === 'Admin' || userRole === 'Thesis Owner'
  const canViewInvestment = canEditInvestment || userRole === 'EIR'

  // Filter tabs based on role — hide Investment & Funding for Scout/Analyst
  const TABS = ALL_TABS.filter((tab) => {
    if (tab.id === 'investment-funding' && !canViewInvestment) return false
    return true
  })

  const [activeTab, setActiveTab] = useState<TabId>('overview')
  const [mobileTabOpen, setMobileTabOpen] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showThesisDoc, setShowThesisDoc] = useState(false)

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab)
    setMobileTabOpen(false)
    onTabChange?.(tab)
  }

  // Determine next stage
  const currentStageIdx = STAGE_ORDER.indexOf(startup.currentPipelineStage)
  const nextStage = currentStageIdx < STAGE_ORDER.length - 1 ? STAGE_ORDER[currentStageIdx + 1] : null

  return (
    <div className="h-full flex flex-col bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Header */}
      <div className="px-4 lg:px-6 pt-4 pb-0 border-b border-[#E8E8F0] bg-white/80 backdrop-blur-sm">
        {/* Back + Title */}
        <div className="flex items-start gap-3 mb-3">
          <button
            onClick={onBack}
            className="mt-0.5 p-1.5 rounded-lg text-[#9494B0] hover:text-[#1A1A2E] hover:bg-[#F7F8FB] transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h1 className="text-lg font-semibold text-[#1A1A2E] tracking-tight">
                {startup.name}
              </h1>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold ${STAGE_CLASSES[startup.currentPipelineStage]}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[startup.status]}`} />
                {STAGE_NAMES[startup.currentPipelineStage]}
              </span>
            </div>

            <div className="flex items-center gap-3 flex-wrap text-xs text-[#64648C]">
              <span className="font-medium text-[#4A4A68]">{startup.sector}</span>
              <span className="text-[#D0D0DE]">&middot;</span>
              <span>{startup.stage}</span>
              <span className="text-[#D0D0DE]">&middot;</span>
              <span className="text-[10px] uppercase tracking-wider font-medium">
                {SOURCE_LABELS[startup.source]}
              </span>
              <span className="text-[#D0D0DE]">&middot;</span>
              <span>EIR: {startup.assignedEirName}</span>
              <span className="text-[#D0D0DE]">&middot;</span>
              <span>{startup.thesisName}</span>
            </div>
          </div>

          {/* Quick access shortcuts — horizontal in the middle gap */}
          <div className="shrink-0 hidden md:flex items-center gap-2 mx-auto">
            {(() => {
              const pitchDeck = documents.find((d) => d.type === 'pitch-deck')
              const financialDoc = documents.find((d) => d.type === 'financial-model')

              const shortcuts = [
                {
                  label: 'Pitch Deck',
                  icon: <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />,
                  available: !!pitchDeck,
                  onClick: () => pitchDeck && onDownloadDocument?.(pitchDeck.id),
                },
                {
                  label: 'AI Investment Thesis',
                  icon: <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />,
                  available: !!aiThesis,
                  onClick: () => setShowThesisDoc(true),
                },
                {
                  label: 'Website',
                  icon: <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />,
                  available: !!startup.website,
                  onClick: () => startup.website && window.open(startup.website, '_blank'),
                },
                {
                  label: 'Financials',
                  icon: <BarChart3 className="w-3.5 h-3.5" strokeWidth={1.5} />,
                  available: !!financialDoc,
                  onClick: () => financialDoc && onDownloadDocument?.(financialDoc.id),
                },
              ]

              return shortcuts.map((s) => (
                <button
                  key={s.label}
                  title={s.label}
                  onClick={s.available ? s.onClick : undefined}
                  disabled={!s.available}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all ${
                    s.available
                      ? 'border-[#E8E8F0] bg-white text-[#4A4A68] hover:border-[#4726EA]/30 hover:text-[#4726EA] hover:bg-[#4726EA]/[0.04] cursor-pointer'
                      : 'border-[#F0F0F6] bg-[#FAFAFC] text-[#C8C8D8] cursor-default'
                  }`}
                >
                  {s.icon}
                  {s.label}
                </button>
              ))
            })()}
          </div>

          {/* AI Score */}
          <div className="shrink-0 text-right hidden sm:block">
            <p
              className="text-2xl font-bold tabular-nums text-[#1A1A2E] leading-none"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {aiThesis.founderSignalScore}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-medium mt-0.5">
              AI Score
            </p>
          </div>
        </div>

        {/* Tab bar — Desktop */}
        <div className="hidden sm:flex items-center gap-0 -mb-px">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`px-4 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[#4726EA] text-[#4726EA]'
                  : 'border-transparent text-[#9494B0] hover:text-[#64648C]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab bar — Mobile dropdown */}
        <div className="sm:hidden relative mb-2">
          <button
            onClick={() => setMobileTabOpen(!mobileTabOpen)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-[#E8E8F0] text-sm font-medium text-[#1A1A2E]"
          >
            {TABS.find((t) => t.id === activeTab)?.label}
            <ChevronDown className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
          </button>
          {mobileTabOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMobileTabOpen(false)} />
              <div className="absolute left-0 right-0 top-full mt-1 z-20 bg-white border border-[#E8E8F0] rounded-lg shadow-lg shadow-black/8 py-1">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#4726EA]/[0.06] text-[#4726EA] font-medium'
                        : 'text-[#64648C] hover:bg-[#F7F8FB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Two-Column Body */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-5 lg:py-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Column — Primary Content */}
            <div className="flex-1 min-w-0">
              {activeTab === 'overview' && (
                <OverviewContent
                  startup={startup}
                  founder={founder}
                  documents={documents}
                />
              )}

              {activeTab === 'ai-thesis' && (
                <AIThesisCard thesis={aiThesis} />
              )}

              {activeTab === 'evaluation' && (
                <EvaluationContent
                  callNotes={callNotes}
                  evaluationMemos={evaluationMemos}
                  researchFindings={researchFindings}
                  scheduledCalls={scheduledCalls}
                  structuredNotes={structuredNotes}
                  onAddCallNote={onAddCallNote}
                  onSubmitMemo={onSubmitMemo}
                  onAssignAnalyst={onAssignAnalyst}
                  onAddStructuredNote={onAddStructuredNote}
                />
              )}

              {activeTab === 'documents' && (
                <DocumentsContent
                  documents={documents}
                  onUploadDocument={onUploadDocument}
                  onDownloadDocument={onDownloadDocument}
                />
              )}

              {activeTab === 'investment-funding' && (
                <InvestmentFundingContent
                  investmentFunding={investmentFunding}
                  canEdit={canEditInvestment}
                  onSave={onSaveInvestmentFunding}
                />
              )}

              {activeTab === 'stage-history' && (
                <StageHistoryContent
                  stageHistory={stageHistory}
                  onStageTransition={onStageTransition}
                  onApproveTransition={onApproveTransition}
                  onRejectTransition={onRejectTransition}
                />
              )}

              {activeTab === 'coordination' && (
                <CoordinationContent
                  mentorAlignment={mentorAlignment}
                  investorCoordination={investorCoordination}
                  scoutAttribution={scoutAttribution}
                />
              )}
            </div>

            {/* Right Column — Action Panel */}
            <div className="w-full lg:w-80 shrink-0">
              <ActionPanel
                startup={startup}
                stageHistory={stageHistory}
                scheduledCalls={scheduledCalls}
                nextStage={nextStage}
                onStageTransition={onStageTransition}
                onAssignAnalyst={onAssignAnalyst}
                onRejectStartup={onRejectStartup}
                onPutOnHold={onPutOnHold}
                onScheduleCall={() => setShowScheduleModal(true)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Call Modal */}
      {showScheduleModal && (
        <ScheduleCallModal
          onClose={() => setShowScheduleModal(false)}
          onSubmit={(call) => {
            onScheduleCall?.(call)
            setShowScheduleModal(false)
          }}
        />
      )}

      {/* AI Investment Thesis Document Modal */}
      {showThesisDoc && (
        <AIInvestmentThesisDocModal
          startup={startup}
          aiThesis={aiThesis}
          onClose={() => setShowThesisDoc(false)}
        />
      )}
    </div>
  )
}

// ─── Action Panel (Right Column) ────────────────────────────────────────────────

function ActionPanel({
  startup,
  stageHistory,
  scheduledCalls,
  nextStage,
  onStageTransition,
  onAssignAnalyst,
  onRejectStartup,
  onPutOnHold,
  onScheduleCall,
}: {
  startup: StartupViewPageProps['startup']
  stageHistory: StartupViewPageProps['stageHistory']
  scheduledCalls: StartupViewPageProps['scheduledCalls']
  nextStage: StageId | null
  onStageTransition: StartupViewPageProps['onStageTransition']
  onAssignAnalyst: StartupViewPageProps['onAssignAnalyst']
  onRejectStartup: StartupViewPageProps['onRejectStartup']
  onPutOnHold: StartupViewPageProps['onPutOnHold']
  onScheduleCall: () => void
}) {
  const recentHistory = stageHistory.slice().reverse().slice(0, 3)
  const upcomingCalls = scheduledCalls.filter((c) => c.status === 'Scheduled')

  return (
    <div className="space-y-4">
      {/* Current Stage */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl px-5 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-2">
          Current Stage
        </p>
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold ${STAGE_CLASSES[startup.currentPipelineStage]}`}>
          <span className={`w-2 h-2 rounded-full ${STATUS_DOT[startup.status]}`} />
          {STAGE_NAMES[startup.currentPipelineStage]}
        </span>
        <p className="text-[11px] text-[#9494B0] mt-2">
          Entered {formatDate(startup.enteredAt)}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl px-5 py-4 space-y-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-1">
          Actions
        </p>

        {/* Stage Transition */}
        {nextStage && onStageTransition && (
          <button
            onClick={() => onStageTransition(nextStage, '')}
            className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
          >
            <span className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={2} />
              Move to {STAGE_NAMES[nextStage]}
            </span>
          </button>
        )}

        {/* Assign Analyst */}
        {onAssignAnalyst && (
          <button
            onClick={() => onAssignAnalyst('', '')}
            className="w-full flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border border-[#E8E8F0] text-[#4A4A68] hover:bg-[#F7F8FB] transition-colors"
          >
            <Users className="w-3.5 h-3.5" strokeWidth={1.5} />
            Assign Analyst
          </button>
        )}

        {/* Reject */}
        {onRejectStartup && (
          <button
            onClick={onRejectStartup}
            className="w-full flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border border-[#DC2626]/20 text-[#DC2626] hover:bg-[#DC2626]/[0.05] transition-colors"
          >
            <XCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
            Reject Startup
          </button>
        )}

        {/* Schedule Call */}
        <button
          onClick={onScheduleCall}
          className="w-full flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border border-[#E8E8F0] text-[#4A4A68] hover:bg-[#F7F8FB] transition-colors"
        >
          <PhoneCall className="w-3.5 h-3.5" strokeWidth={1.5} />
          Schedule Call
        </button>
      </div>

      {/* Upcoming Calls */}
      {upcomingCalls.length > 0 && (
        <div className="bg-white border border-[#E8E8F0] rounded-xl px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-2.5">
            Upcoming Calls
          </p>
          <div className="space-y-2">
            {upcomingCalls.map((call) => (
              <div key={call.id} className="bg-[#F7F8FB] rounded-lg px-3 py-2.5">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-3 h-3 text-[#9494B0]" strokeWidth={1.5} />
                  <span className="text-xs font-medium text-[#1A1A2E]">
                    {formatDate(call.date)} at {call.time}
                  </span>
                </div>
                <p className="text-[11px] text-[#64648C] truncate">
                  {call.participants}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stage History Summary */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl px-5 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-2.5">
          Stage History
        </p>
        {recentHistory.length > 0 ? (
          <div className="space-y-2.5">
            {recentHistory.map((transition) => (
              <div key={transition.id} className="flex items-start gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D0D0DE] mt-1.5 shrink-0" />
                <div className="min-w-0">
                  <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold ${STAGE_CLASSES[transition.toStage]}`}>
                    {STAGE_NAMES[transition.toStage]}
                  </span>
                  <p className="text-[11px] text-[#9494B0] mt-0.5">
                    {transition.triggeredBy} &middot; {relativeTime(transition.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#9494B0]">No transitions yet</p>
        )}
      </div>

      {/* Assigned EIR / TO */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl px-5 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-2.5">
          Assigned Team
        </p>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#2665F1]/[0.08] flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-[#2665F1]" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-xs font-medium text-[#1A1A2E]">{startup.assignedEirName}</p>
              <p className="text-[10px] text-[#9494B0]">EIR</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#7C3AED]/[0.08] flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-[#7C3AED]" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-xs font-medium text-[#1A1A2E]">{startup.thesisName}</p>
              <p className="text-[10px] text-[#9494B0]">Thesis</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Schedule Call Modal ─────────────────────────────────────────────────────────

function ScheduleCallModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void
  onSubmit: (call: { date: string; time: string; participants: string; agenda: string; callType: string }) => void
}) {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [participants, setParticipants] = useState('')
  const [agenda, setAgenda] = useState('')
  const [callType, setCallType] = useState('Initial Call')

  const isValid = date.trim() !== '' && time.trim() !== ''

  const handleSubmit = () => {
    if (isValid) {
      onSubmit({ date, time, participants, agenda, callType })
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white border border-[#E8E8F0] rounded-xl shadow-xl shadow-black/10">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0F0F6]">
          <div className="flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
            <h3 className="text-sm font-semibold text-[#1A1A2E]">Schedule Call</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#9494B0] hover:text-[#1A1A2E] hover:bg-[#F7F8FB] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Form */}
        <div className="px-5 py-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                Call Date <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                Call Time <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Call Type
            </label>
            <select
              value={callType}
              onChange={(e) => setCallType(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
            >
              <option value="Initial Call">Initial Call</option>
              <option value="Mentor Call">Mentor Call</option>
              <option value="Investor Call">Investor Call</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Participants
            </label>
            <input
              type="text"
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
              placeholder="e.g. Sneha Iyer, Kavitha Sundaram"
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Agenda
            </label>
            <textarea
              value={agenda}
              onChange={(e) => setAgenda(e.target.value)}
              placeholder="Topics to cover during the call..."
              rows={3}
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-[#F0F0F6]">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[#9494B0] hover:text-[#64648C] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className="px-4 py-2 text-xs font-medium rounded-lg bg-[#4726EA] text-white hover:bg-[#3B1ED4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Schedule Call
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── AI Investment Thesis Document Modal ─────────────────────────────────────────

function AIInvestmentThesisDocModal({
  startup,
  aiThesis,
  onClose,
}: {
  startup: StartupViewPageProps['startup']
  aiThesis: StartupViewPageProps['aiThesis']
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      {/* Document viewer */}
      <div className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-white border border-[#E8E8F0] rounded-xl shadow-xl shadow-black/10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F0F0F6] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#4726EA]/[0.08] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#4726EA]" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#1A1A2E]">AI Investment Thesis</h3>
              <p className="text-[11px] text-[#9494B0]">
                Generated {formatDate(aiThesis.generatedAt)} &middot; {startup.name}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9494B0] hover:text-[#1A1A2E] hover:bg-[#F7F8FB] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Document body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Document title block */}
          <div className="border-b border-[#F0F0F6] pb-4">
            <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-semibold mb-1">
              Confidential — For Internal Use Only
            </p>
            <h2 className="text-base font-semibold text-[#1A1A2E] mb-1">
              Investment Thesis: {startup.name}
            </h2>
            <p className="text-xs text-[#64648C]">
              {startup.sector} &middot; {startup.stage} &middot; AI Score: {aiThesis.founderSignalScore}
            </p>
          </div>

          {/* Opportunity Narrative */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-2">
              Opportunity Narrative
            </h4>
            <p className="text-sm text-[#4A4A68] leading-relaxed">
              {aiThesis.opportunityNarrative}
            </p>
          </div>

          {/* Market Sizing */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-2">
              Market Sizing
            </h4>
            <div className="grid grid-cols-3 gap-3">
              {(['tam', 'sam', 'som'] as const).map((key) => (
                <div key={key} className="bg-[#F7F8FB] rounded-lg px-3 py-2.5">
                  <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-medium mb-0.5">
                    {key.toUpperCase()}
                  </p>
                  <p className="text-xs font-medium text-[#1A1A2E]">{aiThesis.marketSizing[key]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Founder Signal */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-2">
              Founder Signal Breakdown
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {([
                { key: 'domainExpertise', label: 'Domain Expertise' },
                { key: 'executionTrackRecord', label: 'Execution Track Record' },
                { key: 'teamCompleteness', label: 'Team Completeness' },
                { key: 'networkStrength', label: 'Network Strength' },
              ] as const).map(({ key, label }) => (
                <div key={key} className="bg-[#F7F8FB] rounded-lg px-3 py-2.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-[11px] text-[#64648C]">{label}</p>
                    <p className="text-[11px] font-semibold text-[#1A1A2E]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {aiThesis.founderSignalBreakdown[key]}
                    </p>
                  </div>
                  <div className="h-1.5 bg-[#E8E8F0] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#4726EA] rounded-full"
                      style={{ width: `${aiThesis.founderSignalBreakdown[key]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Competitive Landscape */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-2">
              Competitive Landscape
            </h4>
            <div className="space-y-2">
              {aiThesis.competitors.map((c) => (
                <div key={c.name} className="flex items-start gap-3 bg-[#F7F8FB] rounded-lg px-3 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#1A1A2E]">{c.name}</p>
                    <p className="text-[11px] text-[#64648C]">{c.positioning}</p>
                  </div>
                  <span className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-semibold ${
                    c.threat === 'High' ? 'bg-[#DC2626]/[0.08] text-[#DC2626]'
                      : c.threat === 'Medium' ? 'bg-[#D97706]/[0.08] text-[#D97706]'
                      : 'bg-[#059669]/[0.08] text-[#059669]'
                  }`}>
                    {c.threat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Red Flags */}
          {aiThesis.redFlags.length > 0 && (
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-2">
                Red Flags
              </h4>
              <ul className="space-y-1.5">
                {aiThesis.redFlags.map((flag, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#4A4A68]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0 mt-1.5" />
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Suggested Thesis */}
          <div className="border-t border-[#F0F0F6] pt-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-2">
              Suggested Thesis Alignment
            </h4>
            <p className="text-sm text-[#4A4A68]">{aiThesis.suggestedThesis}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3.5 border-t border-[#F0F0F6] shrink-0">
          <p className="text-[10px] text-[#9494B0]">
            Auto-generated document &middot; Not yet available for export
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium rounded-lg border border-[#E8E8F0] text-[#4A4A68] hover:bg-[#F7F8FB] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Overview Tab ───────────────────────────────────────────────────────────────

function OverviewContent({
  startup,
  founder,
  documents,
}: Pick<StartupViewPageProps, 'startup' | 'founder' | 'documents'>) {
  const pitchDeck = documents.find((d) => d.type === 'pitch-deck')

  return (
    <div className="space-y-5">
      {/* Company Overview */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F0F0F6] flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Company Overview</h3>
        </div>

        <div className="px-5 py-4">
          <p className="text-sm text-[#4A4A68] leading-relaxed mb-3">
            {startup.description}
          </p>

          <div className="flex items-center gap-4 flex-wrap text-xs text-[#64648C]">
            <span>Founded: {startup.founded}</span>
            <span className="text-[#D0D0DE]">&middot;</span>
            <span>Stage: {startup.stage}</span>
            {startup.website && (
              <>
                <span className="text-[#D0D0DE]">&middot;</span>
                <span className="flex items-center gap-1 text-[#4A4A68]">
                  <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                  {startup.website}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Founder Profile */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F0F0F6] flex items-center gap-2">
          <User className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Founder Profile</h3>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* Primary founder */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#F0F0F6] flex items-center justify-center">
                <span className="text-sm font-bold text-[#64648C]">
                  {founder.name.split(' ').map((w) => w[0]).join('')}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-[#1A1A2E]">{founder.name}</p>
                <p className="text-xs text-[#64648C]">{founder.title}</p>
              </div>
            </div>

            <p className="text-sm text-[#4A4A68] leading-relaxed mb-3">
              {founder.background}
            </p>

            <div className="flex items-center gap-4 flex-wrap text-xs text-[#64648C]">
              {founder.email && (
                <span className="flex items-center gap-1">
                  <Mail className="w-3 h-3" strokeWidth={1.5} />
                  {founder.email}
                </span>
              )}
              {founder.phone && (
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3" strokeWidth={1.5} />
                  {founder.phone}
                </span>
              )}
              {founder.linkedin && (
                <span className="flex items-center gap-1">
                  <Linkedin className="w-3 h-3" strokeWidth={1.5} />
                  LinkedIn
                </span>
              )}
            </div>

            <p className="text-xs text-[#9494B0] mt-2">
              Previous exits: {founder.previousExits}
            </p>
          </div>

          {/* Co-Founder */}
          {founder.coFounder && (
            <div className="pt-4 border-t border-[#F0F0F6]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-[#F0F0F6] flex items-center justify-center">
                  <span className="text-sm font-bold text-[#64648C]">
                    {founder.coFounder.name.split(' ').map((w) => w[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1A1A2E]">
                    {founder.coFounder.name}
                  </p>
                  <p className="text-xs text-[#64648C]">{founder.coFounder.title}</p>
                </div>
              </div>
              <p className="text-sm text-[#4A4A68] leading-relaxed">
                {founder.coFounder.background}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Pitch Deck */}
      {pitchDeck && (
        <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#F0F0F6] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
            <h3 className="text-sm font-semibold text-[#1A1A2E]">Pitch Deck</h3>
          </div>
          <div className="px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#F0F0F6] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#1A1A2E] truncate">{pitchDeck.name}</p>
                <div className="flex items-center gap-2 text-[11px] text-[#9494B0]">
                  <span>{pitchDeck.uploadedBy}</span>
                  <span>&middot;</span>
                  <span>{formatDate(pitchDeck.uploadedAt)}</span>
                  <span>&middot;</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{formatSize(pitchDeck.sizeKb)}</span>
                </div>
              </div>
              <button className="shrink-0 p-2 rounded-lg text-[#9494B0] hover:text-[#1A1A2E] hover:bg-[#F7F8FB] transition-colors">
                <Download className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Evaluation Tab ─────────────────────────────────────────────────────────────

type EvalEntry =
  | { kind: 'call'; item: CallNote; date: string }
  | { kind: 'memo'; item: EvaluationMemo; date: string }
  | { kind: 'research'; item: ResearchFinding; date: string }
  | { kind: 'scheduled-call'; item: ScheduledCall; date: string }
  | { kind: 'structured-note'; item: StructuredNote; date: string }

function EvaluationContent({
  callNotes,
  evaluationMemos,
  researchFindings,
  scheduledCalls,
  structuredNotes,
  onAddCallNote,
  onSubmitMemo,
  onAssignAnalyst,
  onAddStructuredNote,
}: Pick<
  StartupViewPageProps,
  'callNotes' | 'evaluationMemos' | 'researchFindings' | 'scheduledCalls' | 'structuredNotes' | 'onAddCallNote' | 'onSubmitMemo' | 'onAssignAnalyst' | 'onAddStructuredNote'
>) {
  const [showAddNote, setShowAddNote] = useState(false)
  const [newNoteType, setNewNoteType] = useState<StructuredNoteType>('call-note')
  const [newNoteContent, setNewNoteContent] = useState('')

  // Merge into chronological feed
  const feed: EvalEntry[] = [
    ...callNotes.map((n) => ({ kind: 'call' as const, item: n, date: n.date })),
    ...evaluationMemos.map((m) => ({ kind: 'memo' as const, item: m, date: m.createdAt })),
    ...researchFindings.map((r) => ({ kind: 'research' as const, item: r, date: r.createdAt })),
    ...scheduledCalls.map((c) => ({ kind: 'scheduled-call' as const, item: c, date: c.createdAt })),
    ...structuredNotes.map((n) => ({ kind: 'structured-note' as const, item: n, date: n.timestamp })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  // Group by date
  const groupedFeed: Record<string, EvalEntry[]> = {}
  for (const entry of feed) {
    const key = formatDateGroupKey(entry.date)
    if (!groupedFeed[key]) groupedFeed[key] = []
    groupedFeed[key].push(entry)
  }

  const TYPE_BADGE: Record<string, string> = {
    call: 'bg-[#2665F1]/[0.08] text-[#2665F1] border-[#2665F1]/20',
    memo: 'bg-[#7C3AED]/[0.08] text-[#7C3AED] border-[#7C3AED]/20',
    research: 'bg-[#059669]/[0.08] text-[#059669] border-[#059669]/20',
    'scheduled-call': 'bg-[#D97706]/[0.08] text-[#D97706] border-[#D97706]/20',
  }

  const TYPE_LABELS: Record<string, string> = {
    call: 'Call Note',
    memo: 'Evaluation Memo',
    research: 'Research',
    'scheduled-call': 'Scheduled Call',
  }

  const CALL_STATUS_CLASSES: Record<string, string> = {
    Scheduled: 'bg-[#D97706]/[0.08] text-[#D97706]',
    Completed: 'bg-[#059669]/[0.08] text-[#059669]',
    Cancelled: 'bg-[#F0F0F6] text-[#9494B0]',
  }

  const handleSubmitNote = () => {
    if (newNoteContent.trim()) {
      onAddStructuredNote?.({ type: newNoteType, content: newNoteContent.trim() })
      setNewNoteContent('')
      setShowAddNote(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Action buttons */}
      <div className="flex items-center gap-2 flex-wrap">
        {onAddCallNote && (
          <button
            onClick={() => onAddCallNote({ date: new Date().toISOString(), summary: '', followUpActions: [] })}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
            Add Note
          </button>
        )}
        {onSubmitMemo && (
          <button
            onClick={() => onSubmitMemo({ title: '', content: '' })}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E8E8F0] text-[#4A4A68] hover:bg-[#F7F8FB] transition-colors"
          >
            <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />
            Write Memo
          </button>
        )}
        {onAddStructuredNote && (
          <button
            onClick={() => setShowAddNote(!showAddNote)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E8E8F0] text-[#4A4A68] hover:bg-[#F7F8FB] transition-colors"
          >
            <StickyNote className="w-3.5 h-3.5" strokeWidth={1.5} />
            Structured Note
          </button>
        )}
      </div>

      {/* Add Structured Note Form */}
      {showAddNote && (
        <div className="bg-white border border-[#E8E8F0] rounded-xl px-5 py-4 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <StickyNote className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
            <h4 className="text-sm font-semibold text-[#1A1A2E]">Add Structured Note</h4>
          </div>

          {/* Note type selector */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Note Type
            </label>
            <div className="flex items-center gap-2 flex-wrap">
              {(Object.keys(NOTE_TYPE_LABELS) as StructuredNoteType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setNewNoteType(type)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    newNoteType === type
                      ? 'bg-[#4726EA] text-white border-[#4726EA]'
                      : 'border-[#E8E8F0] text-[#64648C] hover:bg-[#F7F8FB]'
                  }`}
                >
                  {NOTE_TYPE_LABELS[type]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Content
            </label>
            <textarea
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              placeholder="Write your note..."
              rows={3}
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20 resize-none"
              autoFocus
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => { setShowAddNote(false); setNewNoteContent('') }}
              className="px-3 py-1.5 text-xs font-medium text-[#9494B0] hover:text-[#64648C] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmitNote}
              disabled={!newNoteContent.trim()}
              className="px-3 py-1.5 text-xs font-medium rounded-md bg-[#4726EA] text-white hover:bg-[#3B1ED4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Add Note
            </button>
          </div>
        </div>
      )}

      {/* Chronological timeline grouped by date */}
      <div className="space-y-5">
        {Object.entries(groupedFeed).map(([dateKey, entries]) => (
          <div key={dateKey}>
            {/* Date header */}
            <div className="flex items-center gap-3 mb-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] shrink-0">
                {dateKey}
              </p>
              <div className="flex-1 h-px bg-[#F0F0F6]" />
            </div>

            {/* Entries for this date */}
            <div className="space-y-3">
              {entries.map((entry) => {
                const entryId = entry.kind === 'structured-note'
                  ? (entry.item as StructuredNote).id
                  : entry.kind === 'scheduled-call'
                    ? (entry.item as ScheduledCall).id
                    : entry.kind === 'call'
                      ? (entry.item as CallNote).id
                      : entry.kind === 'memo'
                        ? (entry.item as EvaluationMemo).id
                        : (entry.item as ResearchFinding).id

                // Structured note rendering
                if (entry.kind === 'structured-note') {
                  const note = entry.item as StructuredNote
                  return (
                    <div
                      key={entryId}
                      className="bg-white border border-[#E8E8F0] rounded-xl px-5 py-4"
                    >
                      <div className="flex items-center gap-2 flex-wrap mb-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${NOTE_TYPE_BADGE[note.type]}`}>
                          {NOTE_TYPE_LABELS[note.type]}
                        </span>
                        <span className="text-xs font-medium text-[#4A4A68]">{note.author}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F0F0F6] text-[#64648C] font-medium">
                          {note.authorRole}
                        </span>
                        <span className="text-[10px] text-[#9494B0] ml-auto" title={formatDate(note.timestamp)}>
                          {relativeTime(note.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-[#4A4A68] leading-relaxed whitespace-pre-line">
                        {note.content}
                      </p>
                    </div>
                  )
                }

                // Scheduled call rendering
                if (entry.kind === 'scheduled-call') {
                  const call = entry.item as ScheduledCall
                  return (
                    <div
                      key={entryId}
                      className="bg-white border border-[#E8E8F0] rounded-xl px-5 py-4"
                    >
                      <div className="flex items-center gap-2 flex-wrap mb-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${TYPE_BADGE['scheduled-call']}`}>
                          Scheduled Call
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${CALL_STATUS_CLASSES[call.status]}`}>
                          {call.status}
                        </span>
                        <span className="text-xs font-medium text-[#4A4A68]">{call.createdBy}</span>
                        <span className="text-[10px] text-[#9494B0] ml-auto" title={formatDate(call.createdAt)}>
                          {relativeTime(call.createdAt)}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs text-[#4A4A68]">
                          <Calendar className="w-3 h-3 text-[#9494B0]" strokeWidth={1.5} />
                          {formatDate(call.date)} at {call.time}
                        </div>
                        {call.participants && (
                          <div className="flex items-center gap-2 text-xs text-[#4A4A68]">
                            <Users className="w-3 h-3 text-[#9494B0]" strokeWidth={1.5} />
                            {call.participants}
                          </div>
                        )}
                        {call.agenda && (
                          <p className="text-sm text-[#4A4A68] leading-relaxed mt-2 pt-2 border-t border-[#F0F0F6]">
                            {call.agenda}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                }

                // Original entry types
                return (
                  <div
                    key={entryId}
                    className="bg-white border border-[#E8E8F0] rounded-xl px-5 py-4"
                  >
                    {/* Header */}
                    <div className="flex items-center gap-2 flex-wrap mb-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${TYPE_BADGE[entry.kind]}`}>
                        {TYPE_LABELS[entry.kind]}
                      </span>
                      <span className="text-xs font-medium text-[#4A4A68]">
                        {entry.kind === 'call'
                          ? (entry.item as CallNote).authorName
                          : entry.kind === 'memo'
                            ? (entry.item as EvaluationMemo).authorName
                            : (entry.item as ResearchFinding).authorName}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F0F0F6] text-[#64648C] font-medium">
                        {entry.kind === 'call'
                          ? (entry.item as CallNote).authorRole
                          : entry.kind === 'memo'
                            ? (entry.item as EvaluationMemo).authorRole
                            : (entry.item as ResearchFinding).authorRole}
                      </span>
                      <span className="text-[10px] text-[#9494B0] ml-auto" title={formatDate(entry.date)}>
                        {relativeTime(entry.date)}
                      </span>
                    </div>

                    {/* Title (for memos and research) */}
                    {entry.kind === 'memo' && (
                      <h4 className="text-sm font-medium text-[#1A1A2E] mb-2">
                        {(entry.item as EvaluationMemo).title}
                      </h4>
                    )}
                    {entry.kind === 'research' && (
                      <h4 className="text-sm font-medium text-[#1A1A2E] mb-2">
                        {(entry.item as ResearchFinding).title}
                      </h4>
                    )}

                    {/* Body */}
                    <p className="text-sm text-[#4A4A68] leading-relaxed whitespace-pre-line">
                      {entry.kind === 'call'
                        ? (entry.item as CallNote).summary
                        : entry.kind === 'memo'
                          ? (entry.item as EvaluationMemo).content
                          : (entry.item as ResearchFinding).summary}
                    </p>

                    {/* Follow-up actions (call notes) */}
                    {entry.kind === 'call' && (entry.item as CallNote).followUpActions.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-[#F0F0F6]">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-1.5">
                          Follow-ups
                        </p>
                        <ul className="space-y-1">
                          {(entry.item as CallNote).followUpActions.map((action, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-xs text-[#64648C]"
                            >
                              <span className="w-1 h-1 rounded-full bg-[#9494B0] shrink-0 mt-1.5" />
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {feed.length === 0 && (
          <div className="text-center py-12 text-sm text-[#9494B0]">
            No evaluation entries yet
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Documents Tab ──────────────────────────────────────────────────────────────

function DocumentsContent({
  documents,
  onUploadDocument,
  onDownloadDocument,
}: Pick<StartupViewPageProps, 'documents' | 'onUploadDocument' | 'onDownloadDocument'>) {
  return (
    <div className="space-y-4">
      {/* Upload button */}
      {onUploadDocument && (
        <button
          onClick={() => onUploadDocument(new File([], ''), 'other')}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
        >
          <Upload className="w-3.5 h-3.5" strokeWidth={2} />
          Upload Document
        </button>
      )}

      {/* Document list */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden divide-y divide-[#F0F0F6]">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="flex items-center gap-3 px-5 py-3.5 hover:bg-[#FAFAFC] transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-[#F0F0F6] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[#1A1A2E] truncate">{doc.name}</p>
              <div className="flex items-center gap-2 text-[11px] text-[#9494B0]">
                <span className="font-medium uppercase tracking-wider">{DOC_TYPE_LABELS[doc.type]}</span>
                <span>&middot;</span>
                <span>{doc.uploadedBy}</span>
                <span>&middot;</span>
                <span title={formatDate(doc.uploadedAt)}>{relativeTime(doc.uploadedAt)}</span>
                <span>&middot;</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{formatSize(doc.sizeKb)}</span>
              </div>
            </div>

            <button
              onClick={() => onDownloadDocument?.(doc.id)}
              className="shrink-0 p-2 rounded-lg text-[#9494B0] hover:text-[#1A1A2E] hover:bg-[#F7F8FB] transition-colors"
            >
              <Download className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        ))}

        {documents.length === 0 && (
          <div className="text-center py-12 text-sm text-[#9494B0]">
            No documents uploaded yet
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Stage History Tab ──────────────────────────────────────────────────────────

function StageHistoryContent({
  stageHistory,
  onStageTransition,
  onApproveTransition,
  onRejectTransition,
}: Pick<
  StartupViewPageProps,
  'stageHistory' | 'onStageTransition' | 'onApproveTransition' | 'onRejectTransition'
>) {
  const ROLE_COLORS: Record<string, string> = {
    EIR: 'bg-[#2665F1]/[0.08] text-[#2665F1]',
    'Thesis Owner': 'bg-[#7C3AED]/[0.08] text-[#7C3AED]',
    System: 'bg-[#F0F0F6] text-[#9494B0]',
    Admin: 'bg-[#F0F0F6] text-[#64648C]',
  }

  return (
    <div className="space-y-4">
      {/* Move stage button */}
      {onStageTransition && (
        <button
          onClick={() => onStageTransition('under-review', '')}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2} />
          Move Stage
        </button>
      )}

      {/* Timeline */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl px-5 py-5">
        <div className="space-y-0">
          {stageHistory
            .slice()
            .reverse()
            .map((transition, i, arr) => {
              const isLast = i === arr.length - 1
              return (
                <div key={transition.id} className="flex gap-4">
                  {/* Timeline line */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-3 h-3 rounded-full mt-1 shrink-0 ${
                        i === 0
                          ? 'bg-[#4726EA] ring-4 ring-[#4726EA]/10'
                          : 'bg-[#D0D0DE]'
                      }`}
                    />
                    {!isLast && <div className="w-px flex-1 bg-[#E8E8F0] my-1.5" />}
                  </div>

                  {/* Content */}
                  <div className={`pb-5 ${isLast ? 'pb-0' : ''}`}>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${STAGE_CLASSES[transition.toStage]}`}>
                        {STAGE_NAMES[transition.toStage]}
                      </span>
                      {transition.fromStage && (
                        <span className="text-[10px] text-[#9494B0]">
                          from {STAGE_NAMES[transition.fromStage]}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-[#4A4A68] leading-relaxed mb-1.5">
                      {transition.reason}
                    </p>

                    <div className="flex items-center gap-2 text-[11px] text-[#9494B0]">
                      <span className="font-medium">{transition.triggeredBy}</span>
                      <span className={`px-1.5 py-0.5 rounded font-medium text-[10px] ${ROLE_COLORS[transition.triggeredByRole] || ROLE_COLORS.System}`}>
                        {transition.triggeredByRole}
                      </span>
                      <span title={formatDate(transition.timestamp)}>{relativeTime(transition.timestamp)}</span>
                    </div>
                  </div>
                </div>
              )
            })}
        </div>

        {stageHistory.length === 0 && (
          <div className="text-center py-8 text-sm text-[#9494B0]">
            No stage transitions recorded
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Investment & Funding Tab ────────────────────────────────────────────────────

const INVESTMENT_STAGE_LABELS: Record<InvestmentStage, string> = {
  'not-invested': 'Not Invested',
  'pre-seed': 'Pre-Seed',
  seed: 'Seed',
  accelerated: 'Accelerated',
  'series-a': 'Series A',
  'series-b-plus': 'Series B+',
}

const FUNDING_ROUND_LABELS: Record<FundingRound, string> = {
  seed: 'Seed',
  'series-a': 'Series A',
  'series-b': 'Series B',
  'series-c-plus': 'Series C+',
}

const REVENUE_STREAM_LABELS: Record<RevenueStreamType, string> = {
  'operator-vc-revenue': 'Operator VC Revenue',
  'value-add-services': 'Value Add Services',
  'mentor-equity': 'Mentor Equity',
  'invoice-equity': 'Invoice Equity',
}

const EXIT_STATUS_LABELS: Record<ExitStatusType, string> = {
  active: 'Active',
  exited: 'Exited',
  acquired: 'Acquired',
  failed: 'Failed',
}

const EXIT_STATUS_CLASSES: Record<ExitStatusType, string> = {
  active: 'bg-[#2665F1]/[0.08] text-[#2665F1] border-[#2665F1]/20',
  exited: 'bg-[#059669]/[0.08] text-[#059669] border-[#059669]/20',
  acquired: 'bg-[#7C3AED]/[0.08] text-[#7C3AED] border-[#7C3AED]/20',
  failed: 'bg-[#DC2626]/[0.08] text-[#DC2626] border-[#DC2626]/20',
}

const EXIT_TYPE_LABELS: Record<ExitType, string> = {
  ipo: 'IPO',
  acquisition: 'Acquisition',
  'secondary-sale': 'Secondary Sale',
  merger: 'Merger',
}

function formatINR(amount: number | null): string {
  if (amount === null || amount === undefined) return '—'
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1).replace(/\.0$/, '')} Cr`
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1).replace(/\.0$/, '')}L`
  return `₹${amount.toLocaleString('en-IN')}`
}

interface InvestmentErrors {
  investmentAmount?: string
  investmentDate?: string
  followOnDate?: string
  exitDate?: string
}

function InvestmentFundingContent({
  investmentFunding,
  canEdit,
  onSave,
}: {
  investmentFunding: InvestmentFunding
  canEdit: boolean
  onSave?: (data: InvestmentFunding) => void
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState<InvestmentFunding>(investmentFunding)
  const [errors, setErrors] = useState<InvestmentErrors>({})
  const [showSuccess, setShowSuccess] = useState(false)
  const [showRevenueModal, setShowRevenueModal] = useState(false)
  const [editingStream, setEditingStream] = useState<RevenueStream | null>(null)

  const data = isEditing ? editData : investmentFunding

  const investmentStatus = data.investmentAmount && data.investmentDate
    ? { label: 'Invested', classes: 'bg-[#059669]/[0.08] text-[#059669] border-[#059669]/20' }
    : { label: 'Not Invested', classes: 'bg-[#F0F0F6] text-[#64648C] border-[#E8E8F0]' }

  const today = new Date().toISOString().split('T')[0]

  function validate(d: InvestmentFunding): InvestmentErrors {
    const errs: InvestmentErrors = {}
    if (d.investmentAmount !== null && d.investmentAmount < 0) {
      errs.investmentAmount = 'Investment amount cannot be negative'
    }
    if (d.investmentDate && d.investmentDate > today) {
      errs.investmentDate = 'Investment date cannot be in the future'
    }
    if (d.followOnDate && d.investmentDate && d.followOnDate < d.investmentDate) {
      errs.followOnDate = 'Follow-on date must be after investment date'
    }
    if (d.exitDate && d.investmentDate && d.exitDate < d.investmentDate) {
      errs.exitDate = 'Exit date must be after investment date'
    }
    return errs
  }

  function handleStartEdit() {
    setEditData({ ...investmentFunding, revenueStreams: [...investmentFunding.revenueStreams] })
    setErrors({})
    setIsEditing(true)
  }

  function handleCancel() {
    setIsEditing(false)
    setErrors({})
  }

  function handleSave() {
    const validationErrors = validate(editData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSave?.(editData)
    setIsEditing(false)
    setErrors({})
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  function handleDeleteStream(id: string) {
    setEditData((prev) => ({
      ...prev,
      revenueStreams: prev.revenueStreams.filter((s) => s.id !== id),
    }))
  }

  function handleSaveStream(stream: RevenueStream) {
    if (editingStream) {
      // Editing existing
      const updated = (isEditing ? editData : investmentFunding).revenueStreams.map((s) =>
        s.id === stream.id ? stream : s
      )
      if (isEditing) {
        setEditData((prev) => ({ ...prev, revenueStreams: updated }))
      }
    } else {
      // Adding new
      if (isEditing) {
        setEditData((prev) => ({ ...prev, revenueStreams: [...prev.revenueStreams, stream] }))
      }
    }
    setShowRevenueModal(false)
    setEditingStream(null)
  }

  function updateField<K extends keyof InvestmentFunding>(field: K, value: InvestmentFunding[K]) {
    setEditData((prev) => {
      const next = { ...prev, [field]: value }
      // Clear errors on field change
      const errs = { ...errors }
      if (field === 'investmentAmount') delete errs.investmentAmount
      if (field === 'investmentDate') delete errs.investmentDate
      if (field === 'followOnDate') delete errs.followOnDate
      if (field === 'exitDate') delete errs.exitDate
      setErrors(errs)
      return next
    })
  }

  return (
    <div className="space-y-6">
      {/* Success message */}
      {showSuccess && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-[#059669]/[0.08] border border-[#059669]/20">
          <Check className="w-4 h-4 text-[#059669]" strokeWidth={2} />
          <span className="text-sm font-medium text-[#059669]">Investment details saved successfully</span>
        </div>
      )}

      {/* Header with Edit button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <IndianRupee className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
          <h2 className="text-sm font-semibold text-[#1A1A2E]">Investment & Funding</h2>
        </div>
        {canEdit && !isEditing && (
          <button
            onClick={handleStartEdit}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E8E8F0] text-[#4A4A68] hover:bg-[#F7F8FB] transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
            Edit Investment Details
          </button>
        )}
      </div>

      {/* ── 1. Investment Details ── */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F0F0F6] flex items-center gap-2">
          <CircleDollarSign className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Investment Details</h3>
        </div>
        <div className="px-5 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Investment Stage */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                Investment Stage
              </label>
              {isEditing ? (
                <select
                  value={data.investmentStage}
                  onChange={(e) => updateField('investmentStage', e.target.value as InvestmentStage)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                >
                  {(Object.keys(INVESTMENT_STAGE_LABELS) as InvestmentStage[]).map((stage) => (
                    <option key={stage} value={stage}>{INVESTMENT_STAGE_LABELS[stage]}</option>
                  ))}
                </select>
              ) : (
                <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${
                  data.investmentStage === 'not-invested'
                    ? 'bg-[#F0F0F6] text-[#64648C]'
                    : 'bg-[#4726EA]/[0.08] text-[#4726EA]'
                }`}>
                  {INVESTMENT_STAGE_LABELS[data.investmentStage]}
                </span>
              )}
            </div>

            {/* Investment Amount */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                Investment Amount (₹)
              </label>
              {isEditing ? (
                <div>
                  <input
                    type="number"
                    value={data.investmentAmount ?? ''}
                    onChange={(e) => updateField('investmentAmount', e.target.value ? Number(e.target.value) : null)}
                    placeholder="Enter amount"
                    className={`w-full px-3 py-2 text-sm rounded-lg border bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20 ${
                      errors.investmentAmount ? 'border-[#DC2626]' : 'border-[#E8E8F0]'
                    }`}
                  />
                  {errors.investmentAmount && (
                    <p className="text-[11px] text-[#DC2626] mt-1">{errors.investmentAmount}</p>
                  )}
                </div>
              ) : (
                <p className="text-sm font-medium text-[#1A1A2E]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {formatINR(data.investmentAmount)}
                </p>
              )}
            </div>

            {/* Investment Date */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                Investment Date
              </label>
              {isEditing ? (
                <div>
                  <input
                    type="date"
                    value={data.investmentDate ?? ''}
                    max={today}
                    onChange={(e) => updateField('investmentDate', e.target.value || null)}
                    className={`w-full px-3 py-2 text-sm rounded-lg border bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20 ${
                      errors.investmentDate ? 'border-[#DC2626]' : 'border-[#E8E8F0]'
                    }`}
                  />
                  {errors.investmentDate && (
                    <p className="text-[11px] text-[#DC2626] mt-1">{errors.investmentDate}</p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-[#4A4A68]">
                  {data.investmentDate ? formatDate(data.investmentDate) : '—'}
                </p>
              )}
            </div>

            {/* Investment Status (auto-calculated) */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                Investment Status
              </label>
              <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${investmentStatus.classes}`}>
                {investmentStatus.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Follow-on Funding ── */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F0F0F6] flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Follow-on Funding</h3>
        </div>
        <div className="px-5 py-4 space-y-4">
          {/* Toggle */}
          <div className="flex items-center gap-3">
            <label className="text-sm text-[#4A4A68]">Received Follow-on Funding?</label>
            {isEditing ? (
              <button
                onClick={() => updateField('hasFollowOn', !data.hasFollowOn)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors ${
                  data.hasFollowOn ? 'bg-[#4726EA]' : 'bg-[#D0D0DE]'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform mt-0.5 ${
                  data.hasFollowOn ? 'translate-x-4 ml-0.5' : 'translate-x-0.5'
                }`} />
              </button>
            ) : (
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ${
                data.hasFollowOn
                  ? 'bg-[#059669]/[0.08] text-[#059669] border-[#059669]/20'
                  : 'bg-[#F0F0F6] text-[#64648C] border-[#E8E8F0]'
              }`}>
                {data.hasFollowOn ? 'Yes' : 'No'}
              </span>
            )}
          </div>

          {/* Follow-on details */}
          {data.hasFollowOn && (
            <div className="space-y-4 pt-2">
              {/* Follow-on Amount */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                  Follow-on Amount (₹)
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={data.followOnAmount ?? ''}
                    onChange={(e) => updateField('followOnAmount', e.target.value ? Number(e.target.value) : null)}
                    placeholder="Enter amount"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                  />
                ) : (
                  <p className="text-sm font-medium text-[#1A1A2E]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {formatINR(data.followOnAmount)}
                  </p>
                )}
              </div>

              {/* Follow-on Date */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                  Follow-on Date
                </label>
                {isEditing ? (
                  <div>
                    <input
                      type="date"
                      value={data.followOnDate ?? ''}
                      onChange={(e) => updateField('followOnDate', e.target.value || null)}
                      className={`w-full px-3 py-2 text-sm rounded-lg border bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20 ${
                        errors.followOnDate ? 'border-[#DC2626]' : 'border-[#E8E8F0]'
                      }`}
                    />
                    {errors.followOnDate && (
                      <p className="text-[11px] text-[#DC2626] mt-1">{errors.followOnDate}</p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-[#4A4A68]">
                    {data.followOnDate ? formatDate(data.followOnDate) : '—'}
                  </p>
                )}
              </div>

              {/* Funding Round */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                  Funding Round
                </label>
                {isEditing ? (
                  <select
                    value={data.followOnRound ?? ''}
                    onChange={(e) => updateField('followOnRound', (e.target.value || null) as FundingRound | null)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                  >
                    <option value="">Select round</option>
                    {(Object.keys(FUNDING_ROUND_LABELS) as FundingRound[]).map((round) => (
                      <option key={round} value={round}>{FUNDING_ROUND_LABELS[round]}</option>
                    ))}
                  </select>
                ) : (
                  <p className="text-sm text-[#4A4A68]">
                    {data.followOnRound ? FUNDING_ROUND_LABELS[data.followOnRound] : '—'}
                  </p>
                )}
              </div>

              {/* Lead Investor */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                  Lead Investor <span className="text-[#9494B0] normal-case tracking-normal font-normal">(optional)</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={data.leadInvestor ?? ''}
                    onChange={(e) => updateField('leadInvestor', e.target.value || null)}
                    placeholder="e.g. Sequoia Capital"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                  />
                ) : (
                  <p className="text-sm text-[#4A4A68]">
                    {data.leadInvestor || '—'}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── 3. Revenue & Impact Tracking ── */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F0F0F6] flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Revenue & Impact Tracking</h3>
        </div>
        <div className="px-5 py-4 space-y-4">
          {/* Annual Revenue */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Current Annual Revenue (₹)
            </label>
            {isEditing ? (
              <div>
                <input
                  type="number"
                  value={data.annualRevenue ?? ''}
                  onChange={(e) => updateField('annualRevenue', e.target.value ? Number(e.target.value) : null)}
                  placeholder="Enter amount"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                />
                <p className="text-[11px] text-[#9494B0] mt-1">Updated periodically</p>
              </div>
            ) : (
              <div>
                <p className="text-sm font-medium text-[#1A1A2E]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {formatINR(data.annualRevenue)}
                </p>
                <p className="text-[11px] text-[#9494B0] mt-0.5">Updated periodically</p>
              </div>
            )}
          </div>

          {/* Revenue Streams */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#64648C]">
                Revenue Streams
              </label>
              {canEdit && (
                <button
                  onClick={() => { setEditingStream(null); setShowRevenueModal(true) }}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-[#4726EA] hover:bg-[#4726EA]/[0.04] transition-colors"
                >
                  <Plus className="w-3 h-3" strokeWidth={2} />
                  Add Revenue Stream
                </button>
              )}
            </div>

            {data.revenueStreams.length > 0 ? (
              <div className="border border-[#E8E8F0] rounded-lg overflow-hidden divide-y divide-[#F0F0F6]">
                {data.revenueStreams.map((stream) => (
                  <div key={stream.id} className="flex items-center gap-3 px-4 py-3 hover:bg-[#FAFAFC] transition-colors">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-sm font-medium text-[#1A1A2E]">
                          {REVENUE_STREAM_LABELS[stream.type]}
                        </span>
                        <span className="text-sm font-medium text-[#4A4A68]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                          {formatINR(stream.amount)}
                        </span>
                        <span className="text-xs text-[#9494B0]">
                          {formatDate(stream.dateRecorded)}
                        </span>
                      </div>
                    </div>
                    {canEdit && (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => { setEditingStream(stream); setShowRevenueModal(true) }}
                          className="p-1.5 rounded-lg text-[#9494B0] hover:text-[#4726EA] hover:bg-[#F7F8FB] transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                        {isEditing && (
                          <button
                            onClick={() => handleDeleteStream(stream.id)}
                            className="p-1.5 rounded-lg text-[#9494B0] hover:text-[#DC2626] hover:bg-[#DC2626]/[0.05] transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-sm text-[#9494B0] border border-dashed border-[#E8E8F0] rounded-lg">
                No revenue streams recorded
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── 4. Exit Tracking ── */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F0F0F6] flex items-center gap-2">
          <LogOut className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Exit Tracking</h3>
        </div>
        <div className="px-5 py-4 space-y-4">
          {/* Exit Status */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Exit Status
            </label>
            {isEditing ? (
              <select
                value={data.exitStatus}
                onChange={(e) => updateField('exitStatus', e.target.value as ExitStatusType)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
              >
                {(Object.keys(EXIT_STATUS_LABELS) as ExitStatusType[]).map((status) => (
                  <option key={status} value={status}>{EXIT_STATUS_LABELS[status]}</option>
                ))}
              </select>
            ) : (
              <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${EXIT_STATUS_CLASSES[data.exitStatus]}`}>
                {EXIT_STATUS_LABELS[data.exitStatus]}
              </span>
            )}
          </div>

          {/* Conditional exit details */}
          {(data.exitStatus === 'exited' || data.exitStatus === 'acquired') && (
            <>
              {/* Exit Date */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                  Exit Date
                </label>
                {isEditing ? (
                  <div>
                    <input
                      type="date"
                      value={data.exitDate ?? ''}
                      onChange={(e) => updateField('exitDate', e.target.value || null)}
                      className={`w-full px-3 py-2 text-sm rounded-lg border bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20 ${
                        errors.exitDate ? 'border-[#DC2626]' : 'border-[#E8E8F0]'
                      }`}
                    />
                    {errors.exitDate && (
                      <p className="text-[11px] text-[#DC2626] mt-1">{errors.exitDate}</p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-[#4A4A68]">
                    {data.exitDate ? formatDate(data.exitDate) : '—'}
                  </p>
                )}
              </div>

              {/* Exit Amount */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                  Exit Amount (₹) <span className="text-[#9494B0] normal-case tracking-normal font-normal">(optional)</span>
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={data.exitAmount ?? ''}
                    onChange={(e) => updateField('exitAmount', e.target.value ? Number(e.target.value) : null)}
                    placeholder="Enter amount"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                  />
                ) : (
                  <p className="text-sm font-medium text-[#1A1A2E]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {formatINR(data.exitAmount)}
                  </p>
                )}
              </div>

              {/* Exit Type */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
                  Exit Type
                </label>
                {isEditing ? (
                  <select
                    value={data.exitType ?? ''}
                    onChange={(e) => updateField('exitType', (e.target.value || null) as ExitType | null)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                  >
                    <option value="">Select type</option>
                    {(Object.keys(EXIT_TYPE_LABELS) as ExitType[]).map((type) => (
                      <option key={type} value={type}>{EXIT_TYPE_LABELS[type]}</option>
                    ))}
                  </select>
                ) : (
                  <p className="text-sm text-[#4A4A68]">
                    {data.exitType ? EXIT_TYPE_LABELS[data.exitType] : '—'}
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Save / Cancel buttons in edit mode */}
      {isEditing && (
        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            onClick={handleCancel}
            className="px-4 py-2 text-xs font-medium text-[#9494B0] hover:text-[#64648C] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-xs font-medium rounded-lg bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
          >
            Save Changes
          </button>
        </div>
      )}

      {/* Revenue Stream Modal */}
      {showRevenueModal && (
        <RevenueStreamModal
          stream={editingStream}
          onClose={() => { setShowRevenueModal(false); setEditingStream(null) }}
          onSave={handleSaveStream}
        />
      )}
    </div>
  )
}

// ─── Revenue Stream Modal ───────────────────────────────────────────────────────

function RevenueStreamModal({
  stream,
  onClose,
  onSave,
}: {
  stream: RevenueStream | null
  onClose: () => void
  onSave: (stream: RevenueStream) => void
}) {
  const [type, setType] = useState<RevenueStreamType>(stream?.type ?? 'operator-vc-revenue')
  const [amount, setAmount] = useState<string>(stream?.amount?.toString() ?? '')
  const [dateRecorded, setDateRecorded] = useState(stream?.dateRecorded ?? '')
  const [notes, setNotes] = useState(stream?.notes ?? '')

  const isValid = amount.trim() !== '' && Number(amount) > 0 && dateRecorded.trim() !== ''

  const handleSubmit = () => {
    if (!isValid) return
    onSave({
      id: stream?.id ?? `rs-${Date.now()}`,
      type,
      amount: Number(amount),
      dateRecorded,
      notes: notes.trim() || undefined,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white border border-[#E8E8F0] rounded-xl shadow-xl shadow-black/10">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0F0F6]">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
            <h3 className="text-sm font-semibold text-[#1A1A2E]">
              {stream ? 'Edit Revenue Stream' : 'Add Revenue Stream'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#9494B0] hover:text-[#1A1A2E] hover:bg-[#F7F8FB] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Form */}
        <div className="px-5 py-4 space-y-4">
          {/* Stream Type */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Stream Type <span className="text-[#DC2626]">*</span>
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as RevenueStreamType)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
            >
              {(Object.keys(REVENUE_STREAM_LABELS) as RevenueStreamType[]).map((t) => (
                <option key={t} value={t}>{REVENUE_STREAM_LABELS[t]}</option>
              ))}
            </select>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Amount (₹) <span className="text-[#DC2626]">*</span>
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
            />
          </div>

          {/* Date Recorded */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Date Recorded <span className="text-[#DC2626]">*</span>
            </label>
            <input
              type="date"
              value={dateRecorded}
              onChange={(e) => setDateRecorded(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#64648C] mb-1.5">
              Notes <span className="text-[#9494B0] normal-case tracking-normal font-normal">(optional)</span>
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Additional notes..."
              rows={3}
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-[#F0F0F6]">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[#9494B0] hover:text-[#64648C] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className="px-4 py-2 text-xs font-medium rounded-lg bg-[#4726EA] text-white hover:bg-[#3B1ED4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {stream ? 'Save Changes' : 'Add Stream'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Coordination Tab ───────────────────────────────────────────────────────────

function CoordinationContent({
  mentorAlignment,
  investorCoordination,
  scoutAttribution,
}: Pick<StartupViewPageProps, 'mentorAlignment' | 'investorCoordination' | 'scoutAttribution'>) {
  const INVESTOR_STATUS_LABELS: Record<string, { label: string; classes: string }> = {
    introduced: { label: 'Introduced', classes: 'bg-[#F0F0F6] text-[#64648C]' },
    'in-discussion': { label: 'In Discussion', classes: 'bg-[#2665F1]/[0.08] text-[#2665F1]' },
    'term-sheet': { label: 'Term Sheet', classes: 'bg-[#D97706]/[0.08] text-[#D97706]' },
    committed: { label: 'Committed', classes: 'bg-[#059669]/[0.08] text-[#059669]' },
    declined: { label: 'Declined', classes: 'bg-[#DC2626]/[0.08] text-[#DC2626]' },
  }

  const FIT_COLORS: Record<string, string> = {
    strong: 'text-[#059669]',
    moderate: 'text-[#D97706]',
    poor: 'text-[#DC2626]',
    pending: 'text-[#9494B0]',
  }

  const REWARD_STATUS: Record<string, { label: string; classes: string }> = {
    pending: { label: 'Pending', classes: 'bg-[#F0F0F6] text-[#64648C]' },
    triggered: { label: 'Triggered', classes: 'bg-[#D97706]/[0.08] text-[#D97706]' },
    paid: { label: 'Paid', classes: 'bg-[#059669]/[0.08] text-[#059669]' },
  }

  return (
    <div className="space-y-5">
      {/* Mentor Alignment */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F0F0F6] flex items-center gap-2">
          <Users className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Mentor Alignment</h3>
        </div>

        <div className="px-5 py-4">
          {mentorAlignment ? (
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-[#F0F0F6] flex items-center justify-center">
                  <span className="text-xs font-bold text-[#64648C]">
                    {mentorAlignment.mentorName.split(' ').map((w) => w[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1A1A2E]">{mentorAlignment.mentorName}</p>
                  <p className="text-xs text-[#64648C]">{mentorAlignment.domain}</p>
                </div>
                <span className={`ml-auto text-xs font-medium ${mentorAlignment.fitConfirmed ? 'text-[#059669]' : 'text-[#9494B0]'}`}>
                  {mentorAlignment.fitConfirmed ? 'Fit Confirmed' : 'Pending'}
                </span>
              </div>

              {mentorAlignment.meetings.length > 0 && (
                <div className="space-y-2 mt-3 pt-3 border-t border-[#F0F0F6]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0]">
                    Meetings
                  </p>
                  {mentorAlignment.meetings.map((meeting) => (
                    <div key={meeting.id} className="bg-[#F7F8FB] rounded-lg px-3.5 py-2.5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-[#64648C]">{formatDate(meeting.date)}</span>
                        <span className={`text-[10px] font-medium capitalize ${FIT_COLORS[meeting.fitAssessment]}`}>
                          {meeting.fitAssessment}
                        </span>
                      </div>
                      <p className="text-sm text-[#4A4A68]">{meeting.summary}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-[#9494B0] text-center py-4">
              No mentor assigned yet
            </p>
          )}
        </div>
      </div>

      {/* Investor Coordination */}
      <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F0F0F6] flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Investor Coordination</h3>
        </div>

        <div className="px-5 py-4">
          {investorCoordination.length > 0 ? (
            <div className="space-y-3">
              {investorCoordination.map((update) => {
                const status = INVESTOR_STATUS_LABELS[update.status]
                return (
                  <div key={update.id} className="flex items-start gap-3 bg-[#F7F8FB] rounded-lg px-3.5 py-2.5">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-medium text-[#1A1A2E]">
                          {update.investorName}
                        </p>
                        <span className="text-xs text-[#64648C]">{update.firm}</span>
                      </div>
                      <p className="text-xs text-[#4A4A68]">{update.notes}</p>
                    </div>
                    <span className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-semibold ${status?.classes}`}>
                      {status?.label}
                    </span>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-sm text-[#9494B0] text-center py-4">
              No investor coordination yet
            </p>
          )}
        </div>
      </div>

      {/* Scout Attribution */}
      {scoutAttribution && (
        <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#F0F0F6] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
            <h3 className="text-sm font-semibold text-[#1A1A2E]">Scout Attribution</h3>
          </div>

          <div className="px-5 py-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#F7F8FB] rounded-lg px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-medium mb-0.5">
                  Scout
                </p>
                <p className="text-sm font-medium text-[#1A1A2E]">
                  {scoutAttribution.scoutName}
                </p>
              </div>
              <div className="bg-[#F7F8FB] rounded-lg px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-medium mb-0.5">
                  Credits
                </p>
                <p className="text-sm font-medium text-[#1A1A2E]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {formatCredits(scoutAttribution.creditsAllocated)}
                </p>
              </div>
              <div className="bg-[#F7F8FB] rounded-lg px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-medium mb-0.5">
                  Reward
                </p>
                <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold ${REWARD_STATUS[scoutAttribution.rewardStatus]?.classes}`}>
                  {REWARD_STATUS[scoutAttribution.rewardStatus]?.label}
                </span>
              </div>
              <div className="bg-[#F7F8FB] rounded-lg px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-medium mb-0.5">
                  Submitted
                </p>
                <p className="text-xs text-[#4A4A68]" title={formatDate(scoutAttribution.submittedAt)}>
                  {relativeTime(scoutAttribution.submittedAt)}
                </p>
              </div>
            </div>

            {scoutAttribution.profitShareActive && (
              <p className="mt-3 text-xs text-[#059669] font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                Profit share active
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
