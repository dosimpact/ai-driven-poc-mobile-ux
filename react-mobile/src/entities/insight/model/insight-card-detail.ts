import type { InsightCardType } from '@/entities/insight/model/insight-card'

export interface InsightMetricRow {
  label: string
  value: number
  unit: '원' | '%' | '건' | '명' | '회'
  variance?: number
}

export interface InsightImpactForecast {
  incrementalSales: number
  avoidableLoss: number
  expectedCtrChange: number
  validityDays: number
}

export interface InsightActionContext {
  executionWindowHours: number
  rollbackPlan: string
}

export interface InsightCardDetailBase {
  cardId: string
  type: InsightCardType
  title: string
  headline: string
  rationale: string
  ctaLabel: string
  impact: InsightImpactForecast
  actionContext: InsightActionContext
  metrics: InsightMetricRow[]
}

export interface InsightCardDetailBudgetCapped extends InsightCardDetailBase {
  type: 'BUDGET_CAPPED'
  details: {
    cpa: number
    dailyBudget: number
    usedBudget: number
    shareLiftPotential: number
  }
}

export interface InsightCardDetailLowRoasKeywordCut extends InsightCardDetailBase {
  type: 'LOW_ROAS_KEYWORD_CUT'
  details: {
    affectedSpend: number
    targetRoas: number
    keywordLossBefore: number
    keywordsToCut: string[]
  }
}

export interface InsightCardDetailHighConvProductBoost extends InsightCardDetailBase {
  type: 'HIGH_CONV_PRODUCT_BOOST'
  details: {
    productId: string
    conversionRate: number
    salesGap: number
    requiredBudgetIncrease: number
  }
}

export interface InsightCardDetailSearchTermExpansion extends InsightCardDetailBase {
  type: 'SEARCH_TERM_EXPANSION'
  details: {
    currentTopKeywordCount: number
    suggestedKeywordCount: number
    expectedSearchDemand: number
  }
}

export interface InsightCardDetailCreativeFatigueRefresh extends InsightCardDetailBase {
  type: 'CREATIVE_FATIGUE_REFRESH'
  details: {
    creativeFatigueScore: number
    ctr7dAvg: number
    thumbnailCandidates: string[]
  }
}

export type InsightCardDetail =
  | InsightCardDetailBudgetCapped
  | InsightCardDetailLowRoasKeywordCut
  | InsightCardDetailHighConvProductBoost
  | InsightCardDetailSearchTermExpansion
  | InsightCardDetailCreativeFatigueRefresh
