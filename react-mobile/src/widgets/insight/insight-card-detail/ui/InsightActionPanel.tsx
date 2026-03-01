import { useState } from 'react'
import { CheckCircle2, Loader2, XCircle } from 'lucide-react'
import type { InsightCardDetail } from '@/entities/insight/model/insight-card-detail'
import { formatCurrencyKRW, formatPercent } from '@/shared/lib/format/number'
import { Button } from '@/components/ui/button'

interface InsightActionPanelProps {
  detail?: InsightCardDetail
  isExecuting?: boolean
  onExecute: () => Promise<void>
}

function StatusBadge({ status }: { status: 'idle' | 'confirm' | 'running' | 'success' | 'failed' }) {
  if (status === 'running') {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
        적용 중
      </div>
    )
  }

  if (status === 'success') {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
        <CheckCircle2 className="h-3.5 w-3.5" />
        적용 완료
      </div>
    )
  }

  if (status === 'failed') {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-destructive/30 bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">
        <XCircle className="h-3.5 w-3.5" />
        적용 실패
      </div>
    )
  }

  return null
}

function InsightActionPanel({ detail, isExecuting = false, onExecute }: InsightActionPanelProps) {
  const [phase, setPhase] = useState<'idle' | 'confirm' | 'running' | 'success' | 'failed'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  if (!detail) {
    return null
  }

  const executeAction = async () => {
    setPhase('running')
    setErrorMessage('')

    try {
      await onExecute()
      setPhase('success')
    } catch (error) {
      setPhase('failed')
      setErrorMessage(
        error instanceof Error
          ? error.message
          : '액션 적용 중 오류가 발생했습니다.',
      )
    }
  }

  const label = isExecuting ? '적용 중...' : '적용하기'

  return (
    <div className="space-y-4 rounded-lg border border-slate-200 bg-muted/20 p-4">
      <p className="text-sm font-semibold">CTA 실행</p>

      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">예상 효과</p>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <p className="rounded border bg-background p-2">
            <span className="block text-xs text-muted-foreground">매출 증분</span>
            <span className="font-semibold">{formatCurrencyKRW(detail.impact.incrementalSales)}</span>
          </p>
          <p className="rounded border bg-background p-2">
            <span className="block text-xs text-muted-foreground">손실 회피</span>
            <span className="font-semibold">{formatCurrencyKRW(detail.impact.avoidableLoss)}</span>
          </p>
          <p className="rounded border bg-background p-2">
            <span className="block text-xs text-muted-foreground">CTR 변화</span>
            <span className="font-semibold">{formatPercent(detail.impact.expectedCtrChange)}</span>
          </p>
          <p className="rounded border bg-background p-2">
            <span className="block text-xs text-muted-foreground">효과 유지 기간</span>
            <span className="font-semibold">{detail.impact.validityDays}일</span>
          </p>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <p className="text-xs text-muted-foreground">롤백 기준</p>
        <p className="rounded border bg-background p-2">{detail.actionContext.rollbackPlan}</p>
      </div>

      <div className="flex items-center justify-between gap-2">
        <StatusBadge status={phase} />
        {errorMessage ? (
          <p className="text-xs text-destructive">{errorMessage}</p>
        ) : null}
      </div>

      {phase === 'confirm' ? (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            {detail.title}에 대해 {detail.ctaLabel}를 지금 적용하시겠습니까?
          </p>
          <p className="text-xs text-muted-foreground">
            예상 적용 영향: {detail.impact.expectedCtrChange.toFixed(1)}%
          </p>
          <div className="flex gap-2">
            <Button
              size="sm"
              className="w-full"
              disabled={isExecuting}
              onClick={executeAction}
            >
              {label}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="w-full"
              onClick={() => setPhase('idle')}
              disabled={isExecuting}
            >
              취소
            </Button>
          </div>
        </div>
      ) : null}

      {phase !== 'success' ? (
        <div className="space-y-2">
          {(phase === 'idle' || phase === 'failed')
            ? (
                <Button
                  size="lg"
                  className="w-full"
                  disabled={isExecuting}
                  onClick={() => setPhase('confirm')}
                >
                  {isExecuting ? '처리 중' : detail.ctaLabel}
                </Button>
              )
            : null}
          {phase === 'failed' ? (
            <Button
              size="sm"
              variant="outline"
              className="w-full"
              onClick={() => setPhase('confirm')}
            >
              다시 실행
            </Button>
          ) : null}
        </div>
      ) : null}

      {phase === 'success' ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-sm text-emerald-700">
          조치가 성공적으로 반영되었습니다. 대시보드가 1~2분 내 반영됩니다.
        </div>
      ) : null}
    </div>
  )
}

export { InsightActionPanel }
