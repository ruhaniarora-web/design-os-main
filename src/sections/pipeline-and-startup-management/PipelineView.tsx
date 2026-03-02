import data from '@/../product/sections/pipeline-and-startup-management/data.json'
import { PipelineDashboard } from './components/PipelineDashboard'

export default function PipelineViewPreview() {
  return (
    <PipelineDashboard
      startups={data.startups as any}
      stages={data.stages as any}
      statuses={data.statuses as any}
      programs={data.programs as any}
      startupStages={data.startupStages as any}
      contacts={data.contacts as any}
      theses={data.theses as any}
      drawerDetail={data.drawerDetail as any}
      onStartupClick={(id) => console.log('Open drawer for:', id)}
      onNavigateToStartup={(id) => console.log('Navigate to startup:', id)}
      onDrawerClose={() => console.log('Close drawer')}
      onFilterChange={(filters) => console.log('Filters changed:', filters)}
      onAdvanceStage={(id) => console.log('Advance stage:', id)}
      onMoveToStage={(id, stage) => console.log('Move to stage:', id, stage)}
      onViewModeChange={(mode) => console.log('View mode:', mode)}
      onSortChange={(col, dir) => console.log('Sort:', col, dir)}
      onAddStartup={(data) => console.log('Add Startup:', data)}
    />
  )
}
