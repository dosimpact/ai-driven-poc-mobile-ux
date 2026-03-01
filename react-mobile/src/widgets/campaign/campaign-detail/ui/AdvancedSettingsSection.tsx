import { ChevronDown } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  type CampaignDetailForm,
  type CampaignKeywordType,
} from '@/entities/campaign/model/campaign-detail'

const KEYWORD_TYPE_OPTIONS: Array<{ value: CampaignKeywordType; label: string }> = [
  { value: 'NONE', label: '미설정' },
  { value: 'INCLUDE', label: '포함 키워드 사용' },
  { value: 'EXCLUDE', label: '제외 키워드 사용' },
]

interface AdvancedSettingsSectionProps {
  formData: Pick<
    CampaignDetailForm,
    'affiliationOptIn' | 'adDiscountOptIn' | 'targetKeywordType'
  >
  onChange: (patch: Partial<CampaignDetailForm>) => void
}

function AdvancedSettingsSection({ formData, onChange }: AdvancedSettingsSectionProps) {
  const isKeywordExcludeEnabled = formData.targetKeywordType !== 'NONE'

  const toggleAutoRule = (checked: boolean | 'indeterminate') => {
    onChange({ affiliationOptIn: checked === true })
  }

  const toggleRetargeting = (checked: boolean | 'indeterminate') => {
    onChange({ adDiscountOptIn: checked === true })
  }

  const toggleKeywordType = (checked: boolean | 'indeterminate') => {
    onChange({ targetKeywordType: checked ? 'EXCLUDE' : 'NONE' })
  }

  const handleKeywordTypeChange = (value: CampaignKeywordType) => {
    onChange({ targetKeywordType: value })
  }

  return (
    <section className="rounded-xl border bg-card p-3">
      <h2 className="mb-2 text-base font-semibold">상세 설정</h2>
      <Accordion type="single" collapsible defaultValue="advanced">
        <AccordionItem value="advanced">
          <AccordionTrigger className="text-sm">
            <span className="flex w-full items-center justify-between pr-4">
              <span>추가 설정</span>
              <span className="text-xs text-muted-foreground">
                {formData.affiliationOptIn || formData.adDiscountOptIn || isKeywordExcludeEnabled
                  ? '설정됨'
                  : '설정 안함'}
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              <div className="rounded-lg border p-2">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div>
                    <Label className="text-sm font-medium">자동규칙</Label>
                    <p className="text-xs text-muted-foreground">
                      {formData.affiliationOptIn ? '설정됨' : '설정 안함'}
                    </p>
                  </div>
                  <Checkbox checked={formData.affiliationOptIn} onCheckedChange={toggleAutoRule} />
                </div>
              </div>

              <div className="rounded-lg border p-2">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div>
                    <Label className="text-sm font-medium">리타겟팅</Label>
                    <p className="text-xs text-muted-foreground">
                      {formData.adDiscountOptIn ? '설정됨' : '설정 안함'}
                    </p>
                  </div>
                  <Checkbox
                    checked={formData.adDiscountOptIn}
                    onCheckedChange={toggleRetargeting}
                  />
                </div>
              </div>

              <div className="rounded-lg border p-2">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div>
                    <Label className="text-sm font-medium">키워드 제외</Label>
                    <p className="text-xs text-muted-foreground">
                      {isKeywordExcludeEnabled ? '설정됨' : '설정 안함'}
                    </p>
                  </div>
                  <Checkbox
                    checked={isKeywordExcludeEnabled}
                    onCheckedChange={toggleKeywordType}
                  />
                </div>

                <div className="mt-3">
                  <Select
                    value={formData.targetKeywordType}
                    disabled={!isKeywordExcludeEnabled}
                    onValueChange={handleKeywordTypeChange}
                  >
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="키워드 방식" />
                    </SelectTrigger>
                    <SelectContent>
                      {KEYWORD_TYPE_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <p className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
        <ChevronDown className="h-3.5 w-3.5" />
        변경 사항은 하단 저장 버튼으로 일괄 반영됩니다.
      </p>
    </section>
  )
}

export { AdvancedSettingsSection }
