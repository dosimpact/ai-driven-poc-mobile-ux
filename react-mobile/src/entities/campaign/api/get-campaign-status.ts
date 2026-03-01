import type {
  CampaignStatusApiResult,
  CampaignStatusRequestOptions,
} from '@/entities/campaign/model/campaign-status'
import { campaignStatusMock } from '@/shared/api/mock/campaign-status.mock'

const DEFAULT_DELAY_MS = 300

export async function getCampaignStatus(
  options: CampaignStatusRequestOptions = {},
): Promise<CampaignStatusApiResult> {
  const resolveDelay = options.simulateDelayMs ?? DEFAULT_DELAY_MS

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({ payload: campaignStatusMock })
    }, Math.max(resolveDelay, 0))
  })
}
