export type ReportingStatus = 'GOOD' | 'WARNING' | 'NEEDS_ACTION'

export type ReportingPeriod = 'TODAY' | 'LAST_7_DAYS' | 'LAST_30_DAYS'

export type ReportingKpiId = 'AD_SPEND' | 'AD_SALES' | 'ROAS' | 'ORDERS'

export interface ReportKpiMetric {
  id: ReportingKpiId
  label: string
  value: number
  previousValue: number
  compareDelta: number
  status: ReportingStatus
}

export interface ReportSummaryPayload {
  id: string
  sectionTitle: string
  period: ReportingPeriod
  periodLabel: string
  comparedPeriodLabel: string
  compareDelta: number
  comparedAt: string
  metrics: ReportKpiMetric[]
}

export interface ReportSummaryApiResult {
  payload: ReportSummaryPayload
}

export const reportKpiConfig: Record<ReportingKpiId, { label: string }> = {
  AD_SPEND: { label: '광고비' },
  AD_SALES: { label: '광고매출' },
  ROAS: { label: 'ROAS' },
  ORDERS: { label: '주문수' },
}
