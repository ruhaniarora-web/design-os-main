import { X, ExternalLink, Clock, Sparkles, MessageSquare, FileText } from 'lucide-react'
import type { StartupDrawerDetail } from '@/../product/sections/pipeline-and-startup-management/types'

interface StartupDrawerProps {
  startup: StartupDrawerDetail
  onClose?: () => void
  onNavigateToStartup?: (id: string) => void
}

const STAGE_DOT_COLOR: Record<string, string> = {
  'Application Received': 'bg-[#9494B0]',
  'Initial Screening': 'bg-[#2665F1]',
  'Mentor Call': 'bg-[#0D9488]',
  'Due Diligence': 'bg-[#D97706]',
  'Fund Deployment': 'bg-[#059669]',
  Rejected: 'bg-[#DC2626]',
  'On Hold': 'bg-[#D97706]',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

function formatRelativeDate(iso: string) {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  return `${diff}d ago`
}

export function StartupDrawer({ startup, onClose, onNavigateToStartup }: StartupDrawerProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white border-l border-[#E8E8F0] z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-4 border-b border-[#F0F0F6]">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-base font-semibold text-[#1A1A2E] truncate">
                {startup.name}
              </h3>
              {startup.stagnationAlert && (
                <span className="shrink-0 w-2 h-2 rounded-full bg-[#D97706] animate-pulse" />
              )}
            </div>
            <p className="text-xs text-[#64648C]">
              {startup.sector} · {startup.thesisName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 p-1.5 rounded-lg text-[#9494B0] hover:text-[#64648C] hover:bg-[#F0F0F6] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {/* Key metrics */}
          <div className="grid grid-cols-3 gap-px bg-[#F0F0F6] border-b border-[#F0F0F6]">
            <div className="bg-white px-4 py-3 text-center">
              <p className="text-lg font-bold tabular-nums text-[#1A1A2E]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {startup.founderSignalScore}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-medium mt-0.5">Signal</p>
            </div>
            <div className="bg-white px-4 py-3 text-center">
              <p className="text-lg font-bold tabular-nums text-[#1A1A2E]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {startup.daysInStage}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-medium mt-0.5">Days in stage</p>
            </div>
            <button
              disabled
              title="Pitch deck not available"
              className="bg-white px-4 py-3 text-center flex flex-col items-center justify-center gap-1 cursor-not-allowed"
            >
              <FileText className="w-4 h-4 text-[#9494B0]" strokeWidth={1.5} />
              <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-medium mt-0.5">Pitch Deck</p>
            </button>
          </div>

          {/* Founder + Description */}
          <div className="px-5 py-4 border-b border-[#F0F0F6]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full bg-[#F0F0F6] flex items-center justify-center">
                <span className="text-[10px] font-bold text-[#64648C]">
                  {startup.founderName.split(' ').map(w => w[0]).join('')}
                </span>
              </div>
              <p className="text-xs font-medium text-[#4A4A68]">{startup.founderName}</p>
              <span className="text-[10px] text-[#9494B0]">Founder</span>
            </div>
            <p className="text-sm text-[#4A4A68] leading-relaxed">{startup.description}</p>
          </div>

          {/* AI Thesis */}
          <div className="px-5 py-4 border-b border-[#F0F0F6]">
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" strokeWidth={1.5} />
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0]">AI Thesis</h4>
            </div>
            <p className="text-sm text-[#4A4A68] leading-relaxed bg-[#D97706]/[0.05] rounded-lg px-3.5 py-3 border border-[#D97706]/10">
              {startup.aiThesisSnippet}
            </p>
          </div>

          {/* Stage History */}
          <div className="px-5 py-4 border-b border-[#F0F0F6]">
            <div className="flex items-center gap-1.5 mb-3">
              <Clock className="w-3.5 h-3.5 text-[#9494B0]" strokeWidth={1.5} />
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0]">Stage History</h4>
            </div>

            <div className="space-y-0">
              {startup.stageHistory.map((entry, i) => {
                const isLast = i === startup.stageHistory.length - 1
                return (
                  <div key={i} className="flex gap-3">
                    {/* Timeline line */}
                    <div className="flex flex-col items-center">
                      <div className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${STAGE_DOT_COLOR[entry.stage] || 'bg-[#9494B0]'} ${isLast ? 'ring-2 ring-offset-2 ring-offset-white ring-[#E8E8F0]' : ''}`} />
                      {!isLast && <div className="w-px flex-1 bg-[#E8E8F0] my-1" />}
                    </div>

                    {/* Content */}
                    <div className={`pb-3`}>
                      <p className="text-sm font-medium text-[#1A1A2E]">{entry.stage}</p>
                      <p className="text-[11px] text-[#9494B0] mt-0.5">
                        {formatDate(entry.enteredAt)}
                        {entry.daysSpent != null && (
                          <span className="ml-1.5 text-[#9494B0]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                            · {entry.daysSpent}d
                          </span>
                        )}
                        {entry.daysSpent == null && (
                          <span className="ml-1.5 text-[#D97706] font-medium">· Current</span>
                        )}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Recent Notes */}
          <div className="px-5 py-4">
            <div className="flex items-center gap-1.5 mb-3">
              <MessageSquare className="w-3.5 h-3.5 text-[#9494B0]" strokeWidth={1.5} />
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0]">Recent Notes</h4>
            </div>

            <div className="space-y-3">
              {startup.recentNotes.map((note, i) => (
                <div key={i} className="bg-[#F7F8FB] rounded-lg px-3.5 py-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-[#4A4A68]">{note.author}</span>
                    <span className="text-[10px] text-[#9494B0]">{formatRelativeDate(note.date)}</span>
                  </div>
                  <p className="text-sm text-[#64648C] leading-relaxed">{note.text}</p>
                </div>
              ))}

              {startup.recentNotes.length === 0 && (
                <p className="text-xs text-[#9494B0] text-center py-4">No notes yet</p>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-[#F0F0F6] bg-[#F7F8FB]/50">
          <button
            onClick={() => onNavigateToStartup?.(startup.id)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#4726EA] text-white text-sm font-medium hover:bg-[#3B1ED4] transition-colors"
          >
            View Full Page
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </>
  )
}
