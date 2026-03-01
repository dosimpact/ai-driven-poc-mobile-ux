import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { formatCurrencyKRW, formatPercent } from '@/shared/lib/format/number'
import type { CampaignDetailForm, CampaignPricingType } from '@/entities/campaign/model/campaign-detail'

const PRICING_TYPE_OPTIONS: Array<{ value: CampaignPricingType; label: string }> = [
  { value: 'CPC', label: 'CPC' },
  { value: 'CPA', label: 'CPA' },
  { value: 'CPM', label: 'CPM' },
]

const TARGET_TYPE_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'AUTO', label: '자동' },
  { value: 'MANUAL', label: '수동' },
]

const OBJECTIVE_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'SALES', label: '구매' },
  { value: 'TRAFFIC', label: '트래픽' },
  { value: 'AWARENESS', label: '인지도' },
]

interface BudgetFieldsProps {
  formData: Pick<
    CampaignDetailForm,
    'budget' | 'calculatedBudget' | 'targetType' | 'objective' | 'roasTarget' | 'pricingType' | 'price'
  >
  onChange: (patch: Partial<CampaignDetailForm>) => void
}

function BudgetFields({ formData, onChange }: BudgetFieldsProps) {
  const handleBudgetChange = (value: string) => {
    const numericValue = Number(value)
    onChange({ budget: Number.isFinite(numericValue) ? numericValue : 0 })
  }

  const handlePriceChange = (value: string) => {
    const numericValue = Number(value)
    onChange({ price: Number.isFinite(numericValue) ? numericValue : 0 })
  }

  const handleRoasChange = (value: string) => {
    const numericValue = Number(value)
    onChange({ roasTarget: Number.isFinite(numericValue) ? numericValue : 0 })
  }

  const handlePricingTypeChange = (value: string) => {
    onChange({ pricingType: value })
  }

  const handleTargetTypeChange = (value: string) => {
    onChange({ targetType: value })
  }

  const handleObjectiveChange = (value: string) => {
    onChange({ objective: value })
  }

  return (
    <div className="space-y-4 rounded-xl border bg-card p-3">
      <div>
        <Label htmlFor="campaign-budget" className="mb-1.5 block text-sm font-medium">
          캠페인 예산
        </Label>
        <Input
          id="campaign-budget"
          type="number"
          inputMode="numeric"
          value={formData.budget}
          onChange={(event) => handleBudgetChange(event.target.value)}
          min={0}
          className="text-sm"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          보조 정보: {formatCurrencyKRW(formData.calculatedBudget)}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="campaign-target-type" className="mb-1.5 block text-sm font-medium">
            타겟 타입
          </Label>
          <Select value={formData.targetType} onValueChange={handleTargetTypeChange}>
            <SelectTrigger id="campaign-target-type" className="text-sm">
              <SelectValue placeholder="타겟 타입 선택" />
            </SelectTrigger>
            <SelectContent>
              {TARGET_TYPE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="campaign-objective" className="mb-1.5 block text-sm font-medium">
            광고 목표
          </Label>
          <Select value={formData.objective} onValueChange={handleObjectiveChange}>
            <SelectTrigger id="campaign-objective" className="text-sm">
              <SelectValue placeholder="목표 선택" />
            </SelectTrigger>
            <SelectContent>
              {OBJECTIVE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="campaign-pricing-type" className="mb-1.5 block text-sm font-medium">
            과금 방식
          </Label>
          <Select value={String(formData.pricingType)} onValueChange={handlePricingTypeChange}>
            <SelectTrigger id="campaign-pricing-type" className="text-sm">
              <SelectValue placeholder="과금 방식 선택" />
            </SelectTrigger>
            <SelectContent>
              {PRICING_TYPE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="campaign-price" className="mb-1.5 block text-sm font-medium">
            과금 단가
          </Label>
          <Input
            id="campaign-price"
            type="number"
            inputMode="decimal"
            value={formData.price}
            onChange={(event) => handlePriceChange(event.target.value)}
            min={0}
            step="1"
            className="text-sm"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="campaign-roas" className="mb-1.5 block text-sm font-medium">
          목표 ROAS
        </Label>
        <div className="flex items-center gap-2">
          <Input
            id="campaign-roas"
            type="number"
            inputMode="decimal"
            value={formData.roasTarget}
            onChange={(event) => handleRoasChange(event.target.value)}
            min={0}
            step="0.1"
            className="text-sm"
          />
          <span className="min-w-[42px] text-sm text-muted-foreground">
            {formatPercent(formData.roasTarget)}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          현재 설정 금액: {formatCurrencyKRW(formData.price)} × {formatPercent(formData.roasTarget)}
        </p>
      </div>
    </div>
  )
}

export { BudgetFields }
