import { useState, useMemo, useRef, useEffect } from 'react'
import {
  List,
  LayoutGrid,
  ChevronUp,
  ChevronDown,
  ChevronRight,
  ChevronsRight,
  Inbox,
  X,
  Search as SearchIcon,
  Filter,
  SlidersHorizontal,
  Check,
  ArrowRightLeft,
  Plus,
} from 'lucide-react'
import type {
  PipelineStartupManagementProps,
  PipelineStartup,
  ActiveFilters,
  ViewMode,
  SourceType,
  EvaluationStage,
  StartupStage,
} from '@/../product/sections/pipeline-and-startup-management/types'
import { StartupDrawer } from './StartupDrawer'
import { FilterDrawer } from './FilterDrawer'
import type { StartupDrawerDetail } from '@/../product/sections/pipeline-and-startup-management/types'

/* ─── Evaluation Stage System (primary pipeline stages) ─── */

const EVAL_ORDER: EvaluationStage[] = [
  'application-received',
  'initial-screening',
  'mentor-call',
  'due-diligence',
  'fund-deployment',
  'rejected',
  'on-hold',
]

const EVAL_NAMES: Record<EvaluationStage, string> = {
  'application-received': 'Application Received',
  'initial-screening': 'Initial Screening',
  'mentor-call': 'Mentor Call',
  'due-diligence': 'Due Diligence',
  'fund-deployment': 'Fund Deployment',
  rejected: 'Rejected',
  'on-hold': 'On Hold',
}

const EVAL_COLORS: Record<EvaluationStage, { bg: string; text: string; dot: string }> = {
  'application-received': { bg: 'bg-[#2665F1]/[0.08]', text: 'text-[#2665F1]', dot: 'bg-[#2665F1]' },
  'initial-screening': { bg: 'bg-[#2665F1]/[0.08]', text: 'text-[#2665F1]', dot: 'bg-[#2665F1]' },
  'mentor-call': { bg: 'bg-[#2665F1]/[0.08]', text: 'text-[#2665F1]', dot: 'bg-[#2665F1]' },
  'due-diligence': { bg: 'bg-[#2665F1]/[0.08]', text: 'text-[#2665F1]', dot: 'bg-[#2665F1]' },
  'fund-deployment': { bg: 'bg-[#059669]/[0.08]', text: 'text-[#059669]', dot: 'bg-[#059669]' },
  rejected: { bg: 'bg-[#DC2626]/[0.08]', text: 'text-[#DC2626]', dot: 'bg-[#DC2626]' },
  'on-hold': { bg: 'bg-[#2665F1]/[0.08]', text: 'text-[#2665F1]', dot: 'bg-[#2665F1]' },
}

/* ─── Source labels ─── */

const SOURCE_LABELS: Record<SourceType, string> = {
  eir: 'EIR',
  'website-inbound': 'Website',
  'core-team': 'Core Team',
  scout: 'Scout',
  'ib-partnership': 'IB Partnership',
  program: 'Program',
  others: 'Others',
}

const SOURCE_STYLE = { bg: 'bg-[#E9F0FE]', text: 'text-[#545963]' }

/* ─── Startup Stage labels ─── */

const STARTUP_STAGE_LABELS: Record<StartupStage, string> = {
  idea: 'Idea',
  mvp: 'MVP',
  'early-traction': 'Early Traction',
  growth: 'Growth',
  acceleration: 'Acceleration',
  'pre-revenue': 'Pre-Revenue',
  'pre-product': 'Pre-Product',
}

/* ─── Avatar color palette (muted, stage-independent) ─── */

const AVATAR_COLORS = [
  'bg-[#2665F1]',
  'bg-[#7C3AED]',
  'bg-[#0D9488]',
  'bg-[#4726EA]',
  'bg-[#9494B0]',
  'bg-[#D97706]',
  'bg-[#059669]',
]

function getAvatarColor(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

/* ─── Kanban constants ─── */

const KANBAN_BATCH_SIZE = 20

/** Pure helper — advance through primary flow only */
function getNextStage(current: EvaluationStage): EvaluationStage | null {
  const advanceOrder: EvaluationStage[] = ['application-received', 'initial-screening', 'mentor-call', 'due-diligence', 'fund-deployment']
  const idx = advanceOrder.indexOf(current)
  return idx >= 0 && idx < advanceOrder.length - 1 ? advanceOrder[idx + 1] : null
}

/* ─── Column / Sort definitions ─── */

type SortKey = 'name' | 'evaluationStage' | 'daysInStage' | 'founderSignalScore' | 'source'
type SortDir = 'asc' | 'desc'

type ColumnId = 'stage' | 'program' | 'source' | 'startupStage' | 'eir' | 'thesis' | 'referredBy' | 'poc' | 'daysInStage' | 'signal' | 'actions'

interface ColumnDef {
  id: ColumnId
  label: string
  sortKey: SortKey | null
  align: 'left' | 'right'
  defaultVisible: boolean
}

const ALL_COLUMNS: ColumnDef[] = [
  { id: 'stage', label: 'Stage', sortKey: 'evaluationStage', align: 'left', defaultVisible: true },
  { id: 'program', label: 'Program', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'source', label: 'Source', sortKey: 'source', align: 'left', defaultVisible: true },
  { id: 'startupStage', label: 'Startup Stage', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'eir', label: 'EIR', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'thesis', label: 'Thesis', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'referredBy', label: 'Referred By', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'poc', label: 'POC', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'daysInStage', label: 'Days in Stage', sortKey: 'daysInStage', align: 'right', defaultVisible: true },
  { id: 'signal', label: 'Signal', sortKey: 'founderSignalScore', align: 'right', defaultVisible: true },
  { id: 'actions', label: '', sortKey: null, align: 'right', defaultVisible: true },
]

/* ─── Main component ─── */

interface PipelineDashboardProps extends PipelineStartupManagementProps {
  drawerDetail?: StartupDrawerDetail | null
}

export function PipelineDashboard({
  startups,
  programs,
  contacts,
  theses,
  drawerDetail,
  onStartupClick,
  onNavigateToStartup,
  onDrawerClose,
  onFilterChange,
  onAdvanceStage,
  onMoveToStage,
  onViewModeChange,
  onSortChange,
  onAddStartup,
}: PipelineDashboardProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({})
  const [sortKey, setSortKey] = useState<SortKey>('daysInStage')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [showDrawer, setShowDrawer] = useState(false)
  const [stagePickerOpen, setStagePickerOpen] = useState<string | null>(null)
  const [showFilterDrawer, setShowFilterDrawer] = useState(false)

  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [showDisplayMenu, setShowDisplayMenu] = useState(false)
  const [visibleColumns, setVisibleColumns] = useState<Set<ColumnId>>(
    new Set(ALL_COLUMNS.filter((c) => c.defaultVisible).map((c) => c.id))
  )
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  const [showAddStartupModal, setShowAddStartupModal] = useState(false)
  const [columnLoadCounts, setColumnLoadCounts] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {}
    EVAL_ORDER.forEach((stage) => { initial[stage] = KANBAN_BATCH_SIZE })
    return initial
  })

  const searchInputRef = useRef<HTMLInputElement>(null)
  const displayMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (displayMenuRef.current && !displayMenuRef.current.contains(e.target as Node)) setShowDisplayMenu(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    if (showSearch && searchInputRef.current) searchInputRef.current.focus()
  }, [showSearch])

  // Reset kanban load counts when filters/search change
  useEffect(() => {
    const reset: Record<string, number> = {}
    EVAL_ORDER.forEach((stage) => { reset[stage] = KANBAN_BATCH_SIZE })
    setColumnLoadCounts(reset)
  }, [activeFilters, searchQuery])

  const loadMoreInColumn = (stageId: string) => {
    setColumnLoadCounts((prev) => ({
      ...prev,
      [stageId]: (prev[stageId] || KANBAN_BATCH_SIZE) + KANBAN_BATCH_SIZE,
    }))
  }

  const handleViewModeChange = (mode: ViewMode) => { setViewMode(mode); onViewModeChange?.(mode) }

  const handleFilterChange = (filters: ActiveFilters) => { setActiveFilters(filters); onFilterChange?.(filters) }

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      const newDir = sortDir === 'asc' ? 'desc' : 'asc'
      setSortDir(newDir)
      onSortChange?.(key, newDir)
    } else {
      const newDir = key === 'name' ? 'asc' : 'desc'
      setSortKey(key)
      setSortDir(newDir)
      onSortChange?.(key, newDir)
    }
  }

  const handleStartupClick = (id: string) => { setShowDrawer(true); onStartupClick?.(id) }
  const handleDrawerClose = () => { setShowDrawer(false); onDrawerClose?.() }

  const clearFilters = () => handleFilterChange({})
  const hasFilters = !!(
    activeFilters.evaluationStage ||
    activeFilters.program ||
    activeFilters.poc ||
    activeFilters.source ||
    activeFilters.startupStage ||
    activeFilters.createdBy ||
    activeFilters.createdAtFrom ||
    activeFilters.createdAtTo ||
    activeFilters.thesisName
  )

  const activeFilterCount = [
    activeFilters.evaluationStage,
    activeFilters.program,
    activeFilters.poc,
    activeFilters.source,
    activeFilters.startupStage,
    activeFilters.createdBy,
    activeFilters.createdAtFrom || activeFilters.createdAtTo,
    activeFilters.thesisName,
  ].filter(Boolean).length

  /* ─── Filter ─── */
  const filteredStartups = useMemo(() => {
    return startups.filter((s) => {
      if (activeFilters.evaluationStage && s.evaluationStage !== activeFilters.evaluationStage) return false
      if (activeFilters.program && s.program !== activeFilters.program) return false
      if (activeFilters.poc && s.poc !== activeFilters.poc) return false
      if (activeFilters.source && s.source !== activeFilters.source) return false
      if (activeFilters.startupStage && s.startupStage !== activeFilters.startupStage) return false
      if (activeFilters.createdBy && s.createdBy !== activeFilters.createdBy) return false
      if (activeFilters.thesisName && s.thesisName !== activeFilters.thesisName) return false
      if (activeFilters.createdAtFrom && s.createdAt < activeFilters.createdAtFrom) return false
      if (activeFilters.createdAtTo && s.createdAt > activeFilters.createdAtTo + 'T23:59:59Z') return false
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        if (
          !s.name.toLowerCase().includes(q) &&
          !s.sector.toLowerCase().includes(q) &&
          !s.assignedEirName.toLowerCase().includes(q) &&
          !s.thesisName.toLowerCase().includes(q) &&
          !s.program.toLowerCase().includes(q)
        ) return false
      }
      return true
    })
  }, [startups, activeFilters, searchQuery])

  /* ─── Sort ─── */
  const sortedStartups = useMemo(() => {
    return [...filteredStartups].sort((a, b) => {
      let cmp = 0
      switch (sortKey) {
        case 'name': cmp = a.name.localeCompare(b.name); break
        case 'evaluationStage': cmp = EVAL_ORDER.indexOf(a.evaluationStage) - EVAL_ORDER.indexOf(b.evaluationStage); break
        case 'daysInStage': cmp = a.daysInStage - b.daysInStage; break
        case 'founderSignalScore': cmp = a.founderSignalScore - b.founderSignalScore; break
        case 'source': cmp = (SOURCE_LABELS[a.source] || '').localeCompare(SOURCE_LABELS[b.source] || ''); break
      }
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filteredStartups, sortKey, sortDir])

  /* ─── Kanban grouping by evaluation stage ─── */
  const kanbanColumns = useMemo(() => {
    return EVAL_ORDER.map((stageId) => ({
      stageId,
      stageName: EVAL_NAMES[stageId],
      startups: filteredStartups.filter((s) => s.evaluationStage === stageId),
    }))
  }, [filteredStartups])

  /* ─── Column visibility ─── */
  const toggleColumn = (colId: ColumnId) => {
    setVisibleColumns((prev) => {
      const next = new Set(prev)
      if (next.has(colId)) next.delete(colId)
      else next.add(colId)
      return next
    })
  }

  const activeColumns = ALL_COLUMNS.filter((c) => visibleColumns.has(c.id))

  /* ─── Row selection ─── */
  const toggleRowSelection = (id: string) => {
    setSelectedRows((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleSelectAll = () => {
    if (selectedRows.size === sortedStartups.length) setSelectedRows(new Set())
    else setSelectedRows(new Set(sortedStartups.map((s) => s.id)))
  }

  const clearSelection = () => setSelectedRows(new Set())
  const allSelected = sortedStartups.length > 0 && selectedRows.size === sortedStartups.length
  const someSelected = selectedRows.size > 0 && !allSelected

  return (
    <div className="h-full flex flex-col" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Top controls */}
      <div className="px-4 lg:px-6 pt-4 pb-3 space-y-3 border-b border-[#E9F0FE] bg-white/80 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-semibold text-[#383c44] tracking-tight">Companies</h2>
            <span
              className="text-[11px] font-medium text-[#545963] tabular-nums"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {filteredStartups.length}/{startups.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Search toggle */}
            <button
              onClick={() => { setShowSearch(!showSearch); if (showSearch) setSearchQuery('') }}
              className={`p-1.5 rounded-lg transition-colors ${
                showSearch || searchQuery
                  ? 'bg-[#04263f] text-white'
                  : 'text-[#545963] hover:text-[#383c44] hover:bg-[#E9F0FE]'
              }`}
              title="Search"
            >
              <SearchIcon className="w-4 h-4" strokeWidth={1.5} />
            </button>

            {/* Display (column visibility) */}
            <div className="relative" ref={displayMenuRef}>
              <button
                onClick={() => setShowDisplayMenu(!showDisplayMenu)}
                className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                  showDisplayMenu
                    ? 'bg-[#04263f] text-white border-[#04263f]'
                    : 'text-[#545963] border-[#E9F0FE] hover:border-[#04263f]/30 bg-white'
                }`}
                title="Toggle columns"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span className="hidden sm:inline">Display</span>
              </button>
              {showDisplayMenu && (
                <div className="absolute right-0 top-full mt-1 z-30 w-52 bg-white border border-[#E9F0FE] rounded-lg shadow-lg py-1.5">
                  <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#545963]">
                    Toggle Columns
                  </p>
                  {ALL_COLUMNS.filter((c) => c.id !== 'actions').map((col) => (
                    <button
                      key={col.id}
                      onClick={() => toggleColumn(col.id)}
                      className="w-full text-left px-3 py-1.5 text-xs text-[#545963] hover:bg-[#E9F0FE] transition-colors flex items-center gap-2"
                    >
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          visibleColumns.has(col.id)
                            ? 'bg-[#04263f] border-[#04263f]'
                            : 'border-[#d0d8e0] bg-white'
                        }`}
                      >
                        {visibleColumns.has(col.id) && <Check className="w-3 h-3 text-white" strokeWidth={2.5} />}
                      </span>
                      {col.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Filter drawer toggle */}
            <button
              onClick={() => setShowFilterDrawer(true)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                hasFilters
                  ? 'bg-[#04263f] text-white border-[#04263f]'
                  : 'bg-white text-[#545963] border-[#E9F0FE] hover:border-[#04263f]/30'
              }`}
            >
              <Filter className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Filters</span>
              {activeFilterCount > 0 && (
                <span className="ml-0.5 w-4 h-4 rounded-full bg-white/20 text-[10px] font-bold flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* View toggle */}
            <div className="flex items-center gap-0.5 bg-[#E9F0FE]/60 rounded-lg p-0.5">
              <button
                onClick={() => handleViewModeChange('list')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                  viewMode === 'list'
                    ? 'bg-white text-[#383c44] shadow-sm'
                    : 'text-[#545963] hover:text-[#383c44]'
                }`}
              >
                <List className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span className="hidden sm:inline">List</span>
              </button>
              <button
                onClick={() => handleViewModeChange('kanban')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                  viewMode === 'kanban'
                    ? 'bg-white text-[#383c44] shadow-sm'
                    : 'text-[#545963] hover:text-[#383c44]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span className="hidden sm:inline">Board</span>
              </button>
            </div>

            {/* Add Startup — far right */}
            {onAddStartup && (
              <button
                onClick={() => setShowAddStartupModal(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                <span className="hidden sm:inline">Add Startup</span>
              </button>
            )}
          </div>
        </div>

        {/* Thesis quick-filter chips */}
        {theses && theses.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-1 px-1" style={{ scrollbarWidth: 'none' }}>
            {theses.map((thesis) => {
              const isActive = activeFilters.thesisName === thesis
              return (
                <button
                  key={thesis}
                  onClick={() => {
                    const next = isActive ? { ...activeFilters, thesisName: undefined } : { ...activeFilters, thesisName: thesis }
                    handleFilterChange(next)
                  }}
                  className={`shrink-0 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#04263f] text-white'
                      : 'text-[#545963] bg-[#E9F0FE]/50 hover:bg-[#E9F0FE] hover:text-[#383c44]'
                  }`}
                >
                  {thesis}
                </button>
              )
            })}
          </div>
        )}

        {/* Search bar (expandable) */}
        {showSearch && (
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg border border-[#E9F0FE] bg-white focus-within:ring-2 focus-within:ring-[#04263f]/20 focus-within:border-[#04263f]/30">
              <SearchIcon className="w-3.5 h-3.5 text-[#545963] shrink-0" strokeWidth={1.5} />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search by name, sector, EIR, thesis, or program..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 text-xs text-[#383c44] placeholder:text-[#545963]/60 outline-none bg-transparent"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-[#545963] hover:text-[#383c44]">
                  <X className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bulk actions bar */}
      {selectedRows.size > 0 && (
        <div className="px-4 lg:px-6 py-2.5 bg-[#E9F0FE] border-b border-[#04263f]/15 flex items-center gap-3">
          <span className="text-xs font-semibold text-[#04263f]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {selectedRows.size} selected
          </span>
          <div className="flex items-center gap-1.5 ml-auto">
            <button
              onClick={() => { selectedRows.forEach((id) => onAdvanceStage?.(id)); clearSelection() }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-[#545963] bg-white border border-[#E9F0FE] hover:bg-[#04263f] hover:text-white hover:border-[#04263f] transition-colors"
            >
              <ChevronsRight className="w-3 h-3" strokeWidth={2} />
              Advance
            </button>
            <button
              onClick={() => { selectedRows.forEach((id) => onMoveToStage?.(id, 'initial-screening')); clearSelection() }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-[#545963] bg-white border border-[#E9F0FE] hover:bg-[#E9F0FE] transition-colors"
            >
              <ArrowRightLeft className="w-3 h-3" strokeWidth={1.5} />
              Move to Stage
            </button>
            <button
              onClick={clearSelection}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-[#545963] hover:text-[#383c44] transition-colors"
            >
              <X className="w-3 h-3" strokeWidth={2} />
              Deselect
            </button>
          </div>
        </div>
      )}

      {/* Content */}
      <div className={`flex-1 ${viewMode === 'kanban' && filteredStartups.length > 0 ? 'overflow-hidden' : 'overflow-auto'}`}>
        {filteredStartups.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center px-4">
            <div className="w-12 h-12 rounded-xl bg-[#E9F0FE] flex items-center justify-center mb-3">
              <Inbox className="w-6 h-6 text-[#545963]" strokeWidth={1.5} />
            </div>
            <p className="text-sm font-medium text-[#383c44]">No companies match your filters</p>
            <p className="text-xs text-[#545963] mt-1 mb-3">Try adjusting your filter criteria</p>
            <button onClick={clearFilters} className="text-xs font-medium text-[#04263f] underline underline-offset-2 hover:no-underline">
              Clear all filters
            </button>
          </div>
        ) : viewMode === 'list' ? (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full" style={{ minWidth: `${280 + activeColumns.length * 130}px` }}>
                <thead>
                  <tr className="border-b border-[#E9F0FE]">
                    <th className="sticky left-0 z-10 bg-white px-3 pl-5 lg:pl-6 py-2.5 text-left" style={{ boxShadow: '4px 0 6px -4px rgba(0,0,0,0.06)' }}>
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={toggleSelectAll}
                          className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${
                            allSelected ? 'bg-[#04263f] border-[#04263f]'
                              : someSelected ? 'bg-[#04263f]/40 border-[#04263f]'
                              : 'border-[#d0d8e0] bg-white hover:border-[#545963]'
                          }`}
                        >
                          {(allSelected || someSelected) && <Check className="w-3 h-3 text-white" strokeWidth={2.5} />}
                        </button>
                        <span
                          className="text-[10px] font-semibold uppercase tracking-wider text-[#545963] cursor-pointer hover:text-[#383c44] select-none inline-flex items-center gap-0.5"
                          onClick={() => handleSort('name')}
                        >
                          Company
                          {sortKey === 'name' && (sortDir === 'asc' ? <ChevronUp className="w-3 h-3" strokeWidth={2} /> : <ChevronDown className="w-3 h-3" strokeWidth={2} />)}
                        </span>
                      </div>
                    </th>
                    {activeColumns.map((col) => (
                      <th
                        key={col.id}
                        className={`px-3 py-2.5 text-${col.align} text-[10px] font-semibold uppercase tracking-wider text-[#545963] ${col.sortKey ? 'cursor-pointer hover:text-[#383c44] select-none' : ''} ${col.id === 'actions' ? 'pr-5 lg:pr-6' : ''}`}
                        onClick={col.sortKey ? () => handleSort(col.sortKey!) : undefined}
                      >
                        <span className="inline-flex items-center gap-0.5">
                          {col.label}
                          {col.sortKey && sortKey === col.sortKey && (sortDir === 'asc' ? <ChevronUp className="w-3 h-3" strokeWidth={2} /> : <ChevronDown className="w-3 h-3" strokeWidth={2} />)}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sortedStartups.map((startup) => {
                    const isSelected = selectedRows.has(startup.id)
                    return (
                      <tr
                        key={startup.id}
                        className={`group border-b border-[#E9F0FE] transition-colors cursor-pointer ${
                          isSelected ? 'bg-[#E9F0FE]/60' : 'hover:bg-[#E9F0FE]/40'
                        }`}
                        onClick={() => handleStartupClick(startup.id)}
                      >
                        <td
                          className={`sticky left-0 z-10 pl-5 lg:pl-6 pr-3 py-3 max-w-[260px] ${
                            isSelected ? 'bg-[#F2F6FE]' : 'bg-white'
                          } group-hover:bg-[#F5F8FF]`}
                          style={{ boxShadow: '4px 0 6px -4px rgba(0,0,0,0.06)' }}
                        >
                          <div className="flex items-center gap-2.5">
                            <button
                              onClick={(e) => { e.stopPropagation(); toggleRowSelection(startup.id) }}
                              className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${
                                isSelected ? 'bg-[#04263f] border-[#04263f]' : 'border-[#d0d8e0] bg-white hover:border-[#545963]'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3 text-white" strokeWidth={2.5} />}
                            </button>
                            <div className={`w-8 h-8 rounded-full ${getAvatarColor(startup.name)} flex items-center justify-center shrink-0`}>
                              <span className="text-[11px] font-bold text-white leading-none">{startup.name.charAt(0).toUpperCase()}</span>
                            </div>
                            <div className="min-w-0">
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#383c44] truncate group-hover:underline underline-offset-2 decoration-[#E9F0FE]">{startup.name}</p>
                                <p className="text-[11px] text-[#545963] truncate">{startup.sector}</p>
                              </div>
                            </div>
                          </div>
                        </td>
                        {activeColumns.map((col) => (
                          <td key={col.id} className={`px-3 py-3 ${col.align === 'right' ? 'text-right' : ''} ${col.id === 'actions' ? 'pr-5 lg:pr-6' : ''}`}>
                            {col.id === 'stage' && <EvalStageBadge stage={startup.evaluationStage} status={startup.status} />}
                            {col.id === 'program' && <span className="text-xs text-[#545963] max-w-[120px] truncate block">{startup.program}</span>}
                            {col.id === 'source' && <SourceBadge source={startup.source} />}
                            {col.id === 'startupStage' && <StartupStageBadge stage={startup.startupStage} />}
                            {col.id === 'eir' && <span className="text-xs text-[#545963]">{startup.assignedEirName}</span>}
                            {col.id === 'thesis' && <span className="text-xs text-[#545963] max-w-[130px] truncate block">{startup.thesisName}</span>}
                            {col.id === 'referredBy' && <span className="text-xs text-[#545963]">{startup.createdBy || '—'}</span>}
                            {col.id === 'poc' && <span className="text-xs text-[#545963]">{startup.poc || '—'}</span>}
                            {col.id === 'daysInStage' && <DaysInStageBadge days={startup.daysInStage} />}
                            {col.id === 'signal' && <SignalBadge score={startup.founderSignalScore} />}
                            {col.id === 'actions' && (
                              <div className="flex items-center gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                                {startup.status === 'Active' && getNextStage(startup.evaluationStage) && (
                                  <button
                                    onClick={() => onAdvanceStage?.(startup.id)}
                                    className="flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-[#545963] bg-[#E9F0FE] hover:bg-[#04263f] hover:text-white transition-colors"
                                    title={`Advance to ${EVAL_NAMES[getNextStage(startup.evaluationStage)!]}`}
                                  >
                                    <ChevronsRight className="w-3 h-3" strokeWidth={2} />
                                    Advance
                                  </button>
                                )}
                                <div className="relative">
                                  <button
                                    onClick={() => setStagePickerOpen(stagePickerOpen === startup.id ? null : startup.id)}
                                    className="p-1.5 rounded-md text-[#545963] hover:text-[#383c44] hover:bg-[#E9F0FE] transition-colors"
                                    title="Move to stage"
                                  >
                                    <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                  </button>
                                  {stagePickerOpen === startup.id && (
                                    <StagePicker
                                      currentStage={startup.evaluationStage}
                                      onSelect={(stageId) => { onMoveToStage?.(startup.id, stageId); setStagePickerOpen(null) }}
                                      onClose={() => setStagePickerOpen(null)}
                                    />
                                  )}
                                </div>
                              </div>
                            )}
                          </td>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile card list */}
            <div className="md:hidden divide-y divide-[#E9F0FE]">
              {sortedStartups.map((startup) => (
                <button
                  key={startup.id}
                  onClick={() => handleStartupClick(startup.id)}
                  className="w-full text-left px-4 py-3.5 transition-colors hover:bg-[#E9F0FE]/40"
                >
                  <div className="flex items-start gap-2.5 mb-1.5">
                    <div className={`w-9 h-9 rounded-full ${getAvatarColor(startup.name)} flex items-center justify-center shrink-0`}>
                      <span className="text-xs font-bold text-white leading-none">{startup.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#383c44] truncate">{startup.name}</p>
                        </div>
                        <SignalBadge score={startup.founderSignalScore} />
                      </div>
                      <p className="text-[11px] text-[#545963]">{startup.sector}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <EvalStageBadge stage={startup.evaluationStage} status={startup.status} />
                    <SourceBadge source={startup.source} />
                    <span className="text-[11px] text-[#545963]">{startup.program}</span>
                    <span className="ml-auto">
                      <DaysInStageBadge days={startup.daysInStage} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          /* ─── KANBAN VIEW ─── */
          <div className="flex gap-3 p-4 lg:p-5 overflow-x-auto h-full items-stretch">
            {kanbanColumns.map((col) => (
              <KanbanColumn
                key={col.stageId}
                stageId={col.stageId}
                stageName={col.stageName}
                allStartups={col.startups}
                loadedCount={columnLoadCounts[col.stageId] || KANBAN_BATCH_SIZE}
                onLoadMore={() => loadMoreInColumn(col.stageId)}
                onStartupClick={handleStartupClick}
                onAdvanceStage={onAdvanceStage}
                onMoveToStage={onMoveToStage}
                stagePickerOpen={stagePickerOpen}
                setStagePickerOpen={setStagePickerOpen}
              />
            ))}
          </div>
        )}
      </div>

      {/* Detail Drawer */}
      {showDrawer && drawerDetail && (
        <StartupDrawer startup={drawerDetail} onClose={handleDrawerClose} onNavigateToStartup={onNavigateToStartup} />
      )}

      {/* Filter Drawer */}
      <FilterDrawer
        open={showFilterDrawer}
        filters={activeFilters}
        programs={programs || []}
        contacts={contacts || []}
        theses={theses || []}
        onApply={handleFilterChange}
        onClear={clearFilters}
        onClose={() => setShowFilterDrawer(false)}
      />

      {/* Add Startup Modal */}
      {showAddStartupModal && onAddStartup && (
        <AddStartupModal
          theses={theses || []}
          programs={programs || []}
          onSave={(data) => {
            onAddStartup(data)
            setShowAddStartupModal(false)
          }}
          onClose={() => setShowAddStartupModal(false)}
        />
      )}
    </div>
  )
}

/* ─── Kanban Column (independent scroll + lazy load) ─── */

function KanbanColumn({
  stageId,
  stageName,
  allStartups,
  loadedCount,
  onLoadMore,
  onStartupClick,
  onAdvanceStage,
  onMoveToStage,
  stagePickerOpen,
  setStagePickerOpen,
}: {
  stageId: EvaluationStage
  stageName: string
  allStartups: PipelineStartup[]
  loadedCount: number
  onLoadMore: () => void
  onStartupClick: (id: string) => void
  onAdvanceStage?: (id: string) => void
  onMoveToStage?: (id: string, stageId: EvaluationStage) => void
  stagePickerOpen: string | null
  setStagePickerOpen: (id: string | null) => void
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const colors = EVAL_COLORS[stageId]
  const visibleStartups = allStartups.slice(0, loadedCount)
  const hasMore = loadedCount < allStartups.length

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el || !hasMore) return
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 100) {
      onLoadMore()
    }
  }

  return (
    <div className="w-60 lg:w-64 shrink-0 flex flex-col h-full min-h-0">
      {/* Sticky header — always visible above scroll area */}
      <div className="flex items-center justify-between mb-2.5 px-0.5 shrink-0">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#545963] uppercase tracking-wider">
          <span className={`w-2 h-2 rounded-full ${colors.dot}`} />
          {stageName}
        </span>
        <span
          className="text-[10px] font-bold tabular-nums text-[#545963] bg-[#E9F0FE] px-1.5 py-0.5 rounded"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {allStartups.length}
        </span>
      </div>

      {/* Scrollable card area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto min-h-0 space-y-2 pr-0.5"
        onScroll={handleScroll}
        style={{ scrollbarWidth: 'thin', scrollbarColor: '#d0d8e0 transparent' }}
      >
        {visibleStartups.map((startup) => (
          <div
            key={startup.id}
            className="group/card bg-white border border-[#E9F0FE] hover:border-[#04263f]/30 rounded-lg p-3 hover:shadow-sm transition-all cursor-pointer"
            onClick={() => onStartupClick(startup.id)}
          >
            {/* Row 1: Startup Name */}
            <div className="mb-1">
              <p className="text-sm font-semibold text-[#383c44] leading-tight truncate">{startup.name}</p>
            </div>

            {/* Row 2: Thesis • Program */}
            <p className="text-[11px] text-[#545963] mb-1.5 truncate">
              {startup.thesisName} <span className="text-[#545963]/40 mx-0.5">•</span> {startup.program}
            </p>

            {/* Row 3: Source */}
            <div className="mb-1.5">
              <SourceBadge source={startup.source} />
            </div>

            {/* Row 4: EIR (labeled) */}
            <p className="text-[11px] text-[#545963] mb-2">
              <span className="text-[#545963]/60 font-medium">EIR:</span> {startup.assignedEirName}
            </p>

            {/* Row 5: Days in Stage + AI Signal Score */}
            <div className="flex items-center justify-between">
              <DaysInStageBadge days={startup.daysInStage} />
              <SignalBadge score={startup.founderSignalScore} />
            </div>

            {/* Hover actions */}
            {startup.status === 'Active' && getNextStage(startup.evaluationStage) && (
              <div
                className="mt-2.5 pt-2.5 border-t border-[#E9F0FE] opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => onAdvanceStage?.(startup.id)}
                  className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-[11px] font-medium text-[#545963] bg-[#E9F0FE] hover:bg-[#04263f] hover:text-white transition-colors"
                >
                  <ChevronsRight className="w-3 h-3" strokeWidth={2} />
                  Advance
                </button>
                <div className="relative">
                  <button
                    onClick={() => setStagePickerOpen(stagePickerOpen === startup.id ? null : startup.id)}
                    className="p-1.5 rounded-md text-[#545963] hover:text-[#383c44] bg-[#E9F0FE] hover:bg-[#04263f]/20 transition-colors"
                    title="Move to stage"
                  >
                    <ChevronRight className="w-3 h-3" strokeWidth={2} />
                  </button>
                  {stagePickerOpen === startup.id && (
                    <StagePicker
                      currentStage={startup.evaluationStage}
                      onSelect={(toStage) => { onMoveToStage?.(startup.id, toStage); setStagePickerOpen(null) }}
                      onClose={() => setStagePickerOpen(null)}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Load status indicator */}
        {allStartups.length > 0 && (
          <div
            className="py-2.5 text-center text-[10px] font-medium text-[#545963]/70 tabular-nums"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Showing {Math.min(loadedCount, allStartups.length)} of {allStartups.length}
          </div>
        )}

        {allStartups.length === 0 && (
          <div className="flex items-center justify-center h-24 rounded-lg border border-dashed border-[#E9F0FE]">
            <span className="text-[11px] text-[#545963]">No companies</span>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── Sub-components ─── */

function EvalStageBadge({ stage, status }: { stage: EvaluationStage; status: string }) {
  const colors = EVAL_COLORS[stage]
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-semibold ${colors.bg} ${colors.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${getStatusDotColor(status)}`} />
      {EVAL_NAMES[stage]}
    </span>
  )
}

function SourceBadge({ source }: { source: SourceType }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${SOURCE_STYLE.bg} ${SOURCE_STYLE.text}`}>
      {SOURCE_LABELS[source]}
    </span>
  )
}

function StartupStageBadge({ stage }: { stage: StartupStage }) {
  return (
    <span className="text-xs text-[#545963]">
      {STARTUP_STAGE_LABELS[stage]}
    </span>
  )
}

function DaysInStageBadge({ days }: { days: number }) {
  return (
    <span
      className={`inline-flex items-center text-xs tabular-nums font-semibold ${
        days > 14 ? 'text-[#D97706]' : 'text-[#545963]'
      }`}
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      {days}d
    </span>
  )
}

function StagePicker({
  currentStage,
  onSelect,
  onClose,
}: {
  currentStage: EvaluationStage
  onSelect: (stageId: EvaluationStage) => void
  onClose: () => void
}) {
  return (
    <>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div className="absolute right-0 top-full mt-1 z-20 w-52 bg-white border border-[#E9F0FE] rounded-lg shadow-lg py-1">
        {EVAL_ORDER.filter((s) => s !== currentStage).map((stageId) => {
          const colors = EVAL_COLORS[stageId]
          return (
            <button
              key={stageId}
              onClick={() => onSelect(stageId)}
              className="w-full text-left px-3 py-1.5 text-xs text-[#545963] hover:bg-[#E9F0FE] transition-colors flex items-center gap-2"
            >
              <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
              {EVAL_NAMES[stageId]}
            </button>
          )
        })}
      </div>
    </>
  )
}

function SignalBadge({ score }: { score: number }) {
  return (
    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold tabular-nums text-[#545963] bg-[#E9F0FE]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
      {score}
    </span>
  )
}

function getStatusDotColor(status: string): string {
  switch (status) {
    case 'Active': return 'bg-[#059669]'
    case 'Rejected': return 'bg-[#DC2626]'
    case 'On Hold': return 'bg-[#D97706]'
    case 'Withdrawn': return 'bg-[#9494B0]'
    default: return 'bg-[#9494B0]'
  }
}

/* ─── Add Startup Modal ─── */

const SECTOR_OPTIONS = [
  'FinTech', 'HealthTech', 'Climate', 'SaaS', 'Consumer',
  'EdTech', 'AgriTech', 'Logistics', 'DeepTech', 'AI/ML',
]

const STARTUP_STAGE_OPTS = ['Idea', 'MVP', 'Early Traction', 'Growth', 'Acceleration', 'Pre-Revenue', 'Pre-Product']

const SOURCE_OPTIONS = ['EIR', 'Website', 'Core Team', 'Scout', 'IB Partnership', 'Program', 'Others']

function AddStartupModal({
  theses,
  programs,
  onSave,
  onClose,
}: {
  theses: string[]
  programs: string[]
  onSave: (data: {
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
  onClose: () => void
}) {
  const [name, setName] = useState('')
  const [sector, setSector] = useState('')
  const [thesisName, setThesisName] = useState(theses[0] || '')
  const [program, setProgram] = useState('')
  const [startupStage, setStartupStage] = useState('')
  const [source, setSource] = useState('')
  const [founderName, setFounderName] = useState('')
  const [founderContact, setFounderContact] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = (): boolean => {
    const errs: Record<string, string> = {}
    if (!name.trim()) errs.name = 'Startup name is required'
    if (!sector) errs.sector = 'Sector is required'
    if (!thesisName) errs.thesisName = 'Thesis is required'
    if (!program) errs.program = 'Program is required'
    if (!founderName.trim()) errs.founderName = 'Founder name is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    onSave({
      name: name.trim(),
      sector,
      thesisName,
      program,
      startupStage,
      source,
      founderName: founderName.trim(),
      founderContact: founderContact.trim(),
      notes: notes.trim(),
    })
  }

  const inputClass = (field?: string) =>
    `w-full px-3 py-2 text-sm rounded-lg border bg-white text-[#383c44] placeholder-[#545963]/60 outline-none focus:border-[#04263f]/50 focus:ring-1 focus:ring-[#04263f]/25 transition-colors ${
      field && errors[field] ? 'border-[#DC2626]' : 'border-[#E9F0FE]'
    }`

  const selectClass = (field?: string) =>
    `w-full px-3 py-2 text-sm rounded-lg border bg-white text-[#383c44] outline-none focus:border-[#04263f]/50 focus:ring-1 focus:ring-[#04263f]/25 transition-colors appearance-none ${
      field && errors[field] ? 'border-[#DC2626]' : 'border-[#E9F0FE]'
    }`

  return (
    <>
      <div className="fixed inset-0 bg-black/25 z-40" onClick={onClose} />
      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-[580px] max-h-[90vh] bg-white rounded-xl shadow-xl flex flex-col"
        style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E9F0FE]">
          <h3 className="text-sm font-semibold text-[#383c44]">Add Startup</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-[#545963] hover:text-[#383c44] hover:bg-[#E9F0FE] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Startup Details */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#545963] mb-3">
              Startup Details
            </h4>
            <div className="space-y-3">
              <ModalField label="Startup Name" required error={errors.name}>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter startup name"
                  className={inputClass('name')}
                />
              </ModalField>

              <div className="grid grid-cols-2 gap-3">
                <ModalField label="Sector" required error={errors.sector}>
                  <select value={sector} onChange={(e) => setSector(e.target.value)} className={selectClass('sector')}>
                    <option value="">Select sector</option>
                    {SECTOR_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </ModalField>

                <ModalField label="Thesis" required error={errors.thesisName}>
                  <select value={thesisName} onChange={(e) => setThesisName(e.target.value)} className={selectClass('thesisName')}>
                    <option value="">Select thesis</option>
                    {theses.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </ModalField>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ModalField label="Program" required error={errors.program}>
                  <select value={program} onChange={(e) => setProgram(e.target.value)} className={selectClass('program')}>
                    <option value="">Select program</option>
                    {programs.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </ModalField>

                <ModalField label="Startup Stage">
                  <select value={startupStage} onChange={(e) => setStartupStage(e.target.value)} className={selectClass()}>
                    <option value="">Select stage</option>
                    {STARTUP_STAGE_OPTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </ModalField>
              </div>

              <ModalField label="Source">
                <select value={source} onChange={(e) => setSource(e.target.value)} className={selectClass()}>
                  <option value="">Select source</option>
                  {SOURCE_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </ModalField>
            </div>
          </div>

          {/* Founder Information */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#545963] mb-3">
              Founder Information
            </h4>
            <div className="space-y-3">
              <ModalField label="Founder Name" required error={errors.founderName}>
                <input
                  type="text"
                  value={founderName}
                  onChange={(e) => setFounderName(e.target.value)}
                  placeholder="Full name"
                  className={inputClass('founderName')}
                />
              </ModalField>

              <ModalField label="Founder Contact">
                <input
                  type="text"
                  value={founderContact}
                  onChange={(e) => setFounderContact(e.target.value)}
                  placeholder="Email or phone"
                  className={inputClass()}
                />
              </ModalField>
            </div>
          </div>

          {/* Additional */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#545963] mb-3">
              Additional
            </h4>
            <ModalField label="Notes">
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional notes about this startup..."
                rows={3}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#E9F0FE] bg-white text-[#383c44] placeholder-[#545963]/60 outline-none focus:border-[#04263f]/50 focus:ring-1 focus:ring-[#04263f]/25 transition-colors resize-none"
              />
            </ModalField>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 px-6 py-4 border-t border-[#E9F0FE]">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#545963] border border-[#E9F0FE] hover:bg-[#E9F0FE] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-5 py-2.5 rounded-lg text-sm font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
          >
            Add Startup
          </button>
        </div>
      </div>
    </>
  )
}

function ModalField({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-[#545963] mb-1.5">
        {label}
        {required && <span className="text-[#DC2626] ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-[11px] text-[#DC2626] mt-1">{error}</p>}
    </div>
  )
}
