import type {
  CampaignDetailResponse,
  CampaignDetailUpdatePayload,
} from '@/entities/campaign/model/campaign-detail'

const campaignDetailMockData: CampaignDetailResponse[] = [
  {
    campaignId: 'campaign-101',
    campaign: {
      id: 'campaign-101',
      name: '겨울 패션 리타겟팅 집중',
      startDate: '2026-02-10T00:00:00.000Z',
      endDate: '2026-03-31T00:00:00.000Z',
      hasExpire: true,
      budget: 1500000,
      calculatedBudget: 1485000,
      targetType: 'AUTO',
      objective: 'SALES',
    },
    adGroup: {
      id: 'ad-group-101',
      ads: [
        {
          id: 'item-101-a',
          itemName: '울 코트 3종',
          itemId: 'A001',
          vendorItemId: 'VND-101',
          isActive: true,
        },
        {
          id: 'item-101-b',
          itemName: '니트 가디건',
          itemId: 'A002',
          vendorItemId: 'VND-102',
          isActive: true,
        },
        {
          id: 'item-101-c',
          itemName: '롱부츠',
          itemId: 'A003',
          vendorItemId: 'VND-103',
          isActive: false,
        },
      ],
      roasTarget: 320,
      pricingType: 'CPC',
      price: 250,
      affiliation: {
        optIn: true,
      },
      adDiscountOptIn: false,
      targetKeywordType: 'EXCLUDE',
      excludeProductList: [
        {
          id: 'item-201-a',
          itemName: '동계 아우터(중복 노출 제외)',
          itemId: 'X001',
          vendorItemId: 'VND-201',
          isActive: true,
        },
      ],
    },
  },
  {
    campaignId: 'campaign-202',
    campaign: {
      id: 'campaign-202',
      name: '신상품 런칭 집중 집행',
      startDate: '2026-01-21T00:00:00.000Z',
      endDate: null,
      hasExpire: false,
      budget: 900000,
      calculatedBudget: 900000,
      targetType: 'MANUAL',
      objective: 'TRAFFIC',
    },
    adGroup: {
      id: 'ad-group-202',
      ads: [
        {
          id: 'item-202-a',
          itemName: '에디션 가죽백',
          itemId: 'B001',
          vendorItemId: 'VND-301',
          isActive: true,
        },
        {
          id: 'item-202-b',
          itemName: '데일리 슬링백',
          itemId: 'B002',
          vendorItemId: 'VND-302',
          isActive: true,
        },
      ],
      roasTarget: 210,
      pricingType: 'CPA',
      price: 800,
      affiliation: {
        optIn: false,
      },
      adDiscountOptIn: true,
      targetKeywordType: 'NONE',
      excludeProductList: [],
    },
  },
]

function cloneResponse(response: CampaignDetailResponse): CampaignDetailResponse {
  return JSON.parse(JSON.stringify(response))
}

export function getCampaignDetailMock(campaignId: string): CampaignDetailResponse | null {
  const found = campaignDetailMockData.find((campaign) => campaign.campaignId === campaignId)

  return found ? cloneResponse(found) : null
}

export function updateCampaignDetailMock(
  campaignId: string,
  payload: CampaignDetailUpdatePayload,
): CampaignDetailResponse | null {
  const index = campaignDetailMockData.findIndex(
    (campaign) => campaign.campaignId === campaignId,
  )

  if (index < 0) {
    return null
  }

  const nextPayload = cloneResponse(
    campaignDetailMockData[index],
  )

  nextPayload.campaign = {
    ...nextPayload.campaign,
    name: payload.campaign.name,
    startDate: payload.campaign.startDate,
    endDate: payload.campaign.endDate,
    hasExpire: payload.campaign.hasExpire,
    budget: payload.campaign.budget,
    targetType: payload.campaign.targetType,
    objective: payload.campaign.objective,
  }

  nextPayload.adGroup = {
    ...nextPayload.adGroup,
    ads: payload.adGroup.ads,
    roasTarget: payload.adGroup.roasTarget,
    pricingType: payload.adGroup.pricingType,
    price: payload.adGroup.price,
    affiliation: payload.adGroup.affiliation,
    adDiscountOptIn: payload.adGroup.adDiscountOptIn,
    targetKeywordType: payload.adGroup.targetKeywordType,
    excludeProductList: payload.adGroup.excludeProductList,
  }

  campaignDetailMockData[index] = nextPayload
  return cloneResponse(nextPayload)
}

export function getCampaignDetailMockList(): CampaignDetailResponse[] {
  return campaignDetailMockData.map(cloneResponse)
}

export { campaignDetailMockData }
