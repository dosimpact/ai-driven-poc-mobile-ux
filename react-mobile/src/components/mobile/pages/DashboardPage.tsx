function DashboardPage() {
  return (
    <section className="space-y-4">
      <header className="rounded-2xl bg-primary/10 p-4">
        <p className="text-xs font-semibold text-primary">광고 대시보드</p>
        <h1 className="mt-1 text-2xl font-bold">안녕하세요, 운영자님</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          오늘 캠페인 상태, 예산 소모율, 성과 지표를 한눈에 확인하세요.
        </p>
      </header>

      <div className="rounded-xl border bg-card p-4">
        <h2 className="mb-3 text-lg font-semibold">요약</h2>
        <ul className="grid gap-3 text-sm">
          <li className="rounded-lg bg-muted/50 p-3">활성 캠페인: 8개</li>
          <li className="rounded-lg bg-muted/50 p-3">오늘 노출: 128,450회</li>
          <li className="rounded-lg bg-muted/50 p-3">전환율: 4.2%</li>
        </ul>
      </div>
    </section>
  )
}

export { DashboardPage }
