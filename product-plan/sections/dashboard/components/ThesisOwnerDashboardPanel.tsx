import { AlertTriangle } from 'lucide-react'
import type { ThesisOwnerDashboardProps } from '@/../product/sections/dashboard/types'

export function ThesisOwnerDashboardPanel({ data, onStartupClick, onViewPipeline }: ThesisOwnerDashboardProps) {
  const maxIntake = Math.max(...data.monthlyIntake.map((m) => m.count), 1)

  const metrics = [
    { label: 'Total Startups', value: data.totalStartups, sub: `in ${data.thesisName}` },
    { label: 'Conversion Rate', value: `${data.conversionRate}%`, sub: `${data.eirCount} EIRs active` },
    { label: 'Stagnation Alerts', value: data.stagnationAlerts, sub: data.stagnationAlerts > 0 ? 'needs attention' : 'all clear', highlight: data.stagnationAlerts > 0 },
    { label: 'Avg. Days to Funded', value: data.avgDaysToFunded, sub: 'pipeline duration' },
  ]

  return (
    <div className="p-6 lg:p-8 max-w-6xl" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-stone-100">Thesis Owner Dashboard</h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400">
              {data.thesisName}
            </span>
          </div>
          <p className="text-sm text-stone-500 dark:text-stone-400">Vertical health, pipeline metrics, and startup performance.</p>
        </div>
        <button
          onClick={() => onViewPipeline?.()}
          className="px-4 py-2 bg-zinc-900 dark:bg-stone-100 text-white dark:text-zinc-900 text-sm font-medium rounded-lg hover:bg-zinc-800 dark:hover:bg-stone-200 transition-colors shrink-0"
        >
          View Pipeline
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m) => (
          <div
            key={m.label}
            className={`bg-white dark:bg-zinc-900 border rounded-xl p-5 ${
              m.highlight ? 'border-amber-300 dark:border-amber-700' : 'border-stone-200 dark:border-stone-800'
            }`}
          >
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">{m.label}</p>
            <p className="text-2xl font-semibold text-zinc-900 dark:text-stone-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {m.value}
            </p>
            <p className={`text-xs mt-1 ${m.highlight ? 'text-amber-600 dark:text-amber-400 font-medium' : 'text-stone-400 dark:text-stone-500'}`}>
              {m.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly Intake Chart */}
        <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
          <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Monthly Intake</h3>
          </div>
          <div className="px-5 py-6">
            <div className="flex items-end gap-3 h-32">
              {data.monthlyIntake.map((m) => (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-semibold text-zinc-900 dark:text-stone-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {m.count}
                  </span>
                  <div className="w-full bg-stone-100 dark:bg-stone-800 rounded-t relative" style={{ height: `${(m.count / maxIntake) * 100}%`, minHeight: '4px' }}>
                    <div className="absolute inset-0 bg-zinc-800 dark:bg-stone-300 rounded-t" />
                  </div>
                  <span className="text-[10px] text-stone-500 dark:text-stone-400">{m.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Startups */}
        <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
          <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Top Startups</h3>
          </div>
          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {data.topStartups.map((startup) => (
              <div
                key={startup.id}
                onClick={() => onStartupClick?.(startup.id)}
                className="px-5 py-3 flex items-center gap-3 hover:bg-stone-50 dark:hover:bg-stone-800/50 cursor-pointer transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-zinc-900 dark:text-stone-100 truncate">{startup.name}</span>
                    {startup.stagnationAlert && (
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" strokeWidth={2} />
                    )}
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400">{startup.stage} · {startup.daysInStage}d</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: startup.founderSignalScore >= 85 ? '#22c55e' : startup.founderSignalScore >= 70 ? '#fbbf24' : '#ef4444' }}
                  />
                  <span className="text-xs font-semibold text-stone-600 dark:text-stone-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {startup.founderSignalScore}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
