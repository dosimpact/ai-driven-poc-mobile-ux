function ReportingPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">리포트</h1>
      <div className="rounded-xl border bg-card p-4">
        <h2 className="text-lg font-semibold">주간 보고</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-muted-foreground">임프레션</p>
            <p className="mt-1 text-xl font-semibold">1,245,120</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-muted-foreground">클릭</p>
            <p className="mt-1 text-xl font-semibold">52,430</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-muted-foreground">전환</p>
            <p className="mt-1 text-xl font-semibold">3,410</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-muted-foreground">매출</p>
            <p className="mt-1 text-xl font-semibold">₩2,180,000</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export { ReportingPage }
