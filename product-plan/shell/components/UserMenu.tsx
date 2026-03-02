import { LogOut, User as UserIcon, ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export type UserRole = 'EIR' | 'Thesis Owner' | 'Program Manager' | 'Investment Analyst' | 'Scout' | 'Admin'

export interface UserInfo {
  name: string
  avatarUrl?: string
  role: UserRole
}

interface UserMenuProps {
  user: UserInfo
  collapsed?: boolean
  onLogout?: () => void
  onProfile?: () => void
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

function getRoleBadgeClasses(): string {
  return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400'
}

export function UserMenu({ user, collapsed = false, onLogout, onProfile }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-3 w-full rounded-lg transition-colors hover:bg-stone-100 dark:hover:bg-stone-800 ${
          collapsed ? 'justify-center p-2' : 'px-3 py-2'
        }`}
      >
        {/* Avatar */}
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover shrink-0"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-zinc-900 dark:bg-stone-300 flex items-center justify-center shrink-0">
            <span className="text-xs font-semibold text-stone-50 dark:text-zinc-900">
              {getInitials(user.name)}
            </span>
          </div>
        )}

        {!collapsed && (
          <>
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-medium text-zinc-900 dark:text-stone-100 truncate">
                {user.name}
              </p>
              <span
                className={`inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded mt-0.5 ${getRoleBadgeClasses()}`}
              >
                {user.role}
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-stone-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
              strokeWidth={1.5}
            />
          </>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className={`absolute z-50 bg-white dark:bg-zinc-900 border border-stone-200 dark:border-stone-700 rounded-lg shadow-lg py-1 min-w-[180px] ${
            collapsed ? 'left-full ml-2 bottom-0' : 'bottom-full mb-2 left-0 right-0'
          }`}
        >
          <button
            onClick={() => {
              onProfile?.()
              setOpen(false)
            }}
            className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          >
            <UserIcon className="w-4 h-4" strokeWidth={1.5} />
            Profile
          </button>
          <div className="my-1 border-t border-stone-100 dark:border-stone-700" />
          <button
            onClick={() => {
              onLogout?.()
              setOpen(false)
            }}
            className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} />
            Log out
          </button>
        </div>
      )}
    </div>
  )
}
