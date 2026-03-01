import { RefreshCw } from 'lucide-react'
import type { RecommendationPayload } from '@/entities/recommendation/model/recommendation-action'
import { RecommendationActionCard } from '@/widgets/dashboard/recommendation-tab/ui/RecommendationActionCard'
import { RecommendationDisclaimerBox } from '@/widgets/dashboard/recommendation-tab/ui/RecommendationDisclaimerBox'
import { RecommendationTabs } from '@/widgets/dashboard/recommendation-tab/ui/RecommendationTabs'
import { formatUpdatedAt } from '@/shared/lib/format/datetime'

interface RecommendationTabWidgetProps {
  data?: RecommendationPayload
  isLoading?: boolean
  isError?: boolean
  errorMessage?: string
  onRetry?: () => void
}

export function RecommendationTabWidget({
  data,
  isLoading,
  isError,
  errorMessage,
  onRetry,
}: RecommendationTabWidgetProps) {
  if (isLoading) {
    return (
      <section className="space-y-4">
        <RecommendationTabs activeTab="recommendation" count={1} />
        <RecommendationActionCard isLoading />
        <RecommendationDisclaimerBox lines={[]} isLoading />
      </section>
    )
  }

  if (isError) {
    return (
      <section className="rounded-xl border bg-muted/30 p-4 text-sm">
        <p className="text-destructive">추천 데이터 로딩에 실패했습니다.</p>
        {errorMessage ? <p className="mt-1 text-muted-foreground">{errorMessage}</p> : null}
        <button
          type="button"
          onClick={() => onRetry?.()}
          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground"
        >
          <RefreshCw className="h-4 w-4" />
          다시 시도
        </button>
      </section>
    )
  }

  if (!data) {
    return (
      <section className="space-y-4">
        <RecommendationTabs activeTab="recommendation" count={0} />
        <RecommendationActionCard />
        <RecommendationDisclaimerBox lines={[]} />
      </section>
    )
  }

  return (
    <section className="space-y-4">
      <RecommendationTabs activeTab={data.activeTab} count={data.recommendationCount} />
      <header className="space-y-1">
        <p className="text-xs font-medium text-muted-foreground">캠페인 성과 기반 추천</p>
        <p className="text-xs text-muted-foreground">
          {`업데이트: ${formatUpdatedAt(data.updatedAt, { timezone: 'Asia/Seoul' })}`}
        </p>
      </header>
      <RecommendationActionCard item={data.actions[0]} />
      <RecommendationDisclaimerBox lines={data.disclaimers} />
    </section>
  )
}
