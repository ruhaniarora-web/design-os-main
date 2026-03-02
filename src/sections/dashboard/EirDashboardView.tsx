import data from '@/../product/sections/dashboard/data.json'
import { EirDashboardPanel } from './components/EirDashboardPanel'

export default function EirDashboardViewPreview() {
  return (
    <EirDashboardPanel
      data={data.eir as any}
      onStartupClick={(id) => console.log('Startup click:', id)}
      onWriteMemo={(id) => console.log('Write memo:', id)}
    />
  )
}
