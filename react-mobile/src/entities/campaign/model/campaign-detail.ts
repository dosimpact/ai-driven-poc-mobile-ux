export type CampaignTargetType = string
export type CampaignObjective = string
export type CampaignPricingType = string
export type CampaignKeywordType = 'NONE' | 'INCLUDE' | 'EXCLUDE' | string

export interface CampaignDetailProduct {
  id: string
  itemName: string
  itemId: string
  vendorItemId: string
  isActive: boolean
}

export interface CampaignDetailCampaign {
  id: string
  name: string
  startDate: string
  endDate: string | null
  hasExpire: boolean
  budget: number
  calculatedBudget?: number
  targetType: CampaignTargetType
  objective: CampaignObjective
}

export interface CampaignDetailAdGroup {
  id: string
  ads: CampaignDetailProduct[]
  roasTarget: number
  pricingType: CampaignPricingType
  price: number
  affiliation: {
    optIn: boolean
  }
  adDiscountOptIn: boolean
  targetKeywordType: CampaignKeywordType
  excludeProductList: CampaignDetailProduct[]
}

export interface CampaignDetailResponse {
  campaignId: string
  campaign: CampaignDetailCampaign
  adGroup: CampaignDetailAdGroup
}

export interface CampaignDetailForm {
  campaignId: string
  name: string
  startDate: string
  endDate: string
  hasExpire: boolean
  budget: number
  calculatedBudget: number
  targetType: CampaignTargetType
  objective: CampaignObjective
  roasTarget: number
  pricingType: CampaignPricingType
  price: number
  affiliationOptIn: boolean
  adDiscountOptIn: boolean
  targetKeywordType: CampaignKeywordType
  selectedAds: CampaignDetailProduct[]
  excludeProductList: CampaignDetailProduct[]
}

export interface CampaignDetailUpdatePayload {
  campaignId: string
  campaign: {
    id: string
    name: string
    startDate: string
    endDate: string | null
    hasExpire: boolean
    budget: number
    targetType: CampaignTargetType
    objective: CampaignObjective
  }
  adGroup: {
    id: string
    ads: CampaignDetailProduct[]
    roasTarget: number
    pricingType: CampaignPricingType
    price: number
    affiliation: {
      optIn: boolean
    }
    adDiscountOptIn: boolean
    targetKeywordType: CampaignKeywordType
    excludeProductList: CampaignDetailProduct[]
  }
}

const emptyDateValue = ''

function normalizeDateValue(dateValue: string | null | undefined): string {
  if (!dateValue) {
    return emptyDateValue
  }

  return dateValue.length >= 10 ? dateValue.slice(0, 10) : dateValue
}

function normalizeCampaignProducts(products: CampaignDetailProduct[]): CampaignDetailProduct[] {
  return products.map((product) => ({
    id: product.id,
    itemName: product.itemName,
    itemId: product.itemId,
    vendorItemId: product.vendorItemId,
    isActive: Boolean(product.isActive),
  }))
}

export function toCampaignDetailForm(response: CampaignDetailResponse): CampaignDetailForm {
  return {
    campaignId: response.campaignId,
    name: response.campaign.name,
    startDate: normalizeDateValue(response.campaign.startDate),
    endDate: response.campaign.hasExpire
      ? normalizeDateValue(response.campaign.endDate)
      : emptyDateValue,
    hasExpire: Boolean(response.campaign.hasExpire),
    budget: Number.isFinite(response.campaign.budget) ? response.campaign.budget : 0,
    calculatedBudget: Number.isFinite(response.campaign.calculatedBudget ?? 0)
      ? response.campaign.calculatedBudget ?? 0
      : 0,
    targetType: response.campaign.targetType,
    objective: response.campaign.objective,
    roasTarget: Number.isFinite(response.adGroup.roasTarget)
      ? response.adGroup.roasTarget
      : 0,
    pricingType: response.adGroup.pricingType,
    price: Number.isFinite(response.adGroup.price) ? response.adGroup.price : 0,
    affiliationOptIn: Boolean(response.adGroup.affiliation?.optIn),
    adDiscountOptIn: Boolean(response.adGroup.adDiscountOptIn),
    targetKeywordType: response.adGroup.targetKeywordType || 'NONE',
    selectedAds: normalizeCampaignProducts(response.adGroup.ads),
    excludeProductList: normalizeCampaignProducts(response.adGroup.excludeProductList),
  }
}

export function toCampaignDetailUpdatePayload(form: CampaignDetailForm): CampaignDetailUpdatePayload {
  return {
    campaignId: form.campaignId,
    campaign: {
      id: form.campaignId,
      name: form.name.trim(),
      startDate: normalizeDateValue(form.startDate),
      endDate: form.hasExpire ? normalizeDateValue(form.endDate) : null,
      hasExpire: Boolean(form.hasExpire),
      budget: Number(form.budget) || 0,
      targetType: form.targetType,
      objective: form.objective,
    },
    adGroup: {
      id: form.campaignId,
      ads: normalizeCampaignProducts(form.selectedAds),
      roasTarget: Number(form.roasTarget) || 0,
      pricingType: form.pricingType,
      price: Number(form.price) || 0,
      affiliation: {
        optIn: Boolean(form.affiliationOptIn),
      },
      adDiscountOptIn: Boolean(form.adDiscountOptIn),
      targetKeywordType: form.targetKeywordType || 'NONE',
      excludeProductList: normalizeCampaignProducts(form.excludeProductList),
    },
  }
}
