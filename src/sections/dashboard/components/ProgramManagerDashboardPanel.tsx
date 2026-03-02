import type { ProgramManagerDashboardProps } from '@/../product/sections/dashboard/types'

const PROGRAM_STATUS_COLORS: Record<string, string> = {
  Open: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  Closed: 'bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-400',
  Upcoming: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
}

export function ProgramManagerDashboardPanel({ data, onProgramClick, onCreateProgram }: ProgramManagerDashboardProps) {
  const metrics = [
    { label: 'Active Programs', value: data.activePrograms, sub: `${data.programSummaries.filter((p) => p.status === 'Open').length} intake open` },
    { label: 'Total Applications', value: data.totalApplications, sub: 'across all programs' },
    { label: 'Fill Rate', value: `${data.fillRate}%`, sub: 'average across programs' },
    { label: 'Pending Review', value: data.pendingReview, sub: 'need attention' },
  ]

  return (
    <div className="p-6 lg:p-8 max-w-6xl" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-stone-100 mb-1">Program Manager Dashboard</h2>
          <p className="text-sm text-stone-500 dark:text-stone-400">Monitor cohort health and intake status across your programs.</p>
        </div>
        <button
          onClick={() => onCreateProgram?.()}
          className="px-4 py-2 bg-zinc-900 dark:bg-stone-100 text-white dark:text-zinc-900 text-sm font-medium rounded-lg hover:bg-zinc-800 dark:hover:bg-stone-200 transition-colors shrink-0"
        >
          Create Program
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
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Programs</h3>
        </div>

        {data.programSummaries.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <p className="text-sm text-stone-500 dark:text-stone-400">No programs created yet.</p>
            <button
              onClick={() => onCreateProgram?.()}
              className="mt-3 text-sm font-medium text-zinc-900 dark:text-stone-100 underline underline-offset-2"
            >
              Create your first program
            </button>
          </div>
        ) : (
          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {data.programSummaries.map((prog) => {
              const fillPct = prog.capacity > 0 ? Math.round((prog.filled / prog.capacity) * 100) : 0
              return (
                <div
                  key={prog.id}
                  onClick={() => onProgramClick?.(prog.id)}
                  className="px-5 py-4 hover:bg-stone-50 dark:hover:bg-stone-800/50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-medium text-zinc-900 dark:text-stone-100">{prog.name}</span>
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${PROGRAM_STATUS_COLORS[prog.status] || ''}`}>
                        {prog.status}
                      </span>
                    </div>
                    <span className="text-xs text-stone-500 dark:text-stone-400">{prog.sector}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-stone-100 dark:bg-stone-800 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all bg-zinc-800 dark:bg-stone-300"
                        style={{ width: `${fillPct}%` }}
                      />
                    </div>
                    <span className="text-xs text-stone-600 dark:text-stone-400 shrink-0" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {prog.filled}/{prog.capacity} ({fillPct}%)
                    </span>
                  </div>
                  <p className="text-xs text-stone-400 dark:text-stone-500 mt-1.5">
                    Intake closes {new Date(prog.intakeCloseDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
