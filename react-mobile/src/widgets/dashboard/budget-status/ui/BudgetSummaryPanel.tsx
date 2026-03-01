import type { BudgetSummary } from '@/entities/budget/model/budget-status'
import { formatCurrencyKRW } from '@/shared/lib/format/number'

interface BudgetSummaryPanelProps {
  summary: BudgetSummary | null
}

function formatAmount(value: number) {
  return formatCurrencyKRW(value)
}

function formatRate(value: number) {
  return `${Math.max(value, 0).toFixed(1)}%`
}

function BudgetSummaryPanel({ summary }: BudgetSummaryPanelProps) {
  if (!summary) {
    return (
      <div className="grid min-w-0 gap-2 rounded-xl bg-muted/40 p-4">
        <p className="text-sm text-muted-foreground">데이터를 불러오는 중입니다.</p>
      </div>
    )
  }

  return (
    <div className="grid min-w-0 gap-3 rounded-xl bg-muted/40 p-4">
      <p className="text-sm font-semibold text-muted-foreground">예산 요약</p>
      <p className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-muted-foreground">전체 예산</span>
        <span className="whitespace-nowrap font-semibold">{formatAmount(summary.totalBudget)}</span>
      </p>
      <p className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-muted-foreground">집행 광고비</span>
        <span className="whitespace-nowrap font-semibold">{formatAmount(summary.spentBudget)}</span>
      </p>
      <p className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-muted-foreground">남은 예산</span>
        <span className="whitespace-nowrap font-semibold text-emerald-600">{formatAmount(summary.remainingBudget)}</span>
      </p>
      <p className="flex items-baseline justify-between gap-3 pt-1 text-xs text-muted-foreground">
        <span>집행률</span>
        <span className="whitespace-nowrap font-semibold text-foreground">{formatRate(summary.spentRate)}</span>
      </p>
    </div>
  )
}

export { BudgetSummaryPanel }
