import type { MainDashboardProps } from '@/../product/sections/dashboard/types'

export function MainDashboardPanel({ data, onStartupClick, onThesisClick, onEirClick }: MainDashboardProps) {
  const maxStageCount = Math.max(...data.stageDistribution.map((s) => s.count), 1)

  return (
    <div className="p-6 lg:p-8 max-w-[1200px]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-stone-100 mb-0.5">Operations Dashboard</h2>
        <p className="text-sm text-stone-500 dark:text-stone-400">Pipeline health, bottlenecks, and workload visibility.</p>
      </div>

      {/* ─── SECTION 1: High-Level KPI Snapshot ─── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
        <KpiCard label="Total Startups" value={data.totalStartups} />
        <KpiCard label="Active Pipeline" value={data.activePipeline} />
        <KpiCard label="Total Funded" value={data.totalFunded} />
        <KpiCard label="Total Rejected" value={data.totalRejected} />
        <KpiCard
          label="Avg. Aging"
          value={`${data.averageAging}d`}
          emphasis
        />
      </div>

      {/* ─── SECTION 2: Stage Distribution & Aging ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
        {/* LEFT — Stage Distribution */}
        <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
          <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Stage Distribution</h3>
          </div>
          <div className="px-5 py-4 space-y-2.5">
            {data.stageDistribution.map((stage) => (
              <div key={stage.stage}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-stone-600 dark:text-stone-400 truncate max-w-[140px]">{stage.stage}</span>
                  <div className="flex items-center gap-3">
                    <span
                      className="text-[11px] text-stone-400 dark:text-stone-500"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {stage.avgDays > 0 ? `${stage.avgDays}d avg` : '—'}
                    </span>
                    <span
                      className="text-xs font-semibold text-zinc-900 dark:text-stone-100 w-12 text-right"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {stage.count} <span className="font-normal text-stone-400 dark:text-stone-500">({stage.percentage}%)</span>
                    </span>
                  </div>
                </div>
                <div className="w-full bg-stone-100 dark:bg-stone-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all bg-indigo-400/70 dark:bg-indigo-500/60"
                    style={{
                      width: `${(stage.count / maxStageCount) * 100}%`,
                      minWidth: stage.count > 0 ? '4px' : '0',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Stalled & Aging Visibility */}
        <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
          <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Stalled &amp; Aging</h3>
          </div>
          <div className="px-5 py-4">
            {/* Threshold counters */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              <StalledBadge label="> 7 days" value={data.stalledSummary.over7Days} />
              <StalledBadge label="> 14 days" value={data.stalledSummary.over14Days} severity="medium" />
              <StalledBadge label="> 30 days" value={data.stalledSummary.over30Days} severity="high" />
            </div>

            {/* Top 5 longest stuck */}
            <p className="text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider mb-2">Longest stuck</p>
            <div className="space-y-0 divide-y divide-stone-100 dark:divide-stone-800">
              {data.stalledSummary.topStalled.map((s) => (
                <div
                  key={s.id}
                  onClick={() => onStartupClick?.(s.id)}
                  className="flex items-center justify-between py-2 cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800/40 -mx-2 px-2 rounded transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-zinc-900 dark:text-stone-100 font-medium truncate">{s.name}</p>
                    <p className="text-[11px] text-stone-400 dark:text-stone-500 truncate">
                      {s.stage} · {s.thesis} · {s.assignedEir}
                    </p>
                  </div>
                  <span
                    className="text-xs font-semibold text-amber-700 dark:text-amber-400 ml-3 shrink-0"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {s.daysStuck}d
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── SECTION 3: Thesis Health Overview ─── */}
      <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl mb-8">
        <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Thesis Health</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 dark:border-stone-800">
                <th className="text-left text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-5 py-3">Thesis</th>
                <th className="text-right text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-4 py-3">Total</th>
                <th className="text-right text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-4 py-3">Active</th>
                <th className="text-right text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-4 py-3">Funded</th>
                <th className="text-right text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-4 py-3">Stalled</th>
                <th className="text-right text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-5 py-3">Avg. Aging</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50 dark:divide-stone-800/60">
              {data.thesisHealth.map((thesis) => {
                const highStall = thesis.stalledCount >= 5
                return (
                  <tr
                    key={thesis.id}
                    onClick={() => onThesisClick?.(thesis.id)}
                    className="hover:bg-stone-50 dark:hover:bg-stone-800/40 cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3 text-zinc-900 dark:text-stone-100 font-medium">{thesis.name}</td>
                    <td className="px-4 py-3 text-right text-stone-600 dark:text-stone-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{thesis.totalStartups}</td>
                    <td className="px-4 py-3 text-right text-stone-600 dark:text-stone-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{thesis.activePipeline}</td>
                    <td className="px-4 py-3 text-right text-stone-600 dark:text-stone-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{thesis.fundedCount}</td>
                    <td className="px-4 py-3 text-right" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      <span className={highStall ? 'text-amber-700 dark:text-amber-400 font-semibold' : 'text-stone-600 dark:text-stone-400'}>
                        {thesis.stalledCount}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right text-stone-600 dark:text-stone-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{thesis.avgAging}d</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── SECTION 4: EIR Workload ─── */}
      <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl mb-8">
        <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">EIR Workload</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 dark:border-stone-800">
                <th className="text-left text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-5 py-3">EIR</th>
                <th className="text-right text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-4 py-3">Assigned</th>
                <th className="text-right text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-4 py-3">Avg. Aging</th>
                <th className="text-right text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-4 py-3">Stalled</th>
                <th className="text-right text-[11px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider px-5 py-3">Funded</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50 dark:divide-stone-800/60">
              {data.eirWorkload.map((eir) => (
                <tr
                  key={eir.id}
                  onClick={() => onEirClick?.(eir.id)}
                  className="hover:bg-stone-50 dark:hover:bg-stone-800/40 cursor-pointer transition-colors"
                >
                  <td className="px-5 py-3 text-zinc-900 dark:text-stone-100 font-medium">{eir.name}</td>
                  <td className="px-4 py-3 text-right text-stone-600 dark:text-stone-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{eir.assignedStartups}</td>
                  <td className="px-4 py-3 text-right text-stone-600 dark:text-stone-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{eir.avgAging}d</td>
                  <td className="px-4 py-3 text-right" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    <span className={eir.stalledStartups >= 4 ? 'text-amber-700 dark:text-amber-400 font-semibold' : 'text-stone-600 dark:text-stone-400'}>
                      {eir.stalledStartups}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right text-stone-600 dark:text-stone-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{eir.fundedCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── SECTION 5: Recent Activity ─── */}
      <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
        <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Recent Activity</h3>
        </div>
        <div className="divide-y divide-stone-100 dark:divide-stone-800">
          {data.recentActivity.map((item) => (
            <div
              key={item.id}
              onClick={() => onStartupClick?.(item.id)}
              className="px-5 py-3 flex items-center gap-4 hover:bg-stone-50 dark:hover:bg-stone-800/40 cursor-pointer transition-colors"
            >
              <span
                className="text-[11px] text-stone-400 dark:text-stone-500 w-20 shrink-0"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {item.timestamp}
              </span>
              <div className="flex-1 min-w-0">
                <span className="text-sm font-medium text-zinc-900 dark:text-stone-100">{item.startupName}</span>
                <span className="text-sm text-stone-500 dark:text-stone-400 ml-1.5">{item.action}</span>
              </div>
              <span className="text-xs text-stone-400 dark:text-stone-500 shrink-0 hidden sm:block">{item.triggeredBy}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Sub-components ─── */

function KpiCard({ label, value, emphasis }: { label: string; value: string | number; emphasis?: boolean }) {
  return (
    <div
      className={`border rounded-xl px-4 py-4 ${
        emphasis
          ? 'bg-zinc-900 dark:bg-stone-100 border-zinc-900 dark:border-stone-200'
          : 'bg-white dark:bg-zinc-900 border-stone-200 dark:border-stone-800'
      }`}
    >
      <p
        className={`text-[11px] font-medium uppercase tracking-wider mb-1.5 ${
          emphasis ? 'text-stone-400 dark:text-stone-500' : 'text-stone-500 dark:text-stone-400'
        }`}
      >
        {label}
      </p>
      <p
        className={`text-2xl font-semibold ${
          emphasis ? 'text-white dark:text-zinc-900' : 'text-zinc-900 dark:text-stone-100'
        }`}
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {value}
      </p>
    </div>
  )
}

function StalledBadge({ label, value, severity }: { label: string; value: number; severity?: 'medium' | 'high' }) {
  const colorClass =
    severity === 'high'
      ? 'text-red-700 dark:text-red-400'
      : severity === 'medium'
        ? 'text-amber-700 dark:text-amber-400'
        : 'text-stone-600 dark:text-stone-400'

  return (
    <div className="bg-stone-50 dark:bg-stone-800/60 rounded-lg px-3 py-2.5 text-center">
      <p
        className={`text-xl font-semibold ${colorClass}`}
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {value}
      </p>
      <p className="text-[10px] font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider mt-0.5">{label}</p>
    </div>
  )
}
