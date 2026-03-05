/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {KTIcon} from '@/_metronic/helpers'
import clsx from 'clsx'
import './DashboardScoreCards.scss'

type Metric = 'revenue' | 'transaction' | 'item' | 'customer'

type CardConfig = {
  key: Metric
  title: string
  value: number
  icon: string
  accentClass: string
  isCurrency: boolean
}

type Props = {
  revenue?: number
  transaction?: number
  item?: number
  customer?: number
  isLoading?: boolean
}

const DashboardScoreCards: FC<Props> = ({
  revenue = 0,
  transaction = 0,
  item = 0,
  customer = 0,
  isLoading = false,
}) => {
  const cards: CardConfig[] = [
    {
      key: 'revenue',
      title: 'Revenue',
      value: revenue,
      icon: 'dollar',
      accentClass: 'success',
      isCurrency: true,
    },
    {
      key: 'transaction',
      title: 'Transaction',
      value: transaction,
      icon: 'receipt-square',
      accentClass: 'primary',
      isCurrency: false,
    },
    {
      key: 'item',
      title: 'Item',
      value: item,
      icon: 'basket',
      accentClass: 'info',
      isCurrency: false,
    },
    {
      key: 'customer',
      title: 'Customer',
      value: customer,
      icon: 'people',
      accentClass: 'warning',
      isCurrency: false,
    },
  ]

  return (
    <div className='row g-5 g-xl-4 mb-5 mb-xl-6'>
      {cards.map((c) => (
        <div key={c.key} className='col-6 col-lg-3'>
          <div
            className={clsx(
              'card h-100 border-0 shadow-sm overflow-hidden',
              `dashboard-score-card dashboard-score-card--${c.accentClass}`
            )}
          >
            <div className='card-body position-relative pt-5 pb-4'>
              <KTIcon
                iconName={c.icon}
                className={`position-absolute top-0 end-0 mt-4 me-4 fs-2x text-${c.accentClass} opacity-90`}
              />
              <div>
                <span className={`fw-semibold fs-7 d-block mb-1 text-${c.accentClass}`}>
                  {c.title}
                </span>
                {isLoading ? (
                  <span className='text-gray-900 fw-bold fs-2x'>...</span>
                ) : c.isCurrency ? (
                  <span className='text-gray-900 fw-bold fs-2x'>
                    Rp.{' '}
                    <IntlProvider locale='id'>
                      <FormattedNumber value={c.value} />
                    </IntlProvider>
                  </span>
                ) : (
                  <span className='text-gray-900 fw-bold fs-2x'>
                    <IntlProvider locale='id'>
                      <FormattedNumber value={c.value} />
                    </IntlProvider>
                  </span>
                )}
              </div>
            </div>
            <div className={`dashboard-score-card__bar bg-${c.accentClass}`} />
          </div>
        </div>
      ))}
    </div>
  )
}

export {DashboardScoreCards}
