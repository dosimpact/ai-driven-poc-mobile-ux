import { budgetStatusMock } from '@/shared/api/mock/budget-status.mock'
import type { BudgetRange, BudgetStatusPayload } from '@/entities/budget/model/budget-status'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getBudgetStatus(
  range: BudgetRange,
): Promise<BudgetStatusPayload> {
  await delay(300)
  return {
    ...budgetStatusMock[range],
    range,
    updatedAt: new Date().toISOString(),
  }
}
