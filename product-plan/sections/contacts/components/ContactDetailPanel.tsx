import {
  ArrowLeft,
  Mail,
  Phone,
  Copy,
  ExternalLink,
  MapPin,
  Building2,
  Briefcase,
  Pencil,
  Clock,
  StickyNote,
  Plus,
  Calendar,
  Users,
  TrendingUp,
  CheckCircle2,
  MessageSquare,
  DollarSign,
  UserCheck,
  Tag,
} from 'lucide-react'
import type { Contact, ContactType, SectorTag } from '@/../product/sections/contacts/types'
import { useState } from 'react'

const CONTACT_TYPE_COLORS: Record<ContactType, { bg: string; text: string; avatar: string }> = {
  Founder: { bg: 'bg-[#2665F1]/[0.08]', text: 'text-[#2665F1]', avatar: 'bg-[#2665F1]' },
  Mentor: { bg: 'bg-[#059669]/[0.08]', text: 'text-[#059669]', avatar: 'bg-[#059669]' },
  'Corporate Partner': { bg: 'bg-[#7C3AED]/[0.08]', text: 'text-[#7C3AED]', avatar: 'bg-[#7C3AED]' },
  Investor: { bg: 'bg-[#D97706]/[0.08]', text: 'text-[#D97706]', avatar: 'bg-[#D97706]' },
  EIR: { bg: 'bg-[#0D9488]/[0.08]', text: 'text-[#0D9488]', avatar: 'bg-[#0D9488]' },
  'Thesis Owner': { bg: 'bg-[#1A1A2E]/[0.08]', text: 'text-[#1A1A2E]', avatar: 'bg-[#1A1A2E]' },
  Other: { bg: 'bg-[#9494B0]/[0.08]', text: 'text-[#9494B0]', avatar: 'bg-[#9494B0]' },
}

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

const ACTIVITY_ICONS: Record<string, typeof Clock> = {
  meeting: MessageSquare,
  investment: DollarSign,
  assignment: UserCheck,
  note: StickyNote,
  email: Mail,
  general: CheckCircle2,
}

function getInitials(name: string): string {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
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
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
}

function formatFullDate(dateStr: string): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const date = new Date(dateStr)
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
}

function copyToClipboard(text: string) {
  navigator.clipboard?.writeText(text)
}

interface ContactDetailPanelProps {
  contact: Contact
  onClose: () => void
  onEdit: () => void
  onEmail: () => void
  onDelete: () => void
  onNavigateToStartup?: (id: string) => void
}

export function ContactDetailPanel({
  contact,
  onClose,
  onEdit,
  onEmail,
  onDelete,
  onNavigateToStartup,
}: ContactDetailPanelProps) {
  const typeColors = CONTACT_TYPE_COLORS[contact.contactType]
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const handleCopy = (value: string, field: string) => {
    copyToClipboard(value)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 1500)
  }

  return (
    <div className="h-full flex flex-col" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Back nav */}
      <div className="px-5 lg:px-8 py-3 border-b border-[#F0F0F6] bg-white/80 backdrop-blur-sm">
        <button
          onClick={onClose}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9494B0] hover:text-[#64648C] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          Back to Contacts
        </button>
      </div>

      {/* Scrollable profile content */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-5 lg:px-8 py-6 max-w-[1200px]">
          {/* Profile header */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5 mb-8">
            <div className={`w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full ${typeColors.avatar} flex items-center justify-center shrink-0`}>
              <span className="text-xl sm:text-2xl font-bold text-white">{getInitials(contact.name)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-semibold text-[#1A1A2E] tracking-tight">{contact.name}</h1>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${typeColors.bg} ${typeColors.text}`}>
                      {contact.contactType}
                    </span>
                    {contact.company && (
                      <span className="text-sm text-[#64648C]">
                        {contact.role ? `${contact.role} at ` : ''}{contact.company}
                      </span>
                    )}
                  </div>
                  {contact.location && (
                    <div className="flex items-center gap-1.5 mt-2 text-[#9494B0]">
                      <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span className="text-xs">{contact.location}</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={onEdit}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white text-[#64648C] border border-[#E8E8F0] hover:border-[#D8D8E8] transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Edit
                  </button>
                  <button
                    onClick={onEmail}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#4726EA] text-white hover:bg-[#3B1FCC] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Send Email
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Two-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-6">
            {/* Left column — 3/5 width */}
            <div className="lg:col-span-3 space-y-5">
              {/* Contact Information */}
              <ProfileCard title="Contact Information">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  <InfoField
                    icon={<Mail className="w-4 h-4" strokeWidth={1.5} />}
                    label="Email"
                    value={
                      <div className="flex items-center gap-2">
                        <a href={`mailto:${contact.email}`} className="text-[#2665F1] hover:underline text-sm truncate">{contact.email}</a>
                        <button onClick={() => handleCopy(contact.email, 'email')} className="shrink-0 p-1 rounded hover:bg-[#F0F0F6] text-[#9494B0] hover:text-[#64648C] transition-colors" title="Copy email">
                          {copiedField === 'email' ? <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" strokeWidth={2} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />}
                        </button>
                      </div>
                    }
                  />
                  <InfoField
                    icon={<Phone className="w-4 h-4" strokeWidth={1.5} />}
                    label="Phone"
                    value={
                      <div className="flex items-center gap-2">
                        <a href={`tel:${contact.phone}`} className="text-sm text-[#1A1A2E] hover:text-[#2665F1] transition-colors">{contact.phone}</a>
                        <button onClick={() => handleCopy(contact.phone, 'phone')} className="shrink-0 p-1 rounded hover:bg-[#F0F0F6] text-[#9494B0] hover:text-[#64648C] transition-colors" title="Copy phone">
                          {copiedField === 'phone' ? <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" strokeWidth={2} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />}
                        </button>
                      </div>
                    }
                  />
                  {contact.linkedinUrl && (
                    <InfoField
                      icon={<ExternalLink className="w-4 h-4" strokeWidth={1.5} />}
                      label="LinkedIn"
                      value={
                        <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-[#2665F1] hover:underline">
                          LinkedIn Profile
                        </a>
                      }
                    />
                  )}
                  <InfoField
                    icon={<Calendar className="w-4 h-4" strokeWidth={1.5} />}
                    label="Added"
                    value={<span className="text-sm text-[#1A1A2E]">{formatFullDate(contact.addedDate)}</span>}
                  />
                </div>
              </ProfileCard>

              {/* Professional Information */}
              <ProfileCard title="Professional Information">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                    {contact.company && (
                      <InfoField
                        icon={<Building2 className="w-4 h-4" strokeWidth={1.5} />}
                        label="Company"
                        value={<span className="text-sm text-[#1A1A2E]">{contact.company}</span>}
                      />
                    )}
                    {contact.role && (
                      <InfoField
                        icon={<Briefcase className="w-4 h-4" strokeWidth={1.5} />}
                        label="Role"
                        value={<span className="text-sm text-[#1A1A2E]">{contact.role}</span>}
                      />
                    )}
                  </div>
                  {contact.sectors.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
                        <span className="text-[11px] font-medium text-[#9494B0] uppercase tracking-wider">Expertise</span>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {contact.sectors.map((sector) => {
                          const sc = SECTOR_COLORS[sector] || { bg: 'bg-[#F0F0F6]', text: 'text-[#9494B0]' }
                          return (
                            <span key={sector} className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${sc.bg} ${sc.text}`}>
                              {sector}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </ProfileCard>

              {/* Associated Startups */}
              {contact.associatedStartups.length > 0 && (
                <ProfileCard title={`Associated Startups (${contact.associatedStartups.length})`}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {contact.associatedStartups.map((startup) => (
                      <button
                        key={startup.id}
                        onClick={() => onNavigateToStartup?.(startup.id)}
                        className="text-left flex items-center gap-3 p-3 rounded-lg border border-[#E8E8F0] hover:border-[#D8D8E8] hover:bg-[#F7F8FB] transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#4726EA]/[0.06] flex items-center justify-center shrink-0">
                          <Building2 className="w-4 h-4 text-[#4726EA]" strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-[#1A1A2E] truncate">{startup.name}</p>
                          {startup.stage && (
                            <p className="text-[11px] text-[#9494B0]">{startup.stage}</p>
                          )}
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-[#B8B8CC] shrink-0" strokeWidth={1.5} />
                      </button>
                    ))}
                  </div>
                </ProfileCard>
              )}
            </div>

            {/* Right column — 2/5 width */}
            <div className="lg:col-span-2 space-y-5">
              {/* Activity Timeline */}
              {contact.activityTimeline.length > 0 && (
                <ProfileCard title="Activity Timeline">
                  <div className="space-y-0">
                    {contact.activityTimeline.map((activity, idx) => {
                      const Icon = ACTIVITY_ICONS[activity.type] || CheckCircle2
                      const isLast = idx === contact.activityTimeline.length - 1
                      return (
                        <div key={activity.id} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full bg-[#F0F0F6] flex items-center justify-center shrink-0">
                              <Icon className="w-3.5 h-3.5 text-[#9494B0]" strokeWidth={1.5} />
                            </div>
                            {!isLast && <div className="w-px flex-1 bg-[#E8E8F0] my-1" />}
                          </div>
                          <div className={`pb-4 ${isLast ? '' : ''}`}>
                            <p className="text-sm text-[#1A1A2E] leading-snug">{activity.description}</p>
                            <p className="text-[11px] text-[#9494B0] mt-0.5">{formatDate(activity.date)}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </ProfileCard>
              )}

              {/* Notes */}
              <ProfileCard
                title={`Notes (${contact.notes.length})`}
                action={
                  <button className="flex items-center gap-1 text-[11px] font-medium text-[#4726EA] hover:underline">
                    <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                    Add Note
                  </button>
                }
              >
                {contact.notes.length === 0 ? (
                  <p className="text-sm text-[#B8B8CC]">No notes yet</p>
                ) : (
                  <div className="space-y-3">
                    {contact.notes.map((note) => (
                      <div key={note.id} className="bg-[#F7F8FB] rounded-lg p-3.5">
                        <p className="text-sm text-[#1A1A2E] leading-relaxed">{note.text}</p>
                        <div className="flex items-center gap-2 mt-2.5 pt-2 border-t border-[#E8E8F0]">
                          <span className="text-[11px] font-medium text-[#64648C]">{note.author}</span>
                          <span className="text-[11px] text-[#B8B8CC]">{formatDate(note.date)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </ProfileCard>

              {/* Tags */}
              <ProfileCard title="Tags">
                {contact.tags.length === 0 ? (
                  <p className="text-sm text-[#B8B8CC]">No tags</p>
                ) : (
                  <div className="flex items-center gap-2 flex-wrap">
                    {contact.tags.map((tag) => {
                      const tc = TAG_COLORS[tag] || { bg: 'bg-[#F0F0F6]', text: 'text-[#9494B0]' }
                      return (
                        <span key={tag} className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${tc.bg} ${tc.text}`}>
                          {tag}
                        </span>
                      )
                    })}
                  </div>
                )}
              </ProfileCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProfileCard({
  title,
  action,
  children,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="bg-white border border-[#E8E8F0] rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0]">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  )
}

function InfoField({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-[#9494B0] mt-0.5 shrink-0">{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] text-[#9494B0] font-medium mb-1">{label}</p>
        <div>{value}</div>
      </div>
    </div>
  )
}
