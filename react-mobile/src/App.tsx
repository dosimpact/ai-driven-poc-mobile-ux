import { useState } from 'react'
import { BottomNavigation } from '@/components/mobile/navigation/BottomNavigation'
import { CampaignPage } from '@/components/mobile/pages/CampaignPage'
import { DashboardPage } from '@/components/mobile/pages/DashboardPage'
import { InsightPage } from '@/components/mobile/pages/InsightPage'
import { ReportingPage } from '@/components/mobile/pages/ReportingPage'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  let page
  switch (activeTab) {
    case 'campaign':
      page = <CampaignPage />
      break
    case 'insight':
      page = <InsightPage />
      break
    case 'reporting':
      page = <ReportingPage />
      break
    default:
      page = <DashboardPage />
      break
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-sm flex-col">
        <section className="flex-1 overflow-auto px-4 py-5 pb-24">{page}</section>
        <BottomNavigation value={activeTab} onChange={setActiveTab} />
      </div>
    </main>
  )
}

export default App
