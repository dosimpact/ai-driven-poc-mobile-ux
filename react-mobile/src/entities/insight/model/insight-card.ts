export const INSIGHT_TYPE_LABEL_MAP = {
  BUDGET_CAPPED: '예산 한도',
  LOW_ROAS_KEYWORD_CUT: '저효율 트래픽 정리',
  HIGH_CONV_PRODUCT_BOOST: '고전환 상품 집중',
  SEARCH_TERM_EXPANSION: '검색어 확장',
  CREATIVE_FATIGUE_REFRESH: '소재 리프레시',
} as const

export type InsightCardType = keyof typeof INSIGHT_TYPE_LABEL_MAP

export type InsightPriority = 'HIGH' | 'MEDIUM' | 'LOW'

export interface InsightCardMetricSummary {
  label: string
  value: number
  unit: '원' | '%' | '건' | '점'
  delta?: number
}

export interface InsightCardBase {
  id: string
  type: InsightCardType
  title: string
  summary: string
  priority: InsightPriority
  cta: string
  reason: string
  metric: InsightCardMetricSummary
  updatedAt: string
}

export interface InsightCardBudgetCapped extends InsightCardBase {
  type: 'BUDGET_CAPPED'
  metric: {
    label: '예상 손실 노출 수'
    value: number
    unit: '건'
    delta: number
  }
  details: {
    dailyBudget: number
    idealBudget: number
    impressionShareLoss: number
    cappedHours: number
  }
}

export interface InsightCardLowRoasKeywordCut extends InsightCardBase {
  type: 'LOW_ROAS_KEYWORD_CUT'
  metric: {
    label: '비효율 키워드 비율'
    value: number
    unit: '%'
    delta: number
  }
  details: {
    lowRoasSpend: number
    targetRoas: number
    keywordsToReview: string[]
  }
}

export interface InsightCardHighConvProductBoost extends InsightCardBase {
  type: 'HIGH_CONV_PRODUCT_BOOST'
  metric: {
    label: '전환 기회율'
    value: number
    unit: '%'
    delta: number
  }
  details: {
    productId: string
    currentBid: number
    conversionRate: number
    salesGap: number
  }
}

export interface InsightCardSearchTermExpansion extends InsightCardBase {
  type: 'SEARCH_TERM_EXPANSION'
  metric: {
    label: '고의도 검색어 누락률'
    value: number
    unit: '%'
    delta: number
  }
  details: {
    targetKeywordCount: number
    missedPotentialKeywords: number
    suggestedKeywords: string[]
  }
}

export interface InsightCardCreativeFatigueRefresh extends InsightCardBase {
  type: 'CREATIVE_FATIGUE_REFRESH'
  metric: {
    label: '주간 CTR 하락률'
    value: number
    unit: '%'
    delta: number
  }
  details: {
    currentCtr: number
    previousCtr: number
    clickDropCount: number
  }
}

export type InsightCard =
  | InsightCardBudgetCapped
  | InsightCardLowRoasKeywordCut
  | InsightCardHighConvProductBoost
  | InsightCardSearchTermExpansion
  | InsightCardCreativeFatigueRefresh

export interface InsightCardListPayload {
  title: string
  cards: InsightCard[]
}
