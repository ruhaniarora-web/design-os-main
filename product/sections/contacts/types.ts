/** Contact type categories */
export type ContactType =
  | 'Founder'
  | 'Mentor'
  | 'Corporate Partner'
  | 'Investor'
  | 'EIR'
  | 'Thesis Owner'
  | 'Other'

/** Sector/expertise tags */
export type SectorTag =
  | 'FinTech'
  | 'EdTech'
  | 'HealthTech'
  | 'CleanTech'
  | 'AI/ML'
  | 'SaaS'
  | 'AgriTech'
  | 'DeepTech'
  | 'D2C'
  | 'Logistics'

export interface AssociatedStartup {
  id: string
  name: string
  stage?: string
}

export interface ContactNote {
  id: string
  author: string
  date: string
  text: string
}

export interface ActivityEntry {
  id: string
  description: string
  date: string
  type: 'meeting' | 'investment' | 'assignment' | 'note' | 'email' | 'general'
}

export interface Contact {
  id: string
  name: string
  contactType: ContactType
  email: string
  phone: string
  profilePicture: string | null
  company: string
  role: string
  linkedinUrl: string
  location: string
  associatedStartups: AssociatedStartup[]
  sectors: SectorTag[]
  addedDate: string
  lastInteraction: string | null
  tags: string[]
  notes: ContactNote[]
  activityTimeline: ActivityEntry[]
}

export interface ContactFilters {
  contactTypes?: ContactType[]
  sectors?: SectorTag[]
  associatedStartup?: string
  location?: string
  dateFrom?: string
  dateTo?: string
  tags?: string[]
}

export interface ContactsProps {
  contacts: Contact[]
  contactTypes: ContactType[]
  sectors: SectorTag[]
  locations: string[]
  allTags: string[]

  onContactClick?: (contactId: string) => void
  onContactClose?: () => void
  onAddContact?: (contact: Omit<Contact, 'id' | 'activityTimeline'>) => void
  onEditContact?: (contactId: string, updates: Partial<Contact>) => void
  onDeleteContact?: (contactId: string) => void
  onFilterChange?: (filters: ContactFilters) => void
  onExport?: (contactIds?: string[]) => void
  onBulkEmail?: (contactIds: string[]) => void
  onBulkTag?: (contactIds: string[], tag: string) => void
  onBulkDelete?: (contactIds: string[]) => void
}
