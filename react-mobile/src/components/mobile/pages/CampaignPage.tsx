function CampaignPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">캠페인</h1>
      <div className="rounded-xl border bg-card p-4">
        <h2 className="text-lg font-semibold">실행중인 캠페인</h2>
        <p className="mt-2 text-sm text-muted-foreground">현재 3개 캠페인이 진행 중입니다.</p>
      </div>
      <div className="grid gap-3">
        <article className="rounded-xl border bg-card p-4">
          <p className="text-sm font-semibold">브랜딩 캠페인</p>
          <p className="text-xs text-muted-foreground">진행률 72%</p>
          <div className="mt-2 h-2 rounded-full bg-muted">
            <div className="h-2 w-9/12 rounded-full bg-primary"></div>
          </div>
        </article>
        <article className="rounded-xl border bg-card p-4">
          <p className="text-sm font-semibold">리타겟팅 캠페인</p>
          <p className="text-xs text-muted-foreground">진행률 58%</p>
          <div className="mt-2 h-2 rounded-full bg-muted">
            <div className="h-2 w-7/12 rounded-full bg-primary"></div>
          </div>
        </article>
      </div>
    </section>
  )
}

export { CampaignPage }
