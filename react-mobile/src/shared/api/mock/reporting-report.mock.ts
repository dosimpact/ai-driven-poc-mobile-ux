import { getReportingStatusStatus } from '@/entities/reporting/lib/reporting-status-map'
import type { ReportInsightPayload } from '@/entities/reporting/model/report-insight'
import type { ReportProductContributionPayload } from '@/entities/reporting/model/report-product'
import { reportKpiConfig, type ReportingPeriod, type ReportSummaryPayload } from '@/entities/reporting/model/report-summary'
import type { ReportTrendPayload } from '@/entities/reporting/model/report-trend'

function trendPoint(
  date: string,
  adSpend: number,
  adSales: number,
): { date: string; adSpend: number; adSales: number; roas: number } {
  const safeAdSpend = Number.isFinite(adSpend) ? adSpend : 0
  const safeAdSales = Number.isFinite(adSales) ? adSales : 0
  const roas = safeAdSpend === 0 ? 0 : safeAdSales / safeAdSpend

  return { date, adSpend: safeAdSpend, adSales: safeAdSales, roas }
}

function buildMetric(
  id: keyof typeof reportKpiConfig,
  value: number,
  previousValue: number,
) {
  const compareDelta = previousValue === 0 ? 0 : ((value - previousValue) / previousValue) * 100

  return {
    id,
    label: reportKpiConfig[id].label,
    value,
    previousValue,
    compareDelta,
    status: getReportingStatusStatus(compareDelta),
  }
}

export interface ReportingReportPayload {
  summary: ReportSummaryPayload
  trend: ReportTrendPayload
  products: ReportProductContributionPayload
  insights: ReportInsightPayload
}

function buildPeriodReport(period: ReportingPeriod): ReportingReportPayload {
  if (period === 'TODAY') {
    return {
      summary: {
        id: 'today-summary',
        sectionTitle: '오늘 광고 리포트',
        period,
        periodLabel: '오늘',
        comparedPeriodLabel: '어제 대비',
        compareDelta: -6.7,
        comparedAt: '2026-03-01T21:00:00.000Z',
        metrics: [
          buildMetric('AD_SPEND', 980000, 1_050_000),
          buildMetric('AD_SALES', 2_320_000, 2_450_000),
          buildMetric('ROAS', 2.37, 2.33),
          buildMetric('ORDERS', 68, 70),
        ],
      },
      trend: {
        id: 'today-trend',
        period,
        periodLabel: '오늘',
        points: [
          trendPoint('08:00', 120_000, 180_000),
          trendPoint('10:00', 190_000, 330_000),
          trendPoint('12:00', 210_000, 380_000),
          trendPoint('14:00', 145_000, 250_000),
          trendPoint('16:00', 170_000, 310_000),
          trendPoint('18:00', 145_000, 270_000),
          trendPoint('20:00', 120_000, 200_000),
        ],
      },
      products: {
        id: 'today-products',
        period,
        sectionTitle: '상품 기여도',
        topProductsHeading: '상위 상품',
        riskProductsHeading: '주의 상품',
        items: [
          {
            productId: 'p-001',
            productName: '무선 이어폰 프리미엄',
            adSpend: 240_000,
            adSales: 860_000,
            roas: 3.58,
            clicks: 3_430,
            status: 'GOOD',
          },
          {
            productId: 'p-002',
            productName: '블루투스 스피커',
            adSpend: 190_000,
            adSales: 560_000,
            roas: 2.95,
            clicks: 2_810,
            status: 'GOOD',
          },
          {
            productId: 'p-003',
            productName: '스마트 조명',
            adSpend: 230_000,
            adSales: 280_000,
            roas: 1.22,
            clicks: 1_430,
            status: 'NEEDS_ACTION',
          },
          {
            productId: 'p-004',
            productName: 'USB-C 허브',
            adSpend: 120_000,
            adSales: 120_000,
            roas: 1.0,
            clicks: 840,
            status: 'WARNING',
          },
        ],
      },
      insights: {
        id: 'today-insights',
        period,
        sectionTitle: '지금 바로 할 일',
        summaryTitle: '전환율이 낮아 효율 손실이 예상되는 상품군이 있습니다',
        actions: [
          {
            id: 'today-insight-1',
            title: '브랜드 검색어 노출 비중 증가',
            reason: '오전 피크 시간대 08:00-10:00의 CTR이 낮아 초기 유입이 한정적입니다.',
            recommendedAction: '동일 카테고리 고성과 키워드에서 브랜드 키워드를 추가해 노출량을 분산하세요.',
            expectedImpact: '클릭당 비용 10% 절감, 주문당 비용 6~8% 개선',
            status: 'WARNING',
          },
          {
            id: 'today-insight-2',
            title: '스마트 조명 조기 중단',
            reason: 'ROAS가 1.22로 예산 대비 수익 회수율이 낮아 중간 손실이 큽니다.',
            recommendedAction: '스마트 조명 관련 광고 예산을 30% 감축하고 상위 상품군 예산으로 전환하세요.',
            expectedImpact: 'ROAS 하락 방지 및 일 예산 효율 9~12% 회복',
            status: 'NEEDS_ACTION',
          },
          {
            id: 'today-insight-3',
            title: '유입 품질 점검',
            reason: '클릭은 증가했으나 장바구니 전환 구간이 정체되어 있습니다.',
            recommendedAction: '상품 상세 텍스트에 핵심 장점을 상단으로 이동하고 옵션 비교 섹션을 강화하세요.',
            expectedImpact: '장바구니→구매 전환율 15% 개선',
            status: 'GOOD',
          },
        ],
      },
    }
  }

  if (period === 'LAST_30_DAYS') {
    return {
      summary: {
        id: 'last30-summary',
        sectionTitle: '최근 30일 광고 리포트',
        period,
        periodLabel: '최근 30일',
        comparedPeriodLabel: '이전 30일 대비',
        compareDelta: 8.2,
        comparedAt: '2026-03-01T21:00:00.000Z',
        metrics: [
          buildMetric('AD_SPEND', 46_230_000, 47_050_000),
          buildMetric('AD_SALES', 102_340_000, 95_670_000),
          buildMetric('ROAS', 2.21, 2.03),
          buildMetric('ORDERS', 4_380, 4_100),
        ],
      },
      trend: {
        id: 'last30-trend',
        period,
        periodLabel: '최근 30일',
        points: [
          trendPoint('02-01', 1_240_000, 2_100_000),
          trendPoint('02-03', 1_540_000, 3_060_000),
          trendPoint('02-07', 1_680_000, 3_410_000),
          trendPoint('02-10', 1_470_000, 2_740_000),
          trendPoint('02-14', 1_810_000, 3_560_000),
          trendPoint('02-18', 1_670_000, 3_150_000),
          trendPoint('02-22', 1_620_000, 3_030_000),
          trendPoint('02-26', 1_520_000, 2_910_000),
          trendPoint('02-28', 1_470_000, 2_760_000),
          trendPoint('03-01', 1_420_000, 2_620_000),
        ],
      },
      products: {
        id: 'last30-products',
        period,
        sectionTitle: '상품 기여도',
        topProductsHeading: '상위 상품',
        riskProductsHeading: '주의 상품',
        items: [
          {
            productId: 'p-101',
            productName: '프리미엄 무선 이어폰',
            adSpend: 3_220_000,
            adSales: 14_150_000,
            roas: 4.4,
            clicks: 28_000,
            status: 'GOOD',
          },
          {
            productId: 'p-102',
            productName: '브랜드 주방칼',
            adSpend: 2_610_000,
            adSales: 9_700_000,
            roas: 3.7,
            clicks: 19_000,
            status: 'GOOD',
          },
          {
            productId: 'p-103',
            productName: '캠핑 텐트',
            adSpend: 2_980_000,
            adSales: 3_180_000,
            roas: 1.07,
            clicks: 15_300,
            status: 'NEEDS_ACTION',
          },
          {
            productId: 'p-104',
            productName: '실리콘 키보드',
            adSpend: 2_130_000,
            adSales: 2_780_000,
            roas: 1.3,
            clicks: 8_900,
            status: 'WARNING',
          },
          {
            productId: 'p-105',
            productName: '가성비 보조배터리',
            adSpend: 2_320_000,
            adSales: 4_100_000,
            roas: 1.77,
            clicks: 12_300,
            status: 'GOOD',
          },
        ],
      },
      insights: {
        id: 'last30-insights',
        period,
        sectionTitle: '다음 액션',
        summaryTitle: '장기 추세에서 고수익 상품 집중이 성과에 기여합니다',
        actions: [
          {
            id: 'last30-insight-1',
            title: '고성능 제품군에 예산 재배분',
            reason: '상위 2개 상품의 ROAS와 주문 전환율이 안정적으로 가장 높습니다.',
            recommendedAction: '해당 제품군에 20~25% 예산을 추가하고 나머지 예산은 단계적으로 축소하세요.',
            expectedImpact: '월 ROAS 0.3~0.5p 개선',
            status: 'GOOD',
          },
          {
            id: 'last30-insight-2',
            title: '저효율 광고군 정리',
            reason: '캠핑 텐트는 일별 ROAS가 장기적으로 1 이하 구간이 반복되었습니다.',
            recommendedAction: '입찰가 상한을 낮추고, 소재 테스트 후 지속 부진 시 즉시 중단하세요.',
            expectedImpact: '비용 지출 낭비 12~15% 절감',
            status: 'NEEDS_ACTION',
          },
          {
            id: 'last30-insight-3',
            title: '휴일 스케줄 분배',
            reason: '목표 전환 시간대에서 광고 지면 경쟁이 높아 CPC가 상승합니다.',
            recommendedAction: '심야/오전 중반대 노출을 35%로 상향하고 피크시간 입찰 단가를 축소하세요.',
            expectedImpact: '클릭 효율 9% 개선 및 오버페이스 방지',
            status: 'WARNING',
          },
        ],
      },
    }
  }

  return {
    summary: {
      id: 'last7-summary',
      sectionTitle: '최근 7일 광고 리포트',
      period,
      periodLabel: '최근 7일',
      comparedPeriodLabel: '전주 대비',
      compareDelta: 11.4,
      comparedAt: '2026-03-01T21:00:00.000Z',
      metrics: [
        buildMetric('AD_SPEND', 11_250_000, 10_120_000),
        buildMetric('AD_SALES', 22_470_000, 20_390_000),
        buildMetric('ROAS', 1.99, 2.01),
        buildMetric('ORDERS', 1_340, 1_275),
      ],
    },
    trend: {
      id: 'last7-trend',
      period,
      periodLabel: '최근 7일',
      points: [
        trendPoint('02-23', 1_540_000, 2_700_000),
        trendPoint('02-24', 1_620_000, 3_120_000),
        trendPoint('02-25', 1_410_000, 2_760_000),
        trendPoint('02-26', 1_760_000, 3_250_000),
        trendPoint('02-27', 1_820_000, 3_670_000),
        trendPoint('02-28', 1_930_000, 4_090_000),
        trendPoint('03-01', 1_570_000, 3_880_000),
      ],
    },
    products: {
      id: 'last7-products',
      period,
      sectionTitle: '상품 기여도',
      topProductsHeading: '상위 상품',
      riskProductsHeading: '주의 상품',
      items: [
        {
          productId: 'p-201',
          productName: '무선 이어폰',
          adSpend: 2_300_000,
          adSales: 10_950_000,
          roas: 4.76,
          clicks: 8_600,
          status: 'GOOD',
        },
        {
          productId: 'p-202',
          productName: '스마트폰 거치대',
          adSpend: 1_850_000,
          adSales: 6_500_000,
          roas: 3.51,
          clicks: 7_230,
          status: 'GOOD',
        },
        {
          productId: 'p-203',
          productName: '휴대용 선풍기',
          adSpend: 1_430_000,
          adSales: 1_420_000,
          roas: 0.99,
          clicks: 5_100,
          status: 'NEEDS_ACTION',
        },
        {
          productId: 'p-204',
          productName: '무드등',
          adSpend: 1_180_000,
          adSales: 1_740_000,
          roas: 1.47,
          clicks: 4_020,
          status: 'WARNING',
        },
      ],
    },
    insights: {
      id: 'last7-insights',
      period,
      sectionTitle: '추천 액션',
      summaryTitle: '마케팅 효율은 유지되었고, 일부 상품은 즉시 개선 여지가 큽니다',
      actions: [
        {
          id: 'last7-insight-1',
          title: '상위상품 집중 운영',
          reason: 'ROAS 4 이상 상품이 노출 빈도를 충분히 확보하지 못하고 있습니다.',
          recommendedAction: '상위 2개 상품의 전환형 소재를 1:1 대체하고 예산 비중을 +20% 조정하세요.',
          expectedImpact: '매출 12~15% 상승 가능',
          status: 'GOOD',
        },
        {
          id: 'last7-insight-2',
          title: '휴대용 선풍기 중단 검토',
          reason: '최근 7일간 ROAS 1 미만 구간이 4일 이상 이어졌습니다.',
          recommendedAction: '일 예산 제한을 걸고 48시간 간 A/B 문구 테스트를 병행하세요.',
          expectedImpact: '예산 소모 감축 및 동일비용 매출 상승 기대',
          status: 'NEEDS_ACTION',
        },
        {
          id: 'last7-insight-3',
          title: '리타겟팅 예산 완충',
          reason: '클릭은 존재하나 장바구니 전환율이 정체되어 있습니다.',
          recommendedAction: '후방 전환을 위한 리타겟팅 광고군에 15% 예산을 이동하세요.',
          expectedImpact: '주문 전환율 8~10% 개선',
          status: 'WARNING',
        },
      ],
    },
  }
}

export const reportingReportMock: Record<ReportingPeriod, ReportingReportPayload> = {
  TODAY: buildPeriodReport('TODAY'),
  LAST_7_DAYS: buildPeriodReport('LAST_7_DAYS'),
  LAST_30_DAYS: buildPeriodReport('LAST_30_DAYS'),
}
