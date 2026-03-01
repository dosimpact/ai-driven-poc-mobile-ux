export type BudgetRange = 'TODAY' | 'LAST_7_DAYS'

export interface BudgetSummary {
  totalBudget: number
  spentBudget: number
  remainingBudget: number
  spentRate: number
}

export interface BudgetStatusPayload {
  range: BudgetRange
  updatedAt: string
  periodLabel: string
  budgetSummary: BudgetSummary
}
