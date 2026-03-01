import type { CampaignDetailResponse } from '@/entities/campaign/model/campaign-detail'
import { getCampaignDetailMock } from '@/shared/api/mock/campaign-detail.mock'

export interface GetCampaignDetailOptions {
  simulateDelayMs?: number
}

const DEFAULT_DELAY_MS = 320

export async function getCampaignDetail(
  campaignId: string,
  options: GetCampaignDetailOptions = {},
): Promise<CampaignDetailResponse> {
  const resolveDelay = options.simulateDelayMs ?? DEFAULT_DELAY_MS

  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      const payload = getCampaignDetailMock(campaignId)

      if (!payload) {
        reject(new Error('해당 캠페인을 찾을 수 없습니다.'))
        return
      }

      resolve(payload)
    }, Math.max(resolveDelay, 0))
  })
}
