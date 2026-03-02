import { useState } from 'react'
import { X } from 'lucide-react'
import type {
  ActiveFilters,
  EvaluationStage,
  SourceType,
  StartupStage,
} from '@/../product/sections/pipeline-and-startup-management/types'

const EVAL_STAGE_OPTIONS: { value: EvaluationStage; label: string }[] = [
  { value: 'application-received', label: 'Application Received' },
  { value: 'initial-screening', label: 'Initial Screening' },
  { value: 'mentor-call', label: 'Mentor Call' },
  { value: 'due-diligence', label: 'Due Diligence' },
  { value: 'fund-deployment', label: 'Fund Deployment' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'on-hold', label: 'On Hold' },
]

const SOURCE_OPTIONS: { value: SourceType; label: string }[] = [
  { value: 'eir', label: 'EIR' },
  { value: 'website-inbound', label: 'Website Inbound' },
  { value: 'core-team', label: 'Core Team' },
  { value: 'scout', label: 'Scout' },
  { value: 'ib-partnership', label: 'IB Partnership' },
  { value: 'program', label: 'Program' },
  { value: 'others', label: 'Others' },
]

const STARTUP_STAGE_OPTIONS: { value: StartupStage; label: string }[] = [
  { value: 'idea', label: 'Idea' },
  { value: 'mvp', label: 'MVP' },
  { value: 'early-traction', label: 'Early Traction' },
  { value: 'growth', label: 'Growth' },
  { value: 'acceleration', label: 'Acceleration' },
  { value: 'pre-revenue', label: 'Pre-Revenue' },
  { value: 'pre-product', label: 'Pre-Product' },
]

interface FilterDrawerProps {
  open: boolean
  filters: ActiveFilters
  programs: string[]
  contacts: string[]
  theses: string[]
  onApply: (filters: ActiveFilters) => void
  onClear: () => void
  onClose: () => void
}

export function FilterDrawer({
  open,
  filters,
  programs,
  contacts,
  theses,
  onApply,
  onClear,
  onClose,
}: FilterDrawerProps) {
  const [draft, setDraft] = useState<ActiveFilters>(filters)

  // Sync draft when filters prop changes (e.g. external clear)
  const prevFiltersRef = useState(filters)[0]
  if (prevFiltersRef !== filters && JSON.stringify(draft) !== JSON.stringify(filters)) {
    setDraft(filters)
  }

  const update = (patch: Partial<ActiveFilters>) => setDraft((prev) => ({ ...prev, ...patch }))

  const handleApply = () => {
    // Strip undefined/empty values
    const cleaned: ActiveFilters = {}
    if (draft.program) cleaned.program = draft.program
    if (draft.evaluationStage) cleaned.evaluationStage = draft.evaluationStage
    if (draft.poc) cleaned.poc = draft.poc
    if (draft.source) cleaned.source = draft.source
    if (draft.startupStage) cleaned.startupStage = draft.startupStage
    if (draft.createdBy) cleaned.createdBy = draft.createdBy
    if (draft.createdAtFrom) cleaned.createdAtFrom = draft.createdAtFrom
    if (draft.createdAtTo) cleaned.createdAtTo = draft.createdAtTo
    if (draft.thesisName) cleaned.thesisName = draft.thesisName
    onApply(cleaned)
    onClose()
  }

  const handleClear = () => {
    setDraft({})
    onClear()
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px]"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-80 max-w-[90vw] bg-white shadow-xl transform transition-transform duration-200 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E9F0FE]">
          <h3 className="text-sm font-semibold text-[#383c44]">Filters</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-[#545963] hover:text-[#383c44] hover:bg-[#E9F0FE] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5" style={{ maxHeight: 'calc(100vh - 130px)' }}>
          {/* Program */}
          <FilterSelect
            label="Program"
            value={draft.program || ''}
            placeholder="All Programs"
            options={programs.map((p) => ({ value: p, label: p }))}
            onChange={(v) => update({ program: v || undefined })}
          />

          {/* Evaluation Stage */}
          <FilterSelect
            label="Evaluation Stage"
            value={draft.evaluationStage || ''}
            placeholder="All Stages"
            options={EVAL_STAGE_OPTIONS}
            onChange={(v) => update({ evaluationStage: (v as EvaluationStage) || undefined })}
          />

          {/* POC */}
          <FilterSelect
            label="POC (Point of Contact)"
            value={draft.poc || ''}
            placeholder="All Contacts"
            options={contacts.map((c) => ({ value: c, label: c }))}
            onChange={(v) => update({ poc: v || undefined })}
          />

          {/* Startup Source */}
          <FilterSelect
            label="Startup Source"
            value={draft.source || ''}
            placeholder="All Sources"
            options={SOURCE_OPTIONS}
            onChange={(v) => update({ source: (v as SourceType) || undefined })}
          />

          {/* Startup Stage */}
          <FilterSelect
            label="Startup Stage"
            value={draft.startupStage || ''}
            placeholder="All Startup Stages"
            options={STARTUP_STAGE_OPTIONS}
            onChange={(v) => update({ startupStage: (v as StartupStage) || undefined })}
          />

          {/* Thesis */}
          <FilterSelect
            label="Thesis"
            value={draft.thesisName || ''}
            placeholder="All Theses"
            options={theses.map((t) => ({ value: t, label: t }))}
            onChange={(v) => update({ thesisName: v || undefined })}
          />

          {/* Created By */}
          <FilterSelect
            label="Created By"
            value={draft.createdBy || ''}
            placeholder="All Creators"
            options={contacts.map((c) => ({ value: c, label: c }))}
            onChange={(v) => update({ createdBy: v || undefined })}
          />

          {/* Created At */}
          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#545963] mb-1.5">
              Created At
            </label>
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={draft.createdAtFrom || ''}
                onChange={(e) => update({ createdAtFrom: e.target.value || undefined })}
                className="flex-1 px-2.5 py-2 text-xs rounded-lg border border-[#E9F0FE] bg-white text-[#383c44] outline-none focus:ring-2 focus:ring-[#04263f]/20 focus:border-[#04263f]/30"
              />
              <span className="text-[10px] text-[#545963]">to</span>
              <input
                type="date"
                value={draft.createdAtTo || ''}
                onChange={(e) => update({ createdAtTo: e.target.value || undefined })}
                className="flex-1 px-2.5 py-2 text-xs rounded-lg border border-[#E9F0FE] bg-white text-[#383c44] outline-none focus:ring-2 focus:ring-[#04263f]/20 focus:border-[#04263f]/30"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 px-5 py-4 border-t border-[#E9F0FE] bg-white flex items-center gap-3">
          <button
            onClick={handleClear}
            className="flex-1 px-3 py-2 text-xs font-medium rounded-lg border border-[#E9F0FE] text-[#545963] hover:bg-[#E9F0FE] transition-colors"
          >
            Clear Filters
          </button>
          <button
            onClick={handleApply}
            className="flex-1 px-3 py-2 text-xs font-medium rounded-lg bg-[#04263f] text-white hover:bg-[#04263f]/90 transition-colors"
          >
            Apply
          </button>
        </div>
      </div>
    </>
  )
}

function FilterSelect({
  label,
  value,
  placeholder,
  options,
  onChange,
}: {
  label: string
  value: string
  placeholder: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
}) {
  return (
    <div>
      <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#545963] mb-1.5">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-2.5 py-2 text-xs rounded-lg border border-[#E9F0FE] bg-white text-[#383c44] outline-none focus:ring-2 focus:ring-[#04263f]/20 focus:border-[#04263f]/30"
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
