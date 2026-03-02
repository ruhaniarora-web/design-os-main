import { useState } from 'react'
import { X, Upload } from 'lucide-react'
import type {
  Contact,
  ContactType,
  SectorTag,
  AssociatedStartup,
} from '@/../product/sections/contacts/types'

interface AddContactModalProps {
  contactTypes: ContactType[]
  sectors: SectorTag[]
  locations: string[]
  allTags: string[]
  existingStartups: AssociatedStartup[]
  onSave: (contact: Omit<Contact, 'id' | 'activityTimeline'>) => void
  onClose: () => void
}

export function AddContactModal({
  contactTypes,
  sectors,
  locations,
  allTags,
  existingStartups,
  onSave,
  onClose,
}: AddContactModalProps) {
  const [name, setName] = useState('')
  const [contactType, setContactType] = useState<ContactType | ''>('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [linkedinUrl, setLinkedinUrl] = useState('')
  const [location, setLocation] = useState('')
  const [selectedSectors, setSelectedSectors] = useState<SectorTag[]>([])
  const [selectedStartups, setSelectedStartups] = useState<AssociatedStartup[]>([])
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const isFounder = contactType === 'Founder'
  const isMentorOrInvestor = contactType === 'Mentor' || contactType === 'Investor'

  const toggleSector = (sector: SectorTag) => {
    setSelectedSectors((prev) =>
      prev.includes(sector) ? prev.filter((s) => s !== sector) : [...prev, sector]
    )
  }

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const toggleStartup = (startup: AssociatedStartup) => {
    setSelectedStartups((prev) =>
      prev.some((s) => s.id === startup.id)
        ? prev.filter((s) => s.id !== startup.id)
        : [...prev, startup]
    )
  }

  const validate = (): boolean => {
    const errs: Record<string, string> = {}
    if (!name.trim()) errs.name = 'Name is required'
    if (!contactType) errs.contactType = 'Contact type is required'
    if (!email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Invalid email format'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return

    const newContact: Omit<Contact, 'id' | 'activityTimeline'> = {
      name: name.trim(),
      contactType: contactType as ContactType,
      email: email.trim(),
      phone: phone.trim(),
      profilePicture: null,
      company: company.trim(),
      role: role.trim(),
      linkedinUrl: linkedinUrl.trim(),
      location,
      associatedStartups: selectedStartups,
      sectors: selectedSectors,
      addedDate: new Date().toISOString().split('T')[0],
      lastInteraction: null,
      tags: selectedTags,
      notes: notes.trim()
        ? [{ id: `note-${Date.now()}`, author: 'You', date: new Date().toISOString().split('T')[0], text: notes.trim() }]
        : [],
    }

    onSave(newContact)
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />

      {/* Modal */}
      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-[560px] max-h-[90vh] bg-white rounded-xl shadow-xl flex flex-col"
        style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F0F0F6]">
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Add Contact</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[#9494B0] hover:text-[#64648C] hover:bg-[#F7F8FB] transition-colors">
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {/* Basic Information */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-3">Basic Information</h4>
            <div className="space-y-3">
              <FormField label="Full Name" required error={errors.name}>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  className={`w-full px-3 py-2 text-xs rounded-lg border bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20 ${errors.name ? 'border-[#DC2626]' : 'border-[#E8E8F0]'}`}
                />
              </FormField>

              <FormField label="Contact Type" required error={errors.contactType}>
                <select
                  value={contactType}
                  onChange={(e) => setContactType(e.target.value as ContactType)}
                  className={`w-full px-3 py-2 text-xs rounded-lg border bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20 ${errors.contactType ? 'border-[#DC2626]' : 'border-[#E8E8F0]'}`}
                >
                  <option value="">Select type</option>
                  {contactTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Email" required error={errors.email}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className={`w-full px-3 py-2 text-xs rounded-lg border bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20 ${errors.email ? 'border-[#DC2626]' : 'border-[#E8E8F0]'}`}
                />
              </FormField>

              <FormField label="Phone Number">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91-XXXXXXXXXX"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                />
              </FormField>

              <FormField label="Profile Picture">
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-[#D8D8E8] text-xs text-[#9494B0] hover:border-[#4726EA]/30 hover:text-[#4726EA] transition-colors w-full">
                  <Upload className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Upload photo
                </button>
              </FormField>
            </div>
          </div>

          {/* Professional Information */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-3">Professional Information</h4>
            <div className="space-y-3">
              <FormField label="Company / Organization">
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company name"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                />
              </FormField>

              <FormField label="Role / Position">
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Founder & CEO"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                />
              </FormField>

              <FormField label="LinkedIn URL">
                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                />
              </FormField>

              <FormField label="Location / City">
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                >
                  <option value="">Select city</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </FormField>
            </div>
          </div>

          {/* Founder-specific fields */}
          {isFounder && (
            <div>
              <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-3">Founder Details</h4>
              <FormField label="Associated Startup">
                <select
                  value={selectedStartups[0]?.id || ''}
                  onChange={(e) => {
                    const startup = existingStartups.find((s) => s.id === e.target.value)
                    setSelectedStartups(startup ? [startup] : [])
                  }}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#4726EA]/20"
                >
                  <option value="">Select startup or add new</option>
                  {existingStartups.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </FormField>
            </div>
          )}

          {/* Mentor/Investor-specific fields */}
          {isMentorOrInvestor && (
            <div>
              <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-3">
                {contactType === 'Mentor' ? 'Mentor' : 'Investor'} Details
              </h4>
              <div className="space-y-3">
                <FormField label="Sectors of Expertise">
                  <div className="flex flex-wrap gap-1.5">
                    {sectors.map((sector) => {
                      const isSelected = selectedSectors.includes(sector)
                      return (
                        <button
                          key={sector}
                          type="button"
                          onClick={() => toggleSector(sector)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                            isSelected
                              ? 'bg-[#4726EA] text-white border-[#4726EA]'
                              : 'bg-white text-[#64648C] border-[#E8E8F0] hover:border-[#D8D8E8]'
                          }`}
                        >
                          {sector}
                        </button>
                      )
                    })}
                  </div>
                </FormField>

                <FormField label="Associated Startups">
                  <div className="space-y-1.5 max-h-32 overflow-y-auto border border-[#E8E8F0] rounded-lg p-2">
                    {existingStartups.length === 0 ? (
                      <p className="text-[11px] text-[#B8B8CC] px-1">No startups available</p>
                    ) : (
                      existingStartups.map((startup) => {
                        const isSelected = selectedStartups.some((s) => s.id === startup.id)
                        return (
                          <button
                            key={startup.id}
                            type="button"
                            onClick={() => toggleStartup(startup)}
                            className={`w-full text-left px-2 py-1.5 rounded text-xs transition-colors flex items-center gap-2 ${
                              isSelected ? 'bg-[#4726EA]/[0.06] text-[#4726EA]' : 'text-[#64648C] hover:bg-[#F7F8FB]'
                            }`}
                          >
                            <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${
                              isSelected ? 'bg-[#4726EA] border-[#4726EA]' : 'border-[#D8D8E8]'
                            }`}>
                              {isSelected && (
                                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </span>
                            {startup.name}
                            {startup.stage && <span className="text-[10px] text-[#9494B0] ml-auto">{startup.stage}</span>}
                          </button>
                        )
                      })
                    )}
                  </div>
                </FormField>
              </div>
            </div>
          )}

          {/* Additional Fields */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-3">Additional</h4>
            <div className="space-y-3">
              <FormField label="Tags">
                <div className="flex flex-wrap gap-1.5">
                  {allTags.map((tag) => {
                    const isSelected = selectedTags.includes(tag)
                    return (
                      <button
                        key={tag}
                        type="button"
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
              </FormField>

              <FormField label="Notes">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Internal notes about this contact..."
                  rows={3}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20 resize-none"
                />
              </FormField>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-[#F0F0F6]">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-medium text-[#64648C] border border-[#E8E8F0] hover:bg-[#F7F8FB] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#4726EA] text-white hover:bg-[#3B1FCC] transition-colors"
          >
            Save Contact
          </button>
        </div>
      </div>
    </>
  )
}

function FormField({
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
      <label className="block text-[11px] font-medium text-[#64648C] mb-1">
        {label}
        {required && <span className="text-[#DC2626] ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-[10px] text-[#DC2626] mt-0.5">{error}</p>}
    </div>
  )
}
