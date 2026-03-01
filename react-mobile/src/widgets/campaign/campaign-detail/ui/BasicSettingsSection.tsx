import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import type { CampaignDetailForm } from '@/entities/campaign/model/campaign-detail'
import { BudgetFields } from './BudgetFields'

const CAMPAIGN_NAME_MAX_LENGTH = 50

interface BasicSettingsSectionProps {
  formData: Pick<
    CampaignDetailForm,
    'name' |
      'startDate' |
      'endDate' |
      'hasExpire' |
      'budget' |
      'calculatedBudget' |
      'targetType' |
      'objective' |
      'roasTarget' |
      'pricingType' |
      'price'
  >
  onChange: (patch: Partial<CampaignDetailForm>) => void
}

function BasicSettingsSection({ formData, onChange }: BasicSettingsSectionProps) {
  const campaignNameLength = formData.name.length
  const hasExpire = Boolean(formData.hasExpire)

  const handleNameChange = (value: string) => {
    const nextValue = value.slice(0, CAMPAIGN_NAME_MAX_LENGTH)
    onChange({ name: nextValue })
  }

  const handleStartDateChange = (value: string) => {
    onChange({ startDate: value })
  }

  const handleEndDateChange = (value: string) => {
    onChange({ endDate: value })
  }

  const handleHasExpireChange = (checked: boolean | 'indeterminate') => {
    const nextHasExpire = checked === true
    onChange({
      hasExpire: nextHasExpire,
      endDate: nextHasExpire ? formData.endDate : '',
    })
  }

  return (
    <section className="space-y-3">
      <div className="rounded-xl border bg-card p-3">
        <h2 className="mb-3 text-base font-semibold">기본 설정</h2>

        <div className="space-y-2">
          <Label htmlFor="campaign-name" className="text-sm font-medium">
            캠페인명
          </Label>
          <Input
            id="campaign-name"
            value={formData.name}
            onChange={(event) => handleNameChange(event.target.value)}
            placeholder="캠페인명을 입력하세요"
            maxLength={CAMPAIGN_NAME_MAX_LENGTH}
          />
          <p className="text-right text-xs text-muted-foreground">
            {campaignNameLength}/{CAMPAIGN_NAME_MAX_LENGTH}
          </p>
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <Label htmlFor="campaign-start-date" className="text-sm font-medium">
              시작일
            </Label>
            <Input
              id="campaign-start-date"
              type="date"
              value={formData.startDate}
              onChange={(event) => handleStartDateChange(event.target.value)}
            />
          </div>

          <div className="flex items-start justify-between gap-2 rounded-lg border border-dashed border-muted/70 p-2">
            <div className="flex-1 space-y-1">
              <Label htmlFor="campaign-end-date" className="text-sm font-medium">
                종료일
              </Label>
              <Input
                id="campaign-end-date"
                type="date"
                value={formData.endDate}
                disabled={!hasExpire}
                onChange={(event) => handleEndDateChange(event.target.value)}
                min={formData.startDate}
              />
            </div>
            <label className="mt-6 flex min-w-max items-center gap-2 text-sm text-muted-foreground">
              <Checkbox
                checked={hasExpire}
                onCheckedChange={handleHasExpireChange}
                aria-label="종료일 설정 사용"
              />
              종료일 있음
            </label>
          </div>

          {!hasExpire && (
            <p className="text-xs text-muted-foreground">
              종료일 없음으로 설정되어 있어 집행 기간이 무기한으로 유지됩니다.
            </p>
          )}
        </div>
      </div>

      <BudgetFields
        formData={formData}
        onChange={onChange}
      />
    </section>
  )
}

export { BasicSettingsSection }
