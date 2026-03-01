import { formatCurrencyKRW, formatNumber } from '@/shared/lib/format/number'
import { reportingStatusMap } from '@/entities/reporting/lib/reporting-status-map'
import type { ReportProductContributionPayload } from '@/entities/reporting/model/report-product'

interface ReportingProductContributionWidgetProps {
  payload?: ReportProductContributionPayload | null
  isLoading?: boolean
  error?: string | null
}

function ReportingProductContributionWidget({
  payload,
  isLoading = false,
  error = null,
}: ReportingProductContributionWidgetProps) {
  const safePayload = payload ?? {
    id: 'fallback-product-contribution',
    period: 'LAST_7_DAYS',
    sectionTitle: '상품 기여도',
    topProductsHeading: '상위 상품',
    riskProductsHeading: '주의 상품',
    items: [],
  }

  const items = [...safePayload.items].sort((a, b) => b.adSales - a.adSales)
  const topProducts = items.slice(0, 2)
  const riskProducts = items.filter((item) => item.status !== 'GOOD').slice(0, 2)

  if (isLoading) {
    return (
      <section className="space-y-3">
        <h3 className="text-sm font-semibold">상품 기여도</h3>
        <div className="space-y-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={`risk-skeleton-${index}`} className="h-20 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive">
        {error}
      </section>
    )
  }

  if (!items.length) {
    return (
      <section className="space-y-2">
        <h3 className="text-sm font-semibold">상품 기여도</h3>
        <p className="rounded-lg border bg-muted/40 px-3 py-3 text-sm text-muted-foreground">
          상품 성과 데이터가 없습니다.
        </p>
      </section>
    )
  }

  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold">상품 기여도</h3>
      <div className="space-y-4">
        <header>
          <h4 className="mb-1 text-xs font-medium text-muted-foreground">{safePayload.topProductsHeading}</h4>
          <ul className="space-y-2">
            {topProducts.map((product) => {
              const statusMeta = reportingStatusMap[product.status]
              return (
                <li
                  key={product.productId}
                  className={`rounded-xl border p-3 ${statusMeta.cardClass}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-medium text-foreground">{product.productName}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {`클릭 ${formatNumber(product.clicks)} · ROAS ${product.roas.toFixed(2)}x`}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] ${statusMeta.chipClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                    <p>
                      <span className="text-muted-foreground">광고비 </span>
                      <span className="font-semibold">{formatCurrencyKRW(product.adSpend)}</span>
                    </p>
                    <p>
                      <span className="text-muted-foreground">광고매출 </span>
                      <span className="font-semibold">{formatCurrencyKRW(product.adSales)}</span>
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </header>

        <header>
          <h4 className="mb-1 text-xs font-medium text-muted-foreground">
            {safePayload.riskProductsHeading}
          </h4>
          <ul className="space-y-2">
            {riskProducts.map((product) => {
              const statusMeta = reportingStatusMap[product.status]
              return (
                <li
                  key={product.productId}
                  className={`rounded-xl border p-3 ${statusMeta.cardClass}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-medium text-foreground">{product.productName}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {`클릭 ${formatNumber(product.clicks)} · ROAS ${product.roas.toFixed(2)}x`}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] ${statusMeta.chipClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>
                  <div className="mt-2 text-sm">
                    <p className="text-muted-foreground">
                      광고비 <span className="font-semibold">{formatCurrencyKRW(product.adSpend)}</span>
                    </p>
                    <p className="text-muted-foreground">
                      광고매출 <span className="font-semibold">{formatCurrencyKRW(product.adSales)}</span>
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </header>
      </div>
    </section>
  )
}

export { ReportingProductContributionWidget }
