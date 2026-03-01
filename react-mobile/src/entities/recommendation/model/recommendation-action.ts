export type RecommendationTab = 'recommendation' | 'campaign-performance'

export interface RecommendationDisclaimer {
  id: string
  text: string
}

export interface RecommendationActionItem {
  id: string
  highlightLabel: string
  headline: string
  description: string
  ctaLabel: string
}

export interface RecommendationPayload {
  activeTab: RecommendationTab
  recommendationCount: number
  updatedAt: string
  disclaimers: RecommendationDisclaimer[]
  actions: RecommendationActionItem[]
}

export interface RecommendationTabsProps {
  activeTab: RecommendationTab
  count: number
  onChangeTab?: (tab: RecommendationTab) => void
}

export interface RecommendationActionCardProps {
  item: RecommendationActionItem
  isLoading?: boolean
}

export interface RecommendationDisclaimerBoxProps {
  lines: RecommendationDisclaimer[]
  isLoading?: boolean
}

export interface RecommendationTabWidgetProps {
  data?: RecommendationPayload
  isLoading?: boolean
  isError?: boolean
  errorMessage?: string
  onRetry?: () => void
}

export const RECOMMENDATION_TABS: Array<{ id: RecommendationTab; label: string }> = [
  { id: 'recommendation', label: '추천' },
  { id: 'campaign-performance', label: '캠페인 성과' },
]
