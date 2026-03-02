import data from '@/../product/sections/scout-programme/data.json'
import { ScoutDashboard } from './components/ScoutDashboard'

export default function ScoutViewPreview() {
  return (
    <ScoutDashboard
      scoutProfile={data.scoutProfile as any}
      submissions={data.submissions as any}
      rewards={data.rewards as any}
      walletHistory={data.walletHistory as any}
      leaderboard={data.leaderboard as any}
      onSubmitStartup={(formData) => console.log('Submit startup:', formData)}
      onViewSubmission={(id) => console.log('View submission:', id)}
    />
  )
}
