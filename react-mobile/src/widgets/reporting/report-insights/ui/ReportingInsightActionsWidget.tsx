import { reportingStatusMap } from '@/entities/reporting/lib/reporting-status-map'
import type { ReportInsightPayload } from '@/entities/reporting/model/report-insight'

interface ReportingInsightActionsWidgetProps {
  payload?: ReportInsightPayload | null
  isLoading?: boolean
  error?: string | null
}

function ReportingInsightActionsWidget({
  payload,
  isLoading = false,
  error = null,
}: ReportingInsightActionsWidgetProps) {
  const safePayload = payload ?? {
    id: 'fallback-insights',
    period: 'LAST_7_DAYS',
    sectionTitle: '인사이트',
    summaryTitle: '데이터 기반 의사결정을 위한 제안이 준비됩니다.',
    actions: [],
  }

  if (isLoading) {
    return (
      <section className="space-y-3">
        <h3 className="text-sm font-semibold">인사이트</h3>
        <div className="space-y-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={`insight-skeleton-${index}`} className="h-20 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive">
        {error}
      </section>
    )
  }

  return (
    <section className="space-y-3">
      <div className="space-y-1">
        <h3 className="text-sm font-semibold">{safePayload.sectionTitle}</h3>
        <p className="rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
          {safePayload.summaryTitle}
        </p>
      </div>

      <ul className="space-y-2">
        {safePayload.actions.map((action) => {
          const statusMeta = reportingStatusMap[action.status]

          return (
            <li key={action.id} className={`rounded-xl border p-3 ${statusMeta.cardClass}`}>
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium text-foreground">{action.title}</p>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[11px] ${statusMeta.chipClass}`}
                >
                  {statusMeta.label}
                </span>
              </div>
              <p className="mt-2 text-sm text-foreground">{action.reason}</p>
              <p className="mt-2 rounded-md border border-dashed bg-background/80 px-2 py-2 text-sm text-foreground">
                추천: {action.recommendedAction}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                예상효과: <span className="text-foreground">{action.expectedImpact}</span>
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export { ReportingInsightActionsWidget }
