import { reportingReportMock } from '@/shared/api/mock/reporting-report.mock'
import type {
  ReportingPeriod,
  ReportSummaryPayload,
} from '@/entities/reporting/model/report-summary'
import type { ReportTrendPayload } from '@/entities/reporting/model/report-trend'
import type { ReportProductContributionPayload } from '@/entities/reporting/model/report-product'
import type { ReportInsightPayload } from '@/entities/reporting/model/report-insight'

export interface ReportingReportParams {
  period?: ReportingPeriod
  simulateDelayMs?: number
}

export interface ReportingReportResult {
  summary: ReportSummaryPayload
  trend: ReportTrendPayload
  products: ReportProductContributionPayload
  insights: ReportInsightPayload
}

const DEFAULT_REPORTING_DELAY = 350

export async function getReportingReport(
  params: ReportingReportParams = {},
): Promise<ReportingReportResult> {
  const { period = 'LAST_7_DAYS', simulateDelayMs = DEFAULT_REPORTING_DELAY } = params
  const normalizedPeriod = period in reportingReportMock ? period : 'LAST_7_DAYS'
  const reportPayload = reportingReportMock[normalizedPeriod as ReportingPeriod]

  await new Promise((resolve) => setTimeout(resolve, Math.max(simulateDelayMs, 0)))

  return {
    summary: {
      ...reportPayload.summary,
      period: normalizedPeriod as ReportingPeriod,
      metrics: reportPayload.summary.metrics.map((metric) => ({ ...metric })),
    },
    trend: {
      ...reportPayload.trend,
      period: normalizedPeriod as ReportingPeriod,
      points: reportPayload.trend.points.map((point) => ({ ...point })),
    },
    products: {
      ...reportPayload.products,
      period: normalizedPeriod as ReportingPeriod,
      items: reportPayload.products.items.map((item) => ({ ...item })),
    },
    insights: {
      ...reportPayload.insights,
      period: normalizedPeriod as ReportingPeriod,
      actions: reportPayload.insights.actions.map((action) => ({ ...action })),
    },
  }
}
