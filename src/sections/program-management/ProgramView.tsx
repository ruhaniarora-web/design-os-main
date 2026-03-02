import data from '@/../product/sections/program-management/data.json'
import { ProgramDashboard } from './components/ProgramDashboard'

export default function ProgramViewPreview() {
  return (
    <ProgramDashboard
      programs={data.programs as any}
      onProgramClick={(id) => console.log('View program:', id)}
      onApplicationClick={(id) => console.log('View application:', id)}
      onCreateProgram={(formData) => console.log('Create program:', formData)}
      onEditProgram={(id, updates) => console.log('Edit program:', id, updates)}
      onCloseIntake={(id) => console.log('Close intake:', id)}
      onExportSummary={(id) => console.log('Export summary:', id)}
    />
  )
}
