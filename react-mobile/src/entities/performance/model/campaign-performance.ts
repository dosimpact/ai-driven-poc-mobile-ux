export type PerformanceRange = 'LAST_7_DAYS'

export type PerformanceMarkerColor =
  | 'sky'
  | 'indigo'
  | 'orange'

export interface TimeSeriesPoint {
  date: string
  totalSales: number
  adConversionSales: number
  adSpend: number
}

export interface SummaryMetric {
  id: 'totalSales' | 'adConversionSales' | 'adSpend'
  label: string
  value: number
  ratio: number
  marker: PerformanceMarkerColor
}

export interface CampaignPerformancePayload {
  range: PerformanceRange
  periodLabel: string
  periodStart: string
  periodEnd: string
  points: TimeSeriesPoint[]
  summary: SummaryMetric[]
}

export type CampaignPerformanceVariant = 'empty' | 'lineChart'
