import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AppShell } from '@/shell/components/AppShell'
import { getNavItemsForRole, getBottomNavItemsForRole } from '@/shell/role-nav-config'

const PREVIEW_USER = {
  name: 'Priya Sharma',
  role: 'Admin' as const,
}

export function ProductAppLayout() {
  const location = useLocation()
  const navigate = useNavigate()

  const navigationItems = getNavItemsForRole(PREVIEW_USER.role).map((item) => ({
    ...item,
    isActive: location.pathname === item.href || location.pathname.startsWith(item.href + '/'),
  }))

  const bottomNavigationItems = getBottomNavItemsForRole(PREVIEW_USER.role).map((item) => ({
    ...item,
    isActive: location.pathname === item.href || location.pathname.startsWith(item.href + '/'),
  }))

  return (
    <AppShell
      navigationItems={navigationItems}
      bottomNavigationItems={bottomNavigationItems}
      user={PREVIEW_USER}
      onNavigate={(href) => navigate(href)}
      onLogout={() => console.log('Logout')}
      onProfile={() => console.log('Profile')}
      onSearch={(query) => console.log('Search:', query)}
    >
      <Outlet />
    </AppShell>
  )
}
