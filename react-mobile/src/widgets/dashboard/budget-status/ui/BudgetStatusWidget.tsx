import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type {
  BudgetRange,
  BudgetStatusPayload,
} from '@/entities/budget/model/budget-status'
import { BudgetRangeToggle } from './BudgetRangeToggle'
import { BudgetSemiGauge } from './BudgetSemiGauge'
import { BudgetSummaryPanel } from './BudgetSummaryPanel'

interface BudgetStatusWidgetProps {
  range: BudgetRange
  onRangeChange: (range: BudgetRange) => void
  data?: BudgetStatusPayload
  isLoading?: boolean
  error?: unknown
}

function summarizeMessage(payload: BudgetStatusPayload | null) {
  if (!payload) {
    return '데이터 없음'
  }

  return `${payload.periodLabel} 기준`
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="space-y-3 rounded-xl border border-destructive/30 bg-destructive/10 p-6 text-center">
      <p className="text-sm text-destructive">{message}</p>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="space-y-3 rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center">
      <p className="text-sm text-muted-foreground">전체 예산 현황 데이터가 없습니다.</p>
    </div>
  )
}

function LoadingState() {
  return (
    <div className="grid min-h-48 animate-pulse gap-4">
      <div className="h-6 w-40 rounded-lg bg-muted"></div>
      <div className="h-24 rounded-lg bg-muted"></div>
      <div className="h-32 rounded-lg bg-muted"></div>
    </div>
  )
}

function BudgetStatusWidget({
  range,
  onRangeChange,
  data,
  isLoading,
  error,
}: BudgetStatusWidgetProps) {
  const summary = data?.budgetSummary ?? null

  if (isLoading) {
    return (
      <Card>
        <CardContent className="space-y-4 pt-6">
          <LoadingState />
        </CardContent>
      </Card>
    )
  }

  if (error) {
    const message = error instanceof Error ? error.message : '데이터 조회에 실패했습니다.'
    return (
      <Card>
        <CardContent className="space-y-4 pt-6">
          <ErrorState message={message} />
        </CardContent>
      </Card>
    )
  }

  if (!data) {
    return (
      <Card>
        <CardContent className="space-y-4 pt-6">
          <EmptyState />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <CardTitle>전체 예산 현황</CardTitle>
            <CardDescription className="text-xs">
              <span className="break-keep">{summarizeMessage(data)}</span>
            </CardDescription>
          </div>
          <BudgetRangeToggle value={range} onChange={onRangeChange} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4">
          <BudgetSemiGauge summary={summary} />
          <BudgetSummaryPanel summary={summary} />
        </div>
        <Button variant="outline" className="w-full" size="lg">
          <span>기간 내 상세 내역 보기</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}

export { BudgetStatusWidget }
