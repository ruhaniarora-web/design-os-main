import data from '@/../product/sections/startup-view-page/data.json'
import { StartupViewPage } from './components/StartupViewPage'

export default function StartupViewPreview() {
  return (
    <StartupViewPage
      startup={data.startup as any}
      founder={data.founder as any}
      aiThesis={data.aiThesis as any}
      callNotes={data.callNotes as any}
      evaluationMemos={data.evaluationMemos as any}
      researchFindings={data.researchFindings as any}
      documents={data.documents as any}
      stageHistory={data.stageHistory as any}
      mentorAlignment={data.mentorAlignment as any}
      investorCoordination={data.investorCoordination as any}
      scoutAttribution={data.scoutAttribution as any}
      scheduledCalls={data.scheduledCalls as any}
      structuredNotes={data.structuredNotes as any}
      investmentFunding={data.investmentFunding as any}
      userRole="Admin"
      onSaveInvestmentFunding={(d) => console.log('Save investment funding:', d)}
      onAddCallNote={(note) => console.log('Add call note:', note)}
      onSubmitMemo={(memo) => console.log('Submit memo:', memo)}
      onUploadDocument={(file, type) => console.log('Upload document:', file.name, type)}
      onDownloadDocument={(id) => console.log('Download document:', id)}
      onAnnotateThesis={(text) => console.log('Annotate thesis:', text)}
      onStageTransition={(stage, reason) => console.log('Stage transition:', stage, reason)}
      onApproveTransition={(id) => console.log('Approve transition:', id)}
      onRejectTransition={(id, reason) => console.log('Reject transition:', id, reason)}
      onAssignAnalyst={(id, type) => console.log('Assign analyst:', id, type)}
      onScheduleCall={(call) => console.log('Schedule call:', call)}
      onRejectStartup={() => console.log('Reject startup')}
      onPutOnHold={() => console.log('Put on hold')}
      onAddStructuredNote={(note) => console.log('Add structured note:', note)}
      onBack={() => console.log('Navigate back to pipeline')}
      onTabChange={(tab) => console.log('Tab changed:', tab)}
    />
  )
}
