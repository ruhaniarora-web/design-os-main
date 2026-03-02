import { useState, useMemo, useRef, useEffect } from 'react'
import {
  Search as SearchIcon,
  Filter,
  Download,
  Plus,
  ChevronUp,
  ChevronDown,
  X,
  Inbox,
  Check,
  MoreHorizontal,
  Mail,
  Tag,
  Phone,
  ExternalLink,
  MoreVertical,
  Copy,
  Pencil,
  StickyNote,
  User as UserIcon,
} from 'lucide-react'
import type {
  ContactsProps,
  ContactFilters,
  ContactType,
  Contact,
  SectorTag,
} from '@/../product/sections/contacts/types'
import { ContactDetailPanel } from './ContactDetailPanel'
import { AddContactModal } from './AddContactModal'
import { FilterSidePanel } from './FilterSidePanel'

const CONTACT_TYPE_COLORS: Record<ContactType, { bg: string; text: string; avatar: string }> = {
  Founder: { bg: 'bg-[#2665F1]/[0.08]', text: 'text-[#2665F1]', avatar: 'bg-[#2665F1]' },
  Mentor: { bg: 'bg-[#059669]/[0.08]', text: 'text-[#059669]', avatar: 'bg-[#059669]' },
  'Corporate Partner': { bg: 'bg-[#7C3AED]/[0.08]', text: 'text-[#7C3AED]', avatar: 'bg-[#7C3AED]' },
  Investor: { bg: 'bg-[#D97706]/[0.08]', text: 'text-[#D97706]', avatar: 'bg-[#D97706]' },
  EIR: { bg: 'bg-[#0D9488]/[0.08]', text: 'text-[#0D9488]', avatar: 'bg-[#0D9488]' },
  'Thesis Owner': { bg: 'bg-[#1A1A2E]/[0.08]', text: 'text-[#1A1A2E]', avatar: 'bg-[#1A1A2E]' },
  Other: { bg: 'bg-[#9494B0]/[0.08]', text: 'text-[#9494B0]', avatar: 'bg-[#9494B0]' },
}

const CATEGORY_TABS: Array<{ label: string; value: ContactType | 'All' }> = [
  { label: 'All', value: 'All' },
  { label: 'Founders', value: 'Founder' },
  { label: 'Mentors', value: 'Mentor' },
  { label: 'Corporate Partners', value: 'Corporate Partner' },
  { label: 'Investors', value: 'Investor' },
  { label: 'EIRs', value: 'EIR' },
  { label: 'Thesis Owners', value: 'Thesis Owner' },
  { label: 'Others', value: 'Other' },
]

const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  Active: { bg: 'bg-[#059669]/[0.08]', text: 'text-[#059669]' },
  'Hot Lead': { bg: 'bg-[#DC2626]/[0.08]', text: 'text-[#DC2626]' },
  'Key Mentor': { bg: 'bg-[#7C3AED]/[0.08]', text: 'text-[#7C3AED]' },
  'Board Member': { bg: 'bg-[#1A1A2E]/[0.08]', text: 'text-[#1A1A2E]' },
  VIP: { bg: 'bg-[#D97706]/[0.08]', text: 'text-[#D97706]' },
  'Follow Up': { bg: 'bg-[#2665F1]/[0.08]', text: 'text-[#2665F1]' },
  Inactive: { bg: 'bg-[#9494B0]/[0.08]', text: 'text-[#9494B0]' },
  New: { bg: 'bg-[#0D9488]/[0.08]', text: 'text-[#0D9488]' },
}

type SortKey = 'name' | 'contactType' | 'company' | 'addedDate' | 'lastInteraction'
type SortDir = 'asc' | 'desc'

type ColumnId = 'contactType' | 'email' | 'phone' | 'company' | 'associatedStartups' | 'role' | 'sectors' | 'addedDate' | 'lastInteraction' | 'tags' | 'actions'

interface ColumnDef {
  id: ColumnId
  label: string
  sortKey: SortKey | null
  align: 'left' | 'right'
  defaultVisible: boolean
}

const ALL_COLUMNS: ColumnDef[] = [
  { id: 'contactType', label: 'Type', sortKey: 'contactType', align: 'left', defaultVisible: true },
  { id: 'email', label: 'Email', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'phone', label: 'Phone', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'company', label: 'Company', sortKey: 'company', align: 'left', defaultVisible: true },
  { id: 'associatedStartups', label: 'Startups', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'role', label: 'Role', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'sectors', label: 'Expertise', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'addedDate', label: 'Added', sortKey: 'addedDate', align: 'left', defaultVisible: true },
  { id: 'lastInteraction', label: 'Last Activity', sortKey: 'lastInteraction', align: 'left', defaultVisible: true },
  { id: 'tags', label: 'Tags', sortKey: null, align: 'left', defaultVisible: true },
  { id: 'actions', label: '', sortKey: null, align: 'right', defaultVisible: true },
]

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
}

export function ContactsDashboard({
  contacts,
  contactTypes,
  sectors,
  locations,
  allTags,
  onContactClick,
  onContactClose,
  onAddContact,
  onEditContact,
  onDeleteContact,
  onFilterChange,
  onExport,
  onBulkEmail,
  onBulkTag,
  onBulkDelete,
}: ContactsProps) {
  const [activeTab, setActiveTab] = useState<ContactType | 'All'>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  const [activeFilters, setActiveFilters] = useState<ContactFilters>({})
  const [showFilterPanel, setShowFilterPanel] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showDetailPanel, setShowDetailPanel] = useState(false)
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [actionMenuOpen, setActionMenuOpen] = useState<string | null>(null)
  const [visibleColumns, setVisibleColumns] = useState<Set<ColumnId>>(
    new Set(ALL_COLUMNS.filter((c) => c.defaultVisible).map((c) => c.id))
  )

  const searchInputRef = useRef<HTMLInputElement>(null)
  const actionMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target as Node)) {
        setActionMenuOpen(null)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleFilterChange = (filters: ContactFilters) => {
    setActiveFilters(filters)
    onFilterChange?.(filters)
  }

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir(key === 'name' ? 'asc' : 'desc')
    }
  }

  const handleContactClick = (contact: Contact) => {
    setSelectedContact(contact)
    setShowDetailPanel(true)
    onContactClick?.(contact.id)
  }

  const handleDetailClose = () => {
    setShowDetailPanel(false)
    setSelectedContact(null)
    onContactClose?.()
  }

  const hasFilters =
    (activeFilters.contactTypes && activeFilters.contactTypes.length > 0) ||
    (activeFilters.sectors && activeFilters.sectors.length > 0) ||
    activeFilters.associatedStartup ||
    activeFilters.location ||
    activeFilters.dateFrom ||
    activeFilters.dateTo ||
    (activeFilters.tags && activeFilters.tags.length > 0)

  const clearFilters = () => handleFilterChange({})

  // Filter contacts
  const filteredContacts = useMemo(() => {
    return contacts.filter((c) => {
      // Tab filter
      if (activeTab !== 'All' && c.contactType !== activeTab) return false

      // Filter panel filters
      if (activeFilters.contactTypes && activeFilters.contactTypes.length > 0 && !activeFilters.contactTypes.includes(c.contactType)) return false
      if (activeFilters.sectors && activeFilters.sectors.length > 0 && !activeFilters.sectors.some((s) => c.sectors.includes(s))) return false
      if (activeFilters.associatedStartup && !c.associatedStartups.some((s) => s.name.toLowerCase().includes(activeFilters.associatedStartup!.toLowerCase()))) return false
      if (activeFilters.location && c.location !== activeFilters.location) return false
      if (activeFilters.dateFrom && c.addedDate < activeFilters.dateFrom) return false
      if (activeFilters.dateTo && c.addedDate > activeFilters.dateTo) return false
      if (activeFilters.tags && activeFilters.tags.length > 0 && !activeFilters.tags.some((t) => c.tags.includes(t))) return false

      // Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        const matchName = c.name.toLowerCase().includes(q)
        const matchEmail = c.email.toLowerCase().includes(q)
        const matchCompany = c.company.toLowerCase().includes(q)
        if (!matchName && !matchEmail && !matchCompany) return false
      }

      return true
    })
  }, [contacts, activeTab, activeFilters, searchQuery])

  // Sort
  const sortedContacts = useMemo(() => {
    return [...filteredContacts].sort((a, b) => {
      let cmp = 0
      switch (sortKey) {
        case 'name': cmp = a.name.localeCompare(b.name); break
        case 'contactType': cmp = a.contactType.localeCompare(b.contactType); break
        case 'company': cmp = a.company.localeCompare(b.company); break
        case 'addedDate': cmp = a.addedDate.localeCompare(b.addedDate); break
        case 'lastInteraction': cmp = (a.lastInteraction || '').localeCompare(b.lastInteraction || ''); break
      }
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filteredContacts, sortKey, sortDir])

  // Row selection
  const toggleRowSelection = (id: string) => {
    setSelectedRows((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleSelectAll = () => {
    if (selectedRows.size === sortedContacts.length) {
      setSelectedRows(new Set())
    } else {
      setSelectedRows(new Set(sortedContacts.map((c) => c.id)))
    }
  }

  const clearSelection = () => setSelectedRows(new Set())
  const allSelected = sortedContacts.length > 0 && selectedRows.size === sortedContacts.length
  const someSelected = selectedRows.size > 0 && !allSelected

  const activeColumns = ALL_COLUMNS.filter((c) => visibleColumns.has(c.id))

  // When a contact is selected, show the full profile view instead of the list
  if (showDetailPanel && selectedContact) {
    return (
      <div className="h-full flex flex-col" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        <ContactDetailPanel
          contact={selectedContact}
          onClose={handleDetailClose}
          onEdit={() => onEditContact?.(selectedContact.id, {})}
          onEmail={() => window.open(`mailto:${selectedContact.email}`)}
          onDelete={() => {}}
          onNavigateToStartup={(id) => console.log('Navigate to startup:', id)}
        />
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Row 1: Top control bar */}
      <div className="px-4 lg:px-6 pt-4 pb-3 space-y-3 border-b border-[#F0F0F6] bg-white/80 backdrop-blur-sm">
        <div className="flex items-center gap-3 flex-wrap">
          <h2 className="text-base font-semibold text-[#1A1A2E] tracking-tight shrink-0">Contacts</h2>

          {/* Search bar */}
          <div className="flex-1 min-w-[200px] max-w-[400px] flex items-center gap-2 px-3 py-2 rounded-lg border border-[#E8E8F0] bg-white focus-within:ring-2 focus-within:ring-[#4726EA]/20 focus-within:border-[#4726EA]/30">
            <SearchIcon className="w-3.5 h-3.5 text-[#9494B0] shrink-0" strokeWidth={1.5} />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search by name, email, or company"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 text-xs text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none bg-transparent"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-[#9494B0] hover:text-[#64648C]">
                <X className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 ml-auto">
            {/* Filter toggle */}
            <button
              onClick={() => setShowFilterPanel(!showFilterPanel)}
              className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-all border ${
                showFilterPanel || hasFilters
                  ? 'bg-[#4726EA] text-white border-[#4726EA]'
                  : 'bg-white text-[#64648C] border-[#E8E8F0] hover:border-[#D8D8E8]'
              }`}
            >
              <Filter className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Filters</span>
              {hasFilters && <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />}
            </button>

            {/* Export */}
            <button
              onClick={() => onExport?.()}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium bg-white text-[#64648C] border border-[#E8E8F0] hover:border-[#D8D8E8] transition-colors"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Export CSV</span>
            </button>

            {/* Add Contact */}
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#4726EA] text-white hover:bg-[#3B1FCC] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Add Contact</span>
            </button>

            {/* Result count */}
            <span
              className="text-[11px] font-medium text-[#9494B0] tabular-nums ml-2 shrink-0 hidden md:inline"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {filteredContacts.length} contacts
            </span>
          </div>
        </div>

        {/* Row 2: Category tabs */}
        <div className="flex items-center gap-0.5 overflow-x-auto scrollbar-none -mb-3 pb-0">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeTab === tab.value
            const count = tab.value === 'All'
              ? contacts.length
              : contacts.filter((c) => c.contactType === tab.value).length
            return (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`shrink-0 px-3 py-2.5 text-xs font-medium transition-all border-b-2 ${
                  isActive
                    ? 'text-[#4726EA] border-[#4726EA]'
                    : 'text-[#9494B0] border-transparent hover:text-[#64648C] hover:border-[#E8E8F0]'
                }`}
              >
                {tab.label}
                <span
                  className={`ml-1.5 text-[10px] tabular-nums font-bold ${isActive ? 'text-[#4726EA]/60' : 'text-[#B8B8CC]'}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Bulk actions bar */}
      {selectedRows.size > 0 && (
        <div className="px-4 lg:px-6 py-2.5 bg-[#4726EA]/[0.04] border-b border-[#4726EA]/10 flex items-center gap-3">
          <span className="text-xs font-semibold text-[#4726EA]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {selectedRows.size} selected
          </span>
          <div className="flex items-center gap-1.5 ml-auto">
            <button
              onClick={() => {
                onBulkEmail?.([...selectedRows])
                clearSelection()
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-[#64648C] bg-white border border-[#E8E8F0] hover:bg-[#4726EA] hover:text-white hover:border-[#4726EA] transition-colors"
            >
              <Mail className="w-3 h-3" strokeWidth={1.5} />
              Send Email
            </button>
            <button
              onClick={() => {
                onBulkTag?.([...selectedRows], '')
                clearSelection()
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-[#64648C] bg-white border border-[#E8E8F0] hover:bg-[#F7F8FB] transition-colors"
            >
              <Tag className="w-3 h-3" strokeWidth={1.5} />
              Add Tag
            </button>
            <button
              onClick={() => {
                const ids = [...selectedRows]
                onExport?.(ids)
                clearSelection()
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-[#64648C] bg-white border border-[#E8E8F0] hover:bg-[#F7F8FB] transition-colors"
            >
              <Download className="w-3 h-3" strokeWidth={1.5} />
              Export
            </button>
            <button
              onClick={clearSelection}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-[#9494B0] hover:text-[#64648C] transition-colors"
            >
              <X className="w-3 h-3" strokeWidth={2} />
              Deselect
            </button>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {sortedContacts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center px-4">
            <div className="w-12 h-12 rounded-xl bg-[#F0F0F6] flex items-center justify-center mb-3">
              <Inbox className="w-6 h-6 text-[#B8B8CC]" strokeWidth={1.5} />
            </div>
            <p className="text-sm font-medium text-[#64648C]">No contacts match your filters</p>
            <p className="text-xs text-[#9494B0] mt-1 mb-3">Try adjusting your search or filter criteria</p>
            {(hasFilters || searchQuery) && (
              <button
                onClick={() => { clearFilters(); setSearchQuery(''); setActiveTab('All') }}
                className="text-xs font-medium text-[#4726EA] underline underline-offset-2 hover:no-underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full" style={{ minWidth: `${300 + activeColumns.length * 140}px` }}>
                <thead>
                  <tr className="border-b border-[#F0F0F6]">
                    <th
                      className="sticky left-0 z-10 bg-white px-3 pl-5 lg:pl-6 py-2.5 text-left"
                      style={{ boxShadow: '4px 0 6px -4px rgba(0,0,0,0.06)' }}
                    >
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={toggleSelectAll}
                          className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${
                            allSelected
                              ? 'bg-[#4726EA] border-[#4726EA]'
                              : someSelected
                                ? 'bg-[#4726EA]/40 border-[#4726EA]'
                                : 'border-[#D8D8E8] bg-white hover:border-[#9494B0]'
                          }`}
                        >
                          {(allSelected || someSelected) && <Check className="w-3 h-3 text-white" strokeWidth={2.5} />}
                        </button>
                        <span
                          className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] cursor-pointer hover:text-[#64648C] select-none inline-flex items-center gap-0.5"
                          onClick={() => handleSort('name')}
                        >
                          Name
                          {sortKey === 'name' && (
                            sortDir === 'asc'
                              ? <ChevronUp className="w-3 h-3" strokeWidth={2} />
                              : <ChevronDown className="w-3 h-3" strokeWidth={2} />
                          )}
                        </span>
                      </div>
                    </th>
                    {activeColumns.map((col) => (
                      <th
                        key={col.id}
                        className={`px-3 py-2.5 text-${col.align} text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] ${
                          col.sortKey ? 'cursor-pointer hover:text-[#64648C] select-none' : ''
                        } ${col.id === 'actions' ? 'pr-5 lg:pr-6' : ''}`}
                        onClick={col.sortKey ? () => handleSort(col.sortKey!) : undefined}
                      >
                        <span className="inline-flex items-center gap-0.5">
                          {col.label}
                          {col.sortKey && sortKey === col.sortKey && (
                            sortDir === 'asc'
                              ? <ChevronUp className="w-3 h-3" strokeWidth={2} />
                              : <ChevronDown className="w-3 h-3" strokeWidth={2} />
                          )}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sortedContacts.map((contact) => {
                    const isSelected = selectedRows.has(contact.id)
                    const typeColors = CONTACT_TYPE_COLORS[contact.contactType]
                    return (
                      <tr
                        key={contact.id}
                        className={`group border-b border-[#F0F0F6] transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#4726EA]/[0.04]'
                            : 'hover:bg-[#F7F8FB]'
                        }`}
                        onClick={() => handleContactClick(contact)}
                      >
                        {/* Frozen: Checkbox + Avatar + Name */}
                        <td
                          className={`sticky left-0 z-10 pl-5 lg:pl-6 pr-3 py-3 max-w-[280px] ${
                            isSelected ? 'bg-[#4726EA]/[0.04]' : 'bg-white'
                          } group-hover:bg-[#F7F8FB]`}
                          style={{ boxShadow: '4px 0 6px -4px rgba(0,0,0,0.06)' }}
                        >
                          <div className="flex items-center gap-2.5">
                            <button
                              onClick={(e) => { e.stopPropagation(); toggleRowSelection(contact.id) }}
                              className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${
                                isSelected
                                  ? 'bg-[#4726EA] border-[#4726EA]'
                                  : 'border-[#D8D8E8] bg-white hover:border-[#9494B0]'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3 text-white" strokeWidth={2.5} />}
                            </button>
                            <div className={`w-9 h-9 rounded-full ${typeColors.avatar} flex items-center justify-center shrink-0`}>
                              <span className="text-[11px] font-bold text-white">{getInitials(contact.name)}</span>
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#1A1A2E] truncate group-hover:underline underline-offset-2 decoration-[#D0D0DE]">
                                {contact.name}
                              </p>
                              <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold ${typeColors.bg} ${typeColors.text}`}>
                                {contact.contactType}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Dynamic columns */}
                        {activeColumns.map((col) => (
                          <td
                            key={col.id}
                            className={`px-3 py-3 ${col.align === 'right' ? 'text-right' : ''} ${col.id === 'actions' ? 'pr-5 lg:pr-6' : ''}`}
                          >
                            {col.id === 'contactType' && (
                              <ContactTypeBadge type={contact.contactType} />
                            )}
                            {col.id === 'email' && (
                              <a
                                href={`mailto:${contact.email}`}
                                onClick={(e) => e.stopPropagation()}
                                className="text-xs text-[#2665F1] hover:underline truncate block max-w-[180px]"
                              >
                                {contact.email}
                              </a>
                            )}
                            {col.id === 'phone' && (
                              <a
                                href={`tel:${contact.phone}`}
                                onClick={(e) => e.stopPropagation()}
                                className="text-xs text-[#64648C] hover:text-[#2665F1] transition-colors whitespace-nowrap"
                              >
                                {contact.phone}
                              </a>
                            )}
                            {col.id === 'company' && (
                              <span className="text-xs text-[#64648C] truncate block max-w-[140px]">{contact.company || '—'}</span>
                            )}
                            {col.id === 'associatedStartups' && (
                              <StartupsCell startups={contact.associatedStartups} />
                            )}
                            {col.id === 'role' && (
                              <span className="text-xs text-[#9494B0] truncate block max-w-[140px]">{contact.role || '—'}</span>
                            )}
                            {col.id === 'sectors' && (
                              <SectorBadges sectors={contact.sectors} />
                            )}
                            {col.id === 'addedDate' && (
                              <span className="text-xs text-[#9494B0] whitespace-nowrap">{formatDate(contact.addedDate)}</span>
                            )}
                            {col.id === 'lastInteraction' && (
                              <span className="text-xs text-[#9494B0] whitespace-nowrap">
                                {contact.lastInteraction ? formatDate(contact.lastInteraction) : '—'}
                              </span>
                            )}
                            {col.id === 'tags' && (
                              <TagBadges tags={contact.tags} />
                            )}
                            {col.id === 'actions' && (
                              <div className="relative" ref={actionMenuOpen === contact.id ? actionMenuRef : undefined} onClick={(e) => e.stopPropagation()}>
                                <button
                                  onClick={() => setActionMenuOpen(actionMenuOpen === contact.id ? null : contact.id)}
                                  className="p-1.5 rounded-md text-[#9494B0] hover:text-[#1A1A2E] hover:bg-[#F0F0F6] transition-colors opacity-0 group-hover:opacity-100"
                                >
                                  <MoreVertical className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </button>
                                {actionMenuOpen === contact.id && (
                                  <ActionMenu
                                    onView={() => { handleContactClick(contact); setActionMenuOpen(null) }}
                                    onEdit={() => { onEditContact?.(contact.id, {}); setActionMenuOpen(null) }}
                                    onEmail={() => { window.open(`mailto:${contact.email}`); setActionMenuOpen(null) }}
                                    onNote={() => { handleContactClick(contact); setActionMenuOpen(null) }}
                                  />
                                )}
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
            <div className="md:hidden divide-y divide-[#F0F0F6]">
              {sortedContacts.map((contact) => {
                const typeColors = CONTACT_TYPE_COLORS[contact.contactType]
                return (
                  <button
                    key={contact.id}
                    onClick={() => handleContactClick(contact)}
                    className="w-full text-left px-4 py-3.5 hover:bg-[#F7F8FB] transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-full ${typeColors.avatar} flex items-center justify-center shrink-0`}>
                        <span className="text-xs font-bold text-white">{getInitials(contact.name)}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2 mb-0.5">
                          <p className="text-sm font-medium text-[#1A1A2E] truncate">{contact.name}</p>
                          <span className={`shrink-0 inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold ${typeColors.bg} ${typeColors.text}`}>
                            {contact.contactType}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#9494B0] truncate">{contact.role} {contact.company ? `at ${contact.company}` : ''}</p>
                        <p className="text-[11px] text-[#2665F1] truncate mt-0.5">{contact.email}</p>
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                          {contact.tags.slice(0, 2).map((tag) => {
                            const tc = TAG_COLORS[tag] || TAG_COLORS.Active
                            return (
                              <span key={tag} className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold ${tc.bg} ${tc.text}`}>
                                {tag}
                              </span>
                            )
                          })}
                          {contact.lastInteraction && (
                            <span className="text-[10px] text-[#B8B8CC] ml-auto">{formatDate(contact.lastInteraction)}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </>
        )}
      </div>

      {/* Filter Side Panel */}
      {showFilterPanel && (
        <FilterSidePanel
          activeFilters={activeFilters}
          contactTypes={contactTypes}
          sectors={sectors}
          locations={locations}
          allTags={allTags}
          onApply={(filters) => { handleFilterChange(filters); setShowFilterPanel(false) }}
          onClear={() => { clearFilters(); setShowFilterPanel(false) }}
          onClose={() => setShowFilterPanel(false)}
        />
      )}

      {/* Add Contact Modal */}
      {showAddModal && (
        <AddContactModal
          contactTypes={contactTypes}
          sectors={sectors}
          locations={locations}
          allTags={allTags}
          existingStartups={contacts.flatMap((c) => c.associatedStartups).filter((s, i, arr) => arr.findIndex((x) => x.id === s.id) === i)}
          onSave={(contact) => { onAddContact?.(contact); setShowAddModal(false) }}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  )
}

// --- Sub-components ---

function ContactTypeBadge({ type }: { type: ContactType }) {
  const colors = CONTACT_TYPE_COLORS[type]
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${colors.bg} ${colors.text}`}>
      {type}
    </span>
  )
}

function StartupsCell({ startups }: { startups: Contact['associatedStartups'] }) {
  if (startups.length === 0) return <span className="text-xs text-[#B8B8CC]">—</span>
  if (startups.length === 1) {
    return (
      <span className="text-xs text-[#2665F1] hover:underline truncate block max-w-[140px]" title={startups[0].name}>
        {startups[0].name}
      </span>
    )
  }
  return (
    <span className="text-xs text-[#64648C]">
      <span className="text-[#2665F1]">{startups[0].name}</span>
      <span className="ml-1 text-[10px] font-semibold text-[#9494B0] bg-[#F0F0F6] px-1 py-0.5 rounded" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
        +{startups.length - 1}
      </span>
    </span>
  )
}

function SectorBadges({ sectors }: { sectors: SectorTag[] }) {
  if (sectors.length === 0) return <span className="text-xs text-[#B8B8CC]">—</span>

  const SECTOR_COLORS: Record<string, { bg: string; text: string }> = {
    FinTech: { bg: 'bg-[#2665F1]/[0.08]', text: 'text-[#2665F1]' },
    EdTech: { bg: 'bg-[#7C3AED]/[0.08]', text: 'text-[#7C3AED]' },
    HealthTech: { bg: 'bg-[#DC2626]/[0.08]', text: 'text-[#DC2626]' },
    CleanTech: { bg: 'bg-[#059669]/[0.08]', text: 'text-[#059669]' },
    'AI/ML': { bg: 'bg-[#0D9488]/[0.08]', text: 'text-[#0D9488]' },
    SaaS: { bg: 'bg-[#D97706]/[0.08]', text: 'text-[#D97706]' },
    AgriTech: { bg: 'bg-[#059669]/[0.08]', text: 'text-[#059669]' },
    DeepTech: { bg: 'bg-[#1A1A2E]/[0.08]', text: 'text-[#1A1A2E]' },
    D2C: { bg: 'bg-[#E11D48]/[0.08]', text: 'text-[#E11D48]' },
    Logistics: { bg: 'bg-[#9494B0]/[0.08]', text: 'text-[#9494B0]' },
  }

  const shown = sectors.slice(0, 2)
  const more = sectors.length - shown.length

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {shown.map((sector) => {
        const colors = SECTOR_COLORS[sector] || { bg: 'bg-[#F0F0F6]', text: 'text-[#9494B0]' }
        return (
          <span key={sector} className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold ${colors.bg} ${colors.text}`}>
            {sector}
          </span>
        )
      })}
      {more > 0 && (
        <span className="text-[9px] font-bold text-[#9494B0] bg-[#F0F0F6] px-1 py-0.5 rounded" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          +{more}
        </span>
      )}
    </div>
  )
}

function TagBadges({ tags }: { tags: string[] }) {
  if (tags.length === 0) return <span className="text-xs text-[#B8B8CC]">—</span>

  const shown = tags.slice(0, 2)
  const more = tags.length - shown.length

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {shown.map((tag) => {
        const tc = TAG_COLORS[tag] || { bg: 'bg-[#F0F0F6]', text: 'text-[#9494B0]' }
        return (
          <span key={tag} className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold ${tc.bg} ${tc.text}`}>
            {tag}
          </span>
        )
      })}
      {more > 0 && (
        <span className="text-[9px] font-bold text-[#9494B0] bg-[#F0F0F6] px-1 py-0.5 rounded" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          +{more}
        </span>
      )}
    </div>
  )
}

function ActionMenu({
  onView,
  onEdit,
  onEmail,
  onNote,
}: {
  onView: () => void
  onEdit: () => void
  onEmail: () => void
  onNote: () => void
}) {
  return (
    <>
      <div className="fixed inset-0 z-10" onClick={(e) => { e.stopPropagation() }} />
      <div className="absolute right-0 top-full mt-1 z-20 w-44 bg-white border border-[#E8E8F0] rounded-lg shadow-lg py-1">
        <button onClick={onView} className="w-full text-left px-3 py-1.5 text-xs text-[#64648C] hover:bg-[#F7F8FB] transition-colors flex items-center gap-2">
          <UserIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
          View Profile
        </button>
        <button onClick={onEdit} className="w-full text-left px-3 py-1.5 text-xs text-[#64648C] hover:bg-[#F7F8FB] transition-colors flex items-center gap-2">
          <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
          Edit Contact
        </button>
        <button onClick={onEmail} className="w-full text-left px-3 py-1.5 text-xs text-[#64648C] hover:bg-[#F7F8FB] transition-colors flex items-center gap-2">
          <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
          Send Email
        </button>
        <button onClick={onNote} className="w-full text-left px-3 py-1.5 text-xs text-[#64648C] hover:bg-[#F7F8FB] transition-colors flex items-center gap-2">
          <StickyNote className="w-3.5 h-3.5" strokeWidth={1.5} />
          Add Note
        </button>
      </div>
    </>
  )
}
