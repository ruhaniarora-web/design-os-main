import data from '@/../product/sections/investment-theses-and-roles/data.json'
import { ThesesView } from './components/ThesesView'
import type { CurrentUser } from '@/../product/sections/investment-theses-and-roles/types'

const CURRENT_USER: CurrentUser = { id: 'user-10', name: 'Priya Sharma', role: 'thesis_owner' }

export default function ThesesViewPreview() {
  return (
    <ThesesView
      theses={data.theses as any}
      currentUser={CURRENT_USER}
      onThesisChange={(id) => console.log('Thesis:', id)}
      onStartupClick={(id) => console.log('View:', id)}
      onApproveProgression={(id) => console.log('Approve:', id)}
      onRejectProgression={(id) => console.log('Reject:', id)}
      onScheduleCall={(id) => console.log('Call:', id)}
      onMoveStage={(id, s) => console.log('Move:', id, s)}
      onFlagForReview={(id) => console.log('Flag:', id)}
      onWriteMemo={(id) => console.log('Memo:', id)}
      onAddressToFeedback={(id) => console.log('Feedback:', id)}
      onExportShortlist={(ids) => console.log('Export:', ids)}
    />
  )
}
