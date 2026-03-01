import {
  campaignStatusLabels,
  type CampaignStatusPayload,
} from '@/entities/campaign/model/campaign-status'

export const campaignStatusMock: CampaignStatusPayload = {
  id: 'campaign-status-v1',
  sectionTitle: '캠페인 상태',
  sectionSubLabel: '오후 07:55 기준',
  updatedAt: '2026-03-01T19:55:00.000Z',
  metrics: [
    {
      state: 'ACTIVE',
      label: campaignStatusLabels.ACTIVE,
      count: 8,
    },
    {
      state: 'SCHEDULED',
      label: campaignStatusLabels.SCHEDULED,
      count: 1,
    },
    {
      state: 'NEEDS_ATTENTION',
      label: campaignStatusLabels.NEEDS_ATTENTION,
      count: 0,
    },
    {
      state: 'PAUSED',
      label: campaignStatusLabels.PAUSED,
      count: 31,
    },
  ],
  ctaLabel: '모든 캠페인 보기',
  ctaHref: '/campaigns',
  meta: {
    updatedAt: '2026-03-01T19:55:00.000Z',
    timezone: 'Asia/Seoul',
    guidanceMessage: '운영 효율이 높은 캠페인부터 우선 점검해 보세요.',
  },
}
