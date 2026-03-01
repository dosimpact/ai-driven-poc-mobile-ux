import { useState, type ComponentType } from 'react'
import { BottomNavigation } from '@/components/mobile/navigation/BottomNavigation'
import { CampaignPage as LegacyCampaignPage } from '@/components/mobile/pages/CampaignPage'
import { DashboardPage as DashboardFeaturePage } from '@/pages/dashboard/ui/DashboardPage'
import { InsightPage as LegacyInsightPage } from '@/components/mobile/pages/InsightPage'
import { ReportingPage as LegacyReportingPage } from '@/components/mobile/pages/ReportingPage'

type TabId = 'dashboard' | 'campaign' | 'insight' | 'reporting'

type CampaignPageProps = {
  onCardSelect?: (campaignId: string) => void
}

type CampaignDetailPageProps = {
  campaignId: string
  onBack?: () => void
}

type GenericPageProps = {
  [key: string]: unknown
}

type LazyPageModule<TProps> = {
  default?: ComponentType<TProps>
} & GenericPageModule<TProps>

type GenericPageModule<TProps> = {
  [exportName: string]: ComponentType<TProps> | undefined
}

const campaignPageModules = import.meta.glob('./pages/campaign/ui/CampaignPage.tsx', {
  eager: true,
}) as Record<string, LazyPageModule<CampaignPageProps>>

const campaignDetailPageModules = import.meta.glob(
  './pages/campaign/ui/CampaignDetailPage.tsx',
  { eager: true }
) as Record<string, LazyPageModule<CampaignDetailPageProps>>

const insightPageModules = import.meta.glob('./pages/insight/ui/InsightPage.tsx', {
  eager: true,
}) as Record<string, LazyPageModule<GenericPageProps>>

const reportingPageModules = import.meta.glob('./pages/reporting/ui/ReportingPage.tsx', {
  eager: true,
}) as Record<string, LazyPageModule<GenericPageProps>>

const CampaignPageFromModules =
  campaignPageModules['./pages/campaign/ui/CampaignPage.tsx']

const CampaignDetailPageFromModules =
  campaignDetailPageModules['./pages/campaign/ui/CampaignDetailPage.tsx']

const InsightPageFromModules = insightPageModules['./pages/insight/ui/InsightPage.tsx']

const ReportingPageFromModules =
  reportingPageModules['./pages/reporting/ui/ReportingPage.tsx']

const CampaignPage: ComponentType<CampaignPageProps> =
  CampaignPageFromModules?.CampaignPage ??
  CampaignPageFromModules?.default ??
  (LegacyCampaignPage as ComponentType<CampaignPageProps>)

const CampaignDetailPage: ComponentType<CampaignDetailPageProps> | null =
  CampaignDetailPageFromModules?.CampaignDetailPage ??
  CampaignDetailPageFromModules?.default ??
  null

const InsightPage: ComponentType =
  InsightPageFromModules?.InsightPage ??
  InsightPageFromModules?.default ??
  (LegacyInsightPage as ComponentType)

const ReportingPage: ComponentType =
  ReportingPageFromModules?.ReportingPage ??
  ReportingPageFromModules?.default ??
  (LegacyReportingPage as ComponentType)

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null)

  const handleTabChange = (nextTab: TabId) => {
    if (nextTab !== 'campaign') {
      setSelectedCampaignId(null)
    }
    setActiveTab(nextTab)
  }

  const handleCampaignCardSelect = (campaignId: string) => {
    setSelectedCampaignId(campaignId)
  }

  const handleCampaignBack = () => {
    setSelectedCampaignId(null)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-sm flex-col">
        <section className="flex-1 px-4 pb-20 pt-4">
          {activeTab === 'dashboard' ? (
            <DashboardFeaturePage />
          ) : activeTab === 'campaign' ? (
            selectedCampaignId && CampaignDetailPage ? (
              <CampaignDetailPage
                campaignId={selectedCampaignId}
                onBack={handleCampaignBack}
              />
            ) : (
              <CampaignPage onCardSelect={handleCampaignCardSelect} />
            )
          ) : activeTab === 'insight' ? (
            <InsightPage />
          ) : (
            <ReportingPage />
          )}
        </section>
        <BottomNavigation value={activeTab} onChange={handleTabChange} />
      </div>
    </main>
  )
}

export default App
