import type { ReportingPeriod, ReportingStatus } from '@/entities/reporting/model/report-summary'

export interface ReportInsightAction {
  id: string
  title: string
  reason: string
  recommendedAction: string
  expectedImpact: string
  status: ReportingStatus
}

export interface ReportInsightPayload {
  id: string
  period: ReportingPeriod
  sectionTitle: string
  actions: ReportInsightAction[]
  summaryTitle: string
}
