import { useState, useMemo } from 'react'
import {
  Plus,
  Send,
  X,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Zap,
  History,
  Award,
  TrendingUp,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Wallet,
  CreditCard,
  IndianRupee,
} from 'lucide-react'
import type {
  ScoutProgrammeProps,
  ScoutSubmission,
  SubmissionStatus,
  PayoutStatus,
  WalletTransactionType,
  WalletTransaction,
  SubmitStartupFormData,
  Reward,
} from '@/../product/sections/scout-programme/types'

function formatRupee(amount: number) {
  const abs = Math.abs(amount)
  if (abs >= 10000000) return `₹${(abs / 10000000).toFixed(1)}Cr`
  if (abs >= 100000) return `₹${(abs / 100000).toFixed(1)}L`
  if (abs >= 1000) return `₹${(abs / 1000).toFixed(0)}K`
  return `₹${abs.toLocaleString('en-IN')}`
}

function formatFullRupee(amount: number) {
  return `₹${Math.abs(amount).toLocaleString('en-IN')}`
}

function relativeTime(iso: string) {
  const ms = Date.now() - new Date(iso).getTime()
  const hours = Math.floor(ms / 3600000)
  if (hours < 1) return 'Just now'
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days}d ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`
  return `${Math.floor(days / 30)}mo ago`
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

// ─── Status Badge Colors (refined per spec) ────────────────────────────────
// Funded → muted indigo, Active → neutral gray, Rejected → muted red, Withdrawn → gray

const STATUS_BADGE: Record<SubmissionStatus, string> = {
  Active: 'bg-[#F0F0F6] text-[#64648C]',
  Funded: 'bg-[#4726EA]/[0.08] text-[#4726EA]',
  Rejected: 'bg-[#DC2626]/[0.06] text-[#B91C1C]',
  Withdrawn: 'bg-[#F0F0F6] text-[#9494B0]',
}

const PAYOUT_BADGE: Record<PayoutStatus, { label: string; classes: string }> = {
  paid: { label: 'Earned', classes: 'bg-[#059669]/[0.08] text-[#059669]' },
  pending: { label: 'Pending', classes: 'bg-[#D97706]/[0.08] text-[#D97706]' },
  projected: { label: 'Projected', classes: 'bg-[#F0F0F6] text-[#64648C]' },
}

const TX_ICON: Record<WalletTransactionType, { icon: typeof ArrowUpRight; color: string }> = {
  'initial-allocation': { icon: Zap, color: 'text-[#059669]' },
  submission: { icon: ArrowDownRight, color: 'text-[#D97706]' },
  refund: { icon: ArrowUpRight, color: 'text-[#059669]' },
  'top-up': { icon: Minus, color: 'text-[#9494B0]' },
}

const STAGE_CHART_COLOR: Record<string, string> = {
  Sourced: '#5B7BAF',
  'Under Review': '#6C5BAE',
  'Due Diligence': '#8B7BBF',
  'TO Review': '#7E8EA3',
  'Mentor Alignment': '#4E6FA8',
  'Investor Coordination': '#9184C4',
  Onboarded: '#3D5A8C',
}

// ─── Reward Accounting ──────────────────────────────────────────────────────

function computeRewardMetrics(rewards: Reward[]) {
  // Total Earned = upfront rewards that are paid + realized profit-share (paid)
  const totalEarned = rewards
    .filter((r) => r.payoutStatus === 'paid')
    .reduce((sum, r) => sum + r.amount, 0)

  // Available to Claim = pending rewards (approved but unclaimed)
  // In our data model, "pending" payoutStatus represents approved but not yet paid
  const availableToClaim = rewards
    .filter((r) => r.payoutStatus === 'pending')
    .reduce((sum, r) => sum + r.amount, 0)

  return { totalEarned, availableToClaim }
}

/** Determine profit share display state */
function getProfitShareState(reward: Reward): { label: string; classes: string } {
  if (reward.type !== 'profit-share') {
    return PAYOUT_BADGE[reward.payoutStatus]
  }

  // Profit share with a triggeredAt means it was realized
  if (reward.triggeredAt && reward.payoutStatus === 'paid') {
    return { label: 'Realized Profit Share', classes: 'bg-[#059669]/[0.08] text-[#059669]' }
  }

  // Profit share that's pending — startup is profitable, awaiting payout
  if (reward.payoutStatus === 'pending') {
    return { label: 'Profit Share Active', classes: 'bg-[#D97706]/[0.08] text-[#D97706]' }
  }

  // Projected — startup funded but not yet profitable
  return { label: 'Projected', classes: 'bg-[#F0F0F6] text-[#64648C]' }
}

// ─── Main Component ─────────────────────────────────────────────────────────

export function ScoutDashboard({
  scoutProfile,
  submissions,
  rewards,
  walletHistory,
  onSubmitStartup,
}: ScoutProgrammeProps) {
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [showCreditHistory, setShowCreditHistory] = useState(false)
  const [selectedSubmission, setSelectedSubmission] = useState<ScoutSubmission | null>(null)

  const summaryMetrics = useMemo(() => {
    const underReview = submissions.filter((s) => s.status === 'Active').length
    const funded = submissions.filter((s) => s.status === 'Funded').length
    const rejected = submissions.filter((s) => s.status === 'Rejected').length
    return { underReview, funded, rejected }
  }, [submissions])

  const rewardMetrics = useMemo(() => computeRewardMetrics(rewards), [rewards])

  const totalAllocatedPool = useMemo(
    () => submissions.reduce((sum, s) => sum + s.creditsAllocated, 0),
    [submissions],
  )

  const topConviction = useMemo(() => {
    return [...submissions]
      .sort((a, b) => b.creditsAllocated - a.creditsAllocated)
      .slice(0, 3)
  }, [submissions])

  const stageDistribution = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const sub of submissions) {
      counts[sub.pipelineStage] = (counts[sub.pipelineStage] || 0) + 1
    }
    return Object.entries(counts)
      .map(([stage, count]) => ({ stage, count }))
      .sort((a, b) => b.count - a.count)
  }, [submissions])

  return (
    <div className="h-full overflow-y-auto bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-5 sm:py-6 space-y-4">

        {/* ─── Header + Credit History + Submit ─────────────────────── */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-[#1A1A2E] tracking-tight">
              Scout Programme
            </h1>
            <p className="text-sm text-[#9494B0] mt-0.5">
              Welcome back, {scoutProfile.name}
            </p>
            <div className="w-8 h-[2px] rounded-full bg-[#4726EA] mt-2.5" />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowCreditHistory(true)}
              className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#E8E8F0] bg-white text-[#64648C] hover:bg-[#F7F8FB] hover:border-[#D8D8E8] transition-colors"
              title="Credit History"
            >
              <History className="w-4 h-4" strokeWidth={1.5} />
            </button>
            {onSubmitStartup && (
              <button
                onClick={() => setShowSubmitModal(true)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                Submit a Startup
              </button>
            )}
          </div>
        </div>

        {/* ─── Scout Overview (two equal columns) ─────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Left — Scout Overview */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#F0F0F6]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
                Scout Overview
              </span>
            </div>
            <div className="grid grid-cols-2">
              <ScoutMetricCell icon={FileText} label="Total Submissions" value={submissions.length.toString()} borderR borderB />
              <ScoutMetricCell icon={Clock} label="Under Review" value={summaryMetrics.underReview.toString()} borderB />
              <ScoutMetricCell icon={CheckCircle} label="Funded" value={summaryMetrics.funded.toString()} accent="amber" borderR />
              <ScoutMetricCell icon={XCircle} label="Rejected" value={summaryMetrics.rejected.toString()} />
            </div>
          </div>

          {/* Right — Wallet & Earnings */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#F0F0F6]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
                Wallet & Earnings
              </span>
            </div>
            <div className="grid grid-cols-2">
              <ScoutMetricCell icon={Wallet} label="Amount Allocated" value={formatRupee(scoutProfile.walletAllocated)} borderR borderB />
              <ScoutMetricCell icon={CreditCard} label="Credit Balance" value={formatRupee(scoutProfile.walletRemaining)} borderB />
            </div>
            <div className="border-t border-[#F0F0F6]">
              <ScoutMetricCell icon={IndianRupee} label="Total Earned" value={formatRupee(rewardMetrics.totalEarned)} accent="green" />
            </div>
          </div>
        </div>

        {/* ─── Section Divider ─── */}
        <div className="h-px bg-[#E5E7EB]" />

        {/* ─── Stage Distribution (left) | Top Conviction (right) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Stage Distribution */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#F0F0F6]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
                Stage Distribution
              </span>
            </div>
            <div className="px-4 py-4">
              <StageSegmentedBar data={stageDistribution} total={submissions.length} />
            </div>
          </div>

          {/* Top Conviction Startups */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#F0F0F6]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
                Top Conviction Startups
              </span>
            </div>
            <div className="p-2.5 space-y-1.5">
              {topConviction.length > 0 ? (
                topConviction.map((sub, idx) => {
                  const allocPct = totalAllocatedPool > 0
                    ? Math.round((sub.creditsAllocated / totalAllocatedPool) * 100)
                    : 0
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setSelectedSubmission(sub)}
                      className="w-full text-left rounded-lg border border-[#E8E8F0] px-3 py-2.5 hover:border-[#D0D0E0] hover:bg-[#F7F8FB] transition-all group"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#F0F0F6] text-[10px] font-semibold text-[#64648C] tabular-nums shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <p className="text-sm font-medium text-[#1A1A2E] truncate group-hover:underline underline-offset-2 decoration-[#D0D0DE]">
                                {sub.startupName}
                              </p>
                              <span className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-semibold ${STATUS_BADGE[sub.status]}`}>
                                {sub.status}
                              </span>
                            </div>
                            <span
                              className="text-sm font-semibold tabular-nums text-[#1F2937] shrink-0"
                              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                            >
                              {formatRupee(sub.creditsAllocated)}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#9494B0] mt-0.5">
                            {sub.founderName}
                            <span className="text-[#D1D5DB] mx-1">&middot;</span>
                            <span className="text-[#6B7280]">{sub.sector}</span>
                          </p>
                          <div className="mt-1.5 flex items-center gap-2">
                            <div className="flex-1 h-1 rounded-full bg-[#F3F4F6] overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{ width: `${allocPct}%`, backgroundColor: '#4F46E5', transition: 'width 300ms ease' }}
                              />
                            </div>
                            <span
                              className="text-[10px] tabular-nums text-[#9CA3AF] shrink-0 w-7 text-right"
                              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                            >
                              {allocPct}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  )
                })
              ) : (
                <p className="text-xs text-[#9CA3AF] text-center py-4">No submissions yet</p>
              )}
            </div>
          </div>
        </div>

        {/* ─── Section Divider ─── */}
        <div className="h-px bg-[#E5E7EB]" />

        {/* ─── My Submissions ───────────────────────────────────── */}
        <div className="border border-[#E8E8F0] rounded-xl overflow-hidden bg-white">
          {/* Header row — hidden on mobile */}
          <div className="hidden sm:grid grid-cols-[1fr_100px_80px_110px_72px_80px_32px] gap-3 px-4 py-2.5 bg-[#F7F8FB] border-b border-[#E8E8F0]">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0]">Startup</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0]">Sector</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] text-right">Credits</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0]">Stage</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] text-right">Activity</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0]">Status</span>
            <span />
          </div>

          {submissions.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-sm text-[#9494B0]">No submissions yet</p>
            </div>
          )}

          {/* Rows */}
          {submissions.map((sub) => {
            const leftBorder = sub.status === 'Funded'
              ? 'border-l-2 border-l-[#059669]'
              : sub.status === 'Rejected'
                ? 'border-l-2 border-l-[#DC2626]'
                : 'border-l-2 border-l-transparent'
            return (
              <div
                key={sub.id}
                className={`group sm:grid sm:grid-cols-[1fr_100px_80px_110px_72px_80px_32px] gap-3 px-4 py-3 border-b border-[#F0F0F6] last:border-b-0 hover:bg-[#F7F8FB] transition-colors cursor-pointer ${leftBorder}`}
                onClick={() => setSelectedSubmission(sub)}
              >
                {/* Startup name + founder */}
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-[#F0F0F6] flex items-center justify-center shrink-0">
                    <span className="text-[11px] font-semibold text-[#64648C] leading-none">
                      {sub.startupName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm font-medium text-[#1A1A2E] truncate block">{sub.startupName}</span>
                    <span className="text-[11px] text-[#9494B0] truncate block">{sub.founderName}</span>
                  </div>
                </div>

                {/* Sector */}
                <div className="flex items-center mt-1 sm:mt-0">
                  <span className="text-xs text-[#64648C] truncate">{sub.sector}</span>
                </div>

                {/* Credits */}
                <div className="flex items-center sm:justify-end mt-1 sm:mt-0">
                  <span
                    className="text-xs font-semibold tabular-nums text-[#1A1A2E]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {formatRupee(sub.creditsAllocated)}
                  </span>
                </div>

                {/* Stage */}
                <div className="flex items-center mt-1 sm:mt-0">
                  <span className="text-xs text-[#64648C]">{sub.pipelineStage}</span>
                </div>

                {/* Activity / Submitted */}
                <div className="flex items-center sm:justify-end mt-1 sm:mt-0">
                  <span className="text-xs text-[#9494B0] tabular-nums" title={formatDate(sub.submittedAt)}>
                    {relativeTime(sub.submittedAt)}
                  </span>
                </div>

                {/* Status */}
                <div className="flex items-center mt-1.5 sm:mt-0">
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${STATUS_BADGE[sub.status]}`}>
                    {sub.status}
                  </span>
                </div>

                {/* Arrow */}
                <div className="hidden sm:flex items-center justify-center">
                  <ChevronRight className="w-3.5 h-3.5 text-[#B8B8CC] group-hover:text-[#64648C] transition-colors" strokeWidth={1.5} />
                </div>
              </div>
            )
          })}
        </div>

        {/* ─── Section Divider ─── */}
        <div className="h-px bg-[#E5E7EB]" />

        {/* ─── Reward Tracker (full width) ────────────────────── */}
        <div className="rounded-lg border border-[#E5E7EB] bg-white overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[#F0F0F6]">
            <span className="text-[10px] font-semibold uppercase tracking-[0.05em] text-[#9CA3AF]">
              Reward Tracker
            </span>
          </div>
          <div className="divide-y divide-[#F0F0F6]">
            {rewards.map((reward) => {
              const rewardState = reward.type === 'profit-share'
                ? getProfitShareState(reward)
                : PAYOUT_BADGE[reward.payoutStatus]
              const displayLabel = reward.type === 'upfront' && reward.payoutStatus === 'paid'
                ? 'Earned'
                : rewardState.label
              const displayClasses = reward.type === 'upfront' && reward.payoutStatus === 'paid'
                ? PAYOUT_BADGE.paid.classes
                : rewardState.classes
              return (
                <div key={reward.id} className="flex items-center gap-3 px-4 py-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    reward.type === 'upfront'
                      ? 'bg-[#D97706]/[0.08]'
                      : 'bg-[#F0F0F6]'
                  }`}>
                    {reward.type === 'upfront' ? (
                      <Award className="w-4 h-4 text-[#D97706]" strokeWidth={1.5} />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-[#64648C]" strokeWidth={1.5} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[#1A1A2E] truncate">{reward.startupName}</p>
                    <p className="text-[11px] text-[#9494B0]">
                      {reward.type === 'upfront' ? 'Upfront' : 'Profit Share'}
                      {' \u00b7 '}
                      {reward.type === 'profit-share' && !reward.triggeredAt
                        ? 'Projected'
                        : reward.triggeredAt
                          ? relativeTime(reward.triggeredAt)
                          : 'Pending'
                      }
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p
                      className="text-sm font-bold tabular-nums text-[#1A1A2E]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {formatFullRupee(reward.amount)}
                    </p>
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold ${displayClasses}`}>
                      {displayLabel}
                    </span>
                  </div>
                </div>
              )
            })}
            {rewards.length === 0 && (
              <div className="text-center py-6 text-xs text-[#9CA3AF]">
                No rewards yet
              </div>
            )}
          </div>
        </div>

      </div>

      {/* ─── Submit Startup Modal ──────────────────────────────── */}
      {showSubmitModal && (
        <SubmitStartupModal
          walletRemaining={scoutProfile.walletRemaining}
          onSubmit={(data) => {
            onSubmitStartup?.(data)
            setShowSubmitModal(false)
          }}
          onClose={() => setShowSubmitModal(false)}
        />
      )}

      {/* ─── Credit History Side Panel ─────────────────────────── */}
      {showCreditHistory && (
        <CreditHistorySidePanel
          walletHistory={walletHistory}
          onClose={() => setShowCreditHistory(false)}
        />
      )}

      {/* ─── Startup Detail Side Panel ─────────────────────────── */}
      {selectedSubmission && (
        <StartupDetailSidePanel
          submission={selectedSubmission}
          onClose={() => setSelectedSubmission(null)}
        />
      )}
    </div>
  )
}

// ─── Stage Segmented Bar ──────────────────────────────────────────────────────

function StageSegmentedBar({
  data,
  total,
}: {
  data: { stage: string; count: number }[]
  total: number
}) {
  if (total === 0) {
    return <p className="text-xs text-[#9494B0] text-center py-6">No submissions yet</p>
  }

  const maxCount = Math.max(...data.map((d) => d.count))

  return (
    <div className="space-y-2.5">
      {data.map((d) => {
        const pct = Math.round((d.count / total) * 100)
        const barWidth = maxCount > 0 ? (d.count / maxCount) * 100 : 0
        const color = STAGE_CHART_COLOR[d.stage] || '#8C96A4'
        return (
          <div key={d.stage}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-[#4A4A68]">{d.stage}</span>
              <div className="flex items-center gap-2">
                <span
                  className="text-[11px] font-semibold tabular-nums text-[#1A1A2E]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {d.count}
                </span>
                <span className="text-[10px] tabular-nums text-[#9494B0] w-7 text-right">
                  {pct}%
                </span>
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-[#F0F0F6] overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${barWidth}%`, backgroundColor: color, transition: 'width 300ms ease' }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── Side Panels ──────────────────────────────────────────────────────────────

function CreditHistorySidePanel({
  walletHistory,
  onClose,
}: {
  walletHistory: WalletTransaction[]
  onClose: () => void
}) {
  return (
    <>
      <div className="fixed inset-0 bg-black/20 z-40" onClick={onClose} />
      <div
        className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white border-l border-[#E8E8F0] shadow-2xl z-50 flex flex-col"
        style={{ animation: 'slideInRight 200ms ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0F0F6] shrink-0">
          <h3 className="text-sm font-semibold text-[#1A1A2E]">Credit History</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9494B0] hover:text-[#64648C] hover:bg-[#F0F0F6] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Transaction list */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#F0F0F6]">
          {walletHistory.slice().reverse().map((tx) => {
            const txMeta = TX_ICON[tx.type]
            const IconComponent = txMeta.icon
            return (
              <div key={tx.id} className="flex items-center gap-3 px-5 py-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 bg-[#F7F8FB] ${txMeta.color}`}>
                  <IconComponent className="w-3.5 h-3.5" strokeWidth={2} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#64648C] truncate">{tx.description}</p>
                  <p className="text-[10px] text-[#9494B0]" title={formatDate(tx.date)}>
                    {relativeTime(tx.date)}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p
                    className={`text-xs font-semibold tabular-nums ${
                      tx.amount > 0 ? 'text-[#059669]' : 'text-[#64648C]'
                    }`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {tx.amount > 0 ? '+' : ''}{formatRupee(tx.amount)}
                  </p>
                  <p
                    className="text-[10px] tabular-nums text-[#9494B0]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Bal: {formatRupee(tx.balanceAfter)}
                  </p>
                </div>
              </div>
            )
          })}

          {walletHistory.length === 0 && (
            <div className="text-center py-12 text-sm text-[#9494B0]">
              No credit history yet
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  )
}

function StartupDetailSidePanel({
  submission,
  onClose,
}: {
  submission: ScoutSubmission
  onClose: () => void
}) {
  return (
    <>
      <div className="fixed inset-0 bg-black/20 z-40" onClick={onClose} />
      <div
        className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white border-l border-[#E8E8F0] shadow-2xl z-50 flex flex-col"
        style={{ animation: 'slideInRight 200ms ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0F0F6] shrink-0">
          <h3 className="text-sm font-semibold text-[#1A1A2E] truncate pr-2">{submission.startupName}</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9494B0] hover:text-[#64648C] hover:bg-[#F0F0F6] transition-colors shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          <div className="space-y-4">
            <DetailRow label="Startup Name" value={submission.startupName} />
            <DetailRow label="Sector" value={submission.sector} />
            <DetailRow label="Founder Name" value={submission.founderName} />
            <DetailRow label="Founder Contact / URL" value="—" />
            <DetailRow
              label="Credit Allocated"
              value={formatFullRupee(submission.creditsAllocated)}
              mono
            />
            <DetailRow label="Date Submitted" value={formatDate(submission.submittedAt)} />
            <DetailRow label="Pipeline Stage" value={submission.pipelineStage} />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  )
}

function DetailRow({
  label,
  value,
  mono,
}: {
  label: string
  value: string
  mono?: boolean
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9494B0] mb-1">{label}</p>
      <p
        className={`text-sm text-[#1A1A2E] ${mono ? 'font-semibold' : ''}`}
        style={mono ? { fontFamily: "'JetBrains Mono', monospace" } : undefined}
      >
        {value}
      </p>
    </div>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ScoutMetricCell({
  icon: Icon,
  label,
  value,
  accent,
  borderR,
  borderB,
}: {
  icon?: typeof Plus
  label: string
  value: string
  accent?: 'amber' | 'green'
  borderR?: boolean
  borderB?: boolean
}) {
  const valueColor = accent === 'amber'
    ? 'text-[#D97706]'
    : accent === 'green'
      ? 'text-[#059669]'
      : 'text-[#1F2937]'

  return (
    <div className={`px-4 py-3.5 flex items-center gap-3 ${borderR ? 'border-r' : ''} ${borderB ? 'border-b' : ''} border-[#F0F0F6]`}>
      {Icon && (
        <Icon className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" strokeWidth={1.5} />
      )}
      <div>
        <p
          className={`text-base font-semibold tabular-nums leading-none ${valueColor}`}
          style={{ fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '-0.01em' }}
        >
          {value}
        </p>
        <p className="text-[11px] text-[#6B7280] mt-1">{label}</p>
      </div>
    </div>
  )
}

function SubmitStartupModal({
  walletRemaining,
  onSubmit,
  onClose,
}: {
  walletRemaining: number
  onSubmit: (data: SubmitStartupFormData) => void
  onClose: () => void
}) {
  const [form, setForm] = useState<SubmitStartupFormData>({
    name: '',
    sector: '',
    fundingStage: '',
    founderName: '',
    founderContact: '',
    url: '',
    creditsToAllocate: 0,
  })

  const maxCredits = walletRemaining
  const creditPercent = maxCredits > 0 ? Math.round((form.creditsToAllocate / maxCredits) * 100) : 0

  const canSubmit =
    form.name.trim() &&
    form.sector.trim() &&
    form.founderName.trim() &&
    form.creditsToAllocate > 0

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="w-full max-w-md bg-white border border-[#E8E8F0] rounded-2xl shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0F0F6]">
            <h3 className="text-sm font-semibold text-[#1A1A2E]">Submit a Startup</h3>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#9494B0] hover:text-[#64648C] hover:bg-[#F0F0F6] transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Form */}
          <div className="px-5 py-4 space-y-3 max-h-[60vh] overflow-y-auto">
            <FormField
              label="Startup Name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
              placeholder="e.g. PayBridge"
            />
            <FormField
              label="Sector"
              value={form.sector}
              onChange={(v) => setForm({ ...form, sector: v })}
              placeholder="e.g. FinTech & Payments"
            />
            <FormField
              label="Funding Stage"
              value={form.fundingStage}
              onChange={(v) => setForm({ ...form, fundingStage: v })}
              placeholder="e.g. Pre-Seed, Seed, Pre-Series A"
            />
            <FormField
              label="Founder Name"
              value={form.founderName}
              onChange={(v) => setForm({ ...form, founderName: v })}
              placeholder="e.g. Kavitha Sundaram"
            />
            <FormField
              label="Founder Contact / URL"
              value={form.founderContact}
              onChange={(v) => setForm({ ...form, founderContact: v })}
              placeholder="Email, LinkedIn, or phone"
            />

            {/* Credit Allocation */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-1.5">
                Credit Allocation
              </label>
              <div className="flex items-center gap-3 mb-2">
                <input
                  type="range"
                  min={0}
                  max={maxCredits}
                  step={50000}
                  value={form.creditsToAllocate}
                  onChange={(e) => setForm({ ...form, creditsToAllocate: Number(e.target.value) })}
                  className="flex-1 accent-[#4726EA]"
                />
                <span
                  className="text-sm font-bold tabular-nums text-[#1A1A2E] w-16 text-right"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {formatRupee(form.creditsToAllocate)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-[#9494B0]">
                <span>
                  Remaining after: {formatRupee(maxCredits - form.creditsToAllocate)}
                </span>
                <span className="tabular-nums" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {creditPercent}% of balance
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 py-4 border-t border-[#F0F0F6] flex items-center justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#9494B0] hover:text-[#64648C] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => canSubmit && onSubmit(form)}
              disabled={!canSubmit}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[#4726EA] text-white hover:bg-[#3B1ED4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-3.5 h-3.5" strokeWidth={2} />
              Submit
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#9494B0] mb-1.5">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 text-sm rounded-lg border border-[#E8E8F0] bg-white text-[#1A1A2E] placeholder:text-[#B8B8CC] outline-none focus:ring-2 focus:ring-[#4726EA]/20 transition-shadow"
      />
    </div>
  )
}
