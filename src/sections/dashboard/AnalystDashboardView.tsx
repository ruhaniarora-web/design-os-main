import data from '@/../product/sections/dashboard/data.json'
import { InvestmentAnalystDashboardPanel } from './components/InvestmentAnalystDashboardPanel'

export default function AnalystDashboardViewPreview() {
  return (
    <InvestmentAnalystDashboardPanel
      data={data.investmentAnalyst as any}
      onAssignmentClick={(id) => console.log('Assignment click:', id)}
      onStartAnalysis={(id) => console.log('Start analysis:', id)}
    />
  )
}
