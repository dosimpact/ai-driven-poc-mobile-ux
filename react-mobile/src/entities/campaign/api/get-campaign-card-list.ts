import type {
  CampaignCardListApiResult,
  CampaignCardListRequestOptions,
} from '@/entities/campaign/model/campaign-card'
import { campaignCardListMock } from '@/shared/api/mock/campaign-card-list.mock'

const DEFAULT_DELAY_MS = 320

export async function getCampaignCardList(
  options: CampaignCardListRequestOptions = {},
): Promise<CampaignCardListApiResult> {
  const resolveDelay = options.simulateDelayMs ?? DEFAULT_DELAY_MS

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({ payload: campaignCardListMock })
    }, Math.max(resolveDelay, 0))
  })
}
