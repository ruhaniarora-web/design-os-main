import { Sparkles, Users, TrendingUp, Box, Globe, CircleDollarSign } from 'lucide-react'
import type { AIThesis } from '@/../product/sections/startup-view-page/types'

interface AIThesisCardProps {
  thesis: AIThesis
  onAnnotate?: (text: string) => void
}

function relativeTime(iso: string) {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff < 7) return `${diff}d ago`
  if (diff < 30) return `${Math.floor(diff / 7)}w ago`
  return `${Math.floor(diff / 30)}mo ago`
}

/** Derive 5 scoring categories from the founder signal breakdown */
function deriveScores(thesis: AIThesis) {
  const b = thesis.founderSignalBreakdown
  return [
    {
      label: 'Founders',
      score: Math.round((b.domainExpertise + b.executionTrackRecord) / 2),
      icon: <Users className="w-3.5 h-3.5" strokeWidth={1.5} />,
      reasoning: `Domain expertise rated ${b.domainExpertise}/100 with strong execution track record at ${b.executionTrackRecord}/100. Team completeness is ${b.teamCompleteness}/100.`,
    },
    {
      label: 'Traction',
      score: b.executionTrackRecord,
      icon: <TrendingUp className="w-3.5 h-3.5" strokeWidth={1.5} />,
      reasoning: `Execution history suggests ${b.executionTrackRecord >= 85 ? 'strong' : 'moderate'} traction capability. Track record of ${b.executionTrackRecord}/100 indicates ${b.executionTrackRecord >= 85 ? 'proven ability to deliver and scale' : 'developing momentum with room for growth'}.`,
    },
    {
      label: 'Product',
      score: b.teamCompleteness,
      icon: <Box className="w-3.5 h-3.5" strokeWidth={1.5} />,
      reasoning: `Team completeness at ${b.teamCompleteness}/100 reflects ${b.teamCompleteness >= 85 ? 'a well-rounded team capable of building and iterating' : 'adequate product development capacity'}.`,
    },
    {
      label: 'Market',
      score: Math.round((b.domainExpertise + b.networkStrength) / 2),
      icon: <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />,
      reasoning: `Deep domain knowledge (${b.domainExpertise}/100) paired with network strength (${b.networkStrength}/100) suggests ${b.domainExpertise >= 85 ? 'strong market positioning' : 'moderate market access'}.`,
    },
    {
      label: 'Financials',
      score: b.networkStrength,
      icon: <CircleDollarSign className="w-3.5 h-3.5" strokeWidth={1.5} />,
      reasoning: `Network strength of ${b.networkStrength}/100 indicates ${b.networkStrength >= 85 ? 'strong fundraising potential and investor access' : 'developing financial networks'}.`,
    },
  ]
}

export function AIThesisCard({ thesis }: AIThesisCardProps) {
  const scores = deriveScores(thesis)

  return (
    <div className="bg-white border border-[#E8E8F0] rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#F0F0F6]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#4726EA]/[0.08] flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-[#4726EA]" strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#1A1A2E]">AI Score</h3>
            <p className="text-[10px] text-[#9494B0]">
              Generated {relativeTime(thesis.generatedAt)}
            </p>
          </div>
        </div>
        {/* Overall AI Score */}
        <div className="text-right">
          <p
            className="text-2xl font-bold tabular-nums leading-none text-[#4726EA]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {thesis.founderSignalScore}
          </p>
          <p className="text-[10px] uppercase tracking-wider text-[#9494B0] font-medium mt-0.5">
            Overall
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="divide-y divide-[#F0F0F6]">
        {/* Category Score Cards — Grid Layout */}
        <div className="px-5 py-4">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-3">
            Category Scores
          </h4>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {scores.map((cat) => (
              <div
                key={cat.label}
                className="bg-[#F7F8FB] border border-[#E8E8F0] rounded-lg px-3.5 py-3"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[#9494B0]">{cat.icon}</span>
                  <span className="text-[11px] font-semibold text-[#64648C] uppercase tracking-wider">{cat.label}</span>
                </div>
                <p
                  className="text-xl font-bold tabular-nums text-[#4726EA] leading-none mb-1.5"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {cat.score}
                </p>
                {/* Score bar */}
                <div className="h-1 bg-[#E8E8F0] rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full rounded-full bg-[#4726EA] transition-all"
                    style={{ width: `${cat.score}%` }}
                  />
                </div>
                <p className="text-[10px] text-[#64648C] leading-relaxed">
                  {cat.reasoning}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Overview */}
        <div className="px-5 py-4">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-3">
            AI Overview
          </h4>
          <p className="text-sm text-[#4A4A68] leading-relaxed">
            {thesis.opportunityNarrative}
          </p>
          {thesis.redFlags.length > 0 && (
            <div className="mt-3 space-y-1.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0]">Red Flags</p>
              {thesis.redFlags.map((flag, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0 mt-1.5" />
                  <p className="text-xs text-[#64648C]">{flag}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Market Sizing */}
        <div className="px-5 py-4">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-3">
            Market Sizing
          </h4>
          <div className="grid grid-cols-3 gap-3">
            {(['tam', 'sam', 'som'] as const).map((key) => (
              <div
                key={key}
                className="bg-[#F7F8FB] rounded-lg px-3 py-2.5 text-center"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#9494B0] mb-1">
                  {key}
                </p>
                <p className="text-xs font-medium text-[#1A1A2E] leading-snug">
                  {thesis.marketSizing[key]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
