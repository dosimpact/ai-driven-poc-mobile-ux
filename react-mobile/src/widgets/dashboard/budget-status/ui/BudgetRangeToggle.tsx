import { Check } from 'lucide-react'
import type { BudgetRange } from '@/entities/budget/model/budget-status'

const RANGE_ITEMS: Array<{ value: BudgetRange; label: string }> = [
  { value: 'TODAY', label: '오늘' },
  { value: 'LAST_7_DAYS', label: '최근 7일' },
]

interface BudgetRangeToggleProps {
  value: BudgetRange
  onChange: (value: BudgetRange) => void
  disabled?: boolean
}

function BudgetRangeToggle({ value, onChange, disabled }: BudgetRangeToggleProps) {
  return (
    <div className="inline-flex rounded-lg border bg-muted/40 p-1">
      {RANGE_ITEMS.map((item) => {
        const isActive = value === item.value
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            disabled={disabled}
            className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-xs font-medium transition ${
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            aria-pressed={isActive}
            aria-label={`${item.label} 조회`}
          >
            {isActive ? <Check className="h-3.5 w-3.5" /> : null}
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

export { BudgetRangeToggle }
