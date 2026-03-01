import type { TimeSeriesPoint } from '@/entities/performance/model/campaign-performance'
import { formatCurrencyKRW } from '@/shared/lib/format/number'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from 'recharts'

const series = [
  {
    key: 'totalSales' as const,
    label: '전체 매출',
    color: '#0ea5e9',
  },
  {
    key: 'adConversionSales' as const,
    label: '광고 전환 매출',
    color: '#6366f1',
  },
  {
    key: 'adSpend' as const,
    label: '집행 광고비',
    color: '#f97316',
  },
] as const

const chartConfig: ChartConfig = {
  totalSales: { label: '전체 매출', color: '#0ea5e9' },
  adConversionSales: { label: '광고 전환 매출', color: '#6366f1' },
  adSpend: { label: '집행 광고비', color: '#f97316' },
}

interface PerformanceLineChartProps {
  points: TimeSeriesPoint[]
}

function formatCompactWon(value: number): string {
  const safeValue = Number.isFinite(value) ? Math.max(value, 0) : 0

  return `${new Intl.NumberFormat('ko-KR', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(safeValue)}원`
}

function PerformanceLineChart({ points }: PerformanceLineChartProps) {
  if (!points.length) {
    return null
  }

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-lg bg-muted/20 p-3">
        <ChartContainer config={chartConfig} className="h-52 w-full">
          <LineChart data={points} margin={{ top: 10, right: 8, left: 4, bottom: 6 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border/60" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
              minTickGap={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
              width={50}
              tickFormatter={(value: number) => formatCompactWon(value)}
            />
            <ChartTooltip
              content={(
                <ChartTooltipContent
                  formatter={(value) => (
                    typeof value === 'number' ? formatCurrencyKRW(value) : String(value)
                  )}
                />
              )}
              cursor={{ stroke: '#94a3b8', strokeDasharray: '3 2', strokeWidth: 1 }}
            />
            <Legend
              verticalAlign="bottom"
              align="left"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '12px', color: 'hsl(var(--muted-foreground))' }}
            />
            {series.map((item) => (
              <Line
                key={item.key}
                type="monotone"
                dataKey={item.key}
                name={item.label}
                stroke={`var(--color-${item.key})`}
                strokeWidth={2.75}
                dot={false}
                activeDot={{ r: 4 }}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </div>
    </div>
  )
}

export { PerformanceLineChart }
