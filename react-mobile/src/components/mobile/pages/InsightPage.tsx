function InsightPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">인사이트</h1>
      <div className="rounded-xl border bg-card p-4">
        <h2 className="text-lg font-semibold">추천 액션</h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li className="rounded-lg bg-primary/10 p-3">낮은 CTR 구간에 크리에이티브 교체 필요</li>
          <li className="rounded-lg bg-primary/10 p-3">타깃팅 범위를 18-34로 상향 조정 추천</li>
          <li className="rounded-lg bg-primary/10 p-3">낮은 시간대 집행 중단 고려</li>
        </ul>
      </div>
    </section>
  )
}

export { InsightPage }
