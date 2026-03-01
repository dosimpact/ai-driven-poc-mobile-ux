import type { InsightCardListPayload } from '@/entities/insight/model/insight-card'

const baseMeta = {
  title: '오늘의 쿠팡 상품 광고 인사이트',
} as const

export const insightCardListMock: InsightCardListPayload = {
  ...baseMeta,
  cards: [
    {
      id: 'insight-card-budget-capped-001',
      type: 'BUDGET_CAPPED',
      title: '브랜드 검색광고의 예산 상한으로 노출이 끊김',
      summary: '상품군 가방에 대한 예산이 자주 상한에 걸려 노출 기회를 놓치고 있습니다.',
      priority: 'HIGH',
      cta: '일예산 +20% 상향',
      reason: '손실 노출 복구로 즉시 매출 기회를 지킬 수 있습니다.',
      metric: {
        label: '예상 손실 노출 수',
        value: 3120,
        unit: '건',
        delta: 18.5,
      },
      updatedAt: '2026-03-01T09:40:00.000Z',
      details: {
        dailyBudget: 300000,
        idealBudget: 360000,
        impressionShareLoss: 18.5,
        cappedHours: 6,
      },
    },
    {
      id: 'insight-card-roas-002',
      type: 'LOW_ROAS_KEYWORD_CUT',
      title: '저효율 키워드 집행 비중이 매출을 잠식',
      summary: '클릭은 발생하지만 전환이 낮은 19개 키워드에서 예산이 과다 사용됩니다.',
      priority: 'HIGH',
      cta: '낮은 ROAS 구간 입찰 -15%',
      reason: '비효율 트래픽 비용 누수 차단으로 노출 예산을 효율 구간으로 이동합니다.',
      metric: {
        label: '비효율 키워드 비율',
        value: 21.4,
        unit: '%',
        delta: 4.2,
      },
      updatedAt: '2026-03-01T09:40:00.000Z',
      details: {
        lowRoasSpend: 890000,
        targetRoas: 4.8,
        keywordsToReview: ['슬림 가방', '원단가방', '백팩 특가', '럭셔리 가방', '기초 가방 세트'],
      },
    },
    {
      id: 'insight-card-highconv-003',
      type: 'HIGH_CONV_PRODUCT_BOOST',
      title: '전환율 상위 상품이 입찰 상한에 걸려 성장 제약',
      summary: '상위 3개 상품 중 1개가 일일 예산 대비 유입을 다 받지 못하고 있습니다.',
      priority: 'MEDIUM',
      cta: '상위 전환 상품 입찰 +10%',
      reason: '동일 예산 대비 전환율 높은 상품으로 매출을 더 늘릴 수 있습니다.',
      metric: {
        label: '전환 기회율',
        value: 11.2,
        unit: '%',
        delta: 9.8,
      },
      updatedAt: '2026-03-01T09:40:00.000Z',
      details: {
        productId: 'P-8842',
        currentBid: 1240,
        conversionRate: 8.9,
        salesGap: 420000,
      },
    },
    {
      id: 'insight-card-search-term-004',
      type: 'SEARCH_TERM_EXPANSION',
      title: '고의도 검색어 유입 기회가 남아 있음',
      summary: '최근 7일 동안 높은 클릭률의 신상품 관련 검색어가 반영되지 않았습니다.',
      priority: 'MEDIUM',
      cta: '추천 검색어 5개 추가',
      reason: '신규 수요를 선점해 추가 매출을 확보할 수 있습니다.',
      metric: {
        label: '고의도 검색어 누락률',
        value: 23.3,
        unit: '%',
        delta: 7.1,
      },
      updatedAt: '2026-03-01T09:40:00.000Z',
      details: {
        targetKeywordCount: 24,
        missedPotentialKeywords: 18,
        suggestedKeywords: ['오피스 가방 추천', '레드 컬러 가방', '무게 가벼운 보조가방', '캠핑용 배낭', '방수 캠퍼스백'],
      },
    },
    {
      id: 'insight-card-creative-fatigue-005',
      type: 'CREATIVE_FATIGUE_REFRESH',
      title: '썸네일/문구 피로로 CTR 하락 구간 진입',
      summary: '동일 소재 운영 10일째, 클릭률이 지속적으로 감소해 비용 효율이 악화됐습니다.',
      priority: 'LOW',
      cta: '대표 썸네일/카피 교체',
      reason: '소재 갱신으로 CTR 회복 시 클릭과 전환을 동시에 개선할 수 있습니다.',
      metric: {
        label: '주간 CTR 하락률',
        value: 15.8,
        unit: '%',
        delta: 12.4,
      },
      updatedAt: '2026-03-01T09:40:00.000Z',
      details: {
        currentCtr: 0.76,
        previousCtr: 0.89,
        clickDropCount: 420,
      },
    },
  ],
}
