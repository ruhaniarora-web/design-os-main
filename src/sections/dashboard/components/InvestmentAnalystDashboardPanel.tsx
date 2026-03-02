import type { InvestmentAnalystDashboardProps } from '@/../product/sections/dashboard/types'

const ASSIGNMENT_STATUS_COLORS: Record<string, string> = {
  Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  'In Progress': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  Completed: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  Overdue: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
}

const ANALYSIS_TYPE_COLORS: Record<string, string> = {
  Financial: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-400',
  Market: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-400',
  Technical: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
  Full: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
}

export function InvestmentAnalystDashboardPanel({ data, onAssignmentClick, onStartAnalysis }: InvestmentAnalystDashboardProps) {
  const metrics = [
    { label: 'Assigned Startups', value: data.assignedStartups, sub: 'total in queue' },
    { label: 'Pending Analysis', value: data.pendingAnalysis, sub: data.assignments.some((a) => a.status === 'Overdue') ? '⚠ has overdue' : 'on track' },
    { label: 'Completed This Week', value: data.completedThisWeek, sub: 'analyses finished' },
    { label: 'Avg. Turnaround', value: `${data.avgTurnaroundDays}d`, sub: 'per analysis' },
  ]

  const pendingAssignments = data.assignments.filter((a) => a.status !== 'Completed')
  const completedAssignments = data.assignments.filter((a) => a.status === 'Completed')

  return (
    <div className="p-6 lg:p-8 max-w-6xl" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-stone-100 mb-1">Analyst Dashboard</h2>
        <p className="text-sm text-stone-500 dark:text-stone-400">Your assigned startups and analysis queue.</p>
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

      {/* Active Assignments */}
      <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl mb-6">
        <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Active Assignments</h3>
        </div>

        {pendingAssignments.length === 0 ? (
          <div className="px-5 py-8 text-center text-sm text-stone-500 dark:text-stone-400">No pending assignments. You're all caught up!</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                  <th className="text-left px-5 py-3 font-medium">Startup</th>
                  <th className="text-left px-5 py-3 font-medium">Type</th>
                  <th className="text-left px-5 py-3 font-medium">Deadline</th>
                  <th className="text-left px-5 py-3 font-medium">Status</th>
                  <th className="text-right px-5 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {pendingAssignments.map((asgn) => {
                  const isOverdue = asgn.status === 'Overdue'
                  return (
                    <tr
                      key={asgn.id}
                      onClick={() => onAssignmentClick?.(asgn.id)}
                      className="hover:bg-stone-50 dark:hover:bg-stone-800/50 cursor-pointer transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <span className="text-sm font-medium text-zinc-900 dark:text-stone-100">{asgn.startupName}</span>
                        <span className="text-xs text-stone-500 dark:text-stone-400 ml-2">{asgn.sector}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${ANALYSIS_TYPE_COLORS[asgn.analysisType] || ''}`}>
                          {asgn.analysisType}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`text-sm ${isOverdue ? 'text-red-600 dark:text-red-400 font-medium' : 'text-stone-600 dark:text-stone-400'}`}>
                          {new Date(asgn.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded ${ASSIGNMENT_STATUS_COLORS[asgn.status] || ''}`}>
                          {asgn.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {asgn.status === 'Pending' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              onStartAnalysis?.(asgn.id)
                            }}
                            className="text-xs font-medium text-zinc-900 dark:text-stone-100 px-3 py-1 rounded border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
                          >
                            Start
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Completed */}
      {completedAssignments.length > 0 && (
        <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
          <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Recently Completed</h3>
          </div>
          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {completedAssignments.map((asgn) => (
              <div
                key={asgn.id}
                onClick={() => onAssignmentClick?.(asgn.id)}
                className="px-5 py-3 flex items-center justify-between hover:bg-stone-50 dark:hover:bg-stone-800/50 cursor-pointer transition-colors"
              >
                <div>
                  <span className="text-sm text-stone-600 dark:text-stone-400">{asgn.startupName}</span>
                  <span className={`ml-2 text-[10px] font-semibold px-1.5 py-0.5 rounded ${ANALYSIS_TYPE_COLORS[asgn.analysisType] || ''}`}>
                    {asgn.analysisType}
                  </span>
                </div>
                <span className="text-xs text-green-600 dark:text-green-400 font-medium">Completed</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
