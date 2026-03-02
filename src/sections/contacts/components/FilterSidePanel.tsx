import { X } from 'lucide-react'
import { useState } from 'react'
import type {
  ContactFilters,
  ContactType,
  SectorTag,
} from '@/../product/sections/contacts/types'

interface FilterSidePanelProps {
  activeFilters: ContactFilters
  contactTypes: ContactType[]
  sectors: SectorTag[]
  locations: string[]
  allTags: string[]
  onApply: (filters: ContactFilters) => void
  onClear: () => void
  onClose: () => void
}

export function FilterSidePanel({
  activeFilters,
  contactTypes,
  sectors,
  locations,
  allTags,
  onApply,
  onClear,
  onClose,
}: FilterSidePanelProps) {
  const [localFilters, setLocalFilters] = useState<ContactFilters>({ ...activeFilters })

  const toggleContactType = (type: ContactType) => {
    const current = localFilters.contactTypes || []
    const next = current.includes(type) ? current.filter((t) => t !== type) : [...current, type]
    setLocalFilters({ ...localFilters, contactTypes: next.length > 0 ? next : undefined })
  }

  const toggleSector = (sector: SectorTag) => {
    const current = localFilters.sectors || []
    const next = current.includes(sector) ? current.filter((s) => s !== sector) : [...current, sector]
    setLocalFilters({ ...localFilters, sectors: next.length > 0 ? next : undefined })
  }

  const toggleTag = (tag: string) => {
    const current = localFilters.tags || []
    const next = current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag]
    setLocalFilters({ ...localFilters, tags: next.length > 0 ? next : undefined })
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/20 z-40" onClick={onClose} />

      {/* Panel */}
      <div
        className="fixed top-0 right-0 bottom-0 w-full max-w-[360px] bg-white z-50 shadow-xl flex flex-col"
        style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0F0F6]">
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Filters</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[#9494B0] hover:text-[#64648C] hover:bg-[#F7F8FB] transition-colors">
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        {/* Filter fields */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Contact Type */}
          <FilterSection label="Contact Type">
            <div className="space-y-1.5">
              {contactTypes.map((type) => {
                const isChecked = localFilters.contactTypes?.includes(type)
                return (
                  <button
                    key={type}
                    onClick={() => toggleContactType(type)}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-center gap-2 ${
                      isChecked ? 'bg-[#4726EA]/[0.06] text-[#4726EA]' : 'text-[#64648C] hover:bg-[#F7F8FB]'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      isChecked ? 'bg-[#4726EA] border-[#4726EA]' : 'border-[#D8D8E8]'
                    }`}>
                      {isChecked && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </span>
                    {type}
                  </button>
                )
              })}
            </div>
          </FilterSection>

          {/* Sector/Expertise */}
          <FilterSection label="Sector / Expertise">
            <div className="space-y-1.5">
              {sectors.map((sector) => {
                const isChecked = localFilters.sectors?.includes(sector)
                return (
                  <button
                    key={sector}
                    onClick={() => toggleSector(sector)}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-center gap-2 ${
                      isChecked ? 'bg-[#4726EA]/[0.06] text-[#4726EA]' : 'text-[#64648C] hover:bg-[#F7F8FB]'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      isChecked ? 'bg-[#4726EA] border-[#4726EA]' : 'border-[#D8D8E8]'
                    }`}>
                      {isChecked && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </span>
                    {sector}
                  </button>
                )
              })}
            </div>
          </FilterSection>

          {/* Associated Startup */}
          <FilterSection label="Associated Startup">
            <input
              type="text"
              value={localFilters.associatedStartup || ''}
              onChange={(e) => setLocalFilters({ ...localFilters, associatedStartup: e.target.value || undefined })}
              placeholder="Search startup name..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
            />
          </FilterSection>

          {/* Location */}
          <FilterSection label="Location / City">
            <select
              value={localFilters.location || ''}
              onChange={(e) => setLocalFilters({ ...localFilters, location: e.target.value || undefined })}
              className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
            >
              <option value="">All locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </FilterSection>

          {/* Date Range */}
          <FilterSection label="Added Date Range">
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <label className="block text-[10px] text-[#B8B8CC] mb-0.5">From</label>
                <input
                  type="date"
                  value={localFilters.dateFrom || ''}
                  onChange={(e) => setLocalFilters({ ...localFilters, dateFrom: e.target.value || undefined })}
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                />
              </div>
              <div className="flex-1">
                <label className="block text-[10px] text-[#B8B8CC] mb-0.5">To</label>
                <input
                  type="date"
                  value={localFilters.dateTo || ''}
                  onChange={(e) => setLocalFilters({ ...localFilters, dateTo: e.target.value || undefined })}
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                />
              </div>
            </div>
          </FilterSection>

          {/* Tags */}
          <FilterSection label="Tags">
            <div className="flex flex-wrap gap-1.5">
              {allTags.map((tag) => {
                const isSelected = localFilters.tags?.includes(tag)
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                      isSelected
                        ? 'bg-[#4726EA] text-white border-[#4726EA]'
                        : 'bg-white text-[#64648C] border-[#E8E8F0] hover:border-[#D8D8E8]'
                    }`}
                  >
                    {tag}
                  </button>
                )
              })}
            </div>
          </FilterSection>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-2 px-5 py-4 border-t border-[#F0F0F6]">
          <button
            onClick={() => {
              setLocalFilters({})
              onClear()
            }}
            className="flex-1 px-4 py-2.5 rounded-lg text-xs font-medium text-[#64648C] border border-[#E8E8F0] hover:bg-[#F7F8FB] transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={() => onApply(localFilters)}
            className="flex-1 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#4726EA] text-white hover:bg-[#3B1FCC] transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  )
}

function FilterSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-2">{label}</h4>
      {children}
    </div>
  )
}
