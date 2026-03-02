import data from '@/../product/sections/dashboard/data.json'
import { AdminDashboardPanel } from './components/AdminDashboardPanel'

export default function AdminDashboardViewPreview() {
  return (
    <AdminDashboardPanel
      data={data.admin as any}
      onViewRole={(role) => console.log('View role:', role)}
      onStartupClick={(id) => console.log('Startup click:', id)}
    />
  )
}
