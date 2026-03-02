import { useState } from 'react'
import { Menu, Search, X } from 'lucide-react'
import { MainNav, type NavItem } from './MainNav'
import { UserMenu, type UserInfo } from './UserMenu'

interface AppShellProps {
  children: React.ReactNode
  navigationItems: NavItem[]
  bottomNavigationItems?: NavItem[]
  user: UserInfo
  currentSectionTitle?: string
  onNavigate?: (href: string) => void
  onLogout?: () => void
  onProfile?: () => void
  onSearch?: (query: string) => void
}

export function AppShell({
  children,
  navigationItems,
  bottomNavigationItems = [],
  user,
  currentSectionTitle,
  onNavigate,
  onLogout,
  onProfile,
  onSearch,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const activeItem = navigationItems.find((item) => item.isActive)
  const title = currentSectionTitle || activeItem?.label || 'Dashboard'

  const handleNavigate = (href: string) => {
    onNavigate?.(href)
    setMobileMenuOpen(false)
  }

  return (
    <div className="h-screen flex bg-stone-50 dark:bg-zinc-950" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Sidebar — Desktop */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-zinc-900 shrink-0">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-stone-100 flex items-center justify-center">
              <span className="text-sm font-bold text-stone-50 dark:text-zinc-900" style={{ fontFamily: "'JetBrains Mono', monospace" }}>C</span>
            </div>
            <span className="text-base font-semibold text-zinc-900 dark:text-stone-100 tracking-tight">CORE</span>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto">
          <MainNav items={navigationItems} bottomItems={bottomNavigationItems} onNavigate={handleNavigate} />
        </div>

        {/* User menu at bottom */}
        <div className="border-t border-stone-200 dark:border-stone-800 px-3 py-3">
          <UserMenu user={user} onLogout={onLogout} onProfile={onProfile} />
        </div>
      </aside>

      {/* Sidebar — Tablet (collapsed) */}
      <aside className="hidden md:flex lg:hidden flex-col w-16 border-r border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-zinc-900 shrink-0">
        {/* Logo */}
        <div className="px-3 py-5 border-b border-stone-200 dark:border-stone-800 flex justify-center">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-stone-100 flex items-center justify-center">
            <span className="text-sm font-bold text-stone-50 dark:text-zinc-900" style={{ fontFamily: "'JetBrains Mono', monospace" }}>C</span>
          </div>
        </div>

        {/* Navigation (collapsed) */}
        <div className="flex-1 overflow-y-auto">
          <MainNav items={navigationItems} bottomItems={bottomNavigationItems} collapsed onNavigate={handleNavigate} />
        </div>

        {/* User menu at bottom (collapsed) */}
        <div className="border-t border-stone-200 dark:border-stone-800 px-2 py-3">
          <UserMenu user={user} collapsed onLogout={onLogout} onProfile={onProfile} />
        </div>
      </aside>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileMenuOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-stone-50 dark:bg-zinc-900 shadow-xl flex flex-col">
            {/* Header */}
            <div className="px-5 py-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-stone-100 flex items-center justify-center">
                  <span className="text-sm font-bold text-stone-50 dark:text-zinc-900" style={{ fontFamily: "'JetBrains Mono', monospace" }}>C</span>
                </div>
                <span className="text-base font-semibold text-zinc-900 dark:text-stone-100 tracking-tight">CORE</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto">
              <MainNav items={navigationItems} bottomItems={bottomNavigationItems} onNavigate={handleNavigate} />
            </div>

            {/* User menu */}
            <div className="border-t border-stone-200 dark:border-stone-800 px-3 py-3">
              <UserMenu user={user} onLogout={onLogout} onProfile={onProfile} />
            </div>
          </aside>
        </div>
      )}

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-zinc-950 flex items-center px-4 gap-4 shrink-0">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-1.5 -ml-1.5 rounded-lg text-stone-500 hover:text-zinc-900 hover:bg-stone-100 dark:text-stone-400 dark:hover:text-stone-100 dark:hover:bg-stone-800"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {/* Section title */}
          <h1 className="text-sm font-semibold text-zinc-900 dark:text-stone-100 truncate">
            {title}
          </h1>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Search */}
          {searchOpen ? (
            <div className="flex items-center gap-2 flex-1 max-w-sm">
              <div className="flex-1 flex items-center gap-2 bg-stone-100 dark:bg-stone-800 rounded-lg px-3 py-1.5">
                <Search className="w-4 h-4 text-stone-400 shrink-0" strokeWidth={1.5} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      onSearch?.(searchQuery)
                    }
                    if (e.key === 'Escape') {
                      setSearchOpen(false)
                      setSearchQuery('')
                    }
                  }}
                  placeholder="Search startups..."
                  className="bg-transparent text-sm text-zinc-900 dark:text-stone-100 placeholder:text-stone-400 outline-none flex-1"
                  autoFocus
                />
              </div>
              <button
                onClick={() => {
                  setSearchOpen(false)
                  setSearchQuery('')
                }}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-300"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 dark:hover:text-stone-300 dark:hover:bg-stone-800 transition-colors"
            >
              <Search className="w-4 h-4" strokeWidth={1.5} />
              <span className="text-sm hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-400 border border-stone-200 dark:border-stone-700">
                /
              </kbd>
            </button>
          )}
        </header>

        {/* Content area */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
