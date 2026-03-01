import { ArrowRight } from 'lucide-react'
import type { RecommendationActionItem } from '@/entities/recommendation/model/recommendation-action'

interface RecommendationActionCardProps {
  item?: RecommendationActionItem
  isLoading?: boolean
}

export function RecommendationActionCard({
  item,
  isLoading,
}: RecommendationActionCardProps) {
  if (isLoading) {
    return (
      <article className="rounded-xl border bg-muted/30 p-4">
        <div className="mb-3 h-5 w-24 rounded bg-muted" />
        <div className="h-5 w-3/4 rounded bg-muted" />
      </article>
    )
  }

  if (!item) {
    return (
      <article className="rounded-xl border bg-muted/20 p-4 text-sm text-muted-foreground">
        추천 액션이 현재 없습니다.
      </article>
    )
  }

  return (
    <article className="rounded-xl border bg-muted/30 p-4">
      <p className="inline-flex rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700">
        {item.highlightLabel}
      </p>
      <h3 className="mt-3 text-lg font-bold leading-tight">{item.headline}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
      <button
        type="button"
        className="mt-4 inline-flex w-full items-center justify-between rounded-lg border border-primary/50 px-4 py-2 text-sm font-semibold text-primary sm:w-auto"
      >
        <span>{item.ctaLabel}</span>
        <ArrowRight className="ml-2 h-4 w-4" />
      </button>
    </article>
  )
}
