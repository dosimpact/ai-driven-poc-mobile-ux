import type { CampaignCardItem as CampaignCardItemType } from '@/entities/campaign/model/campaign-card'
import { CampaignCardItem } from './CampaignCardItem'

interface CampaignCardListWidgetProps {
  items?: CampaignCardItemType[] | null
  isLoading?: boolean
  error?: string | null
  onCardSelect?: (campaignId: string) => void
}

function LoadingSkeleton() {
  return (
    <div className="grid gap-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={`campaign-card-skeleton-${index}`}
          className="h-28 animate-pulse rounded-2xl bg-muted/70"
        />
      ))}
    </div>
  )
}

function EmptyState() {
  return (
    <p className="rounded-2xl border border-dashed border-border bg-muted/30 px-4 py-6 text-sm text-muted-foreground">
      표시할 캠페인 카드가 없습니다.
    </p>
  )
}

function ErrorState({ message }: { message: string }) {
  return (
    <p className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-6 text-sm text-destructive">
      {message}
    </p>
  )
}

function CampaignCardListWidget({
  items,
  isLoading = false,
  error = null,
  onCardSelect,
}: CampaignCardListWidgetProps) {
  const list = items ?? []

  if (isLoading) {
    return <LoadingSkeleton />
  }

  if (error) {
    return <ErrorState message={error} />
  }

  if (list.length === 0) {
    return <EmptyState />
  }

  return (
    <section className="grid gap-3">
      {list.map((item) => (
        <CampaignCardItem key={item.campaignId} item={item} onCardSelect={onCardSelect} />
      ))}
    </section>
  )
}

export { CampaignCardListWidget }
