const numberFormatter = new Intl.NumberFormat('ko-KR')

export function formatNumber(value: number): string {
  return numberFormatter.format(Number.isFinite(value) ? Math.max(value, 0) : 0)
}

export function formatCurrencyKRW(value: number): string {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? Math.max(value, 0) : 0)
}

export function formatPercent(value: number): string {
  const safeValue = Number.isFinite(value) ? value : 0
  return `${safeValue.toFixed(1)}%`
}

export function formatRateOrDelta(value: number): string {
  if (!Number.isFinite(value)) {
    return '0%'
  }

  return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
}

