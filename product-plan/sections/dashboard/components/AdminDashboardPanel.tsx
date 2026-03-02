import type { AdminDashboardProps } from '@/../product/sections/dashboard/types'

export function AdminDashboardPanel({ data, onStartupClick }: AdminDashboardProps) {
  const maxStageCount = Math.max(...data.stageDistribution.map((s) => s.count), 1)
  const totalUsers = data.roleBreakdown.reduce((sum, r) => sum + r.count, 0)

  const metrics = [
    { label: 'Total Startups', value: data.totalStartups, sub: 'across platform' },
    { label: 'Active Users', value: data.activeUsers, sub: `${data.roleBreakdown.length} roles` },
    { label: 'Total Funded', value: data.totalFunded, sub: 'startups onboarded' },
    {
      label: 'Platform Health',
      value: `${data.platformHealthScore}%`,
      sub: data.platformHealthScore >= 90 ? 'excellent' : 'needs attention',
      highlight: data.platformHealthScore >= 90,
    },
  ]

  return (
    <div className="p-6 lg:p-8 max-w-6xl" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-stone-100 mb-1">Platform Overview</h2>
        <p className="text-sm text-stone-500 dark:text-stone-400">Admin view of all platform operations and activity.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl p-5">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">{m.label}</p>
            <p
              className={`text-2xl font-semibold ${
                'highlight' in m && m.highlight ? 'text-green-600 dark:text-green-400' : 'text-zinc-900 dark:text-stone-100'
              }`}
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {m.value}
            </p>
            <p className="text-xs text-stone-400 dark:text-stone-500 mt-1">{m.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Stage Distribution */}
        <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
          <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Stage Distribution</h3>
          </div>
          <div className="px-5 py-4 space-y-3">
            {data.stageDistribution.map((stage) => (
              <div key={stage.stage} className="flex items-center gap-3">
                <span className="text-xs text-stone-600 dark:text-stone-400 w-36 shrink-0 truncate">{stage.stage}</span>
                <div className="flex-1 bg-stone-100 dark:bg-stone-800 rounded-full h-5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${(stage.count / maxStageCount) * 100}%`, backgroundColor: stage.color, minWidth: stage.count > 0 ? '8px' : '0' }}
                  />
                </div>
                <span className="text-xs font-semibold text-zinc-900 dark:text-stone-100 w-8 text-right" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {stage.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Role Breakdown */}
        <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
          <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Users by Role</h3>
          </div>
          <div className="px-5 py-4 space-y-3">
            {data.roleBreakdown.map((r) => (
              <div key={r.role} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm text-zinc-900 dark:text-stone-100">{r.role}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-stone-100 dark:bg-stone-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-zinc-700 dark:bg-stone-400 transition-all"
                      style={{ width: `${(r.count / totalUsers) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-stone-600 dark:text-stone-400 w-6 text-right" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {r.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
        <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Recent Activity</h3>
        </div>
        <div className="divide-y divide-stone-100 dark:divide-stone-800">
          {data.recentActivity.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-stone-500 dark:text-stone-400">No recent activity</div>
          ) : (
            data.recentActivity.map((item) => (
              <div
                key={item.id}
                onClick={() => onStartupClick?.(item.id)}
                className="px-5 py-3.5 flex items-start gap-3 hover:bg-stone-50 dark:hover:bg-stone-800/50 cursor-pointer transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-[10px] font-semibold text-stone-500 dark:text-stone-400">
                    {item.actor.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-900 dark:text-stone-100">
                    <span className="font-medium">{item.subject}</span>{' '}
                    <span className="text-stone-500 dark:text-stone-400">{item.action}</span>
                  </p>
                  <p className="text-xs text-stone-400 dark:text-stone-500 mt-0.5">
                    {item.actor}
                    <span className="inline-block ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-stone-100 text-stone-500 dark:bg-stone-800 dark:text-stone-400">
                      {item.actorRole}
                    </span>
                    <span className="ml-2">{item.timestamp}</span>
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
