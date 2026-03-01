import { CircleHelp } from 'lucide-react'
import {
  RECOMMENDATION_TABS,
  type RecommendationTab,
} from '@/entities/recommendation/model/recommendation-action'

interface RecommendationTabsProps {
  activeTab: RecommendationTab
  count: number
  onChangeTab?: (tab: RecommendationTab) => void
}

export function RecommendationTabs({
  activeTab,
  count,
  onChangeTab,
}: RecommendationTabsProps) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-muted/50 p-1">
      {RECOMMENDATION_TABS.map((tab) => {
        const isActive = activeTab === tab.id
        const isDisabled = tab.id === 'campaign-performance'
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeTab?.(tab.id)}
            disabled={isDisabled}
            className={`relative flex flex-1 items-center justify-center rounded-lg px-3 py-3 text-sm font-semibold transition ${
              isActive
                ? 'bg-background text-foreground shadow-sm'
                : isDisabled
                  ? 'cursor-not-allowed opacity-70 hover:text-muted-foreground'
                  : 'text-muted-foreground hover:text-foreground'
            }`}
            aria-selected={isActive}
          >
            <span className="inline-flex items-center gap-2">
              {tab.id === 'recommendation' && count > 0 ? (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-2 text-[11px] font-bold leading-none text-destructive-foreground">
                  {count}
                </span>
              ) : null}
              {tab.label}
              {tab.id === 'recommendation' ? <CircleHelp className="h-4 w-4" /> : null}
            </span>
            {isActive ? <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" /> : null}
          </button>
        )
      })}
    </div>
  )
}
