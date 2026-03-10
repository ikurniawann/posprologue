/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useMemo, useState} from 'react'
import {BarChart} from '@/_metronic/partials/content/chart/BarChart'
import {RevenueStreamOutlet} from '../core/_models'

export type OutletMetric = 'revenue' | 'transaction' | 'item' | 'customer'

type Props = {
  outletData?: RevenueStreamOutlet[] | null
  isLoading?: boolean
}

const METRIC_LABELS: Record<OutletMetric, string> = {
  revenue: 'Revenue',
  transaction: 'Transaction',
  item: 'Item',
  customer: 'Customer',
}

const SalesByOutletChart: FC<Props> = ({
  outletData = [],
  isLoading = false,
}) => {
  const [metric, setMetric] = useState<OutletMetric>('revenue')

  const categories = useMemo(
    () => outletData?.map((o) => o.outlet_name || '-') ?? [],
    [outletData]
  )

  const series = useMemo(() => {
    if (metric === 'revenue') {
      return [
        {
          name: 'Revenue',
          data:
            outletData?.map((o) => o.total_transaction_value ?? 0) ?? [],
        },
      ]
    }
    if (metric === 'transaction') {
      return [
        {
          name: 'Transaction',
          data: outletData?.map((o) => o.total_transaction ?? 0) ?? [],
        },
      ]
    }
    // item & customer - API doesn't provide per outlet; show zeros
    return [
      {
        name: METRIC_LABELS[metric],
        data: outletData?.map(() => 0) ?? [],
      },
    ]
  }, [metric, outletData])

  const total = useMemo(() => {
    if (metric === 'revenue') {
      return outletData?.reduce((s, o) => s + (o.total_transaction_value ?? 0), 0) ?? 0
    }
    if (metric === 'transaction') {
      return outletData?.reduce((s, o) => s + (o.total_transaction ?? 0), 0) ?? 0
    }
    return 0
  }, [metric, outletData])

  const isCurrency = metric === 'revenue'

  // Table: only Outlet name + single metric column so BarChart doesn't render raw ids or multiple numbers
  const dataForTable = useMemo(() => {
    if (!outletData?.length) return undefined
    if (metric === 'revenue') {
      return outletData.map((o) => ({
        Outlet: o.outlet_name ?? '-',
        Revenue: o.total_transaction_value ?? 0,
      }))
    }
    if (metric === 'transaction') {
      return outletData.map((o) => ({
        Outlet: o.outlet_name ?? '-',
        Transaction: o.total_transaction ?? 0,
      }))
    }
    return outletData.map((o) => ({
      Outlet: o.outlet_name ?? '-',
      [METRIC_LABELS[metric]]: 0,
    }))
  }, [metric, outletData])

  const formatCurrencyKeys =
    metric === 'revenue' ? ['Revenue'] : metric === 'transaction' ? [] : []

  return (
    <div className='col-12 col-xl-6 mb-5 mb-xl-10'>
      <div className='card area-wib shadow-wit h-100'>
        <div className='card-header border-0 pt-5 flex-wrap'>
          <h3 className='card-title align-items-start flex-column'>
            <span className='card-label fw-bold fs-3 mb-1'>
              Sales by Outlet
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
            className='border-0 shadow-none bg-transparent'
            color={metric === 'revenue' ? 'primary' : 'success'}
            title=''
            data={dataForTable}
            headers={
              metric === 'revenue'
                ? ['Outlet', 'Revenue']
                : metric === 'transaction'
                  ? ['Outlet', 'Transaction']
                  : ['Outlet', METRIC_LABELS[metric]]
            }
            formatCurrency={formatCurrencyKeys}
            series={series}
            categories={categories}
            total={total}
            isCurrency={isCurrency}
            isTotal={true}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  )
}

export {SalesByOutletChart}
