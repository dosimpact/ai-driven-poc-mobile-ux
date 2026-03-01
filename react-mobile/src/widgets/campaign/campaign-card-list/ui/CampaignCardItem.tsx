import type {
  CampaignCardItem as CampaignCardItemType,
  CampaignCardStatusTone,
} from '@/entities/campaign/model/campaign-card'
import { getCampaignCardStatusMeta } from '@/entities/campaign/model/campaign-card'
import { formatCurrencyKRW, formatPercent } from '@/shared/lib/format/number'

interface CampaignCardItemProps {
  item: CampaignCardItemType
  onCardSelect?: (campaignId: string) => void
}

const statusToneClass: Record<CampaignCardStatusTone, string> = {
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  danger: 'bg-rose-50 text-rose-700 border-rose-200',
  default: 'bg-muted text-muted-foreground border-border',
}

function CampaignCardItem({ item, onCardSelect }: CampaignCardItemProps) {
  const statusMeta = getCampaignCardStatusMeta(item.servingStatus)

  const budget = Number.isFinite(item.budget) ? item.budget : 0
  const roasTarget = Number.isFinite(item.roasTarget) ? item.roasTarget : 0
  const adCount = Number.isFinite(item.adCount) ? item.adCount : 0
  const calculatedBudget = item.calculatedBudget
  const calculatedBudgetLabel =
    calculatedBudget === null || calculatedBudget === undefined
      ? null
      : formatCurrencyKRW(calculatedBudget)

  return (
    <button
      type="button"
      onClick={() => onCardSelect?.(item.campaignId)}
      className="w-full rounded-2xl border bg-card p-4 text-left transition hover:border-primary/40 hover:bg-muted/20"
    >
      <p className="truncate text-sm font-semibold text-foreground">{item.campaignName}</p>
      <span
        className={`mt-2 inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${statusToneClass[statusMeta.statusTone]}`}
      >
        {statusMeta.statusLabel}
      </span>
      <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
        <p>
          <span className="block text-[11px]">예산</span>
          <span className="text-foreground">{formatCurrencyKRW(budget)}</span>
        </p>
        {calculatedBudgetLabel ? (
          <p>
            <span className="block text-[11px]">실제 소진액</span>
            <span className="text-foreground">{calculatedBudgetLabel}</span>
          </p>
        ) : null}
        <p>
          <span className="block text-[11px]">ROAS 목표</span>
          <span className="text-foreground">{formatPercent(roasTarget)}</span>
        </p>
        <p className="sm:col-span-3">
          <span className="block text-[11px]">광고 수</span>
          <span className="text-foreground">{adCount}개</span>
        </p>
      </div>
    </button>
  )
}

export { CampaignCardItem }
