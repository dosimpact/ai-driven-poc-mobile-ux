import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { BasicSettingsSection } from '@/widgets/campaign/campaign-detail/ui/BasicSettingsSection'
import { ProductSelectionSection } from '@/widgets/campaign/campaign-detail/ui/ProductSelectionSection'
import { AdvancedSettingsSection } from '@/widgets/campaign/campaign-detail/ui/AdvancedSettingsSection'
import { DetailActionBar } from '@/widgets/campaign/campaign-detail/ui/DetailActionBar'
import { getCampaignDetail } from '@/entities/campaign/api/get-campaign-detail'
import { updateCampaignDetail } from '@/entities/campaign/api/update-campaign-detail'
import {
  toCampaignDetailForm,
  toCampaignDetailUpdatePayload,
  type CampaignDetailForm,
  type CampaignDetailProduct,
  type CampaignDetailResponse,
} from '@/entities/campaign/model/campaign-detail'

interface CampaignDetailPageProps {
  campaignId: string
  onBack?: () => void
}

interface FeedbackState {
  type: 'success' | 'error'
  message: string
}

function normalizeFeedbackMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : '요청을 처리하지 못했습니다. 잠시 후 다시 시도하세요.'
}

function CampaignDetailPage({ campaignId, onBack }: CampaignDetailPageProps) {
  const queryClient = useQueryClient()
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const [formPatch, setFormPatch] = useState<Partial<CampaignDetailForm>>({})

  const campaignQuery = useQuery<CampaignDetailResponse, Error, CampaignDetailResponse>({
    queryKey: ['campaign-detail', campaignId],
    queryFn: () => getCampaignDetail(campaignId),
    enabled: Boolean(campaignId),
  })

  const baseForm = useMemo<CampaignDetailForm | null>(() => {
    if (!campaignQuery.data) {
      return null
    }

    return toCampaignDetailForm(campaignQuery.data)
  }, [campaignQuery.data])

  const formData = useMemo<CampaignDetailForm | null>(() => {
    if (!baseForm) {
      return null
    }

    return {
      ...baseForm,
      ...formPatch,
    }
  }, [baseForm, formPatch])

  const availableProducts = useMemo<CampaignDetailProduct[]>(
    () => campaignQuery.data?.adGroup.ads ?? [],
    [campaignQuery.data],
  )

  const hasChanges = useMemo(() => {
    if (!baseForm || !formData) {
      return false
    }

    return JSON.stringify(baseForm) !== JSON.stringify(formData)
  }, [baseForm, formData])

  const { mutate: saveCampaignDetail, isPending: isSaving } = useMutation({
    mutationFn: () => {
      if (!formData) {
        return Promise.reject(new Error('저장할 데이터가 없습니다.'))
      }

      return updateCampaignDetail(campaignId, toCampaignDetailUpdatePayload(formData))
    },
    onSuccess: (result) => {
      queryClient.setQueryData<CampaignDetailResponse>(
        ['campaign-detail', campaignId],
        result.payload,
      )
      setFormPatch({})
      setFeedback({
        type: 'success',
        message: `캠페인(${result.payload.campaign.name}) 저장이 완료되었습니다.`,
      })
    },
    onError: (error) => {
      setFeedback({ type: 'error', message: normalizeFeedbackMessage(error) })
    },
  })

  const handleFieldChange = (patch: Partial<CampaignDetailForm>) => {
    setFormPatch((previous) => ({
      ...previous,
      ...patch,
    }))
  }

  const handleToggleProduct = (productId: string, nextChecked: boolean) => {
    if (!formData) {
      return
    }

    const product = availableProducts.find((item) => item.id === productId)
    if (!product) {
      return
    }

    const nextSelectedAds = nextChecked
      ? (() => {
          const exists = formData.selectedAds.some((item) => item.id === product.id)
          if (exists) {
            return formData.selectedAds
          }

          return [...formData.selectedAds, product]
        })()
      : formData.selectedAds.filter((item) => item.id !== product.id)

    handleFieldChange({ selectedAds: nextSelectedAds })
  }

  const selectedProductIds = useMemo(() => {
    if (!formData) {
      return [] as string[]
    }

    return formData.selectedAds.map((product) => product.id)
  }, [formData])

  const resetForm = () => {
    setFormPatch({})
    setFeedback(null)
  }

  if (!campaignId) {
    return (
      <section className="mx-auto w-full max-w-sm space-y-3 rounded-xl border bg-card p-4">
        <h1 className="text-lg font-semibold">캠페인 상세</h1>
        <p className="text-sm text-muted-foreground">선택된 캠페인이 없습니다.</p>
      </section>
    )
  }

  if (campaignQuery.isLoading && !campaignQuery.data) {
    return (
      <section className="mx-auto flex w-full max-w-sm items-center justify-center py-16">
        <p className="text-sm text-muted-foreground">캠페인 상세 정보를 불러오는 중...</p>
      </section>
    )
  }

  if (campaignQuery.isError) {
    return (
      <section className="mx-auto w-full max-w-sm space-y-3 rounded-xl border bg-card p-4">
        <h1 className="text-lg font-semibold">캠페인 상세</h1>
        <p className="text-sm text-destructive">
          {campaignQuery.error instanceof Error
            ? campaignQuery.error.message
            : '데이터를 불러오지 못했습니다.'}
        </p>
        <Button type="button" onClick={() => campaignQuery.refetch()}>
          다시 시도
        </Button>
      </section>
    )
  }

  if (!baseForm || !formData) {
    return (
      <section className="mx-auto w-full max-w-sm space-y-3 rounded-xl border bg-card p-4">
        <h1 className="text-lg font-semibold">캠페인 상세</h1>
        <p className="text-sm text-muted-foreground">데이터를 준비하고 있습니다.</p>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-sm space-y-4 pb-24">
      <header className="space-y-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground">캠페인 상세</p>
            <h1 className="text-xl font-semibold">{formData.name}</h1>
          </div>
          {onBack ? (
            <Button type="button" variant="outline" onClick={onBack}>
              목록으로
            </Button>
          ) : null}
        </div>

        {feedback ? (
          <p
            className={`rounded-md border px-3 py-2 text-sm ${
              feedback.type === 'success'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                : 'border-destructive/40 bg-destructive/10 text-destructive'
            }`}
          >
            {feedback.message}
          </p>
        ) : null}
      </header>

      <BasicSettingsSection formData={formData} onChange={handleFieldChange} />

      <ProductSelectionSection
        products={availableProducts}
        selectedProductIds={selectedProductIds}
        onToggleProduct={handleToggleProduct}
      />

      <AdvancedSettingsSection formData={formData} onChange={handleFieldChange} />

      <DetailActionBar
        onCancel={resetForm}
        onSave={() => saveCampaignDetail()}
        isSaveDisabled={!hasChanges || isSaving}
        isSaving={isSaving}
      />
    </section>
  )
}

export { CampaignDetailPage }
