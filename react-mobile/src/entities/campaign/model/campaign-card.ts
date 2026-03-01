export type CampaignServingStatus =
  | 'SERVING'
  | 'PAUSED'
  | 'SCHEDULED'
  | 'ABORTED_INACTIVE'
  | 'COMPLETED'
  | 'DRAFT'
  | 'UNKNOWN'

export type CampaignCardStatusTone = 'success' | 'warning' | 'danger' | 'default'

export interface CampaignCardItem {
  campaignId: string
  campaignName: string
  servingStatus: CampaignServingStatus
  budget: number
  calculatedBudget?: number | null
  roasTarget: number
  adCount: number
}

export interface CampaignCardStatusMeta {
  statusLabel: string
  statusTone: CampaignCardStatusTone
}

export interface CampaignCardListApiResult {
  payload: CampaignCardItem[]
}

export interface CampaignCardListRequestOptions {
  simulateDelayMs?: number
}

export const campaignCardStatusMap: Record<CampaignServingStatus, CampaignCardStatusMeta> = {
  SERVING: { statusLabel: '집행 중', statusTone: 'success' },
  PAUSED: { statusLabel: '일시정지', statusTone: 'warning' },
  SCHEDULED: { statusLabel: '예약 중', statusTone: 'default' },
  ABORTED_INACTIVE: { statusLabel: '중단됨', statusTone: 'danger' },
  COMPLETED: { statusLabel: '완료', statusTone: 'default' },
  DRAFT: { statusLabel: '임시저장', statusTone: 'default' },
  UNKNOWN: { statusLabel: '상태 불명', statusTone: 'default' },
}

export function getCampaignCardStatusMeta(status: CampaignServingStatus): CampaignCardStatusMeta {
  return campaignCardStatusMap[status]
}
