import { Flame, ChevronRight } from 'lucide-react'
import type { InsightCard } from '@/entities/insight/model/insight-card'
import { formatPercent } from '@/shared/lib/format/number'
import { InsightCardRenderer } from '../lib/insight-card-renderers'

interface InsightCardItemProps {
  card: InsightCard
  onOpen: (cardId: string) => void
}

const PRIORITY_STYLE: Record<InsightCard['priority'], string> = {
  HIGH: 'bg-red-100 text-red-700',
  MEDIUM: 'bg-amber-100 text-amber-700',
  LOW: 'bg-sky-100 text-sky-700',
}

const PRIORITY_LABEL: Record<InsightCard['priority'], string> = {
  HIGH: '긴급',
  MEDIUM: '우선',
  LOW: '보통',
}

function formatMetricValue(value: number, unit: InsightCard['metric']['unit']) {
  if (unit === '%') {
    return formatPercent(value)
  }

  return `${value.toLocaleString()}${unit}`
}

function InsightCardItem({ card, onOpen }: InsightCardItemProps) {
  return (
    <button
      type="button"
      className="w-full rounded-xl border bg-card p-4 text-left transition hover:border-primary/60 hover:bg-muted/20"
      onClick={() => onOpen(card.id)}
    >
      <article className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {card.type.replaceAll('_', ' ')}
            </p>
            <h3 className="mt-1 text-sm font-bold leading-tight">{card.title}</h3>
          </div>
          <span
            className={`whitespace-nowrap rounded-full px-2 py-1 text-xs font-bold ${PRIORITY_STYLE[card.priority]}`}
          >
            {PRIORITY_LABEL[card.priority]}
          </span>
        </div>

        <p className="text-sm text-muted-foreground">{card.summary}</p>

        <div className="rounded-lg border border-dashed border-primary/30 bg-primary/5 p-3">
          <InsightCardRenderer card={card} />
        </div>

        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="inline-flex items-center gap-1 font-semibold text-foreground">
            <Flame className="h-4 w-4 text-orange-500" />
            <span>{card.metric.label}</span>
          </div>
          <span className="font-bold text-foreground">
            {formatMetricValue(card.metric.value, card.metric.unit)}
            {card.metric.delta !== undefined
              ? ` (${formatPercent(card.metric.delta)})`
              : ''}
          </span>
        </div>

        <div className="rounded-lg border bg-muted/40 px-3 py-2">
          <p className="text-xs text-muted-foreground">조치 사유</p>
          <p className="mt-1 text-sm font-semibold text-foreground">{card.reason}</p>
        </div>

        <div className="flex items-center justify-between text-sm font-semibold text-primary">
          <span>{card.cta}</span>
          <ChevronRight className="h-4 w-4" />
        </div>
      </article>
    </button>
  )
}

export { InsightCardItem }
