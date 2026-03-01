import type { CampaignCardItem } from '@/entities/campaign/model/campaign-card'

export const campaignCardListMock: CampaignCardItem[] = [
  {
    campaignId: 'campaign-101',
    campaignName: '겨울 패션 리타겟팅 집중',
    servingStatus: 'SERVING',
    budget: 1500000,
    calculatedBudget: 1495000,
    roasTarget: 320,
    adCount: 3,
  },
  {
    campaignId: 'campaign-202',
    campaignName: '신상품 런칭 집중 집행',
    servingStatus: 'PAUSED',
    budget: 900000,
    calculatedBudget: 900000,
    roasTarget: 210,
    adCount: 2,
  },
]
