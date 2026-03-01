export type CampaignStatusState =
  | 'ACTIVE'
  | 'SCHEDULED'
  | 'NEEDS_ATTENTION'
  | 'PAUSED'

export interface CampaignStatusMetric {
  state: CampaignStatusState
  label: string
  count: number
}

export interface CampaignStatusMeta {
  updatedAt: string
  timezone?: string
  guidanceMessage: string
}

export interface CampaignStatusPayload {
  id: string
  sectionTitle: string
  sectionSubLabel: string
  updatedAt: string
  metrics: CampaignStatusMetric[]
  ctaLabel: string
  ctaHref?: string
  meta: CampaignStatusMeta
}

export const campaignStatusLabels: Record<CampaignStatusState, string> = {
  ACTIVE: '운영 중',
  SCHEDULED: '예약 중',
  NEEDS_ATTENTION: '주의 필요',
  PAUSED: '중지',
}

export interface CampaignStatusApiResult {
  payload: CampaignStatusPayload
}

export interface CampaignStatusRequestOptions {
  simulateDelayMs?: number
}
