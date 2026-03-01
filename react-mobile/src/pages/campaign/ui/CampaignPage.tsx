import { useQuery } from '@tanstack/react-query'

import { CampaignCardListWidget } from '@/widgets/campaign/campaign-card-list/ui/CampaignCardListWidget'
import { getCampaignCardList } from '@/entities/campaign/api/get-campaign-card-list'

interface CampaignPageProps {
  onCardSelect?: (campaignId: string) => void
}

function CampaignPage({ onCardSelect }: CampaignPageProps) {
  const campaignCardQuery = useQuery({
    queryKey: ['campaign', 'card-list'],
    queryFn: () => getCampaignCardList(),
  })

  return (
    <section className="space-y-4 pb-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">캠페인</h1>
        <p className="text-sm text-muted-foreground">
          현재 실행 가능한 캠페인 카드 목록을 확인할 수 있습니다.
        </p>
      </header>
      <CampaignCardListWidget
        items={campaignCardQuery.data?.payload}
        isLoading={campaignCardQuery.isLoading}
        error={
          campaignCardQuery.error instanceof Error
            ? campaignCardQuery.error.message
            : campaignCardQuery.isError
              ? '데이터를 불러오지 못했습니다.'
              : null
        }
        onCardSelect={onCardSelect}
      />
    </section>
  )
}

export { CampaignPage }
