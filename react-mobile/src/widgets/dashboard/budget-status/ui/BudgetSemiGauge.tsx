import type { BudgetSummary } from '@/entities/budget/model/budget-status'
import {
  ChartContainer,
  type ChartConfig,
} from '@/components/ui/chart'
import { PolarAngleAxis, RadialBar, RadialBarChart } from 'recharts'

interface BudgetSemiGaugeProps {
  summary: BudgetSummary | null
}

const chartConfig: ChartConfig = {
  spentRate: {
    label: '전체 집행률',
    color: 'hsl(var(--primary))',
  },
}

function BudgetSemiGauge({ summary }: BudgetSemiGaugeProps) {
  const spentRate = summary ? Math.min(Math.max(summary.spentRate, 0), 100) : 0
  const spendText = `${Math.round(spentRate)}%`
  const gaugeData = [{ key: 'spentRate', value: spentRate }]

  return (
    <div className="grid place-items-center rounded-xl bg-muted/40 p-4">
      <div className="relative mx-auto w-full max-w-[280px]">
        <ChartContainer config={chartConfig} className="h-[120px] w-full">
          <RadialBarChart
            data={gaugeData}
            startAngle={180}
            endAngle={0}
            innerRadius="68%"
            outerRadius="94%"
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar
              dataKey="value"
              cornerRadius={8}
              background={{ fill: 'hsl(var(--muted-foreground) / 0.18)' }}
              fill="var(--color-spentRate)"
            />
          </RadialBarChart>
        </ChartContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-1 min-[360px]:pb-2">
          <p className="text-xs text-muted-foreground">전체 집행률</p>
          <p className="text-3xl font-bold">{spendText}</p>
        </div>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">전체 예산 진행 바</p>
    </div>
  )
}

export { BudgetSemiGauge }
