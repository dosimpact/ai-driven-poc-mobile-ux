import type { JSX } from 'react'
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowUp,
  Search,
  RefreshCcw,
  type LucideIcon,
} from 'lucide-react'
import type {
  InsightCard,
  InsightCardType,
  InsightCardBudgetCapped,
  InsightCardCreativeFatigueRefresh,
  InsightCardHighConvProductBoost,
  InsightCardLowRoasKeywordCut,
  InsightCardSearchTermExpansion,
} from '@/entities/insight/model/insight-card'

interface RendererConfig {
  icon: LucideIcon
  label: string
  body: string
  highlight: string
}

function budgetCappedRenderer(card: InsightCardBudgetCapped): RendererConfig {
  return {
    icon: AlertTriangle,
    label: '예산 상한',
    body: `일예산 ${card.details.dailyBudget.toLocaleString()}원 중 ${Math.round(
      (card.details.dailyBudget * (100 - card.details.impressionShareLoss)) / 100,
    ).toLocaleString()}원 미반영`,
    highlight: `예상 노출 손실률 ${card.details.impressionShareLoss.toFixed(1)}%`,
  }
}

function lowRoasRenderer(card: InsightCardLowRoasKeywordCut): RendererConfig {
  return {
    icon: ArrowDownToLine,
    label: '비효율 정리',
    body: `저효율 키워드 ${card.details.keywordsToReview.length}개 대상`,
    highlight: `목표 ROAS ${card.details.targetRoas.toFixed(1)} 이상 복구 가능`,
  }
}

function highConvRenderer(card: InsightCardHighConvProductBoost): RendererConfig {
  return {
    icon: ArrowUp,
    label: '전환형 확대',
    body: `상품 ${card.details.productId} 전환율 ${card.details.conversionRate.toFixed(1)}%`,
    highlight: `매출 격차 ${Math.round(card.details.salesGap).toLocaleString()}원`,
  }
}

function searchTermRenderer(card: InsightCardSearchTermExpansion): RendererConfig {
  return {
    icon: Search,
    label: '검색어 확장',
    body: `현재/미반영 키워드: ${card.details.targetKeywordCount}/${card.details.missedPotentialKeywords}`,
    highlight: `추천 키워드 ${card.details.suggestedKeywords.slice(0, 2).join(', ')}`,
  }
}

function creativeFatigueRenderer(card: InsightCardCreativeFatigueRefresh): RendererConfig {
  return {
    icon: RefreshCcw,
    label: '크리에이티브',
    body: `현재 CTR ${card.details.currentCtr.toFixed(2)}% (지난주 ${card.details.previousCtr.toFixed(2)}%)`,
    highlight: `클릭 감소 ${card.details.clickDropCount.toLocaleString()}건`,
  }
}

const INSIGHT_CARD_RENDERER_MAP: Record<
  InsightCardType,
  (card: InsightCard) => JSX.Element
> = {
  BUDGET_CAPPED: (card) => {
    const config = budgetCappedRenderer(card as InsightCardBudgetCapped)

    return <RendererRow {...config} />
  },
  LOW_ROAS_KEYWORD_CUT: (card) => {
    const config = lowRoasRenderer(card as InsightCardLowRoasKeywordCut)

    return <RendererRow {...config} />
  },
  HIGH_CONV_PRODUCT_BOOST: (card) => {
    const config = highConvRenderer(card as InsightCardHighConvProductBoost)

    return <RendererRow {...config} />
  },
  SEARCH_TERM_EXPANSION: (card) => {
    const config = searchTermRenderer(card as InsightCardSearchTermExpansion)

    return <RendererRow {...config} />
  },
  CREATIVE_FATIGUE_REFRESH: (card) => {
    const config = creativeFatigueRenderer(card as InsightCardCreativeFatigueRefresh)

    return <RendererRow {...config} />
  },
}

interface InsightCardRendererProps {
  card: InsightCard
}

export function InsightCardRenderer({ card }: InsightCardRendererProps) {
  return INSIGHT_CARD_RENDERER_MAP[card.type](card)
}

interface RendererRowProps {
  icon: LucideIcon
  label: string
  body: string
  highlight: string
}

function RendererRow({ icon: Icon, label, body, highlight }: RendererRowProps) {
  return (
    <div className="space-y-2 rounded-lg border bg-muted/10 p-3">
      <p className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-2 py-1 text-xs font-semibold text-sky-700">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </p>
      <p className="text-sm text-muted-foreground">{body}</p>
      <p className="text-sm font-semibold text-foreground">{highlight}</p>
    </div>
  )
}
