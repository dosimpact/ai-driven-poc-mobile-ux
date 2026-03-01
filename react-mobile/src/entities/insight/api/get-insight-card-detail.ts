import { insightCardDetailMocks } from '@/shared/api/mock/insight-card-detail.mock'
import type { InsightCardDetail } from '@/entities/insight/model/insight-card-detail'

const simulateDelayMs = 430

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

interface GetInsightCardDetailParams {
  shouldFail?: boolean
}

export async function getInsightCardDetail(
  cardId: string,
  params: GetInsightCardDetailParams = {},
): Promise<InsightCardDetail> {
  await delay(simulateDelayMs)

  if (params.shouldFail) {
    throw new Error('인사이트 상세를 불러오지 못했습니다.')
  }

  const detail = insightCardDetailMocks[cardId]

  if (!detail) {
    throw new Error('존재하지 않는 인사이트 항목입니다.')
  }

  return detail
}
