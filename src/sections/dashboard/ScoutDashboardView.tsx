import data from '@/../product/sections/dashboard/data.json'
import { ScoutDashboardPanel } from './components/ScoutDashboardPanel'

export default function ScoutDashboardViewPreview() {
  return (
    <ScoutDashboardPanel
      data={data.scout as any}
      onSubmitStartup={() => console.log('Submit startup')}
      onViewSubmission={(id) => console.log('View submission:', id)}
    />
  )
}
