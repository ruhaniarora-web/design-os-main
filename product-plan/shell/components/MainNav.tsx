import { type LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  isActive?: boolean
}

interface MainNavProps {
  items: NavItem[]
  bottomItems?: NavItem[]
  collapsed?: boolean
  onNavigate?: (href: string) => void
}

export function MainNav({ items, bottomItems = [], collapsed = false, onNavigate }: MainNavProps) {
  return (
    <nav className="flex flex-col h-full py-3">
      {/* Main navigation items */}
      <div className="flex-1 flex flex-col gap-0.5 px-3">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.href}
              onClick={() => onNavigate?.(item.href)}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 rounded-lg text-sm font-medium transition-colors ${
                collapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
              } ${
                item.isActive
                  ? 'bg-stone-200 text-zinc-900 dark:bg-stone-700 dark:text-stone-100'
                  : 'text-stone-500 hover:text-zinc-900 hover:bg-stone-100 dark:text-stone-400 dark:hover:text-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          )
        })}
      </div>

      {/* Bottom items (Settings, Help) */}
      {bottomItems.length > 0 && (
        <div className="flex flex-col gap-0.5 px-3 pt-3 border-t border-stone-200 dark:border-stone-700 mx-3">
          {bottomItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.href}
                onClick={() => onNavigate?.(item.href)}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 rounded-lg text-sm font-medium transition-colors ${
                  collapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
                } ${
                  item.isActive
                    ? 'bg-stone-200 text-zinc-900 dark:bg-stone-700 dark:text-stone-100'
                    : 'text-stone-500 hover:text-zinc-900 hover:bg-stone-100 dark:text-stone-400 dark:hover:text-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.5} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            )
          })}
        </div>
      )}
    </nav>
  )
}
