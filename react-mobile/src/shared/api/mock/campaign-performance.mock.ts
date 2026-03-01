import type {
  CampaignPerformancePayload,
  CampaignPerformanceVariant,
  TimeSeriesPoint,
} from '@/entities/performance/model/campaign-performance'

const emptyLine: TimeSeriesPoint[] = []

const lineChartPoints: TimeSeriesPoint[] = [
  { date: '02.22', totalSales: 120000, adConversionSales: 22000, adSpend: 95000 },
  { date: '02.23', totalSales: 98000, adConversionSales: 20500, adSpend: 84000 },
  { date: '02.24', totalSales: 152000, adConversionSales: 31800, adSpend: 99000 },
  { date: '02.25', totalSales: 98000, adConversionSales: 18400, adSpend: 87000 },
  { date: '02.26', totalSales: 134000, adConversionSales: 26400, adSpend: 91000 },
  { date: '02.27', totalSales: 141000, adConversionSales: 29000, adSpend: 93000 },
  { date: '02.28', totalSales: 158000, adConversionSales: 34000, adSpend: 102000 },
]

const commonMeta = {
  range: 'LAST_7_DAYS' as const,
  periodLabel: '최근 7일 2026.02.22~2026.02.28',
  periodStart: '2026-02-22',
  periodEnd: '2026-02-28',
}

export const campaignPerformanceEmptyPayload: CampaignPerformancePayload = {
  ...commonMeta,
  points: emptyLine,
  summary: [
    { id: 'totalSales', label: '전체 매출', value: 0, ratio: 0, marker: 'sky' },
    {
      id: 'adConversionSales',
      label: '광고 전환 매출',
      value: 0,
      ratio: 0,
      marker: 'indigo',
    },
    { id: 'adSpend', label: '집행 광고비', value: 0, ratio: 0, marker: 'orange' },
  ],
}

export const campaignPerformanceLineChartPayload: CampaignPerformancePayload = {
  ...commonMeta,
  points: lineChartPoints,
  summary: [
    { id: 'totalSales', label: '전체 매출', value: 883000, ratio: 0.18, marker: 'sky' },
    { id: 'adConversionSales', label: '광고 전환 매출', value: 182100, ratio: 0.12, marker: 'indigo' },
    { id: 'adSpend', label: '집행 광고비', value: 751000, ratio: -0.06, marker: 'orange' },
  ],
}

export function getCampaignPerformanceMock(variant: CampaignPerformanceVariant = 'lineChart') {
  if (variant === 'empty') {
    return campaignPerformanceEmptyPayload
  }
  return campaignPerformanceLineChartPayload
}
