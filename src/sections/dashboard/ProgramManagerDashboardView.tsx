import data from '@/../product/sections/dashboard/data.json'
import { ProgramManagerDashboardPanel } from './components/ProgramManagerDashboardPanel'

export default function ProgramManagerDashboardViewPreview() {
  return (
    <ProgramManagerDashboardPanel
      data={data.programManager as any}
      onProgramClick={(id) => console.log('Program click:', id)}
      onCreateProgram={() => console.log('Create program')}
    />
  )
}
