import { useState, useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Copy, Camera, FileDown } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { getReportingReport } from '@/entities/reporting/api/get-reporting-report'
import type { ReportingPeriod } from '@/entities/reporting/model/report-summary'
import { ReportHeaderFilter } from '@/widgets/reporting/report-header/ui/ReportHeaderFilter'
import { ReportingKpiWidget } from '@/widgets/reporting/report-kpi/ui/ReportingKpiWidget'
import { ReportingTrendWidget } from '@/widgets/reporting/report-trend/ui/ReportingTrendWidget'
import { ReportingProductContributionWidget } from '@/widgets/reporting/report-products/ui/ReportingProductContributionWidget'
import { formatRateOrDelta } from '@/shared/lib/format/number'

function formatCopyMessage(text: string) {
  return `${text}: 복사 완료`
}

function ReportingPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<ReportingPeriod>('LAST_7_DAYS')
  const [feedback, setFeedback] = useState<string | null>(null)

  const reportQuery = useQuery({
    queryKey: ['reporting', 'report', selectedPeriod],
    queryFn: () => getReportingReport({ period: selectedPeriod }),
  })

  const copyReportLink = useCallback(async () => {
    const url = `${window.location.origin}/reporting?period=${selectedPeriod}`

    if (!navigator.clipboard?.writeText) {
      setFeedback('클립보드 API를 사용할 수 없습니다.')
      return
    }

    try {
      await navigator.clipboard.writeText(url)
      setFeedback(formatCopyMessage('리포트 링크'))
    } catch {
      setFeedback('복사에 실패했습니다. 다시 시도해 주세요.')
    }
  }, [selectedPeriod])

  const exportReportImage = useCallback(() => {
    setFeedback('이미지 저장은 현재 준비 중입니다. 내보내기 형식은 추후 지원됩니다.')
  }, [])

  const summary = reportQuery.data?.summary
  const summaryCompareText = summary
    ? `${summary.comparedPeriodLabel} ${formatRateOrDelta(summary.compareDelta)}`
    : '기간 대비 추세 계산 중'

  const queryErrorMessage = reportQuery.error instanceof Error
    ? reportQuery.error.message
    : reportQuery.isError
      ? '리포트 데이터를 불러오지 못했습니다.'
      : null

  return (
    <section className="w-full space-y-4 pb-10">
      <header className="space-y-3">
        <div>
          <p className="text-xs text-muted-foreground">쿠팡 상품광고</p>
          <h1 className="text-2xl font-bold">성과 리포트</h1>
        </div>
        <ReportHeaderFilter
          selectedPeriod={selectedPeriod}
          onChangePeriod={setSelectedPeriod}
          compareText={summaryCompareText}
        />
      </header>

      <div className="grid gap-2 sm:grid-cols-3">
        <Button onClick={copyReportLink} variant="outline" className="justify-center">
          <Copy className="h-4 w-4" />
          링크 복사
        </Button>
        <Button onClick={exportReportImage} variant="outline" className="justify-center">
          <Camera className="h-4 w-4" />
          이미지 저장
        </Button>
        <Button
          variant="outline"
          className="justify-center"
          onClick={() => window.print()}
          title="브라우저 내 PDF 출력"
        >
          <FileDown className="h-4 w-4" />
          PDF 미리보기
        </Button>
      </div>

      {feedback ? (
        <p className="rounded-lg bg-muted/50 px-3 py-2 text-sm text-muted-foreground">{feedback}</p>
      ) : null}

      <ReportingKpiWidget
        payload={reportQuery.data?.summary}
        isLoading={reportQuery.isLoading}
        error={queryErrorMessage}
      />

      <ReportingTrendWidget
        payload={reportQuery.data?.trend}
        isLoading={reportQuery.isLoading}
        error={queryErrorMessage}
      />

      <ReportingProductContributionWidget
        payload={reportQuery.data?.products}
        isLoading={reportQuery.isLoading}
        error={queryErrorMessage}
      />

      <footer className="pt-2 text-center">
        <p className="text-xs text-muted-foreground">
          데이터는 모의값 기반으로 표시됩니다. (Mock Report)
        </p>
      </footer>
    </section>
  )
}

export { ReportingPage }
