import type { ReportingStatus } from '@/entities/reporting/model/report-summary'

export interface ReportingStatusMeta {
  label: string
  tone: 'success' | 'warning' | 'danger'
  chipClass: string
  cardClass: string
}

export const reportingStatusMap: Record<ReportingStatus, ReportingStatusMeta> = {
  GOOD: {
    label: '양호',
    tone: 'success',
    chipClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    cardClass: 'border-emerald-200/70 bg-emerald-50/40',
  },
  WARNING: {
    label: '주의',
    tone: 'warning',
    chipClass: 'bg-amber-50 text-amber-700 border-amber-200',
    cardClass: 'border-amber-200/70 bg-amber-50/40',
  },
  NEEDS_ACTION: {
    label: '조치 필요',
    tone: 'danger',
    chipClass: 'bg-rose-50 text-rose-700 border-rose-200',
    cardClass: 'border-rose-200/70 bg-rose-50/40',
  },
}

export function getReportingStatusStatus(delta: number): ReportingStatus {
  if (delta >= 4) return 'GOOD'
  if (delta >= 0) return 'WARNING'
  return 'NEEDS_ACTION'
}
