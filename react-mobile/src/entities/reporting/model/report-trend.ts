import type { ReportingPeriod } from '@/entities/reporting/model/report-summary'

export interface ReportTrendPoint {
  date: string
  adSpend: number
  adSales: number
  roas: number
}

export interface ReportTrendPayload {
  id: string
  period: ReportingPeriod
  periodLabel: string
  points: ReportTrendPoint[]
}
