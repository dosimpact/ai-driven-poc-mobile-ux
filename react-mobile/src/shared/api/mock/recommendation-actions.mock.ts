import type { RecommendationPayload } from '@/entities/recommendation/model/recommendation-action'

export const recommendationActionMockData: RecommendationPayload = {
  activeTab: 'recommendation',
  recommendationCount: 1,
  updatedAt: new Date(2026, 1, 28, 15, 55).toISOString(),
  disclaimers: [
    {
      id: 'disclaimer-1',
      text: '상품 보러가기 전 상품 가격/카테고리 정보가 최신 상태인지 확인하세요.',
    },
    {
      id: 'disclaimer-2',
      text: '성과가 낮은 항목은 24시간 내에 일괄 중단하면 효율이 개선될 수 있습니다.',
    },
  ],
  actions: [
    {
      id: 'recommendation-item-1',
      highlightLabel: '광고하면 매출 상승 예상',
      headline: '쉽고 빠르게 광고를 시작해보세요.',
      description: '카테고리 평균보다 전환율이 10% 이상 높은 상품 1개 발견',
      ctaLabel: '상품 보러가기',
    },
  ],
}
