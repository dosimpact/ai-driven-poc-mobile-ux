import { ArrowRight, CircleHelp } from 'lucide-react'
import type {
  CampaignPerformancePayload,
} from '@/entities/performance/model/campaign-performance'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PerformanceEmptyState } from './PerformanceEmptyState'
import { PerformanceLineChart } from './PerformanceLineChart'
import { PerformanceSummaryList } from './PerformanceSummaryList'

interface PerformanceGraphWidgetProps {
  data: CampaignPerformancePayload | null
  loading?: boolean
  error?: string | null
}

function PerformanceGraphWidget({ data, loading, error }: PerformanceGraphWidgetProps) {
  if (loading) {
    return (
      <section className="space-y-3">
        <div className="h-10 animate-pulse rounded-lg bg-muted" />
        <div className="h-44 animate-pulse rounded-lg bg-muted" />
        <div className="space-y-2">
          <div className="h-16 animate-pulse rounded-lg bg-muted" />
          <div className="h-16 animate-pulse rounded-lg bg-muted" />
          <div className="h-16 animate-pulse rounded-lg bg-muted" />
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
        <p>광고 성과 데이터를 불러오지 못했습니다: {error}</p>
      </section>
    )
  }

  if (!data) {
    return (
      <section className="rounded-lg border border-muted/80 bg-muted/20 px-4 py-4">
        <p className="text-sm text-muted-foreground">데이터가 없습니다.</p>
      </section>
    )
  }

  const isEmptyState = !data.points.length

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">광고 성과</p>
          <p className="text-sm text-muted-foreground">{data.periodLabel}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
          <CircleHelp className="h-3.5 w-3.5" />
          최근 7일
        </span>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">광고 성과</CardTitle>
          <CardDescription>구간별 성과 추세와 요약 지표를 함께 확인하세요.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEmptyState ? (
            <PerformanceEmptyState />
          ) : (
            <>
              <PerformanceLineChart points={data.points} />
              <PerformanceSummaryList summary={data.summary} />
            </>
          )}
          <Button className="w-full justify-center">
            <span>광고 성과 자세히 보기</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </section>
  )
}

export { PerformanceGraphWidget }
