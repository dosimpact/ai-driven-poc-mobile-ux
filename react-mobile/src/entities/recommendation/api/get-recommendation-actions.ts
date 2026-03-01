import { recommendationActionMockData } from '@/shared/api/mock/recommendation-actions.mock'
import type { RecommendationPayload } from '@/entities/recommendation/model/recommendation-action'

export async function getRecommendationActions(): Promise<RecommendationPayload> {
  await new Promise((resolve) => setTimeout(resolve, 120))
  return recommendationActionMockData
}
