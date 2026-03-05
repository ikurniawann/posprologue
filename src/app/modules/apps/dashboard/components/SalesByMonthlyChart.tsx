/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useMemo, useState} from 'react'
import {BarChart} from '@/_metronic/partials/content/chart/BarChart'
import {
  TrendProduct,
  TrendTransaction,
} from '@/app/modules/report-trend-analysis/core/_models'

export type MonthlyMetric = 'revenue' | 'transaction' | 'item' | 'customer'

type Props = {
  trendTransaction?: TrendTransaction[] | null
  trendProduct?: TrendProduct[] | null
  summarySales?: number
  summaryTransaction?: number
  summaryProduct?: number
  isLoading?: boolean
  noResult?: boolean
}

const METRIC_LABELS: Record<MonthlyMetric, string> = {
  revenue: 'Revenue',
  transaction: 'Transaction',
  item: 'Item',
  customer: 'Customer',
}

const SalesByMonthlyChart: FC<Props> = ({
  trendTransaction = [],
  trendProduct = [],
  summarySales = 0,
  summaryTransaction = 0,
  summaryProduct = 0,
  isLoading = false,
  noResult = false,
}) => {
  const [metric, setMetric] = useState<MonthlyMetric>('revenue')

  const categories = useMemo(() => {
    const source =
      metric === 'item' ? trendProduct : trendTransaction
    return (
      source?.map((item) =>
        item.month?.split('2023')[0]?.substring(0, 3)?.trim() || item.month || ''
      ) || []
    )
  }, [metric, trendTransaction, trendProduct])

  const series = useMemo(() => {
    if (metric === 'revenue') {
      return [
        {
          name: 'Revenue',
          data: trendTransaction?.map((item) => item.total_sales ?? 0) ?? [],
        },
      ]
    }
    if (metric === 'transaction') {
      return [
        {
          name: 'Transaction',
          data:
            trendTransaction?.map((item) => item.total_transaction ?? 0) ?? [],
        },
      ]
    }
    if (metric === 'item') {
      return [
        {
          name: 'Item',
          data: trendProduct?.map((item) => item.total_qty ?? 0) ?? [],
        },
      ]
    }
    // customer - no data, show zeros
    return [
      {
        name: 'Customer',
        data: trendTransaction?.map(() => 0) ?? [],
      },
    ]
  }, [metric, trendTransaction, trendProduct])

  const total = useMemo(() => {
    if (metric === 'revenue') return summarySales
    if (metric === 'transaction') return summaryTransaction
    if (metric === 'item') return summaryProduct
    return 0
  }, [metric, summarySales, summaryTransaction, summaryProduct])

  const isCurrency = metric === 'revenue'

  return (
    <div className='col-12 col-xl-6 mb-5 mb-xl-10'>
      <div className='card area-wib shadow-wit h-100'>
        <div className='card-header border-0 pt-5 flex-wrap'>
          <h3 className='card-title align-items-start flex-column'>
            <span className='card-label fw-bold fs-3 mb-1'>
              Sales by Monthly
            </span>
          </h3>
          <div className='card-toolbar d-flex flex-wrap gap-2'>
            {(['revenue', 'transaction', 'item', 'customer'] as const).map(
              (m) => (
                <button
                  key={m}
                  type='button'
                  className={`btn btn-sm ${metric === m ? 'btn-primary' : 'btn-light-primary'}`}
                  onClick={() => setMetric(m)}
                >
                  {METRIC_LABELS[m]}
                </button>
              )
            )}
          </div>
        </div>
        <div className='card-body'>
          <BarChart
            className='border-0 shadow-none'
            color={metric === 'revenue' ? 'primary' : 'success'}
            title=''
            data={metric === 'revenue' || metric === 'transaction' ? trendTransaction ?? undefined : trendProduct ?? undefined}
            headers={
              metric === 'revenue'
                ? ['Bulan', 'Total Sales']
                : metric === 'transaction'
                  ? ['Bulan', 'Total Transaction']
                  : metric === 'item'
                    ? ['Bulan', 'Total Qty']
                    : ['Bulan', 'Customer']
            }
            formatCurrency={metric === 'revenue' ? ['total_sales'] : []}
            series={series}
            categories={categories}
            total={total}
            isCurrency={isCurrency}
            isTotal={true}
            isLoading={isLoading || noResult}
          />
        </div>
      </div>
    </div>
  )
}

export {SalesByMonthlyChart}
