import { ChevronRight } from 'lucide-react'
import type { SummaryMetric } from '@/entities/performance/model/campaign-performance'
import { formatCurrencyKRW, formatRateOrDelta } from '@/shared/lib/format/number'

const markerClassByType: Record<SummaryMetric['marker'], string> = {
  sky: 'bg-sky-500',
  indigo: 'bg-indigo-500',
  orange: 'bg-orange-500',
}

interface PerformanceSummaryListProps {
  summary: SummaryMetric[]
}

function PerformanceSummaryList({ summary }: PerformanceSummaryListProps) {
  return (
    <div className="space-y-3">
      {summary.map((item) => (
        <article
          key={item.id}
          className="rounded-lg border border-border bg-muted/35 px-3 py-3"
        >
          <div className="mb-1 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full ${markerClassByType[item.marker]}`}
              />
              <p className="text-sm font-medium text-foreground">{item.label}</p>
            </div>
            <p className="text-sm font-semibold">{formatRateOrDelta(item.ratio * 100)}</p>
          </div>
          <p className="flex items-center justify-between text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <ChevronRight className="h-4 w-4" />
              <span>{formatCurrencyKRW(item.value)}</span>
            </span>
            <span className="text-xs">기준 대비</span>
          </p>
        </article>
      ))}
    </div>
  )
}

export { PerformanceSummaryList }
