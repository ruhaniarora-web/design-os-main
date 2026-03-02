import {
  LayoutDashboard,
  GitBranch,
  Building2,
  Compass,
  Users,
  FolderKanban,
  ClipboardList,
  Wallet,
  Award,
  Settings,
  HelpCircle,
  Shield,
  Contact,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { UserRole } from './components/UserMenu'
import type { NavItem } from './components/MainNav'

export interface RoleNavItem {
  label: string
  href: string
  icon: LucideIcon
  allowedRoles: UserRole[]
}

export interface RoleConfig {
  navItems: string[]
  defaultRoute: string
  startupsScope: string
}

export const ALL_NAV_ITEMS: RoleNavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    allowedRoles: ['Scout', 'EIR', 'Thesis Owner', 'Program Manager', 'Investment Analyst', 'Admin'],
  },
  {
    label: 'Pipeline',
    href: '/pipeline',
    icon: GitBranch,
    allowedRoles: ['EIR', 'Thesis Owner', 'Admin'],
  },
  {
    label: 'Startups',
    href: '/startups',
    icon: Building2,
    allowedRoles: ['EIR', 'Thesis Owner', 'Program Manager', 'Admin'],
  },
  {
    label: 'Theses',
    href: '/theses',
    icon: Compass,
    allowedRoles: ['EIR', 'Thesis Owner', 'Admin'],
  },
  {
    label: 'My Submissions',
    href: '/my-submissions',
    icon: ClipboardList,
    allowedRoles: ['Scout'],
  },
  {
    label: 'Wallet',
    href: '/wallet',
    icon: Wallet,
    allowedRoles: ['Scout'],
  },
  {
    label: 'Rewards',
    href: '/rewards',
    icon: Award,
    allowedRoles: ['Scout'],
  },
  {
    label: 'My Assignments',
    href: '/my-assignments',
    icon: ClipboardList,
    allowedRoles: ['Investment Analyst'],
  },
  {
    label: 'Scouts',
    href: '/scouts',
    icon: Users,
    allowedRoles: ['Admin'],
  },
  {
    label: 'Programs',
    href: '/programs',
    icon: FolderKanban,
    allowedRoles: ['Program Manager', 'Admin'],
  },
  {
    label: 'Contacts',
    href: '/contacts',
    icon: Contact,
    allowedRoles: ['EIR', 'Thesis Owner', 'Program Manager', 'Admin'],
  },
  {
    label: 'Admin Panel',
    href: '/admin',
    icon: Shield,
    allowedRoles: ['Admin'],
  },
]

export const BOTTOM_NAV_ITEMS: RoleNavItem[] = [
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
    allowedRoles: ['Scout', 'EIR', 'Thesis Owner', 'Program Manager', 'Investment Analyst', 'Admin'],
  },
  {
    label: 'Help',
    href: '/help',
    icon: HelpCircle,
    allowedRoles: ['Scout', 'EIR', 'Thesis Owner', 'Program Manager', 'Investment Analyst', 'Admin'],
  },
]

export const ROLE_CONFIGS: Record<UserRole, RoleConfig> = {
  Scout: {
    navItems: ['Dashboard', 'My Submissions', 'Wallet', 'Rewards'],
    defaultRoute: '/dashboard',
    startupsScope: 'Startups they submitted via Scout Programme',
  },
  EIR: {
    navItems: ['Dashboard', 'Pipeline', 'Startups', 'Theses', 'Contacts'],
    defaultRoute: '/dashboard',
    startupsScope: 'Startups assigned to their investment thesis',
  },
  'Thesis Owner': {
    navItems: ['Dashboard', 'Pipeline', 'Startups', 'Theses', 'Contacts'],
    defaultRoute: '/dashboard',
    startupsScope: 'Startups under their investment thesis vertical',
  },
  'Program Manager': {
    navItems: ['Dashboard', 'Startups', 'Programs', 'Contacts'],
    defaultRoute: '/dashboard',
    startupsScope: 'Startups in their managed programs',
  },
  'Investment Analyst': {
    navItems: ['Dashboard', 'My Assignments'],
    defaultRoute: '/dashboard',
    startupsScope: 'Startups assigned to them for analysis',
  },
  Admin: {
    navItems: ['Dashboard', 'Pipeline', 'Startups', 'Theses', 'Scouts', 'Programs', 'Contacts', 'Admin Panel'],
    defaultRoute: '/dashboard',
    startupsScope: 'All startups across the platform',
  },
}

/** Get filtered main nav items for a given role */
export function getNavItemsForRole(role: UserRole): NavItem[] {
  return ALL_NAV_ITEMS
    .filter((item) => item.allowedRoles.includes(role))
    .map(({ label, href, icon }) => ({ label, href, icon }))
}

/** Get filtered bottom nav items for a given role */
export function getBottomNavItemsForRole(role: UserRole): NavItem[] {
  return BOTTOM_NAV_ITEMS
    .filter((item) => item.allowedRoles.includes(role))
    .map(({ label, href, icon }) => ({ label, href, icon }))
}

/** Check if a role has access to a given route */
export function canAccessRoute(role: UserRole, route: string): boolean {
  const allAllowed = [...getNavItemsForRole(role), ...getBottomNavItemsForRole(role)]
  return allAllowed.some((item) => route.startsWith(item.href))
}

/** Get the default landing route for a role */
export function getDefaultRoute(role: UserRole): string {
  return ROLE_CONFIGS[role].defaultRoute
}
