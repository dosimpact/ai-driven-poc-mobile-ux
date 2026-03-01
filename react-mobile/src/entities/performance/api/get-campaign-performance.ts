import type { CampaignPerformancePayload } from '../model/campaign-performance'
import { getCampaignPerformanceMock } from '@/shared/api/mock/campaign-performance.mock'

export const getCampaignPerformance = async (): Promise<CampaignPerformancePayload> => {
  await new Promise((resolve) => {
    window.setTimeout(resolve, 180)
  })
  return Promise.resolve(getCampaignPerformanceMock())
}
