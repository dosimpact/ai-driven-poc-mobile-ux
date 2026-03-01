import { useQuery } from '@tanstack/react-query'
import { AlertCircle, Loader2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { apiClient } from '@/lib/http'
import { useAppStore } from '@/store/app-store'

function App() {
  const count = useAppStore((state) => state.count)
  const increment = useAppStore((state) => state.increment)
  const decrement = useAppStore((state) => state.decrement)
  const note = useAppStore((state) => state.note)
  const setNote = useAppStore((state) => state.setNote)

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['bootstrap-demo-todo'],
    queryFn: async () => {
      const response = await apiClient.get<{ title: string; completed: boolean }>(
        '/todos/1',
      )
      return response.data
    },
  })

  let statusText = '데모 데이터가 없습니다.'
  if (isLoading) {
    statusText = '데이터 조회 중...'
  } else if (isError) {
    statusText = `쿼리 에러: ${error instanceof Error ? error.message : 'Unknown'}`
  } else if (data) {
    statusText = data.completed ? '완료된 샘플 항목입니다.' : '진행 중인 샘플 항목입니다.'
  }

  return (
    <main className="min-h-screen bg-background p-6 text-foreground">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-4 pt-12">
        <Card>
          <CardHeader>
            <CardTitle>1.init Bootstrap Scaffold</CardTitle>
            <CardDescription>shadcn + React Query + Zustand + Axios</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">
              Count from Zustand: <strong>{count}</strong>
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={increment}>증가</Button>
              <Button variant="outline" onClick={decrement}>
                감소
              </Button>
            </div>
            <label className="grid gap-1 text-sm">
              Zustand 메모
              <input
                className="w-full rounded-md border border-input bg-background px-3 py-2"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="메모를 입력해 보세요."
              />
            </label>
            <p className="flex items-center gap-2 text-sm">
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : isError ? (
                <AlertCircle className="h-4 w-4" />
              ) : null}
              {statusText}
            </p>
            {data ? <p className="text-sm">타이틀: {data.title}</p> : null}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

export default App
