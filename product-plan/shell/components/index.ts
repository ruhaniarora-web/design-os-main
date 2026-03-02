export { AppShell } from './AppShell'
export { MainNav } from './MainNav'
export { UserMenu } from './UserMenu'
export type { NavItem } from './MainNav'
export type { UserInfo, UserRole } from './UserMenu'
export {
  getNavItemsForRole,
  getBottomNavItemsForRole,
  canAccessRoute,
  getDefaultRoute,
  ALL_NAV_ITEMS,
  BOTTOM_NAV_ITEMS,
  ROLE_CONFIGS,
} from '../role-nav-config'
export type { RoleNavItem, RoleConfig } from '../role-nav-config'
