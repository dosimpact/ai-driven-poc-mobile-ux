import type { BudgetRange, BudgetStatusPayload } from '@/entities/budget/model/budget-status'

const now = new Date()
const koreaTime = new Intl.DateTimeFormat('ko-KR', {
  hour: 'numeric',
  minute: '2-digit',
  hourCycle: 'h12',
  timeZone: 'Asia/Seoul',
}).format(now)

const todayLabel = koreaTime

const last7Label = '최근 7일 기준'

export const budgetStatusMock: Record<BudgetRange, BudgetStatusPayload> = {
  TODAY: {
    range: 'TODAY',
    updatedAt: now.toISOString(),
    periodLabel: todayLabel,
    budgetSummary: {
      totalBudget: 30000,
      spentBudget: 0,
      remainingBudget: 30000,
      spentRate: 0,
    },
  },
  LAST_7_DAYS: {
    range: 'LAST_7_DAYS',
    updatedAt: now.toISOString(),
    periodLabel: last7Label,
    budgetSummary: {
      totalBudget: 210000,
      spentBudget: 68000,
      remainingBudget: 142000,
      spentRate: 32.4,
    },
  },
}
