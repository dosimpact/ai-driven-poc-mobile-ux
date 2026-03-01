function PerformanceEmptyState() {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/40 px-4 text-center">
      <p className="text-sm font-semibold text-foreground">최근 7일 동안 운영된 캠페인이 없습니다.</p>
      <p className="mt-2 text-sm text-muted-foreground">캠페인을 만들거나 다시 운영해보세요.</p>
    </div>
  )
}

export { PerformanceEmptyState }
