import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { CampaignStatusWidget } from '@/widgets/dashboard/campaign-status/ui/CampaignStatusWidget'
import { BudgetStatusWidget } from '@/widgets/dashboard/budget-status/ui/BudgetStatusWidget'
import { RecommendationTabWidget } from '@/widgets/dashboard/recommendation-tab/ui/RecommendationTabWidget'
import { PerformanceGraphWidget } from '@/widgets/dashboard/performance-graph/ui/PerformanceGraphWidget'
import { getCampaignStatus } from '@/entities/campaign/api/get-campaign-status'
import { getBudgetStatus } from '@/entities/budget/api/get-budget-status'
import { getRecommendationActions } from '@/entities/recommendation/api/get-recommendation-actions'
import { getCampaignPerformance } from '@/entities/performance/api/get-campaign-performance'
import type { BudgetRange } from '@/entities/budget/model/budget-status'

function DashboardPage() {
  const [selectedRange, setSelectedRange] = useState<BudgetRange>('TODAY')

  const campaignStatusQuery = useQuery({
    queryKey: ['dashboard', 'campaign-status'],
    queryFn: () => getCampaignStatus(),
  })

  const budgetQuery = useQuery({
    queryKey: ['dashboard', 'budget-status', selectedRange],
    queryFn: () => getBudgetStatus(selectedRange),
  })

  const recommendationQuery = useQuery({
    queryKey: ['dashboard', 'recommendation-actions'],
    queryFn: () => getRecommendationActions(),
  })

  const performanceQuery = useQuery({
    queryKey: ['dashboard', 'campaign-performance'],
    queryFn: () => getCampaignPerformance(),
  })

  return (
    <section className="w-full space-y-4 pb-8">
      <CampaignStatusWidget
        payload={campaignStatusQuery.data?.payload}
        isLoading={campaignStatusQuery.isLoading}
        error={
          campaignStatusQuery.error instanceof Error
            ? campaignStatusQuery.error.message
            : campaignStatusQuery.isError
              ? '데이터를 불러오지 못했습니다.'
              : null
        }
      />

      <BudgetStatusWidget
        range={selectedRange}
        onRangeChange={setSelectedRange}
        data={budgetQuery.data}
        isLoading={budgetQuery.isLoading}
        error={budgetQuery.error}
      />

      <RecommendationTabWidget
        data={recommendationQuery.data}
        isLoading={recommendationQuery.isLoading}
        isError={recommendationQuery.isError}
        errorMessage={
          recommendationQuery.error instanceof Error
            ? recommendationQuery.error.message
            : '추천 데이터 조회에 실패했습니다.'
        }
        onRetry={recommendationQuery.refetch}
      />

      <PerformanceGraphWidget
        data={performanceQuery.data ?? null}
        loading={performanceQuery.isLoading}
        error={
          performanceQuery.error instanceof Error
            ? performanceQuery.error.message
            : performanceQuery.isError
              ? '광고 성과 데이터를 불러오지 못했습니다.'
              : null
        }
      />
    </section>
  )
}

export { DashboardPage }
