import type {
  InsightCardType,
  InsightCard,
} from '@/entities/insight/model/insight-card'

export type ReasonMode = 'loss_avoidance' | 'incremental_sales'

export interface InsightCopyRule {
  type: InsightCardType
  ctaTemplate: string
  reasonTemplate: string
  reasonMode: ReasonMode
}

export const INSIGHT_COPY_RULES: Record<InsightCardType, InsightCopyRule> = {
  BUDGET_CAPPED: {
    type: 'BUDGET_CAPPED',
    ctaTemplate: '일예산 +20% 상향',
    reasonTemplate: '현재 노출 손실 구간을 즉시 회복해 잠재 매출을 지킬 수 있습니다.',
    reasonMode: 'loss_avoidance',
  },
  LOW_ROAS_KEYWORD_CUT: {
    type: 'LOW_ROAS_KEYWORD_CUT',
    ctaTemplate: '낮은 ROAS 구간 입찰 -15%',
    reasonTemplate: '비효율 트래픽 비용을 누수 차단해 예산 회전율을 개선합니다.',
    reasonMode: 'loss_avoidance',
  },
  HIGH_CONV_PRODUCT_BOOST: {
    type: 'HIGH_CONV_PRODUCT_BOOST',
    ctaTemplate: '상위 전환 상품 입찰 +10%',
    reasonTemplate: '동일 예산으로도 전환이 높은 상품의 매출 증분을 더 빨리 확보할 수 있습니다.',
    reasonMode: 'incremental_sales',
  },
  SEARCH_TERM_EXPANSION: {
    type: 'SEARCH_TERM_EXPANSION',
    ctaTemplate: '추천 검색어 5개 추가',
    reasonTemplate: '신규 유입 수요를 선점해 추가 매출 기회를 만듭니다.',
    reasonMode: 'incremental_sales',
  },
  CREATIVE_FATIGUE_REFRESH: {
    type: 'CREATIVE_FATIGUE_REFRESH',
    ctaTemplate: '대표 썸네일/카피 교체',
    reasonTemplate: 'CTR 회복으로 클릭 볼륨과 전환 모수를 늘려 효율 하락을 늦춥니다.',
    reasonMode: 'incremental_sales',
  },
}

export function getReasonByMode(card: InsightCard): string {
  const rule = INSIGHT_COPY_RULES[card.type]

  switch (card.type) {
    case 'BUDGET_CAPPED':
      return `${rule.reasonTemplate} (현재 손실 점유율 ${card.details.impressionShareLoss.toFixed(1)}% 추정)`
    case 'LOW_ROAS_KEYWORD_CUT':
      return `${rule.reasonTemplate} (비효율 지출 ${formatAmount(card.details.lowRoasSpend)}원 예상)`
    case 'HIGH_CONV_PRODUCT_BOOST':
      return `${rule.reasonTemplate} (누적 증분 매출 ${formatAmount(card.details.salesGap)}원 예상)`
    case 'SEARCH_TERM_EXPANSION':
      if ('missedPotentialKeywords' in card.details) {
        return `${rule.reasonTemplate} (신규 검색 수요 ${formatAmount(card.details.missedPotentialKeywords)}건 추정)`
      }
      return rule.reasonTemplate
    case 'CREATIVE_FATIGUE_REFRESH':
      return `${rule.reasonTemplate} (클릭 하락률 ${formatAmount(card.details.clickDropCount)}건으로 즉시 대응 필요)`
    default:
      return rule.reasonTemplate
  }
}

function formatAmount(value: number): string {
  return Intl.NumberFormat('ko-KR', {
    maximumFractionDigits: 1,
  }).format(Math.abs(value))
}
