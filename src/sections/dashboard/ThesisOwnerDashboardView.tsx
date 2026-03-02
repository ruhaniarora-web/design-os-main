import data from '@/../product/sections/dashboard/data.json'
import { ThesisOwnerDashboardPanel } from './components/ThesisOwnerDashboardPanel'

export default function ThesisOwnerDashboardViewPreview() {
  return (
    <ThesisOwnerDashboardPanel
      data={data.thesisOwner as any}
      onStartupClick={(id) => console.log('Startup click:', id)}
      onViewPipeline={() => console.log('View pipeline')}
    />
  )
}
