import data from '@/../product/sections/dashboard/data.json'
import { MainDashboardPanel } from './components/MainDashboardPanel'

export default function MainDashboardView() {
  return (
    <MainDashboardPanel
      data={data.mainDashboard as any}
      onStartupClick={(id) => console.log('Startup click:', id)}
      onThesisClick={(id) => console.log('Thesis click:', id)}
      onEirClick={(id) => console.log('EIR click:', id)}
    />
  )
}
