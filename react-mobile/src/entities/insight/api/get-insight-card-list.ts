import { insightCardListMock } from '@/shared/api/mock/insight-card-list.mock'
import type { InsightCardListPayload } from '@/entities/insight/model/insight-card'

const simulateDelayMs = 420

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

interface GetInsightCardListParams {
  shouldFail?: boolean
  includeEmpty?: boolean
}

export async function getInsightCardList(
  params: GetInsightCardListParams = {},
): Promise<InsightCardListPayload> {
  await delay(simulateDelayMs)

  if (params.shouldFail) {
    throw new Error('인사이트 카드 목록을 불러오지 못했습니다.')
  }

  if (params.includeEmpty) {
    return {
      title: insightCardListMock.title,
      cards: [],
    }
  }

  return insightCardListMock
}
