import type { ScoutDashboardProps } from '@/../product/sections/dashboard/types'

const STATUS_COLORS: Record<string, string> = {
  Active: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  'Under Review': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  Funded: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  Rejected: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
}

function formatINR(amount: number): string {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`
  return `₹${amount}`
}

export function ScoutDashboardPanel({ data, onSubmitStartup, onViewSubmission }: ScoutDashboardProps) {
  const metrics = [
    { label: 'Wallet Balance', value: data.walletBalance.toLocaleString(), sub: `${data.creditsAllocated} allocated` },
    { label: 'Total Submissions', value: data.totalSubmissions, sub: `${data.fundedCount} funded` },
    { label: 'Funded', value: data.fundedCount, sub: `${((data.fundedCount / Math.max(data.totalSubmissions, 1)) * 100).toFixed(0)}% conversion` },
    { label: 'Total Earnings', value: formatINR(data.totalEarnings), sub: `${formatINR(data.pendingEarnings)} pending` },
  ]

  return (
    <div className="p-6 lg:p-8 max-w-6xl" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-stone-100 mb-1">Scout Dashboard</h2>
          <p className="text-sm text-stone-500 dark:text-stone-400">Track your submissions and earnings from the Scout Programme.</p>
        </div>
        <button
          onClick={() => onSubmitStartup?.()}
          className="px-4 py-2 bg-zinc-900 dark:bg-stone-100 text-white dark:text-zinc-900 text-sm font-medium rounded-lg hover:bg-zinc-800 dark:hover:bg-stone-200 transition-colors shrink-0"
        >
          Submit a Startup
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl p-5">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">{m.label}</p>
            <p className="text-2xl font-semibold text-zinc-900 dark:text-stone-100" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {m.value}
            </p>
            <p className="text-xs text-stone-400 dark:text-stone-500 mt-1">{m.sub}</p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
        <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Recent Submissions</h3>
        </div>

        {data.recentSubmissions.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <p className="text-sm text-stone-500 dark:text-stone-400">You haven't submitted any startups yet.</p>
            <button
              onClick={() => onSubmitStartup?.()}
              className="mt-3 text-sm font-medium text-zinc-900 dark:text-stone-100 underline underline-offset-2"
            >
              Submit your first startup
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                  <th className="text-left px-5 py-3 font-medium">Startup</th>
                  <th className="text-left px-5 py-3 font-medium">Sector</th>
                  <th className="text-left px-5 py-3 font-medium">Status</th>
                  <th className="text-right px-5 py-3 font-medium">Credits</th>
                  <th className="text-right px-5 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {data.recentSubmissions.map((sub) => (
                  <tr
                    key={sub.id}
                    onClick={() => onViewSubmission?.(sub.id)}
                    className="hover:bg-stone-50 dark:hover:bg-stone-800/50 cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3.5 text-sm font-medium text-zinc-900 dark:text-stone-100">{sub.startupName}</td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400">{sub.sector}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded ${STATUS_COLORS[sub.status] || ''}`}>{sub.status}</span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-right text-stone-600 dark:text-stone-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {sub.creditsAllocated}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-right text-stone-500 dark:text-stone-400">
                      {new Date(sub.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
