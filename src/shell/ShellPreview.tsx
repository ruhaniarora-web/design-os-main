import { useState } from 'react'
import { AppShell } from './components/AppShell'
import { getNavItemsForRole, getBottomNavItemsForRole } from './role-nav-config'
import type { UserRole, UserInfo } from './components/UserMenu'

const ALL_ROLES: UserRole[] = ['Scout', 'EIR', 'Thesis Owner', 'Program Manager', 'Investment Analyst', 'Admin']

const ROLE_WELCOME: Record<UserRole, { greeting: string; subtitle: string }> = {
  Scout: {
    greeting: 'Welcome back, Ananya',
    subtitle: 'Track your submissions and earnings from the Scout Programme.',
  },
  EIR: {
    greeting: 'Welcome back, Rahul',
    subtitle: 'Here\'s your thesis pipeline activity and pending memos.',
  },
  'Thesis Owner': {
    greeting: 'Welcome back, Priya',
    subtitle: 'Here\'s what\'s happening across your investment theses today.',
  },
  'Program Manager': {
    greeting: 'Welcome back, Kavita',
    subtitle: 'Monitor cohort health and intake status across your programs.',
  },
  'Investment Analyst': {
    greeting: 'Welcome back, Arjun',
    subtitle: 'Here are your assigned startups pending analysis.',
  },
  Admin: {
    greeting: 'Welcome back, Vikram',
    subtitle: 'Platform-wide overview of all operations and activity.',
  },
}

const ROLE_METRICS: Record<UserRole, { label: string; value: string; change: string }[]> = {
  Scout: [
    { label: 'Wallet Balance', value: '1,250', change: '500 allocated' },
    { label: 'Submissions', value: '8', change: '+2 this month' },
    { label: 'Funded', value: '2', change: '25% conversion' },
    { label: 'Total Earnings', value: '₹3.2L', change: '₹1.5L pending' },
  ],
  EIR: [
    { label: 'Active Startups', value: '12', change: '3 in your thesis' },
    { label: 'Under Review', value: '4', change: '2 assigned to you' },
    { label: 'Pending Memos', value: '3', change: 'Due this week' },
    { label: 'Avg. Days in Stage', value: '14', change: '↓ 2 days' },
  ],
  'Thesis Owner': [
    { label: 'Active Startups', value: '42', change: '+3 this week' },
    { label: 'Under Review', value: '12', change: '5 assigned to you' },
    { label: 'Funded This Quarter', value: '6', change: '↑ 50% vs last quarter' },
    { label: 'Avg. Days in Pipeline', value: '28', change: '↓ 4 days improvement' },
  ],
  'Program Manager': [
    { label: 'Active Programs', value: '3', change: '1 intake open' },
    { label: 'Applications', value: '64', change: '+12 this week' },
    { label: 'Fill Rate', value: '72%', change: '↑ 8% this month' },
    { label: 'Pending Review', value: '9', change: '3 high priority' },
  ],
  'Investment Analyst': [
    { label: 'Assigned Startups', value: '6', change: '2 new this week' },
    { label: 'Pending Analysis', value: '4', change: '1 overdue' },
    { label: 'Completed This Week', value: '3', change: '↑ from 2 last week' },
    { label: 'Avg. Turnaround', value: '3.2d', change: '↓ 0.5 days' },
  ],
  Admin: [
    { label: 'Total Startups', value: '127', change: '+8 this month' },
    { label: 'Active Users', value: '34', change: '6 roles' },
    { label: 'Funded Total', value: '18', change: '₹42Cr deployed' },
    { label: 'Platform Health', value: '94%', change: '↑ 2% this week' },
  ],
}

export default function ShellPreview() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('Admin')

  const navItems = getNavItemsForRole(selectedRole).map((item, index) => ({
    ...item,
    isActive: index === 0,
  }))
  const bottomNavItems = getBottomNavItemsForRole(selectedRole)

  const sampleUser: UserInfo = {
    name: ROLE_WELCOME[selectedRole].greeting.replace('Welcome back, ', ''),
    role: selectedRole,
  }

  const welcome = ROLE_WELCOME[selectedRole]
  const metrics = ROLE_METRICS[selectedRole]

  return (
    <AppShell
      navigationItems={navItems}
      bottomNavigationItems={bottomNavItems}
      user={sampleUser}
      currentSectionTitle="Dashboard"
      onNavigate={(href) => console.log('Navigate to:', href)}
      onLogout={() => console.log('Logout')}
      onProfile={() => console.log('Profile')}
      onSearch={(query) => console.log('Search:', query)}
    >
      <div className="p-6 lg:p-8 max-w-6xl" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        {/* Role switcher toolbar */}
        <div className="flex flex-wrap items-center gap-2 mb-6 p-3 bg-stone-100 dark:bg-stone-800 rounded-lg border border-stone-200 dark:border-stone-700">
          <span className="text-xs font-medium text-stone-500 dark:text-stone-400 mr-1">Preview as:</span>
          {ALL_ROLES.map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                selectedRole === role
                  ? 'bg-zinc-900 text-white dark:bg-stone-100 dark:text-zinc-900'
                  : 'bg-white dark:bg-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-600 border border-stone-200 dark:border-stone-600'
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-stone-100 mb-1">
            {welcome.greeting}
          </h2>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {welcome.subtitle}
          </p>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl p-5"
            >
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">
                {metric.label}
              </p>
              <p
                className="text-2xl font-semibold text-zinc-900 dark:text-stone-100"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {metric.value}
              </p>
              <p className="text-xs text-stone-400 dark:text-stone-500 mt-1">{metric.change}</p>
            </div>
          ))}
        </div>

        {/* Recent activity */}
        <div className="bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-800 rounded-xl">
          <div className="px-5 py-4 border-b border-stone-100 dark:border-stone-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-stone-100">Recent Activity</h3>
          </div>
          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {[
              {
                action: 'moved to Due Diligence',
                startup: 'GreenStack AI',
                user: 'Rahul Mehta',
                role: 'EIR',
                time: '12 min ago',
              },
              {
                action: 'submitted via Scout Programme',
                startup: 'PayBridge',
                user: 'Ananya Iyer',
                role: 'Scout',
                time: '1 hour ago',
              },
              {
                action: 'evaluation memo added',
                startup: 'CloudKitchen Pro',
                user: 'Vikram Desai',
                role: 'EIR',
                time: '2 hours ago',
              },
              {
                action: 'approved for Mentor Alignment',
                startup: 'FinLedger',
                user: 'Priya Sharma',
                role: 'Thesis Owner',
                time: '3 hours ago',
              },
              {
                action: 'AI thesis generated',
                startup: 'MediTrack Health',
                user: 'System',
                role: 'AI',
                time: '4 hours ago',
              },
            ].map((event, i) => (
              <div key={i} className="px-5 py-3.5 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-[10px] font-semibold text-stone-500 dark:text-stone-400">
                    {event.user
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-900 dark:text-stone-100">
                    <span className="font-medium">{event.startup}</span>{' '}
                    <span className="text-stone-500 dark:text-stone-400">{event.action}</span>
                  </p>
                  <p className="text-xs text-stone-400 dark:text-stone-500 mt-0.5">
                    {event.user}
                    <span
                      className={`inline-block ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                        event.role === 'AI'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400'
                          : 'bg-stone-100 text-stone-500 dark:bg-stone-800 dark:text-stone-400'
                      }`}
                    >
                      {event.role}
                    </span>
                    <span className="ml-2">{event.time}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
