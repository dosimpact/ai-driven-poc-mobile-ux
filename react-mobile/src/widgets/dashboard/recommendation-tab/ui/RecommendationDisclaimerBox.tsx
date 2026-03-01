import type { RecommendationDisclaimer } from '@/entities/recommendation/model/recommendation-action'

interface RecommendationDisclaimerBoxProps {
  lines: RecommendationDisclaimer[]
  isLoading?: boolean
}

export function RecommendationDisclaimerBox({
  lines,
  isLoading,
}: RecommendationDisclaimerBoxProps) {
  if (isLoading) {
    return (
      <section className="rounded-xl bg-muted/20 p-3">
        <div className="mb-2 h-4 w-40 rounded bg-muted/70" />
        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-muted/70" />
          <div className="h-4 w-11/12 rounded bg-muted/70" />
        </div>
      </section>
    )
  }

  return (
    <section className="rounded-xl bg-muted/30 p-3">
      {lines.length === 0 ? (
        <p className="text-sm text-muted-foreground">알림 문구가 없습니다.</p>
      ) : (
        <ul className="space-y-1 text-sm text-muted-foreground">
          {lines.map((line) => (
            <li key={line.id} className="flex items-start gap-2">
              <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-muted-foreground/50" />
              <span>{line.text}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
