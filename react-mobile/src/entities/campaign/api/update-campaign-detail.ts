import type {
  CampaignDetailUpdatePayload,
  CampaignDetailResponse,
} from '@/entities/campaign/model/campaign-detail'
import { updateCampaignDetailMock } from '@/shared/api/mock/campaign-detail.mock'

export interface UpdateCampaignDetailOptions {
  simulateDelayMs?: number
  forceFailure?: boolean
  failureRate?: number
}

interface UpdateCampaignDetailResult {
  payload: CampaignDetailResponse
  savedAt: string
}

const DEFAULT_DELAY_MS = 420
const DEFAULT_FAILURE_RATE = 0.12

function shouldFailUpdate(
  forceFailure = false,
  failureRate = DEFAULT_FAILURE_RATE,
): boolean {
  if (forceFailure) {
    return true
  }

  const randomValue = Math.random()
  const safeFailureRate =
    Number.isFinite(failureRate) && failureRate >= 0 && failureRate <= 1
      ? failureRate
      : DEFAULT_FAILURE_RATE

  return randomValue < safeFailureRate
}

export async function updateCampaignDetail(
  campaignId: string,
  payload: CampaignDetailUpdatePayload,
  options: UpdateCampaignDetailOptions = {},
): Promise<UpdateCampaignDetailResult> {
  const resolveDelay = options.simulateDelayMs ?? DEFAULT_DELAY_MS
  const forceFailure = options.forceFailure ?? false
  const failureRate = options.failureRate ?? DEFAULT_FAILURE_RATE

  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      if (campaignId !== payload.campaignId) {
        reject(new Error('요청과 대상 캠페인 ID가 일치하지 않습니다.'))
        return
      }

      if (shouldFailUpdate(forceFailure, failureRate)) {
        reject(new Error('일시적으로 저장이 실패했습니다. 잠시 후 다시 시도하세요.'))
        return
      }

      const updated = updateCampaignDetailMock(campaignId, payload)

      if (!updated) {
        reject(new Error('해당 캠페인을 찾을 수 없습니다.'))
        return
      }

      resolve({
        payload: updated,
        savedAt: new Date().toISOString(),
      })
    }, Math.max(resolveDelay, 0))
  })
}

export type { UpdateCampaignDetailResult }
