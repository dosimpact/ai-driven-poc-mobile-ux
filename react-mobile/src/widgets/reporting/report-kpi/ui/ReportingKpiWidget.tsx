import { formatCurrencyKRW, formatNumber, formatRateOrDelta } from '@/shared/lib/format/number'
import { reportingStatusMap } from '@/entities/reporting/lib/reporting-status-map'
import type { ReportSummaryPayload, ReportingKpiId } from '@/entities/reporting/model/report-summary'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const kpiOrderByConfig: Record<ReportingKpiId, number> = {
  AD_SPEND: 0,
  AD_SALES: 1,
  ROAS: 2,
  ORDERS: 3,
}

function formatKpiValue(id: ReportingKpiId, value: number): string {
  if (id === 'AD_SPEND' || id === 'AD_SALES') {
    return formatCurrencyKRW(value)
  }
  if (id === 'ROAS') {
    return `${value.toFixed(2)}x`
  }
  return formatNumber(value)
}

interface ReportingKpiWidgetProps {
  payload?: ReportSummaryPayload | null
  isLoading?: boolean
  error?: string | null
}

function ReportingKpiSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={`kpi-skeleton-${index}`}
          className="h-24 animate-pulse rounded-2xl bg-muted"
        />
      ))}
    </div>
  )
}

function ReportingKpiWidget({ payload, isLoading = false, error = null }: ReportingKpiWidgetProps) {
  const safePayload = payload ?? {
    id: 'fallback-summary',
    sectionTitle: '리포트 요약',
    period: 'LAST_7_DAYS',
    periodLabel: '최근 7일',
    comparedPeriodLabel: '전주 대비',
    compareDelta: 0,
    comparedAt: new Date().toISOString(),
    metrics: [],
  }

  const sortedMetrics =
    safePayload.metrics?.slice().sort((a, b) => kpiOrderByConfig[a.id] - kpiOrderByConfig[b.id]) ??
    []

  return (
    <section className="space-y-3">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <CardTitle className="text-base">{safePayload.sectionTitle}</CardTitle>
              <CardDescription>{safePayload.periodLabel}</CardDescription>
            </div>
            <span className="whitespace-nowrap rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
              {safePayload.comparedPeriodLabel}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <ReportingKpiSkeleton />
          ) : error ? (
            <p className="rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          ) : sortedMetrics.length === 0 ? (
            <p className="rounded-lg border border-dashed bg-muted/40 px-3 py-4 text-sm text-muted-foreground">
              표시할 KPI가 없습니다.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {sortedMetrics.map((metric) => {
                const statusMeta = reportingStatusMap[metric.status]
                const trendLabel =
                  metric.compareDelta > 0 ? `+${metric.compareDelta.toFixed(1)}%` : `${metric.compareDelta.toFixed(1)}%`
                return (
                  <article
                    key={metric.id}
                    className={`rounded-xl border p-3 ${statusMeta.cardClass}`}
                  >
                    <p className="text-xs font-medium text-muted-foreground">{metric.label}</p>
                    <p className="mt-1 text-lg font-bold">{formatKpiValue(metric.id, metric.value)}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] ${statusMeta.chipClass}`}
                      >
                        {trendLabel}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {formatRateOrDelta(metric.compareDelta)}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      기준: {formatKpiValue(metric.id, metric.previousValue)}
                    </p>
                  </article>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
      {safePayload.compareDelta !== 0 ? (
        <p className="rounded-lg border border-foreground/10 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
          {`전체 지표는 ${safePayload.comparedPeriodLabel} ${formatRateOrDelta(safePayload.compareDelta)} 변화했습니다.`}
        </p>
      ) : null}
    </section>
  )
}

export { ReportingKpiWidget }
