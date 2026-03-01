import type { ReportingPeriod } from '@/entities/reporting/model/report-summary'

const periodOptions = [
  { value: 'TODAY', label: '오늘' },
  { value: 'LAST_7_DAYS', label: '최근 7일' },
  { value: 'LAST_30_DAYS', label: '최근 30일' },
] as const

interface ReportHeaderFilterProps {
  selectedPeriod: ReportingPeriod
  onChangePeriod: (period: ReportingPeriod) => void
  compareText?: string
}

export function ReportHeaderFilter({
  selectedPeriod,
  onChangePeriod,
  compareText,
}: ReportHeaderFilterProps) {
  return (
    <section className="space-y-2">
      <div className="inline-flex items-center gap-2 rounded-full bg-muted p-1">
        {periodOptions.map((option) => {
          const isActive = selectedPeriod === option.value

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChangePeriod(option.value)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-background text-foreground shadow'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
      {compareText ? (
        <p className="text-xs text-muted-foreground">{compareText}</p>
      ) : null}
    </section>
  )
}
