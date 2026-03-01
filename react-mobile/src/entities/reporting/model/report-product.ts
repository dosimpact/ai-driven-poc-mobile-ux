import type { ReportingPeriod, ReportingStatus } from '@/entities/reporting/model/report-summary'

export interface ReportProductContributionItem {
  productId: string
  productName: string
  adSpend: number
  adSales: number
  roas: number
  clicks: number
  status: ReportingStatus
}

export interface ReportProductContributionPayload {
  id: string
  period: ReportingPeriod
  sectionTitle: string
  items: ReportProductContributionItem[]
  topProductsHeading: string
  riskProductsHeading: string
}
