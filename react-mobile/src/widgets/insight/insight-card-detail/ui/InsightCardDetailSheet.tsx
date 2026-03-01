import {
  X,
  AlertTriangle,
  Clock4,
  Lightbulb,
  type LucideIcon,
} from 'lucide-react'
import type { InsightCard } from '@/entities/insight/model/insight-card'
import type { InsightCardDetail } from '@/entities/insight/model/insight-card-detail'
import { formatCurrencyKRW } from '@/shared/lib/format/number'
import { Button } from '@/components/ui/button'
import { InsightActionPanel } from './InsightActionPanel'

interface InsightCardDetailSheetProps {
  isOpen: boolean
  selectedCard?: InsightCard
  detail?: InsightCardDetail
  isLoading?: boolean
  detailError?: unknown
  isActionExecuting?: boolean
  onClose: () => void
  onRetry: () => void
  onExecuteAction: () => Promise<void>
}

function getMetricUnitIcon(unit: InsightCardDetail['metrics'][number]['unit']): LucideIcon {
  if (unit === '원') {
    return AlertTriangle
  }

  return Lightbulb
}

function resolveErrorMessage(detailError: unknown): string {
  return detailError instanceof Error
    ? detailError.message
    : '인사이트 상세를 불러오지 못했습니다.'
}

function formatMetricValue(value: number, unit: InsightCardDetail['metrics'][number]['unit']) {
  if (unit === '%') {
    return `${value}%`
  }

  if (unit === '원') {
    return formatCurrencyKRW(value)
  }

  return `${value}${unit}`
}

function EmptyState({ onClose }: { onClose: () => void }) {
  return (
    <div className="space-y-3 text-center">
      <p className="text-sm text-muted-foreground">선택된 인사이트 근거 데이터가 없습니다.</p>
      <Button variant="outline" size="sm" onClick={onClose}>
        닫기
      </Button>
    </div>
  )
}

function LoadingState() {
  return <div className="h-72 animate-pulse rounded-lg bg-muted p-4" />
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="space-y-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4">
      <p className="text-sm text-destructive">{message}</p>
      <Button size="sm" variant="outline" onClick={onRetry}>
        다시 조회
      </Button>
    </div>
  )
}

function renderMetric(metric: InsightCardDetail['metrics'][number]) {
  const UnitIcon = getMetricUnitIcon(metric.unit)

  return (
    <li
      key={`${metric.label}-${metric.value}`}
      className="flex items-center justify-between rounded-lg border bg-muted/30 px-3 py-2"
    >
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <UnitIcon className="h-4 w-4" />
        <span>{metric.label}</span>
      </div>
      <span className="text-sm font-bold">
        {metric.unit === '원' ? formatCurrencyKRW(metric.value) : metric.value}
        {metric.unit === '%' ? '%' : ''}
        {metric.variance ? ` (${metric.variance > 0 ? '+' : ''}${metric.variance}%)` : ''}
      </span>
    </li>
  )
}

function DetailHeader({ selectedCard }: { selectedCard: InsightCard }) {
  return (
    <header className="space-y-2">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {selectedCard.type.replaceAll('_', ' ')}
          </p>
          <h2 className="text-lg font-bold leading-tight">{selectedCard.title}</h2>
        </div>
        <Clock4 className="h-4 w-4 text-muted-foreground" />
      </div>
      <p className="text-sm text-muted-foreground">{selectedCard.summary}</p>
    </header>
  )
}

function DetailSummary({ selectedCard }: { selectedCard: InsightCard }) {
  return (
    <section className="space-y-2 rounded-lg border bg-muted/40 p-3">
      <p className="text-xs uppercase text-muted-foreground">조치 근거</p>
      <p className="text-sm font-semibold">{selectedCard.reason}</p>
      <p className="text-sm text-muted-foreground">
        {formatMetricValue(selectedCard.metric.value, selectedCard.metric.unit)} 개선 기대치
      </p>
    </section>
  )
}

function InsightCardDetailSheet({
  isOpen,
  selectedCard,
  detail,
  isLoading,
  detailError,
  isActionExecuting,
  onClose,
  onRetry,
  onExecuteAction,
}: InsightCardDetailSheetProps) {
  if (!isOpen || !selectedCard) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45" onClick={onClose}>
      <div
        className="relative mb-0 w-full max-w-sm rounded-t-2xl bg-background p-4 pb-6 shadow-2xl max-h-[85vh] overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 inline-flex rounded-full p-1 text-muted-foreground hover:bg-muted"
          aria-label="close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 mt-2 h-1.5 w-12 rounded-full bg-muted mx-auto" />

        <DetailHeader selectedCard={selectedCard} />

        <div className="mt-4 space-y-4 overflow-y-auto pr-1 max-h-[calc(85vh-110px)] overscroll-contain">
          <DetailSummary selectedCard={selectedCard} />

          {isLoading ? (
            <LoadingState />
          ) : detailError ? (
            <ErrorState message={resolveErrorMessage(detailError)} onRetry={onRetry} />
          ) : !detail ? (
            <EmptyState onClose={onClose} />
          ) : (
            <>
              <section className="space-y-2">
                <h3 className="text-sm font-semibold">근거 지표</h3>
                <ul className="space-y-2">
                  {detail.metrics.map(renderMetric)}
                </ul>
              </section>

              <InsightActionPanel
                key={detail.cardId}
                detail={detail}
                isExecuting={isActionExecuting}
                onExecute={onExecuteAction}
              />

              <section className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground">
                <p className="font-semibold text-foreground">실행안내</p>
                <p className="mt-1">
                  적용은 {detail.actionContext.executionWindowHours}시간 내에 광고 시스템에 반영되며, 변경 실패 시 다음 단계
                  가이드로 안전 복구가 가능합니다.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export { InsightCardDetailSheet }
