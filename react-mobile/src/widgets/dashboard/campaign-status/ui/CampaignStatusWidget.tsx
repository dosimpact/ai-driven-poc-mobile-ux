import { ArrowRight, Info } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { CampaignStatusPayload } from '@/entities/campaign/model/campaign-status'
import { formatUpdatedAt } from '@/shared/lib/format/datetime'
import { CampaignStatusMetric } from './CampaignStatusMetric'

interface CampaignStatusWidgetProps {
  payload?: CampaignStatusPayload | null
  isLoading?: boolean
  error?: string | null
  formatUpdatedAt?: (raw: string, timezone?: string) => string
}

function Skeleton({ rows = 1 }: { rows?: number }) {
  return (
    <div className="grid gap-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          className="h-10 animate-pulse rounded-lg bg-muted/70"
          key={`skeleton-${index}`}
        />
      ))}
    </div>
  )
}

function formatDefault(raw: string, timezone = 'Asia/Seoul') {
  return formatUpdatedAt(raw, { timezone })
}

function CampaignStatusWidget({
  payload,
  isLoading = false,
  error = null,
  formatUpdatedAt = formatDefault,
}: CampaignStatusWidgetProps) {
  const safePayload =
    payload ?? {
      id: 'campaign-status-fallback',
      sectionTitle: '캠페인 상태',
      sectionSubLabel: '업데이트 정보 없음',
      updatedAt: new Date().toISOString(),
      metrics: [],
      ctaLabel: '모든 캠페인 보기',
      ctaHref: '/campaigns',
      meta: {
        updatedAt: new Date().toISOString(),
        guidanceMessage: '캠페인 상태 데이터가 없습니다.',
        timezone: 'Asia/Seoul',
      },
    }

  return (
    <section className="space-y-3">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <CardTitle className="text-base">{safePayload.sectionTitle}</CardTitle>
              <CardDescription>{safePayload.sectionSubLabel}</CardDescription>
            </div>
            <span className="max-w-full break-keep whitespace-nowrap rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
              {isLoading
                ? '로딩 중'
                : safePayload.meta.timezone
                  ? `기준 시각: ${formatUpdatedAt(safePayload.updatedAt, safePayload.meta.timezone)}`
                  : '업데이트 예정'}
            </span>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 pt-0">
          <p className="rounded-lg bg-muted/30 px-3 py-2 text-sm text-foreground flex items-center gap-2">
            <Info className="h-4 w-4" />
            <span>{safePayload.meta.guidanceMessage}</span>
          </p>

          {isLoading ? (
            <Skeleton rows={3} />
          ) : error ? (
            <p className="rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-3 text-sm text-destructive">
              {error}
            </p>
          ) : safePayload.metrics.length === 0 ? (
            <p className="rounded-lg border bg-muted/40 px-3 py-3 text-sm text-muted-foreground">
              표시할 캠페인 상태 데이터가 없습니다.
            </p>
          ) : (
            <ul className="grid grid-cols-2 min-[360px]:grid-cols-4 gap-0 overflow-hidden rounded-lg border bg-muted/40">
              {safePayload.metrics.map((metric) => (
                <CampaignStatusMetric
                  metric={metric}
                  key={`${safePayload.id}-${metric.state}`}
                />
              ))}
            </ul>
          )}

          <Button
            className="w-full"
            variant="outline"
            aria-label={safePayload.ctaLabel}
          >
            {safePayload.ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </section>
  )
}

export { CampaignStatusWidget }
