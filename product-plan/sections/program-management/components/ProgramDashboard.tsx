import { useState, useMemo } from 'react'
import {
  ArrowLeft,
  Plus,
  X,
  AlertTriangle,
  Calendar,
  Users,
  BarChart3,
  Download,
  Lock,
  ChevronRight,
  Search,
  Inbox,
  Pencil,
  ExternalLink,
  Clock,
  TrendingUp,
  Globe,
} from 'lucide-react'
import type {
  ProgramManagementProps,
  Program,
  ProgramApplication,
  CreateProgramFormData,
  SourceBreakdown,
  StageCount,
} from '@/../product/sections/program-management/types'

type View = 'list' | 'detail'
type AppFilter = { thesis?: string; stage?: string; source?: string }

/** Stages considered "in evaluation" (active pipeline, not terminal) */
const IN_EVALUATION_STAGES = [
  'Application Received',
  'Initial Screening',
  'Mentor Call',
  'Due Diligence',
]

const STAGE_COLORS: Record<string, { bg: string; text: string; bar: string }> = {
  'Application Received': {
    bg: 'bg-[#9494B0]/10',
    text: 'text-[#9494B0]',
    bar: '#9494B0',
  },
  'Initial Screening': {
    bg: 'bg-[#2665F1]/10',
    text: 'text-[#2665F1]',
    bar: '#2665F1',
  },
  'Mentor Call': {
    bg: 'bg-[#0D9488]/10',
    text: 'text-[#0D9488]',
    bar: '#0D9488',
  },
  'Due Diligence': {
    bg: 'bg-[#D97706]/10',
    text: 'text-[#D97706]',
    bar: '#D97706',
  },
  'Fund Deployment': {
    bg: 'bg-[#059669]/10',
    text: 'text-[#059669]',
    bar: '#059669',
  },
  Rejected: {
    bg: 'bg-[#DC2626]/10',
    text: 'text-[#DC2626]',
    bar: '#DC2626',
  },
  'On Hold': {
    bg: 'bg-[#7C3AED]/10',
    text: 'text-[#7C3AED]',
    bar: '#7C3AED',
  },
}

const SOURCE_COLORS: Record<string, { bar: string; dot: string }> = {
  'Direct Application': {
    bar: 'bg-[#1A1A2E]',
    dot: 'bg-[#1A1A2E]',
  },
  'Scout Submission': {
    bar: 'bg-[#D97706]',
    dot: 'bg-[#D97706]',
  },
  'IB Referral': {
    bar: 'bg-[#059669]',
    dot: 'bg-[#059669]',
  },
  'Program Application': {
    bar: 'bg-[#0D9488]',
    dot: 'bg-[#0D9488]',
  },
  'Manual Entry': {
    bar: 'bg-[#9494B0]',
    dot: 'bg-[#9494B0]',
  },
}

export function ProgramDashboard({
  programs,
  onProgramClick,
  onApplicationClick,
  onCreateProgram,
  onEditProgram,
  onCloseIntake,
  onExportSummary,
}: ProgramManagementProps) {
  const [view, setView] = useState<View>('list')
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingProgram, setEditingProgram] = useState<Program | null>(null)
  const [appFilters, setAppFilters] = useState<AppFilter>({})
  const [appSearch, setAppSearch] = useState('')

  const selectedProgram = programs.find((p) => p.id === selectedProgramId) ?? null

  const handleProgramClick = (id: string) => {
    setSelectedProgramId(id)
    setView('detail')
    setAppFilters({})
    setAppSearch('')
    onProgramClick?.(id)
  }

  const handleBack = () => {
    setView('list')
    setSelectedProgramId(null)
    setAppFilters({})
    setAppSearch('')
  }

  const handleCreate = (data: CreateProgramFormData) => {
    onCreateProgram?.(data)
    setShowCreateModal(false)
  }

  const handleEdit = (data: CreateProgramFormData) => {
    if (editingProgram) {
      onEditProgram?.(editingProgram.id, data)
      setEditingProgram(null)
    }
  }

  return (
    <div className="h-full flex flex-col" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {view === 'list' ? (
        <ProgramList
          programs={programs}
          onProgramClick={handleProgramClick}
          onCreateClick={() => setShowCreateModal(true)}
        />
      ) : selectedProgram ? (
        <ProgramDetail
          program={selectedProgram}
          filters={appFilters}
          search={appSearch}
          onBack={handleBack}
          onFilterChange={setAppFilters}
          onSearchChange={setAppSearch}
          onApplicationClick={onApplicationClick}
          onCloseIntake={() => onCloseIntake?.(selectedProgram.id)}
          onExportSummary={() => onExportSummary?.(selectedProgram.id)}
          onEdit={() => setEditingProgram(selectedProgram)}
        />
      ) : null}

      {showCreateModal && (
        <ProgramFormModal
          title="Create Program"
          onSubmit={handleCreate}
          onClose={() => setShowCreateModal(false)}
        />
      )}

      {editingProgram && (
        <ProgramFormModal
          title="Edit Program"
          initial={{
            name: editingProgram.name,
            sector: editingProgram.sector,
            intakeOpen: editingProgram.intakeOpen,
            intakeClose: editingProgram.intakeClose,
            targetCohortSize: editingProgram.targetCohortSize,
          }}
          onSubmit={handleEdit}
          onClose={() => setEditingProgram(null)}
        />
      )}
    </div>
  )
}

// ─── Programs List ───────────────────────────────────────────────────────────

function ProgramList({
  programs,
  onProgramClick,
  onCreateClick,
}: {
  programs: Program[]
  onProgramClick: (id: string) => void
  onCreateClick: () => void
}) {
  const openPrograms = programs.filter((p) => p.status === 'open')
  const closedPrograms = programs.filter((p) => p.status === 'closed')

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="px-4 lg:px-6 pt-4 pb-4 border-b border-[#E8E8F0] bg-white backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-semibold text-[#1A1A2E] tracking-tight">
              Programs
            </h2>
            <span
              className="text-[11px] font-medium text-[#64648C] tabular-nums"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {programs.length}
            </span>
          </div>
          <button
            onClick={onCreateClick}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
            New Program
          </button>
        </div>
      </div>

      <div className="p-4 lg:p-6 space-y-6">
        {/* Open Programs */}
        {openPrograms.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4726EA]" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64648C]">
                Open Intake
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {openPrograms.map((program) => (
                <ProgramCard
                  key={program.id}
                  program={program}
                  onClick={() => onProgramClick(program.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Closed Programs */}
        {closedPrograms.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9494B0]" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64648C]">
                Closed
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {closedPrograms.map((program) => (
                <ProgramCard
                  key={program.id}
                  program={program}
                  onClick={() => onProgramClick(program.id)}
                />
              ))}
            </div>
          </div>
        )}

        {programs.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-center px-4">
            <div className="w-12 h-12 rounded-xl bg-[#F0F0F6] flex items-center justify-center mb-3">
              <Inbox className="w-6 h-6 text-[#9494B0]" strokeWidth={1.5} />
            </div>
            <p className="text-sm font-medium text-[#64648C]">
              No programs yet
            </p>
            <p className="text-xs text-[#9494B0] mt-1">
              Create your first cohort program to get started
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function ProgramCard({
  program,
  onClick,
}: {
  program: Program
  onClick: () => void
}) {
  const isOpen = program.status === 'open'

  return (
    <button
      onClick={onClick}
      className="group w-full text-left bg-white border border-[#E8E8F0] rounded-xl p-4 hover:border-[#D0D0E0] hover:shadow-sm transition-all"
    >
      {/* Top: name + status */}
      <div className="flex items-start justify-between gap-2 mb-2.5">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#1A1A2E] truncate group-hover:underline underline-offset-2 decoration-[#D0D0E0]">
            {program.name}
          </p>
          <p className="text-[11px] text-[#64648C] mt-0.5">
            {program.sector}
          </p>
        </div>
        <span
          className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
            isOpen
              ? 'bg-[#4726EA]/10 text-[#4726EA]'
              : 'bg-[#F0F0F6] text-[#9494B0]'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-[#4726EA]' : 'bg-[#9494B0]'}`}
          />
          {isOpen ? 'Open' : 'Closed'}
        </span>
      </div>

      {/* Application count */}
      <div className="mb-2.5">
        <span
          className="text-lg font-bold tabular-nums text-[#1A1A2E]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {program.applicationCount}
        </span>
        <span className="text-[11px] text-[#64648C] ml-1.5">applications</span>
      </div>

      {/* Dates */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-[#64648C] flex items-center gap-1">
          <Calendar className="w-3 h-3" strokeWidth={1.5} />
          {formatDateShort(program.intakeOpen)} — {formatDateShort(program.intakeClose)}
        </span>
      </div>

      {/* Coordinator */}
      <div className="mt-2 pt-2 border-t border-[#F0F0F6]">
        <span className="text-[11px] text-[#64648C]">
          Coordinator: {program.managerName}
        </span>
      </div>
    </button>
  )
}

// ─── Program Detail ──────────────────────────────────────────────────────────

function ProgramDetail({
  program,
  filters,
  search,
  onBack,
  onFilterChange,
  onSearchChange,
  onApplicationClick,
  onCloseIntake,
  onExportSummary,
  onEdit,
}: {
  program: Program
  filters: AppFilter
  search: string
  onBack: () => void
  onFilterChange: (f: AppFilter) => void
  onSearchChange: (s: string) => void
  onApplicationClick?: (id: string) => void
  onCloseIntake: () => void
  onExportSummary: () => void
  onEdit: () => void
}) {
  const [selectedApp, setSelectedApp] = useState<ProgramApplication | null>(null)

  const isOpen = program.status === 'open'
  const maxSource = Math.max(...program.metrics.sourceBreakdown.map((s) => s.count), 1)
  const totalApps = program.metrics.sourceBreakdown.reduce((sum, s) => sum + s.count, 0)
  const maxStageCount = Math.max(...program.metrics.stageDistribution.map((s) => s.count), 1)
  const totalStageApps = program.metrics.stageDistribution.reduce((sum, s) => sum + s.count, 0)

  // Computed metrics from stage distribution
  const inEvaluation = program.metrics.stageDistribution
    .filter((s) => IN_EVALUATION_STAGES.includes(s.stage))
    .reduce((sum, s) => sum + s.count, 0)
  const funded =
    program.metrics.stageDistribution.find((s) => s.stage === 'Fund Deployment')?.count ?? 0
  const avgAging =
    program.applications.length > 0
      ? Math.round(
          program.applications.reduce((sum, a) => sum + a.daysInStage, 0) /
            program.applications.length
        )
      : 0

  // Unique values for filters
  const theses = [...new Set(program.applications.map((a) => a.thesis))].sort()
  const stages = [...new Set(program.applications.map((a) => a.stage))].sort()
  const sources = [...new Set(program.applications.map((a) => a.source))].sort()

  // Filter & search
  const filteredApps = useMemo(() => {
    return program.applications.filter((a) => {
      if (filters.thesis && a.thesis !== filters.thesis) return false
      if (filters.stage && a.stage !== filters.stage) return false
      if (filters.source && a.source !== filters.source) return false
      if (search && !a.startupName.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [program.applications, filters, search])

  const hasFilters = filters.thesis || filters.stage || filters.source
  const clearFilters = () => {
    onFilterChange({})
    onSearchChange('')
  }

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="px-4 lg:px-6 pt-3 pb-4 border-b border-[#E8E8F0] bg-white backdrop-blur-sm">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-xs font-medium text-[#64648C] hover:text-[#1A1A2E] transition-colors mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          Programs
        </button>

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-semibold text-[#1A1A2E] tracking-tight truncate">
                {program.name}
              </h2>
              <span
                className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                  isOpen
                    ? 'bg-[#4726EA]/10 text-[#4726EA]'
                    : 'bg-[#F0F0F6] text-[#9494B0]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-[#4726EA]' : 'bg-[#9494B0]'}`}
                />
                {isOpen ? 'Open' : 'Closed'}
              </span>
            </div>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <span className="text-[11px] text-[#64648C]">
                {program.sector}
              </span>
              <span className="text-[11px] text-[#E8E8F0]">|</span>
              <span className="text-[11px] text-[#64648C] flex items-center gap-1">
                <Calendar className="w-3 h-3" strokeWidth={1.5} />
                {formatDate(program.intakeOpen)} — {formatDate(program.intakeClose)}
              </span>
              <span className="text-[11px] text-[#E8E8F0]">|</span>
              <span className="text-[11px] text-[#64648C]">
                Coordinator: {program.managerName}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={onEdit}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#4A4A68] bg-[#F7F8FB] hover:bg-[#F0F0F6] transition-colors"
            >
              <Pencil className="w-3 h-3" strokeWidth={1.5} />
              <span className="hidden sm:inline">Edit</span>
            </button>
            <button
              onClick={onExportSummary}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#4A4A68] bg-[#F7F8FB] hover:bg-[#F0F0F6] transition-colors"
            >
              <Download className="w-3 h-3" strokeWidth={1.5} />
              <span className="hidden sm:inline">Export</span>
            </button>
            {isOpen && (
              <button
                onClick={onCloseIntake}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
              >
                <Lock className="w-3 h-3" strokeWidth={1.5} />
                <span className="hidden sm:inline">Close Intake</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 lg:p-6 space-y-5">
        {/* Metrics row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <MetricCard
            label="Total Applications"
            value={program.applicationCount}
            icon={<Users className="w-3.5 h-3.5" strokeWidth={1.5} />}
          />
          <MetricCard
            label="In Evaluation"
            value={inEvaluation}
            icon={<BarChart3 className="w-3.5 h-3.5" strokeWidth={1.5} />}
          />
          <MetricCard
            label="Funded"
            value={funded}
            icon={<TrendingUp className="w-3.5 h-3.5" strokeWidth={1.5} />}
            accent={funded > 0}
          />
          <MetricCard
            label="Avg. Aging"
            value={`${avgAging}d`}
            icon={<Clock className="w-3.5 h-3.5" strokeWidth={1.5} />}
            warn={avgAging > 10}
          />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {/* Source breakdown */}
          <div className="bg-white border border-[#E8E8F0] rounded-xl p-4">
            <h3 className="text-xs font-semibold text-[#1A1A2E] uppercase tracking-wider mb-3">
              Application Sources
            </h3>
            <div className="space-y-2.5">
              {program.metrics.sourceBreakdown.map((src) => (
                <SourceBar
                  key={src.source}
                  source={src}
                  maxCount={maxSource}
                  total={totalApps}
                />
              ))}
            </div>
          </div>

          {/* Stage breakdown (horizontal bars) */}
          <div className="bg-white border border-[#E8E8F0] rounded-xl p-4">
            <h3 className="text-xs font-semibold text-[#1A1A2E] uppercase tracking-wider mb-3">
              Stage Breakdown
            </h3>
            <div className="space-y-2.5">
              {program.metrics.stageDistribution.map((stage) => (
                <StageBar
                  key={stage.stage}
                  stage={stage}
                  maxCount={maxStageCount}
                  total={totalStageApps}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Applications table */}
        <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[#E8E8F0]">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <h3 className="text-xs font-semibold text-[#1A1A2E] uppercase tracking-wider">
                  Applications
                </h3>
                <span
                  className="text-[10px] font-bold tabular-nums text-[#64648C] bg-[#F0F0F6] px-1.5 py-0.5 rounded"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {filteredApps.length}
                </span>
              </div>
              {/* Search */}
              <div className="relative">
                <Search
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[#9494B0]"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  placeholder="Search startups..."
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="pl-7 pr-3 py-1.5 w-44 rounded-lg text-xs bg-[#F7F8FB] border border-[#E8E8F0] text-[#1A1A2E] placeholder-[#9494B0] focus:outline-none focus:ring-1 focus:border-[#4726EA]/50 focus:ring-[#4726EA]/25"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 mt-2.5 flex-wrap">
              <FilterDropdown
                label="Thesis"
                value={filters.thesis}
                options={theses}
                onChange={(v) => onFilterChange({ ...filters, thesis: v || undefined })}
              />
              <FilterDropdown
                label="Stage"
                value={filters.stage}
                options={stages}
                onChange={(v) => onFilterChange({ ...filters, stage: v || undefined })}
              />
              <FilterDropdown
                label="Source"
                value={filters.source}
                options={sources}
                onChange={(v) => onFilterChange({ ...filters, source: v || undefined })}
              />
              {(hasFilters || search) && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-[#64648C] hover:text-[#1A1A2E] transition-colors"
                >
                  <X className="w-3 h-3" strokeWidth={2} />
                  Clear
                </button>
              )}
            </div>
          </div>

          {filteredApps.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
              <Inbox
                className="w-6 h-6 text-[#9494B0] mb-2"
                strokeWidth={1.5}
              />
              <p className="text-xs text-[#64648C]">
                No applications match your filters
              </p>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="border-b border-[#E8E8F0]">
                      {['Startup', 'Thesis', 'Stage', 'Source', 'EIR', 'Days'].map((col) => (
                        <th
                          key={col}
                          className={`px-3 first:pl-4 last:pr-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] ${
                            col === 'Days' ? 'text-right' : 'text-left'
                          }`}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredApps.map((app) => (
                      <tr
                        key={app.id}
                        className={`group border-b border-[#F0F0F6] hover:bg-[#F7F8FB] transition-colors cursor-pointer ${
                          selectedApp?.id === app.id
                            ? 'bg-[#F7F8FB]'
                            : ''
                        }`}
                        onClick={() => setSelectedApp(app)}
                      >
                        <td className="pl-4 pr-3 py-3">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-[#1A1A2E] group-hover:underline underline-offset-2 decoration-[#D0D0E0]">
                              {app.startupName}
                            </p>
                            <ChevronRight
                              className="w-3 h-3 text-[#D0D0E0] opacity-0 group-hover:opacity-100 transition-opacity"
                              strokeWidth={1.5}
                            />
                          </div>
                        </td>
                        <td className="px-3 py-3 text-xs text-[#64648C] max-w-[130px] truncate">
                          {app.thesis}
                        </td>
                        <td className="px-3 py-3">
                          <StageBadge stage={app.stage} />
                        </td>
                        <td className="px-3 py-3 text-xs text-[#64648C]">
                          {app.source}
                        </td>
                        <td className="px-3 py-3 text-xs text-[#4A4A68]">
                          {app.eirName}
                        </td>
                        <td className="pr-4 pl-3 py-3 text-right">
                          <span
                            className={`text-xs tabular-nums font-semibold ${
                              app.daysInStage >= 15
                                ? 'text-[#D97706]'
                                : 'text-[#64648C]'
                            }`}
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {app.daysInStage}d
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile card list */}
              <div className="md:hidden divide-y divide-[#F0F0F6]">
                {filteredApps.map((app) => (
                  <button
                    key={app.id}
                    onClick={() => setSelectedApp(app)}
                    className={`w-full text-left px-4 py-3.5 hover:bg-[#F7F8FB] transition-colors ${
                      selectedApp?.id === app.id
                        ? 'bg-[#F7F8FB]'
                        : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <p className="text-sm font-medium text-[#1A1A2E] truncate">
                        {app.startupName}
                      </p>
                      <span
                        className={`text-[10px] tabular-nums font-semibold shrink-0 ${
                          app.daysInStage >= 15
                            ? 'text-[#D97706]'
                            : 'text-[#64648C]'
                        }`}
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {app.daysInStage}d
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <StageBadge stage={app.stage} />
                      <span className="text-[11px] text-[#64648C]">
                        {app.source}
                      </span>
                      <span className="text-[11px] text-[#64648C] ml-auto">
                        {app.eirName}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64648C] mt-1">
                      {app.thesis}
                    </p>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Application detail panel */}
      {selectedApp && (
        <ApplicationDetailPanel
          application={selectedApp}
          programName={program.name}
          onClose={() => setSelectedApp(null)}
          onViewFullPage={() => {
            onApplicationClick?.(selectedApp.id)
          }}
        />
      )}
    </div>
  )
}

// ─── Application Detail Panel ────────────────────────────────────────────────

function ApplicationDetailPanel({
  application,
  programName,
  onClose,
  onViewFullPage,
}: {
  application: ProgramApplication
  programName: string
  onClose: () => void
  onViewFullPage: () => void
}) {
  return (
    <div className="fixed inset-0 z-40 flex">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />

      {/* Panel */}
      <div className="relative ml-auto w-full max-w-sm bg-white border-l border-[#E8E8F0] shadow-xl overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white px-5 py-4 border-b border-[#E8E8F0]">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-[#1A1A2E] truncate">
              {application.startupName}
            </h3>
            <button
              onClick={onClose}
              className="p-1 rounded-md text-[#9494B0] hover:text-[#1A1A2E] hover:bg-[#F7F8FB] transition-colors shrink-0"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
          <div className="mt-2">
            <StageBadge stage={application.stage} />
          </div>
        </div>

        {/* Details */}
        <div className="px-5 py-4 space-y-3.5">
          <DetailRow label="Founder" value={application.founderName} />
          {application.website && (
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-0.5">
                Website
              </p>
              <a
                href={application.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#2665F1] hover:underline underline-offset-2 flex items-center gap-1"
              >
                <Globe className="w-3 h-3 shrink-0" strokeWidth={1.5} />
                {application.website.replace(/^https?:\/\//, '')}
              </a>
            </div>
          )}
          <DetailRow label="Startup Stage" value={application.startupStage} />

          <div className="border-t border-[#F0F0F6] pt-3.5" />

          <DetailRow label="Thesis" value={application.thesis} />
          <DetailRow label="EIR" value={application.eirName} />
          <DetailRow label="Evaluation Stage" value={application.stage} />
          <DetailRow
            label="Days in Stage"
            value={`${application.daysInStage} days`}
            warn={application.daysInStage >= 15}
          />
          <DetailRow label="Source" value={application.source} />
          <DetailRow label="Program" value={programName} />
        </div>

        {/* Action */}
        <div className="sticky bottom-0 bg-white px-5 py-4 border-t border-[#E8E8F0]">
          <button
            onClick={onViewFullPage}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors"
          >
            View Full Startup Page
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  )
}

function DetailRow({
  label,
  value,
  warn,
}: {
  label: string
  value: string
  warn?: boolean
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-0.5">
        {label}
      </p>
      <p
        className={`text-sm ${
          warn
            ? 'text-[#D97706] font-semibold'
            : 'text-[#4A4A68]'
        }`}
      >
        {value}
      </p>
    </div>
  )
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function StageBadge({ stage }: { stage: string }) {
  const colors = STAGE_COLORS[stage]
  if (colors) {
    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${colors.bg} ${colors.text}`}
      >
        {stage}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F0F0F6] text-[#9494B0]">
      {stage}
    </span>
  )
}

function MetricCard({
  label,
  value,
  icon,
  accent,
  warn,
}: {
  label: string
  value: string | number
  icon: React.ReactNode
  accent?: boolean
  warn?: boolean
}) {
  return (
    <div className="bg-white border border-[#E8E8F0] rounded-xl p-3.5">
      <div className="flex items-center gap-1.5 mb-2 text-[#9494B0]">
        {icon}
        <span className="text-[10px] font-semibold uppercase tracking-wider">{label}</span>
      </div>
      <span
        className={`text-xl font-bold tabular-nums ${
          warn
            ? 'text-[#D97706]'
            : accent
              ? 'text-[#059669]'
              : 'text-[#1A1A2E]'
        }`}
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {value}
      </span>
    </div>
  )
}

function StageBar({
  stage,
  maxCount,
  total,
}: {
  stage: StageCount
  maxCount: number
  total: number
}) {
  const pct = maxCount > 0 ? (stage.count / maxCount) * 100 : 0
  const sharePct = total > 0 ? Math.round((stage.count / total) * 100) : 0
  const barColor = STAGE_COLORS[stage.stage]?.bar ?? '#9494B0'

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-sm shrink-0"
            style={{ backgroundColor: barColor }}
          />
          <span className="text-[11px] text-[#4A4A68]">
            {stage.stage}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-[11px] font-bold tabular-nums text-[#4A4A68]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {stage.count}
          </span>
          <span
            className="text-[10px] tabular-nums text-[#9494B0] w-8 text-right"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {sharePct}%
          </span>
        </div>
      </div>
      <div className="h-1.5 bg-[#F0F0F6] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, backgroundColor: barColor }}
        />
      </div>
    </div>
  )
}

function SourceBar({
  source,
  maxCount,
  total,
}: {
  source: SourceBreakdown
  maxCount: number
  total: number
}) {
  const pct = maxCount > 0 ? (source.count / maxCount) * 100 : 0
  const sharePct = total > 0 ? Math.round((source.count / total) * 100) : 0
  const colors = SOURCE_COLORS[source.source] || { bar: 'bg-[#9494B0]', dot: 'bg-[#9494B0]' }

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${colors.dot}`} />
          <span className="text-[11px] text-[#4A4A68]">{source.source}</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-[11px] font-bold tabular-nums text-[#4A4A68]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {source.count}
          </span>
          <span
            className="text-[10px] tabular-nums text-[#9494B0] w-8 text-right"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {sharePct}%
          </span>
        </div>
      </div>
      <div className="h-1.5 bg-[#F0F0F6] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${colors.bar}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

function FilterDropdown({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value?: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <select
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className={`px-2 py-1 rounded-md text-[11px] font-medium border transition-colors appearance-none cursor-pointer bg-no-repeat bg-right pr-6 ${
        value
          ? 'bg-[#4726EA]/[0.06] text-[#4726EA] border-[#4726EA]/30'
          : 'bg-white text-[#64648C] border-[#E8E8F0] hover:border-[#D0D0E0]'
      }`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239494B0' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
        backgroundPosition: 'right 6px center',
      }}
    >
      <option value="">{label}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  )
}

// ─── Create/Edit Modal ───────────────────────────────────────────────────────

function ProgramFormModal({
  title,
  initial,
  onSubmit,
  onClose,
}: {
  title: string
  initial?: CreateProgramFormData
  onSubmit: (data: CreateProgramFormData) => void
  onClose: () => void
}) {
  const [name, setName] = useState(initial?.name || '')
  const [sector, setSector] = useState(initial?.sector || '')
  const [intakeOpen, setIntakeOpen] = useState(initial?.intakeOpen || '')
  const [intakeClose, setIntakeClose] = useState(initial?.intakeClose || '')

  const canSubmit = name.trim() && sector.trim() && intakeOpen && intakeClose

  const handleSubmit = () => {
    if (!canSubmit) return
    onSubmit({
      name: name.trim(),
      sector: sector.trim(),
      intakeOpen,
      intakeClose,
      targetCohortSize: initial?.targetCohortSize ?? 0,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white border border-[#E8E8F0] rounded-xl shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E8E8F0]">
          <h3 className="text-sm font-semibold text-[#1A1A2E]">{title}</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-[#9494B0] hover:text-[#1A1A2E] hover:bg-[#F7F8FB] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Form */}
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-[#64648C] uppercase tracking-wider mb-1.5">
              Program Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. IA Spring Cohort 2026"
              className="w-full px-3 py-2 rounded-lg text-sm bg-[#F7F8FB] border border-[#E8E8F0] text-[#1A1A2E] placeholder-[#9494B0] focus:outline-none focus:border-[#4726EA]/50 focus:ring-1 focus:ring-[#4726EA]/25"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#64648C] uppercase tracking-wider mb-1.5">
              Sector Focus
            </label>
            <input
              type="text"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              placeholder="e.g. FinTech & Payments"
              className="w-full px-3 py-2 rounded-lg text-sm bg-[#F7F8FB] border border-[#E8E8F0] text-[#1A1A2E] placeholder-[#9494B0] focus:outline-none focus:border-[#4726EA]/50 focus:ring-1 focus:ring-[#4726EA]/25"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#64648C] uppercase tracking-wider mb-1.5">
                Intake Opens
              </label>
              <input
                type="date"
                value={intakeOpen}
                onChange={(e) => setIntakeOpen(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm bg-[#F7F8FB] border border-[#E8E8F0] text-[#1A1A2E] focus:outline-none focus:border-[#4726EA]/50 focus:ring-1 focus:ring-[#4726EA]/25"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#64648C] uppercase tracking-wider mb-1.5">
                Intake Closes
              </label>
              <input
                type="date"
                value={intakeClose}
                onChange={(e) => setIntakeClose(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm bg-[#F7F8FB] border border-[#E8E8F0] text-[#1A1A2E] focus:outline-none focus:border-[#4726EA]/50 focus:ring-1 focus:ring-[#4726EA]/25"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-5 py-3.5 border-t border-[#E8E8F0]">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#64648C] hover:bg-[#F7F8FB] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              canSubmit
                ? 'bg-[#4726EA] text-white hover:bg-[#3B1ED4]'
                : 'bg-[#F0F0F6] text-[#9494B0] cursor-not-allowed'
            }`}
          >
            {title === 'Edit Program' ? 'Save Changes' : 'Create Program'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Utilities ───────────────────────────────────────────────────────────────

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function formatDateShort(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })
}
