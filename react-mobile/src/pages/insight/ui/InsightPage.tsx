import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { InsightCardDetailSheet } from '@/widgets/insight/insight-card-detail/ui/InsightCardDetailSheet'
import { InsightCardListWidget } from '@/widgets/insight/insight-card-list/ui/InsightCardListWidget'
import { getInsightCardList } from '@/entities/insight/api/get-insight-card-list'
import { getInsightCardDetail } from '@/entities/insight/api/get-insight-card-detail'
import type { InsightCardDetail } from '@/entities/insight/model/insight-card-detail'

function InsightPage() {
  const [selectedCardId, setSelectedCardId] = useState<string>('')

  const listQuery = useQuery({
    queryKey: ['insight', 'card-list'],
    queryFn: () => getInsightCardList(),
    staleTime: 1000 * 60,
  })

  const selectedCard = useMemo(
    () =>
      listQuery.data?.cards.find((card) => card.id === selectedCardId),
    [listQuery.data?.cards, selectedCardId],
  )

  const detailQuery = useQuery<InsightCardDetail>({
    queryKey: ['insight', 'card-detail', selectedCardId],
    queryFn: () => getInsightCardDetail(selectedCardId),
    enabled: Boolean(selectedCardId),
  })

  const queryClient = useQueryClient()
  const executeMutation = useMutation({
    mutationFn: async () => {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (Math.random() < 0.2) {
            reject(new Error('일시적인 광고 시스템 오류입니다. 다시 시도해 주세요.'))
            return
          }
          resolve(true)
        }, 700)
      })
    },
  })

  function handleRetry() {
    if (!selectedCardId) {
      return
    }

    queryClient.invalidateQueries({
      queryKey: ['insight', 'card-detail', selectedCardId],
    })
  }

  function handleExecuteAction() {
    return executeMutation.mutateAsync()
  }

  function handleClose() {
    setSelectedCardId('')
  }

  function handleOpen(cardId: string) {
    setSelectedCardId(cardId)
  }

  return (
    <section className="w-full space-y-4 pb-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">인사이트</h1>
        <p className="text-sm text-muted-foreground">광고 효율을 위해 바로 실행 가능한 5가지 액션</p>
      </header>

      <InsightCardListWidget
        title={listQuery.data?.title}
        cards={listQuery.data?.cards}
        isLoading={listQuery.isLoading}
        error={listQuery.error}
        onRetry={listQuery.refetch}
        onOpenCard={handleOpen}
      />

      <InsightCardDetailSheet
        isOpen={Boolean(selectedCardId)}
        selectedCard={selectedCard}
        detail={detailQuery.data}
        isLoading={detailQuery.isLoading}
        detailError={detailQuery.error}
        isActionExecuting={executeMutation.isPending}
        onClose={handleClose}
        onRetry={handleRetry}
        onExecuteAction={handleExecuteAction}
      />
    </section>
  )
}

export { InsightPage }
