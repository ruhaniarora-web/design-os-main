import { useState, useMemo } from 'react'
import {
  Search,
  Plus,
  MoreHorizontal,
  ArrowRight,
  Flag,
  X,
  Users,
  SlidersHorizontal,
  ExternalLink,
  Calendar,
  IndianRupee,
} from 'lucide-react'
import type {
  InvestmentThesisPageProps,
  InvestmentThesis,
  ThesisStartup,
  EirProfile,
} from '@/../product/sections/investment-theses-and-roles/types'

// ─── Palette ────────────────────────────────────────────────────────────────
//
//   Background:   #FFFFFF
//   Surface:      #F7F8FB
//   Border:       #E8E8F0 / #F0F0F6
//   Brand:        #4726EA (Purple Rain)
//   Teal accent:  #094D4F → visible as #0D9488
//   Blue accent:  #2665F1 (Royal Blue)
//   Text:         #1A1A2E / #4A4A68 / #64648C / #9494B0
//   Warning:      #D97706 (amber)
//

// ─── Constants ──────────────────────────────────────────────────────────────

const STAGES = [
  'Sourced',
  'Under Review',
  'Due Diligence',
  'TO Review',
  'Mentor Alignment',
  'Investor Coordination',
  'Onboarded',
] as const

const STAGE_COLOR: Record<string, { bg: string; text: string; dot: string }> = {
  Sourced:                 { bg: 'bg-[#9494B0]/10', text: 'text-[#9494B0]', dot: 'bg-[#9494B0]' },
  'Under Review':          { bg: 'bg-[#2665F1]/10', text: 'text-[#2665F1]', dot: 'bg-[#2665F1]' },
  'Due Diligence':         { bg: 'bg-[#D97706]/10', text: 'text-[#D97706]', dot: 'bg-[#D97706]' },
  'TO Review':             { bg: 'bg-[#7C3AED]/10', text: 'text-[#7C3AED]', dot: 'bg-[#7C3AED]' },
  'Mentor Alignment':      { bg: 'bg-[#0D9488]/10', text: 'text-[#0D9488]', dot: 'bg-[#0D9488]' },
  'Investor Coordination': { bg: 'bg-[#E11D48]/10', text: 'text-[#E11D48]', dot: 'bg-[#E11D48]' },
  Onboarded:               { bg: 'bg-[#059669]/10', text: 'text-[#059669]', dot: 'bg-[#059669]' },
}

const STARTUP_SOURCE_OPTIONS = ['Scout', 'Direct Application', 'IB Referral', 'Network Referral', 'Event', 'Accelerator']
const STARTUP_STAGE_OPTIONS = ['Pre-Seed', 'Seed', 'Series A', 'Series B']

const EMPTY_FILTERS = {
  program: '',
  evaluationStage: '',
  poc: '',
  startupSource: '',
  startupStage: '',
  createdBy: '',
  createdAt: '',
}

const ALL_THESES_ID = '__all__'

// ─── Helpers ────────────────────────────────────────────────────────────────

function mono(v: string | number) {
  return <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{v}</span>
}

function formatRelativeDate(dateStr: string) {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff < 7) return `${diff}d ago`
  return `${Math.floor(diff / 7)}w ago`
}

function formatINR(amount: number): string {
  if (amount >= 10000000) {
    const cr = amount / 10000000
    return `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(1)} Cr`
  }
  if (amount >= 100000) {
    const l = amount / 100000
    return `₹${l % 1 === 0 ? l.toFixed(0) : l.toFixed(1)}L`
  }
  return `₹${amount.toLocaleString('en-IN')}`
}

function getStatusInfo(startup: ThesisStartup): { label: string; className: string } | null {
  if (startup.pendingApproval)
    return { label: 'Pending Approval', className: 'text-[#7C3AED] bg-[#7C3AED]/10' }
  if (startup.stagnationAlert)
    return { label: 'Stalled', className: 'text-[#D97706] bg-[#D97706]/10' }
  if (startup.toFeedback)
    return { label: 'Has Feedback', className: 'text-[#D97706] bg-[#D97706]/10' }
  if (startup.actionNeeded) {
    const labels: Record<string, string> = {
      schedule_call: 'Schedule Call',
      write_memo: 'Write Memo',
      address_feedback: 'Address Feedback',
    }
    return {
      label: labels[startup.actionNeeded] || 'Action Needed',
      className: 'text-[#2665F1] bg-[#2665F1]/10',
    }
  }
  return null
}

function getNextStage(currentStage: string): string | null {
  const idx = STAGES.indexOf(currentStage as (typeof STAGES)[number])
  if (idx < 0 || idx >= STAGES.length - 1) return null
  return STAGES[idx + 1]
}

function unique(arr: string[]): string[] {
  return [...new Set(arr)].filter(Boolean).sort()
}

const AVATAR_COLORS = [
  'bg-[#64648C]',
  'bg-[#4A4A68]',
  'bg-[#7C6F8A]',
  'bg-[#5B6E7A]',
  'bg-[#6B6B8D]',
  'bg-[#55667A]',
  'bg-[#786E82]',
]

function getAvatarBg(name: string): string {
  let h = 0
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h)
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length]
}

// ─── Investment Metric Calculations ─────────────────────────────────────────

function calcInvestmentMetrics(startups: ThesisStartup[]) {
  const funded = startups.filter((s) => s.is_funded)
  const pipeline = startups.filter((s) => !s.is_funded)

  const accelerated = funded.filter((s) => s.investment_stage === 'accelerated').length
  const seed = funded.filter((s) => s.investment_stage === 'seed').length
  const preSeed = funded.filter((s) => s.investment_stage === 'pre-seed').length

  const totalInvested = funded.reduce((sum, s) => sum + (s.investment_amount || 0), 0)

  // Unique mentors across all funded startups
  const mentorIds = new Set<string>()
  funded.forEach((s) => s.mentors.forEach((m) => mentorIds.add(m.id)))
  const activeMentors = mentorIds.size

  // Revenue streams by type
  const revenueByType: Record<string, number> = {
    operator_vc: 0,
    value_add: 0,
    mentor_equity: 0,
    invoice_equity: 0,
  }
  funded.forEach((s) =>
    s.revenue_streams.forEach((rs) => {
      revenueByType[rs.type] = (revenueByType[rs.type] || 0) + rs.amount
    }),
  )

  const followOnCount = funded.filter((s) => s.follow_on_received).length
  const followOnTotal = funded.reduce((sum, s) => sum + (s.follow_on_amount || 0), 0)

  const exitedStartups = funded.filter((s) => s.exit_status === 'exited')
  const exitTotal = exitedStartups.reduce((sum, s) => sum + (s.exit_amount || 0), 0)

  return {
    accelerated,
    seed,
    preSeed,
    totalFunded: funded.length,
    activePipeline: pipeline.length,
    totalInvested,
    activeMentors,
    operatorVc: revenueByType.operator_vc,
    valueAdd: revenueByType.value_add,
    mentorEquity: revenueByType.mentor_equity,
    invoiceEquity: revenueByType.invoice_equity,
    followOnCount,
    followOnTotal,
    exitedCount: exitedStartups.length,
    exitTotal,
  }
}

// ─── Main Component ─────────────────────────────────────────────────────────

export function ThesesView({
  theses,
  currentUser,
  onThesisChange,
  onStartupClick,
  onApproveProgression,
  onRejectProgression,
  onScheduleCall,
  onMoveStage,
  onFlagForReview,
  onWriteMemo,
  onAddressToFeedback,
  onAssignEir,
  onCreateThesis,
}: InvestmentThesisPageProps) {
  const [activeThesisId, setActiveThesisId] = useState(theses[0]?.id || '')
  const [eirFilter, setEirFilter] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [openActionMenu, setOpenActionMenu] = useState<string | null>(null)

  // Filter panel state
  const [filterPanelOpen, setFilterPanelOpen] = useState(false)
  const [appliedFilters, setAppliedFilters] = useState({ ...EMPTY_FILTERS })
  const [pendingFilters, setPendingFilters] = useState({ ...EMPTY_FILTERS })

  // Startup detail panel state
  const [selectedStartupId, setSelectedStartupId] = useState<string | null>(null)

  const isAllTheses = activeThesisId === ALL_THESES_ID
  const thesis = isAllTheses ? null : (theses.find((t) => t.id === activeThesisId) || theses[0])

  // Aggregated data for current selection
  const allStartups = useMemo(() => {
    if (isAllTheses) return theses.flatMap((t) => t.startups)
    return thesis?.startups || []
  }, [theses, thesis, isAllTheses])

  const allEirs = useMemo(() => {
    if (isAllTheses) {
      // Deduplicate EIRs across theses, add thesis label
      const eirMap = new Map<string, EirProfile & { thesisNames: string[] }>()
      theses.forEach((t) => {
        t.eirs.forEach((eir) => {
          const existing = eirMap.get(eir.id)
          if (existing) {
            existing.thesisNames.push(t.name)
            existing.activeStartups += eir.activeStartups
            existing.pendingActions += eir.pendingActions
          } else {
            eirMap.set(eir.id, { ...eir, thesisNames: [t.name] })
          }
        })
      })
      return Array.from(eirMap.values())
    }
    return (thesis?.eirs || []).map((e) => ({ ...e, thesisNames: [] as string[] }))
  }, [theses, thesis, isAllTheses])

  const handleSelectThesis = (id: string) => {
    setActiveThesisId(id)
    setEirFilter(null)
    setSearchQuery('')
    setAppliedFilters({ ...EMPTY_FILTERS })
    setPendingFilters({ ...EMPTY_FILTERS })
    setSelectedStartupId(null)
    if (id !== ALL_THESES_ID) onThesisChange?.(id)
  }

  // ── Investment metrics ──────────────────────────────────────────────
  const investmentMetrics = useMemo(() => calcInvestmentMetrics(allStartups), [allStartups])

  // ── Derived data ────────────────────────────────────────────────────

  // Unique values for filter dropdowns
  const filterOptions = useMemo(() => ({
    programs: unique(allStartups.map((s) => s.program)),
    evaluationStages: unique(allStartups.map((s) => s.evaluationStage)),
    pocs: unique(allStartups.map((s) => s.poc)),
    startupSources: STARTUP_SOURCE_OPTIONS,
    startupStages: STARTUP_STAGE_OPTIONS,
    createdByUsers: unique(allStartups.map((s) => s.createdBy)),
  }), [allStartups])

  const filteredStartups = useMemo(() => {
    let list = [...allStartups]
    if (eirFilter) list = list.filter((s) => s.eirId === eirFilter)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.eirName.toLowerCase().includes(q) ||
          s.sector.toLowerCase().includes(q),
      )
    }
    // Apply panel filters
    if (appliedFilters.program)
      list = list.filter((s) => s.program === appliedFilters.program)
    if (appliedFilters.evaluationStage)
      list = list.filter((s) => s.evaluationStage === appliedFilters.evaluationStage)
    if (appliedFilters.poc)
      list = list.filter((s) => s.poc === appliedFilters.poc)
    if (appliedFilters.startupSource)
      list = list.filter((s) => s.startupSource === appliedFilters.startupSource)
    if (appliedFilters.startupStage)
      list = list.filter((s) => s.startupStage === appliedFilters.startupStage)
    if (appliedFilters.createdBy)
      list = list.filter((s) => s.createdBy === appliedFilters.createdBy)
    if (appliedFilters.createdAt)
      list = list.filter((s) => s.createdAt === appliedFilters.createdAt)

    list.sort((a, b) => {
      if (a.pendingApproval !== b.pendingApproval) return a.pendingApproval ? -1 : 1
      if (a.stagnationAlert !== b.stagnationAlert) return a.stagnationAlert ? -1 : 1
      return b.daysInStage - a.daysInStage
    })
    return list
  }, [allStartups, eirFilter, searchQuery, appliedFilters])

  const hasFilters = eirFilter || searchQuery.trim() || Object.values(appliedFilters).some((v) => v !== '')
  const activeFilterCount = Object.values(appliedFilters).filter((v) => v !== '').length

  const clearFilters = () => {
    setEirFilter(null)
    setSearchQuery('')
    setAppliedFilters({ ...EMPTY_FILTERS })
    setPendingFilters({ ...EMPTY_FILTERS })
  }

  const selectedStartup = selectedStartupId
    ? allStartups.find((s) => s.id === selectedStartupId) || null
    : null

  // ── Filter panel handlers ─────────────────────────────────────────

  const openFilterPanel = () => {
    setPendingFilters({ ...appliedFilters })
    setFilterPanelOpen(true)
  }

  const applyFilters = () => {
    setAppliedFilters({ ...pendingFilters })
    setFilterPanelOpen(false)
  }

  const clearPendingFilters = () => {
    setPendingFilters({ ...EMPTY_FILTERS })
  }

  // ── Render ──────────────────────────────────────────────────────────

  return (
    <div
      className="h-full flex flex-col bg-white relative"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* ─── Thesis Navigation Bar ─────────────────────────────────── */}
      <div className="shrink-0 border-b border-[#E8E8F0] bg-[#F7F8FB]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex items-center gap-1 overflow-x-auto">
          {/* All Theses tab */}
          <button
            onClick={() => handleSelectThesis(ALL_THESES_ID)}
            className={`shrink-0 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
              isAllTheses
                ? 'border-[#4726EA] text-[#1A1A2E]'
                : 'border-transparent text-[#9494B0] hover:text-[#64648C]'
            }`}
          >
            All Theses
          </button>
          {theses.map((t) => {
            const isActive = !isAllTheses && t.id === (thesis?.id || '')
            return (
              <button
                key={t.id}
                onClick={() => handleSelectThesis(t.id)}
                className={`shrink-0 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                  isActive
                    ? 'border-[#4726EA] text-[#1A1A2E]'
                    : 'border-transparent text-[#9494B0] hover:text-[#64648C]'
                }`}
              >
                {t.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* ─── Scrollable Content ────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-5 sm:py-6 space-y-4">

          {/* ─── Header (hidden for All Theses) ──────────────────── */}
          {!isAllTheses && thesis && (
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold text-[#1A1A2E] tracking-tight">
                  {thesis.name}
                </h1>
                <p className="text-sm text-[#9494B0] mt-0.5">{thesis.ownerName}</p>
              </div>
              {onCreateThesis && (
                <button
                  onClick={() =>
                    onCreateThesis({ name: '', sectorTags: [], ownerId: currentUser.id })
                  }
                  className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
                >
                  <Plus className="w-4 h-4" strokeWidth={2} />
                  New Thesis
                </button>
              )}
            </div>
          )}

          {/* All Theses header */}
          {isAllTheses && (
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold text-[#1A1A2E] tracking-tight">
                  All Theses
                </h1>
                <p className="text-sm text-[#9494B0] mt-0.5">
                  Aggregated view across {theses.length} investment theses
                </p>
              </div>
              {onCreateThesis && (
                <button
                  onClick={() =>
                    onCreateThesis({ name: '', sectorTags: [], ownerId: currentUser.id })
                  }
                  className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
                >
                  <Plus className="w-4 h-4" strokeWidth={2} />
                  New Thesis
                </button>
              )}
            </div>
          )}

          {/* ─── Investment Overview Dashboard ───────────────────── */}
          <InvestmentDashboard metrics={investmentMetrics} />

          {/* ─── EIR Roster (hidden in All Theses view) ────────────── */}
          {!isAllTheses && (
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#9494B0]" strokeWidth={1.5} />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0]">
                  EIR Team ({allEirs.length})
                </span>
              </div>
              {onAssignEir && thesis && (
                <button
                  onClick={() => onAssignEir(thesis.id, '')}
                  className="text-[11px] font-medium text-[#4726EA] hover:text-[#3B1ED4] transition-colors"
                >
                  + Add EIR
                </button>
              )}
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              {allEirs.map((eir) => {
                const isYou = eir.id === currentUser.id
                const isActive = eirFilter === eir.id
                return (
                  <button
                    key={eir.id}
                    onClick={() => setEirFilter(isActive ? null : eir.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${
                      isActive
                        ? 'border-[#4726EA]/30 bg-[#4726EA]/[0.06] text-[#4726EA]'
                        : 'border-[#E8E8F0] text-[#4A4A68] hover:border-[#D0D0E0] hover:bg-[#F7F8FB]'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-full bg-[#F0F0F6] flex items-center justify-center shrink-0">
                      <span className="text-[9px] font-bold text-[#64648C]">
                        {eir.name
                          .split(' ')
                          .map((w) => w[0])
                          .join('')}
                      </span>
                    </div>
                    <div className="flex flex-col items-start">
                      <span className={isYou ? 'font-medium' : ''}>
                        {eir.name}
                        {isYou && (
                          <span className="text-[#9494B0] font-normal ml-0.5">(You)</span>
                        )}
                      </span>
                    </div>
                    <span
                      className="text-[11px] text-[#9494B0] tabular-nums"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {eir.activeStartups}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
          )}

          {/* ─── Pipeline View ─────────────────────────────────────── */}
          <div>
            {/* Search + filter icon + result count */}
            <div className="flex items-center gap-3 mb-3">
              <div className="relative flex-1 max-w-xs">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9494B0]"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  placeholder="Search startups..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#E8E8F0] text-[#1A1A2E] placeholder-[#9494B0] focus:outline-none focus:border-[#4726EA]/50 focus:ring-1 focus:ring-[#4726EA]/25 transition-colors bg-white"
                />
              </div>
              <button
                onClick={openFilterPanel}
                className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  activeFilterCount > 0
                    ? 'border-[#4726EA]/30 bg-[#4726EA]/[0.06] text-[#4726EA]'
                    : 'border-[#E8E8F0] text-[#9494B0] hover:border-[#D0D0E0] hover:text-[#64648C]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
                <span className="hidden sm:inline">Filters</span>
                {activeFilterCount > 0 && (
                  <span
                    className="flex items-center justify-center w-4.5 h-4.5 rounded-full bg-[#4726EA] text-white text-[10px] font-bold leading-none"
                    style={{ minWidth: '18px', height: '18px' }}
                  >
                    {activeFilterCount}
                  </span>
                )}
              </button>
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1 text-xs text-[#9494B0] hover:text-[#64648C] transition-colors"
                >
                  <X className="w-3 h-3" strokeWidth={1.5} />
                  Clear filters
                </button>
              )}
              <span className="text-xs text-[#9494B0] ml-auto tabular-nums">
                {mono(filteredStartups.length)} startup
                {filteredStartups.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Table */}
            <div className="border border-[#E8E8F0] rounded-xl overflow-hidden bg-white">
              {/* Header row — hidden on mobile */}
              <div className="hidden sm:grid grid-cols-[1fr_130px_110px_72px_120px_40px] gap-3 px-4 py-2.5 bg-[#F7F8FB] border-b border-[#E8E8F0]">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0]">
                  Startup
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0]">
                  Stage
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0]">
                  Assigned EIR
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] text-right">
                  Activity
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0]">
                  Status
                </span>
                <span />
              </div>

              {/* Empty state */}
              {filteredStartups.length === 0 && (
                <div className="py-12 text-center">
                  <p className="text-sm text-[#9494B0]">No startups match your filters</p>
                  {hasFilters && (
                    <button
                      onClick={clearFilters}
                      className="text-xs text-[#4726EA] mt-1.5 hover:underline"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>
              )}

              {/* Rows */}
              {filteredStartups.map((startup) => (
                <StartupRow
                  key={startup.id}
                  startup={startup}
                  isMenuOpen={openActionMenu === startup.id}
                  onToggleMenu={() =>
                    setOpenActionMenu(openActionMenu === startup.id ? null : startup.id)
                  }
                  onCloseMenu={() => setOpenActionMenu(null)}
                  onRowClick={() => setSelectedStartupId(startup.id)}
                  onEirClick={() =>
                    setEirFilter(eirFilter === startup.eirId ? null : startup.eirId)
                  }
                  onApprove={onApproveProgression}
                  onReject={onRejectProgression}
                  onScheduleCall={onScheduleCall}
                  onMoveStage={onMoveStage}
                  onFlagForReview={onFlagForReview}
                  onWriteMemo={onWriteMemo}
                  onAddressToFeedback={onAddressToFeedback}
                  onStartupClick={onStartupClick}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── Filter Side Panel ─────────────────────────────────────── */}
      {filterPanelOpen && (
        <FilterPanel
          filters={pendingFilters}
          onChange={setPendingFilters}
          options={filterOptions}
          onApply={applyFilters}
          onClear={clearPendingFilters}
          onClose={() => setFilterPanelOpen(false)}
        />
      )}

      {/* ─── Startup Detail Side Panel ─────────────────────────────── */}
      {selectedStartup && (
        <StartupDetailPanel
          startup={selectedStartup}
          onClose={() => setSelectedStartupId(null)}
          onViewFullPage={() => {
            onStartupClick?.(selectedStartup.id)
            setSelectedStartupId(null)
          }}
        />
      )}

    </div>
  )
}

// ─── Dashboard Metric Components ────────────────────────────────────────────

// ─── Investment Dashboard ─────────────────────────────────────────────────

const STAGE_BAR_COLORS = {
  accelerated: '#4726EA',
  seed: '#7B6BF0',
  preSeed: '#B8B0F4',
} as const

function InvestmentDashboard({
  metrics,
}: {
  metrics: ReturnType<typeof calcInvestmentMetrics>
}) {
  const totalFundedForBar = metrics.accelerated + metrics.seed + metrics.preSeed
  const stageSegments = totalFundedForBar > 0
    ? [
        { key: 'accelerated' as const, label: 'Accelerated', count: metrics.accelerated, pct: (metrics.accelerated / totalFundedForBar) * 100 },
        { key: 'seed' as const, label: 'Seed', count: metrics.seed, pct: (metrics.seed / totalFundedForBar) * 100 },
        { key: 'preSeed' as const, label: 'Pre-Seed', count: metrics.preSeed, pct: (metrics.preSeed / totalFundedForBar) * 100 },
      ]
    : []

  const revenueItems = [
    { label: 'Operator VC', amount: metrics.operatorVc },
    { label: 'Value Add', amount: metrics.valueAdd },
  ]
  const maxRevenue = Math.max(metrics.operatorVc, metrics.valueAdd, 1)

  return (
    <div className="space-y-3" style={{ maxWidth: '860px' }}>
      {/* ── Row 1: Portfolio Overview (60%) + Returns & Growth (40%) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 items-stretch">
        {/* Left — Portfolio Overview (3/5 ≈ 60%) */}
        <div className="lg:col-span-3 rounded-lg border border-[#E5E7EB] bg-white overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[#F0F0F6]">
            <span className="text-[10px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
              Portfolio Overview
            </span>
          </div>
          <div className="px-4 py-4">
            {/* Primary KPIs */}
            <div className="flex items-baseline gap-8 mb-5">
              <div>
                <p
                  className="text-[32px] font-semibold tabular-nums leading-none text-[#111827]"
                  style={{ fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '-0.03em' }}
                >
                  {metrics.totalFunded}
                </p>
                <p className="text-[11px] font-medium text-[#6B7280] mt-1">Portfolio Companies</p>
              </div>
              <div className="border-l border-[#E5E7EB] pl-8">
                <p
                  className="text-[32px] font-semibold tabular-nums leading-none text-[#111827]"
                  style={{ fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '-0.03em' }}
                >
                  {metrics.activePipeline}
                </p>
                <p className="text-[11px] font-medium text-[#6B7280] mt-1">Active Pipeline</p>
              </div>
            </div>

            {/* Stage distribution bar */}
            {totalFundedForBar > 0 && (
              <div>
                <p className="text-[10px] font-medium text-[#9CA3AF] mb-2">Stage Distribution</p>
                <div className="flex h-2 rounded-full overflow-hidden bg-[#F3F4F6]">
                  {stageSegments.map((seg) =>
                    seg.count > 0 ? (
                      <div
                        key={seg.key}
                        className="h-full first:rounded-l-full last:rounded-r-full"
                        style={{
                          width: `${seg.pct}%`,
                          backgroundColor: STAGE_BAR_COLORS[seg.key],
                        }}
                      />
                    ) : null,
                  )}
                </div>
                <div className="flex items-center gap-4 mt-2">
                  {stageSegments.map((seg) => (
                    <div key={seg.key} className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: STAGE_BAR_COLORS[seg.key] }}
                      />
                      <span className="text-[11px] text-[#6B7280]">
                        {seg.label}
                      </span>
                      <span
                        className="text-[11px] font-semibold tabular-nums text-[#374151]"
                        style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                      >
                        {seg.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right — Returns & Growth (2/5 ≈ 40%) */}
        <div className="lg:col-span-2 rounded-lg border border-[#E5E7EB] bg-white overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[#F0F0F6]">
            <span className="text-[10px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
              Returns & Growth
            </span>
          </div>
          <div className="grid grid-cols-2">
            <CompactMetric
              label="Mentor Equity"
              value={formatINR(metrics.mentorEquity)}
            />
            <CompactMetric
              label="Invoice Equity"
              value={formatINR(metrics.invoiceEquity)}
              lastCol
            />
            <CompactMetric
              label="Follow-on"
              value={metrics.followOnCount}
              sub={metrics.followOnTotal > 0 ? formatINR(metrics.followOnTotal) : undefined}
              lastRow
            />
            <CompactMetric
              label="Exits"
              value={metrics.exitedCount}
              sub={metrics.exitTotal > 0 ? formatINR(metrics.exitTotal) : undefined}
              lastCol
              lastRow
            />
          </div>
        </div>
      </div>

      {/* ── Row 2: Capital & Revenue (full width) ────────────── */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#F0F0F6]">
          <span className="text-[10px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
            Capital & Revenue
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {/* Left — Total invested */}
          <div className="px-4 py-4 sm:border-r border-[#F0F0F6]">
            <p
              className="text-[28px] font-semibold tabular-nums leading-none text-[#111827]"
              style={{ fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '-0.02em' }}
            >
              {formatINR(metrics.totalInvested)}
            </p>
            <p className="text-[11px] font-medium text-[#6B7280] mt-1">
              Total Invested
              <span className="text-[#9CA3AF]"> · across {metrics.totalFunded} startups</span>
            </p>
            <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-[#F0F0F6]">
              <span className="text-[11px] text-[#9CA3AF]">Active Mentors</span>
              <span
                className="text-sm font-semibold tabular-nums text-[#374151]"
                style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
              >
                {metrics.activeMentors}
              </span>
            </div>
          </div>

          {/* Right — Revenue breakdown */}
          <div className="px-4 py-4 border-t sm:border-t-0 border-[#F0F0F6]">
            <p className="text-[10px] font-medium text-[#9CA3AF] mb-3">Revenue Breakdown</p>
            <div className="space-y-3">
              {revenueItems.map((item) => (
                <div key={item.label}>
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-[11px] text-[#6B7280]">{item.label}</span>
                    <span
                      className="text-sm font-semibold tabular-nums text-[#1F2937]"
                      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                    >
                      {formatINR(item.amount)}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#F3F4F6] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.max((item.amount / maxRevenue) * 100, 2)}%`,
                        backgroundColor: '#4726EA',
                        opacity: 0.3,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CompactMetric({
  label,
  value,
  sub,
  lastCol,
  lastRow,
}: {
  label: string
  value: number | string
  sub?: string
  lastCol?: boolean
  lastRow?: boolean
}) {
  return (
    <div
      className={`px-4 py-3.5 ${lastCol ? '' : 'border-r'} ${lastRow ? '' : 'border-b'} border-[#F0F0F6]`}
    >
      <p
        className="text-base font-semibold tabular-nums leading-none text-[#1F2937]"
        style={{ fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '-0.01em' }}
      >
        {value}
      </p>
      {sub && (
        <p
          className="text-[10px] font-medium tabular-nums text-[#9CA3AF] mt-0.5"
          style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
        >
          {sub}
        </p>
      )}
      <p className="text-[11px] text-[#6B7280] mt-1">{label}</p>
    </div>
  )
}

// ─── StartupRow ─────────────────────────────────────────────────────────────

function StartupRow({
  startup,
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  onRowClick,
  onEirClick,
  onApprove,
  onReject,
  onScheduleCall,
  onMoveStage,
  onFlagForReview,
  onWriteMemo,
  onAddressToFeedback,
  onStartupClick,
}: {
  startup: ThesisStartup
  isMenuOpen: boolean
  onToggleMenu: () => void
  onCloseMenu: () => void
  onRowClick: () => void
  onEirClick: () => void
  onApprove?: (id: string) => void
  onReject?: (id: string) => void
  onScheduleCall?: (id: string) => void
  onMoveStage?: (id: string, toStage: string) => void
  onFlagForReview?: (id: string) => void
  onWriteMemo?: (id: string) => void
  onAddressToFeedback?: (id: string) => void
  onStartupClick?: (id: string) => void
}) {
  const stageColors = STAGE_COLOR[startup.stage] || STAGE_COLOR.Sourced
  const statusInfo = getStatusInfo(startup)
  const nextStage = getNextStage(startup.stage)

  const leftBorder = startup.pendingApproval
    ? 'border-l-2 border-l-[#7C3AED]'
    : startup.stagnationAlert
      ? 'border-l-2 border-l-[#D97706]'
      : 'border-l-2 border-l-transparent'

  return (
    <div
      className={`group sm:grid sm:grid-cols-[1fr_130px_110px_72px_120px_40px] gap-3 px-4 py-3 border-b border-[#F0F0F6] last:border-b-0 hover:bg-[#F7F8FB] transition-colors cursor-pointer ${leftBorder}`}
      onClick={onRowClick}
    >
      {/* Avatar + Startup name + funded badge */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className={`w-7 h-7 rounded-full ${getAvatarBg(startup.name)} flex items-center justify-center shrink-0`}>
          <span className="text-[11px] font-semibold text-white leading-none">
            {startup.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <span className="text-sm font-medium text-[#1A1A2E] truncate">{startup.name}</span>
        {startup.is_funded && (
          <span className="shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#0D9488]/10 text-[#0D9488]">
            Funded
          </span>
        )}
      </div>

      {/* Stage */}
      <div className="flex items-center mt-1 sm:mt-0">
        <span className={`text-xs font-medium ${stageColors.text}`}>{startup.stage}</span>
      </div>

      {/* EIR */}
      <div className="flex items-center mt-1 sm:mt-0">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onEirClick()
          }}
          className="text-xs text-[#64648C] hover:text-[#4726EA] transition-colors truncate"
        >
          {startup.eirName}
        </button>
      </div>

      {/* Last Activity */}
      <div className="flex items-center sm:justify-end mt-1 sm:mt-0">
        <span className="text-xs text-[#9494B0] tabular-nums">
          {formatRelativeDate(startup.lastActionDate)}
        </span>
      </div>

      {/* Status */}
      <div className="flex items-center mt-1.5 sm:mt-0">
        {statusInfo ? (
          <span
            className={`text-[11px] font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${statusInfo.className}`}
          >
            {statusInfo.label}
          </span>
        ) : (
          <span className="text-[11px] text-[#9494B0]">On Track</span>
        )}
      </div>

      {/* Actions menu */}
      <div className="flex items-center justify-end mt-1.5 sm:mt-0">
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onToggleMenu()
            }}
            className="p-1.5 rounded-md text-[#9494B0] hover:text-[#64648C] hover:bg-[#F0F0F6] transition-colors sm:opacity-0 sm:group-hover:opacity-100"
          >
            <MoreHorizontal className="w-4 h-4" strokeWidth={1.5} />
          </button>

          {isMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={(e) => {
                  e.stopPropagation()
                  onCloseMenu()
                }}
              />
              <div className="absolute right-0 top-full mt-1 z-40 bg-white border border-[#E8E8F0] rounded-lg shadow-lg shadow-black/8 py-1 min-w-44">
                {/* View Details */}
                <ActionItem
                  label="View Details"
                  onClick={() => {
                    onStartupClick?.(startup.id)
                    onCloseMenu()
                  }}
                />

                {/* Move Stage */}
                {nextStage && onMoveStage && (
                  <ActionItem
                    icon={<ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />}
                    label={`Move to ${nextStage}`}
                    onClick={() => {
                      onMoveStage(startup.id, nextStage)
                      onCloseMenu()
                    }}
                  />
                )}

                {/* Flag for Review */}
                {onFlagForReview && (
                  <ActionItem
                    icon={<Flag className="w-3.5 h-3.5" strokeWidth={1.5} />}
                    label="Flag for TO Review"
                    onClick={() => {
                      onFlagForReview(startup.id)
                      onCloseMenu()
                    }}
                  />
                )}

                {/* Context-specific actions */}
                {startup.pendingApproval && (onApprove || onReject) && (
                  <div className="h-px bg-[#F0F0F6] my-1" />
                )}
                {startup.pendingApproval && onApprove && (
                  <ActionItem
                    label="Approve Progression"
                    className="text-[#059669] hover:bg-[#059669]/[0.06]"
                    onClick={() => {
                      onApprove(startup.id)
                      onCloseMenu()
                    }}
                  />
                )}
                {startup.pendingApproval && onReject && (
                  <ActionItem
                    label="Send Back"
                    className="text-[#DC2626] hover:bg-[#DC2626]/[0.06]"
                    onClick={() => {
                      onReject(startup.id)
                      onCloseMenu()
                    }}
                  />
                )}
                {startup.actionNeeded === 'schedule_call' && onScheduleCall && (
                  <ActionItem
                    label="Schedule Call"
                    onClick={() => {
                      onScheduleCall(startup.id)
                      onCloseMenu()
                    }}
                  />
                )}
                {startup.actionNeeded === 'write_memo' && onWriteMemo && (
                  <ActionItem
                    label="Write Memo"
                    onClick={() => {
                      onWriteMemo(startup.id)
                      onCloseMenu()
                    }}
                  />
                )}
                {startup.actionNeeded === 'address_feedback' && onAddressToFeedback && (
                  <ActionItem
                    label="Address Feedback"
                    onClick={() => {
                      onAddressToFeedback(startup.id)
                      onCloseMenu()
                    }}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── FilterPanel ────────────────────────────────────────────────────────────

function FilterPanel({
  filters,
  onChange,
  options,
  onApply,
  onClear,
  onClose,
}: {
  filters: typeof EMPTY_FILTERS
  onChange: (filters: typeof EMPTY_FILTERS) => void
  options: {
    programs: string[]
    evaluationStages: string[]
    pocs: string[]
    startupSources: string[]
    startupStages: string[]
    createdByUsers: string[]
  }
  onApply: () => void
  onClear: () => void
  onClose: () => void
}) {
  const update = (key: keyof typeof EMPTY_FILTERS, value: string) => {
    onChange({ ...filters, [key]: value })
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />
      {/* Panel */}
      <div className="fixed top-0 right-0 h-full w-[380px] max-w-full bg-white border-l border-[#E8E8F0] shadow-xl z-50 flex flex-col animate-slide-in-right"
        style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E8F0]">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#4A4A68]" strokeWidth={1.5} />
            <h2 className="text-sm font-semibold text-[#1A1A2E]">Filters</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-[#9494B0] hover:text-[#64648C] hover:bg-[#F0F0F6] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Filter Fields */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <FilterSelect
            label="Program"
            value={filters.program}
            options={options.programs}
            onChange={(v) => update('program', v)}
          />
          <FilterSelect
            label="Evaluation Stage"
            value={filters.evaluationStage}
            options={options.evaluationStages}
            onChange={(v) => update('evaluationStage', v)}
          />
          <FilterSelect
            label="POC (Point of Contact)"
            value={filters.poc}
            options={options.pocs}
            onChange={(v) => update('poc', v)}
          />
          <FilterSelect
            label="Startup Source"
            value={filters.startupSource}
            options={options.startupSources}
            onChange={(v) => update('startupSource', v)}
          />
          <FilterSelect
            label="Startup Stage"
            value={filters.startupStage}
            options={options.startupStages}
            onChange={(v) => update('startupStage', v)}
          />
          <FilterSelect
            label="Created By"
            value={filters.createdBy}
            options={options.createdByUsers}
            onChange={(v) => update('createdBy', v)}
          />
          <div>
            <label className="block text-xs font-medium text-[#4A4A68] mb-1.5">Created At</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9494B0] pointer-events-none" strokeWidth={1.5} />
              <input
                type="date"
                value={filters.createdAt}
                onChange={(e) => update('createdAt', e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#E8E8F0] text-[#1A1A2E] focus:outline-none focus:border-[#4726EA]/50 focus:ring-1 focus:ring-[#4726EA]/25 transition-colors bg-white"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 flex items-center gap-3 px-5 py-4 border-t border-[#E8E8F0]">
          <button
            onClick={onClear}
            className="flex-1 px-4 py-2.5 rounded-lg border border-[#E8E8F0] text-sm font-medium text-[#4A4A68] hover:bg-[#F7F8FB] transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={onApply}
            className="flex-1 px-4 py-2.5 rounded-lg bg-[#4726EA] text-white text-sm font-medium hover:bg-[#3B1ED4] transition-colors"
          >
            Apply
          </button>
        </div>
      </div>
    </>
  )
}

// ─── FilterSelect ───────────────────────────────────────────────────────────

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-[#4A4A68] mb-1.5">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] text-[#1A1A2E] focus:outline-none focus:border-[#4726EA]/50 focus:ring-1 focus:ring-[#4726EA]/25 transition-colors bg-white appearance-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239494B0' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 10px center',
          paddingRight: '36px',
        }}
      >
        <option value="">All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  )
}

// ─── StartupDetailPanel ─────────────────────────────────────────────────────

function StartupDetailPanel({
  startup,
  onClose,
  onViewFullPage,
}: {
  startup: ThesisStartup
  onClose: () => void
  onViewFullPage: () => void
}) {
  const stageColors = STAGE_COLOR[startup.stage] || STAGE_COLOR.Sourced
  const statusInfo = getStatusInfo(startup)

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />
      {/* Panel */}
      <div
        className="fixed top-0 right-0 h-full w-[420px] max-w-full bg-white border-l border-[#E8E8F0] shadow-xl z-50 flex flex-col"
        style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
      >
        {/* Header */}
        <div className="shrink-0 px-5 py-4 border-b border-[#E8E8F0]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-[#1A1A2E] truncate">
                {startup.name}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${stageColors.text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${stageColors.dot}`} />
                  {startup.stage}
                </span>
                {statusInfo && (
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${statusInfo.className}`}>
                    {statusInfo.label}
                  </span>
                )}
                {startup.is_funded && (
                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#0D9488]/10 text-[#0D9488]">
                    Funded
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="shrink-0 p-1.5 rounded-md text-[#9494B0] hover:text-[#64648C] hover:bg-[#F0F0F6] transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Key Info */}
          <div className="space-y-3">
            <DetailRow label="Current Stage" value={startup.stage} />
            <DetailRow label="Assigned EIR" value={startup.eirName} />
            <DetailRow label="Last Activity" value={formatRelativeDate(startup.lastActionDate)} />
            <DetailRow
              label="Founder Signal Score"
              value={
                <span
                  className={`text-sm font-semibold tabular-nums ${
                    startup.founderSignalScore >= 85
                      ? 'text-[#059669]'
                      : startup.founderSignalScore >= 70
                        ? 'text-[#D97706]'
                        : 'text-[#9494B0]'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {startup.founderSignalScore}
                </span>
              }
            />
          </div>

          <div className="h-px bg-[#F0F0F6]" />

          {/* Additional Details */}
          <div className="space-y-3">
            <DetailRow label="Program" value={startup.program} />
            <DetailRow label="Evaluation Stage" value={startup.evaluationStage} />
            <DetailRow label="POC" value={startup.poc} />
            <DetailRow label="Startup Source" value={startup.startupSource} />
            <DetailRow label="Startup Stage" value={startup.startupStage} />
            <DetailRow label="Sector" value={startup.sector} />
            <DetailRow label="Created By" value={startup.createdBy} />
            <DetailRow label="Created At" value={startup.createdAt} />
          </div>

          {/* ─── Investment Summary (funded startups only) ──── */}
          {startup.is_funded && (
            <>
              <div className="h-px bg-[#F0F0F6]" />
              <div>
                <div className="flex items-center gap-1.5 mb-3">
                  <IndianRupee className="w-3.5 h-3.5 text-[#0D9488]" strokeWidth={1.5} />
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#0D9488]">
                    Investment Summary
                  </h3>
                </div>
                <div className="rounded-lg border border-[#0D9488]/20 bg-[#0D9488]/[0.04] px-3.5 py-3 space-y-2.5">
                  {startup.investment_stage && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64648C]">Investment Stage</span>
                      <span className="text-sm font-medium text-[#1A1A2E] capitalize">
                        {startup.investment_stage}
                      </span>
                    </div>
                  )}
                  {startup.investment_amount != null && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64648C]">Amount Invested</span>
                      <span
                        className="text-sm font-semibold text-[#0D9488] tabular-nums"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {formatINR(startup.investment_amount)}
                      </span>
                    </div>
                  )}
                  {startup.investment_date && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64648C]">Investment Date</span>
                      <span className="text-sm text-[#1A1A2E]">
                        {new Date(startup.investment_date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  )}
                  {startup.top_line_revenue != null && startup.top_line_revenue > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64648C]">Top-Line Revenue</span>
                      <span
                        className="text-sm font-medium text-[#1A1A2E] tabular-nums"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {formatINR(startup.top_line_revenue)}
                      </span>
                    </div>
                  )}

                  {/* Revenue Streams */}
                  {startup.revenue_streams.length > 0 && (
                    <div className="pt-1">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-1.5">
                        Revenue Streams
                      </p>
                      <div className="space-y-1.5">
                        {startup.revenue_streams.map((rs, i) => {
                          const typeLabels: Record<string, string> = {
                            operator_vc: 'Operator VC',
                            value_add: 'Value Add',
                            mentor_equity: 'Mentor Equity',
                            invoice_equity: 'Invoice Equity',
                          }
                          return (
                            <div key={i} className="flex items-center justify-between">
                              <span className="text-xs text-[#64648C]">
                                {typeLabels[rs.type] || rs.type}
                              </span>
                              <span
                                className="text-xs font-medium text-[#1A1A2E] tabular-nums"
                                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                              >
                                {formatINR(rs.amount)}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Mentors */}
                  {startup.mentors.length > 0 && (
                    <div className="pt-1">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-1.5">
                        Mentors ({startup.mentors.length})
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {startup.mentors.map((m) => (
                          <span
                            key={m.id}
                            className="inline-flex items-center gap-1 text-xs text-[#4A4A68] bg-white px-2 py-1 rounded-md border border-[#E8E8F0]"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#F0F0F6] flex items-center justify-center shrink-0">
                              <span className="text-[8px] font-bold text-[#64648C]">
                                {m.name.split(' ').map((w) => w[0]).join('')}
                              </span>
                            </span>
                            {m.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {startup.mentor_equity_value != null && startup.mentor_equity_value > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64648C]">Mentor Equity Value</span>
                      <span
                        className="text-xs font-medium text-[#7C3AED] tabular-nums"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {formatINR(startup.mentor_equity_value)}
                      </span>
                    </div>
                  )}

                  {/* Follow-on */}
                  {startup.follow_on_received && startup.follow_on_amount != null && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64648C]">Follow-on Funding</span>
                      <span
                        className="text-xs font-semibold text-[#059669] tabular-nums"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {formatINR(startup.follow_on_amount)}
                      </span>
                    </div>
                  )}

                  {/* Exit */}
                  {startup.exit_status === 'exited' && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64648C]">Exit Amount</span>
                      <span
                        className="text-xs font-semibold text-[#059669] tabular-nums"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {startup.exit_amount != null ? formatINR(startup.exit_amount) : '—'}
                      </span>
                    </div>
                  )}
                  {startup.exit_status && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64648C]">Exit Status</span>
                      <span className={`text-xs font-medium capitalize ${
                        startup.exit_status === 'exited' ? 'text-[#059669]' : 'text-[#2665F1]'
                      }`}>
                        {startup.exit_status}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* AI Thesis Summary */}
          {startup.aiThesisSummary && (
            <>
              <div className="h-px bg-[#F0F0F6]" />
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-2">
                  AI Thesis Summary
                </h3>
                <p className="text-sm text-[#4A4A68] leading-relaxed">
                  {startup.aiThesisSummary}
                </p>
              </div>
            </>
          )}

          {/* TO Feedback */}
          {startup.toFeedback && (
            <div className="rounded-lg border border-[#D97706]/20 bg-[#D97706]/[0.04] px-3.5 py-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#D97706] mb-1.5">
                TO Feedback
              </h3>
              <p className="text-sm text-[#4A4A68] leading-relaxed">
                {startup.toFeedback}
              </p>
            </div>
          )}

          {/* Next Step */}
          {startup.nextStep && (
            <>
              <div className="h-px bg-[#F0F0F6]" />
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-2">
                  Next Step
                </h3>
                <p className="text-sm text-[#4A4A68]">{startup.nextStep}</p>
              </div>
            </>
          )}

          {/* Recent Activity */}
          <div className="h-px bg-[#F0F0F6]" />
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-2">
              Recent Activity
            </h3>
            <div className="space-y-2">
              <ActivityEntry
                label={`Last action on ${startup.lastActionDate}`}
                detail={startup.nextStep}
              />
              <ActivityEntry
                label={`In ${startup.stage} for ${startup.daysInStage} day${startup.daysInStage !== 1 ? 's' : ''}`}
                detail={startup.stagnationAlert ? 'Stagnation alert triggered' : undefined}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 px-5 py-4 border-t border-[#E8E8F0]">
          <button
            onClick={onViewFullPage}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#4726EA] text-white text-sm font-medium hover:bg-[#3B1ED4] transition-colors"
          >
            <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
            View Full Startup Page
          </button>
        </div>
      </div>
    </>
  )
}

// ─── Sub-components ─────────────────────────────────────────────────────────

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-xs text-[#9494B0] shrink-0">{label}</span>
      <span className="text-sm text-[#1A1A2E] text-right">{value}</span>
    </div>
  )
}

function ActivityEntry({ label, detail }: { label: string; detail?: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="w-1.5 h-1.5 rounded-full bg-[#E8E8F0] mt-1.5 shrink-0" />
      <div>
        <p className="text-xs text-[#4A4A68]">{label}</p>
        {detail && <p className="text-xs text-[#9494B0] mt-0.5">{detail}</p>}
      </div>
    </div>
  )
}

function ActionItem({
  label,
  icon,
  className,
  onClick,
}: {
  label: string
  icon?: React.ReactNode
  className?: string
  onClick: () => void
}) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      className={`w-full text-left px-3.5 py-2 text-sm transition-colors flex items-center gap-2 ${
        className || 'text-[#4A4A68] hover:bg-[#F7F8FB]'
      }`}
    >
      {icon}
      {label}
    </button>
  )
}

