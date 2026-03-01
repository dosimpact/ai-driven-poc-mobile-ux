import type { InsightCardDetail } from '@/entities/insight/model/insight-card-detail'

export const insightCardDetailMocks: Record<string, InsightCardDetail> = {
  'insight-card-budget-capped-001': {
    cardId: 'insight-card-budget-capped-001',
    type: 'BUDGET_CAPPED',
    title: '브랜드 검색광고의 예산 상한으로 노출이 끊김',
    headline: '일예산 상한 해제 시 노출 손실이 빠르게 회복됩니다.',
    rationale:
      '광고 집행이 집중되는 시간대에 일예산 상한이 반복 발생하면서 노출 점유율이 하락했습니다. 일예산을 단계적으로 상향하면 검색 광고의 손실 노출을 줄일 수 있습니다.',
    ctaLabel: '일예산 +20% 상향',
    impact: {
      incrementalSales: 420000,
      avoidableLoss: 780000,
      expectedCtrChange: 6.1,
      validityDays: 7,
    },
    actionContext: {
      executionWindowHours: 1,
      rollbackPlan: '다음 일 정산에서 상향 효과가 낮으면 기준값의 1/2로 되돌리기',
    },
    metrics: [
      {
        label: '현재 예산 대비 사용률',
        value: 96,
        unit: '%',
      },
      {
        label: '상한 발생 시간',
        value: 6,
        unit: '건',
      },
      {
        label: '예상 노출 회복',
        value: 18.5,
        unit: '%',
      },
    ],
    details: {
      cpa: 3200,
      dailyBudget: 300000,
      usedBudget: 286000,
      shareLiftPotential: 18.5,
    },
  },
  'insight-card-roas-002': {
    cardId: 'insight-card-roas-002',
    type: 'LOW_ROAS_KEYWORD_CUT',
    title: '저효율 키워드 집행 비중이 매출을 잠식',
    headline: '저효율 키워드의 입찰 강도를 낮춰 ROAS를 회복합니다.',
    rationale:
      '최근 7일간 전환 기여가 낮은 키워드가 과다하게 노출되며 광고비 효율이 하락했습니다. 노출을 조정하면 고효율 구간 예산이 회전합니다.',
    ctaLabel: '낮은 ROAS 구간 입찰 -15%',
    impact: {
      incrementalSales: 250000,
      avoidableLoss: 610000,
      expectedCtrChange: 2.1,
      validityDays: 5,
    },
    actionContext: {
      executionWindowHours: 2,
      rollbackPlan: '48시간 내 CTR 개선이 없으면 입찰률 원복',
    },
    metrics: [
      {
        label: '저효율 키워드 비중',
        value: 21.4,
        unit: '%',
      },
      {
        label: '비효율 지출',
        value: 890000,
        unit: '원',
      },
      {
        label: '리스크 키워드 수',
        value: 19,
        unit: '건',
      },
    ],
    details: {
      affectedSpend: 890000,
      targetRoas: 4.8,
      keywordLossBefore: 21.4,
      keywordsToCut: ['슬림 가방', '원단가방', '백팩 특가', '럭셔리 가방', '기초 가방 세트'],
    },
  },
  'insight-card-highconv-003': {
    cardId: 'insight-card-highconv-003',
    type: 'HIGH_CONV_PRODUCT_BOOST',
    title: '전환율 상위 상품이 입찰 상한에 걸려 성장 제약',
    headline: '상위 전환 상품 입찰을 소폭 상향해 효율을 유지하면서 물량을 확장하세요.',
    rationale:
      '전환율 높은 상품군의 노출이 예산 상한에 의해 억제되어 있습니다. 입찰 상향은 동일 예산 대비 매출 증분 기회를 높입니다.',
    ctaLabel: '상위 전환 상품 입찰 +10%',
    impact: {
      incrementalSales: 560000,
      avoidableLoss: 180000,
      expectedCtrChange: 4.7,
      validityDays: 7,
    },
    actionContext: {
      executionWindowHours: 1,
      rollbackPlan: '전환율 하락이 지속되면 입찰 상향을 0%로 되돌리기',
    },
    metrics: [
      {
        label: '현재 전환률',
        value: 8.9,
        unit: '%',
      },
      {
        label: '현재 입찰가',
        value: 1240,
        unit: '원',
      },
      {
        label: '매출 기회(누적)',
        value: 420000,
        unit: '원',
      },
    ],
    details: {
      productId: 'P-8842',
      conversionRate: 8.9,
      salesGap: 420000,
      requiredBudgetIncrease: 120000,
    },
  },
  'insight-card-search-term-004': {
    cardId: 'insight-card-search-term-004',
    type: 'SEARCH_TERM_EXPANSION',
    title: '고의도 검색어 유입 기회가 남아 있음',
    headline: '추천 키워드 5개를 추가하면 신규 유입 유입량을 늘릴 수 있습니다.',
    rationale:
      '최근 유사 키워드 검색량 대비 광고 반응이 높은 후보군이 반영되지 않아 유입 기회를 잃고 있습니다.',
    ctaLabel: '추천 검색어 5개 추가',
    impact: {
      incrementalSales: 300000,
      avoidableLoss: 0,
      expectedCtrChange: 3.4,
      validityDays: 3,
    },
    actionContext: {
      executionWindowHours: 1,
      rollbackPlan: '성과 미흡 시 자동추천 키워드 제외 기능을 즉시 적용',
    },
    metrics: [
      {
        label: '미반영 추천 키워드',
        value: 18,
        unit: '건',
      },
      {
        label: '예상 신규 유입',
        value: 1260,
        unit: '건',
      },
      {
        label: '평균 클릭 전환률',
        value: 2.7,
        unit: '%',
      },
    ],
    details: {
      currentTopKeywordCount: 24,
      suggestedKeywordCount: 18,
      expectedSearchDemand: 1260,
    },
  },
  'insight-card-creative-fatigue-005': {
    cardId: 'insight-card-creative-fatigue-005',
    type: 'CREATIVE_FATIGUE_REFRESH',
    title: '썸네일/문구 피로로 CTR 하락 구간 진입',
    headline: '대표 썸네일과 카피를 갱신해 광고 신선도를 회복하세요.',
    rationale:
      '동일 소재의 반복 노출이 누적되며 사용자 반응이 떨어졌습니다. 크리에이티브를 교체하면 클릭률이 회복되고 클릭 모수가 늘어납니다.',
    ctaLabel: '대표 썸네일/카피 교체',
    impact: {
      incrementalSales: 310000,
      avoidableLoss: 120000,
      expectedCtrChange: 8.2,
      validityDays: 14,
    },
    actionContext: {
      executionWindowHours: 30,
      rollbackPlan: '7일 내 개선 없으면 이전 소재로 롤백',
    },
    metrics: [
      {
        label: '현재 CTR',
        value: 0.76,
        unit: '%',
      },
      {
        label: '1주 전 CTR',
        value: 0.89,
        unit: '%',
      },
      {
        label: '클릭 저하 분',
        value: 15.8,
        unit: '%',
      },
    ],
    details: {
      creativeFatigueScore: 76,
      ctr7dAvg: 0.76,
      thumbnailCandidates: ['travel-mockup-01', 'travel-mockup-02', 'travel-mockup-03'],
    },
  },
}
