import type {
  CampaignDetailAdGroup,
  CampaignDetailCampaign,
  CampaignDetailForm,
  CampaignDetailProduct,
} from './campaign-detail'

export type CampaignDetailFormPatch = Partial<CampaignDetailForm>

export type CampaignBasicSettingsInput = Pick<
  CampaignDetailForm,
  'name' | 'startDate' | 'endDate' | 'hasExpire'
>

export type CampaignBudgetInput = Pick<
  CampaignDetailForm,
  'budget' | 'targetType' | 'objective' | 'roasTarget' | 'pricingType' | 'price'
>

export interface CampaignProductSelectionInput {
  selectedAds: CampaignDetailProduct[]
  excludeProductList: CampaignDetailProduct[]
}

export type CampaignAdvancedSettingsInput = Pick<
  CampaignDetailForm,
  'affiliationOptIn' | 'adDiscountOptIn' | 'targetKeywordType'
>

export interface CampaignFormDraft {
  campaign: CampaignDetailCampaign
  adGroup: CampaignDetailAdGroup
  selectedAds: CampaignDetailProduct[]
  excludeProductList: CampaignDetailProduct[]
}
