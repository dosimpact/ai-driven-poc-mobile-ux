import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrencyKRW, formatRateOrDelta } from '@/shared/lib/format/number'
import type { ReportTrendPayload } from '@/entities/reporting/model/report-trend'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  XAxis,
  YAxis,
} from 'recharts'

interface ReportingTrendWidgetProps {
  payload?: ReportTrendPayload | null
  isLoading?: boolean
  error?: string | null
}

type TrendMetric = 'adSpend' | 'adSales' | 'roas'

interface TrendSeries {
  key: TrendMetric
  label: string
  color: string
  formatter: (value: number) => string
}

const series: TrendSeries[] = [
  {
    key: 'adSpend',
    label: '광고비',
    color: '#0ea5e9',
    formatter: (value) => formatCurrencyKRW(value),
  },
  {
    key: 'adSales',
    label: '광고매출',
    color: '#6366f1',
    formatter: (value) => formatCurrencyKRW(value),
  },
  {
    key: 'roas',
    label: 'ROAS',
    color: '#10b981',
    formatter: (value) => `${value.toFixed(2)}x`,
  },
]

const kpiKeys = ['adSpend', 'adSales', 'roas'] as const

const spendSalesChartConfig: ChartConfig = {
  adSpend: { label: '광고비', color: '#0ea5e9' },
  adSales: { label: '광고매출', color: '#6366f1' },
}

const roasChartConfig: ChartConfig = {
  roas: { label: 'ROAS', color: '#10b981' },
}

function getValueMax(payload: ReportTrendPayload) {
  const maxSpend = Math.max(...payload.points.map((point) => point.adSpend), 0)
  const maxSales = Math.max(...payload.points.map((point) => point.adSales), 0)
  const maxRoas = Math.max(...payload.points.map((point) => point.roas), 0)

  return {
    adSpend: Math.max(maxSpend, 1),
    adSales: Math.max(maxSales, 1),
    roas: Math.max(maxRoas, 1),
  }
}

function formatCompactWon(value: number): string {
  const safeValue = Number.isFinite(value) ? Math.max(value, 0) : 0
  return `${new Intl.NumberFormat('ko-KR', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(safeValue)}원`
}

function ReportingTrendSkeleton() {
  return (
    <div className="space-y-3">
      <div className="h-72 animate-pulse rounded-2xl bg-muted" />
      <div className="h-32 animate-pulse rounded-2xl bg-muted" />
    </div>
  )
}

function ReportingTrendWidget({
  payload,
  isLoading = false,
  error = null,
}: ReportingTrendWidgetProps) {
  if (isLoading) {
    return (
      <section className="space-y-3">
        <h3 className="text-sm font-semibold">광고 추이</h3>
        <ReportingTrendSkeleton />
      </section>
    )
  }

  if (error) {
    return (
      <section className="rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive">
        <p>{error}</p>
      </section>
    )
  }

  const safePayload: ReportTrendPayload = {
    id: payload?.id ?? 'fallback-trend',
    period: payload?.period ?? 'LAST_7_DAYS',
    periodLabel: payload?.periodLabel ?? '최근 7일',
    points: payload?.points ?? [],
  }

  if (safePayload.points.length === 0) {
    return (
      <section className="space-y-2">
        <h3 className="text-sm font-semibold">광고 추이</h3>
        <p className="rounded-lg border bg-muted/40 px-3 py-3 text-sm text-muted-foreground">
          추이 데이터가 없습니다.
        </p>
      </section>
    )
  }

  const maxByMetric = getValueMax(safePayload)
  const spendTotal = safePayload.points.reduce((sum, point) => sum + point.adSpend, 0)
  const salesTotal = safePayload.points.reduce((sum, point) => sum + point.adSales, 0)
  const roasAvg = safePayload.points.length
    ? safePayload.points.reduce((sum, point) => sum + point.roas, 0) / safePayload.points.length
    : 0

  const firstRoas = safePayload.points[0]?.roas ?? 0
  const lastRoas = safePayload.points[safePayload.points.length - 1]?.roas ?? 0
  const roasDelta = lastRoas - firstRoas

  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold">광고 추이</h3>

      <Card className="rounded-2xl">
        <CardHeader className="space-y-2 pb-2">
          <CardTitle className="text-base">일자별 광고비 / 광고매출</CardTitle>
          <p className="text-xs text-muted-foreground">모바일에서도 겹침 없이 확인 가능한 바차트</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            {kpiKeys.map((key) => {
              const serie = series.find((item) => item.key === key)
              if (!serie) {
                return null
              }

              const max = maxByMetric[key]
              const latest = safePayload.points[safePayload.points.length - 1]
              const latestValue = latest?.[key] ?? 0
              const width = Math.max(2, (latestValue / max) * 100)

              return (
                <div key={key} className="rounded-lg bg-muted/25 p-2.5">
                  <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{serie.label}</span>
                    <span>{serie.formatter(latestValue)}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted/60">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${width}%`, backgroundColor: serie.color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="h-[240px] rounded-xl border bg-muted/10 p-2">
            <ChartContainer config={spendSalesChartConfig} className="h-full w-full">
              <BarChart data={safePayload.points} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  minTickGap={16}
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))', fontFamily: 'inherit' }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value: number) => formatCompactWon(value)}
                  width={68}
                  tickMargin={6}
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))', fontFamily: 'inherit' }}
                />
                <ChartTooltip
                  content={(
                    <ChartTooltipContent
                      formatter={(value) => (
                        typeof value === 'number' ? formatCurrencyKRW(value) : String(value)
                      )}
                    />
                  )}
                  cursor={{ fill: 'hsl(var(--muted) / 0.25)' }}
                />
                <Legend verticalAlign="top" height={26} iconSize={10} wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="adSpend" name="광고비" fill="var(--color-adSpend)" radius={[6, 6, 0, 0]} maxBarSize={18} />
                <Bar dataKey="adSales" name="광고매출" fill="var(--color-adSales)" radius={[6, 6, 0, 0]} maxBarSize={18} />
              </BarChart>
            </ChartContainer>
          </div>

          <div className="h-[180px] rounded-xl border bg-muted/10 p-2">
            <ChartContainer config={roasChartConfig} className="h-full w-full">
              <BarChart data={safePayload.points} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  minTickGap={16}
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))', fontFamily: 'inherit' }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value: number) => `${value.toFixed(1)}x`}
                  domain={[0, 'dataMax + 0.5']}
                  width={52}
                  tickMargin={6}
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))', fontFamily: 'inherit' }}
                />
                <ChartTooltip
                  content={(
                    <ChartTooltipContent
                      formatter={(value, name) => (
                        name === 'ROAS' && typeof value === 'number'
                          ? `${value.toFixed(2)}x`
                          : String(value)
                      )}
                    />
                  )}
                  cursor={{ fill: 'hsl(var(--muted) / 0.25)' }}
                />
                <Bar dataKey="roas" name="ROAS" fill="var(--color-roas)" radius={[6, 6, 0, 0]} maxBarSize={22} />
              </BarChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-2 min-[480px]:grid-cols-3">
        <article className="rounded-lg border bg-muted/25 px-3 py-2">
          <p className="text-xs text-muted-foreground">광고비 합계</p>
          <p className="text-sm font-semibold">{formatCurrencyKRW(spendTotal)}</p>
        </article>
        <article className="rounded-lg border bg-muted/25 px-3 py-2">
          <p className="text-xs text-muted-foreground">광고매출 합계</p>
          <p className="text-sm font-semibold">{formatCurrencyKRW(salesTotal)}</p>
        </article>
        <article className="rounded-lg border bg-muted/25 px-3 py-2">
          <p className="text-xs text-muted-foreground">ROAS 평균</p>
          <p className="text-sm font-semibold">{roasAvg.toFixed(2)}x</p>
          <p className="mt-1 text-[11px] text-muted-foreground">{`전일 대비 ${formatRateOrDelta(roasDelta)}`}</p>
        </article>
      </div>
    </section>
  )
}

export { ReportingTrendWidget }
