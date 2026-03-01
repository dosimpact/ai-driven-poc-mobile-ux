import { CircleHelp } from 'lucide-react'

import type { CampaignStatusMetric as CampaignStatusMetricType } from '@/entities/campaign/model/campaign-status'
import { formatNumber } from '@/shared/lib/format/number'

interface CampaignStatusMetricProps {
  metric: CampaignStatusMetricType
}

function CampaignStatusMetric({ metric }: CampaignStatusMetricProps) {
  const safeCount = Number.isFinite(metric.count) ? metric.count : 0

  return (
    <li className="min-w-0 px-1.5 py-3">
      <div className="grid h-full gap-2 border-l border-border/70 px-1.5 min-[360px]:px-2">
        <div className="flex items-center justify-center gap-1 text-[10px] leading-none text-muted-foreground min-[360px]:text-[11px]">
          <span className="break-keep whitespace-nowrap">{metric.label}</span>
          <button
            type="button"
            className="rounded-full p-0.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label={`${metric.label} 도움말`}
          >
            <CircleHelp className="h-3.5 w-3.5 min-[360px]:h-4 min-[360px]:w-4" />
          </button>
        </div>
        <p className="text-center text-xl font-semibold leading-tight text-foreground">
          {formatNumber(safeCount)}
        </p>
      </div>
    </li>
  )
}

export { CampaignStatusMetric }
