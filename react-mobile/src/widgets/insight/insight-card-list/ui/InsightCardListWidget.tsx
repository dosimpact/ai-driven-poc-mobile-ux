import { AlertCircle, RefreshCcw } from 'lucide-react'
import type { InsightCard } from '@/entities/insight/model/insight-card'
import { Button } from '@/components/ui/button'
import { InsightCardItem } from './InsightCardItem'

interface InsightCardListWidgetProps {
  cards?: InsightCard[]
  title?: string
  isLoading?: boolean
  error?: unknown
  onRetry?: () => void
  onOpenCard: (cardId: string) => void
}

function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="space-y-4 rounded-xl border border-destructive/30 bg-destructive/10 p-6 text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-destructive/20">
        <AlertCircle className="h-5 w-5 text-destructive" />
      </div>
      <p className="text-sm text-destructive">인사이트를 불러오지 못했습니다.</p>
      {onRetry ? (
        <Button variant="outline" size="sm" onClick={onRetry}>
          <RefreshCcw className="h-4 w-4" />
          다시 시도
        </Button>
      ) : null}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center text-sm text-muted-foreground">
      현재 표시할 수 있는 인사이트가 없습니다.
    </div>
  )
}

function LoadingState() {
  return (
    <div className="space-y-3">
      <div className="h-8 w-44 rounded bg-muted" />
      <div className="h-56 rounded-xl border bg-muted p-4" />
      <div className="h-56 rounded-xl border bg-muted p-4" />
      <div className="h-56 rounded-xl border bg-muted p-4" />
    </div>
  )
}

function InsightCardListWidget({
  cards,
  title,
  isLoading,
  error,
  onRetry,
  onOpenCard,
}: InsightCardListWidgetProps) {
  if (isLoading) {
    return <LoadingState />
  }

  if (error) {
    return <ErrorState onRetry={onRetry} />
  }

  if (!cards || cards.length === 0) {
    return <EmptyState />
  }

  return (
    <section className="space-y-3">
      {title ? <h2 className="text-lg font-bold">{title}</h2> : null}
      {cards.map((card) => (
        <InsightCardItem key={card.id} card={card} onOpen={onOpenCard} />
      ))}
    </section>
  )
}

export { InsightCardListWidget }
