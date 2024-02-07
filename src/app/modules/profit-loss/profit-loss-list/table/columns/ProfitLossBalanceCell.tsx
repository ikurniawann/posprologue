import { FC } from 'react'
import { ProfitLoss, ProfitLossParsed } from '../../../core/_models'
import { IntlProvider, FormattedNumber } from 'react-intl'
import { useProfitLoss } from '../../../core/RequestProvider'

type Props = {
  profitLoss: ProfitLossParsed
}

const ProfitLossBalanceCell: FC<Props> = ({ profitLoss }) => {

  const { income } = useProfitLoss()
  // const totalIncome = profitLoss?.assets_liability === 'INCOME'? profitLoss.total_liability : null

  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div className='d-flex flex-column align-items-center h-100'>
      {profitLoss.data?.map((data, i) => {
        let totalPercentCategory = (data?.total_balance_category! / income!) * 100
        totalPercentCategory = isNaN(totalPercentCategory)? 0 : totalPercentCategory
        return <div className='w-100'>
          <td className='fw-bold'>
            <span className='col-12' style={{ opacity: 0, zIndex: 2 }}>{`${data?.category?.category_name?.en ?? ''}`}</span>
          </td>
          {data.accounts?.map((detail, i) => {
            let totalPercent = (detail?.balance! / income!) * 100
            totalPercent = isNaN(totalPercent)? 0 : totalPercent
            return (
              <div
                key={detail.id}
                className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
              >
                <label className={detail?.balance! < 0 ? 'text-danger' : ''} style={{ paddingLeft: '0.75rem' }}>{<IntlProvider locale='id'>
                  <FormattedNumber
                    value={
                      detail?.balance || 0
                    }
                  />
                </IntlProvider>}
                </label>
                {profitLoss.assets_liability! !== 'INCOME' &&
                  <span
                    className={detail?.balance! < 0 ? 'text-danger' : 'text-primary'}
                    style={{ paddingLeft: '0.75rem' }}>
                    {Number(isFinite(totalPercent)? 0 : totalPercent).toFixed(2)}%
                  </span>
                }
              </div>
            )
          })}
          <div
            className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
            style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1, paddingLeft: '0.75rem' }}
          >
            <span className={data?.total_balance_category! < 0 ? 'fw-bold text-danger' : 'fw-bold'}>
              <IntlProvider locale='id'>
                <FormattedNumber
                  value={
                    data?.total_balance_category || 0
                  }
                />
              </IntlProvider>
            </span>
            {profitLoss.assets_liability! !== 'INCOME' &&
              <span
                className={data?.total_balance_category! < 0 ? 'text-danger' : 'text-primary'}
                style={{ paddingLeft: '0.75rem' }}>
                {Number(isFinite(totalPercentCategory)? 0 : totalPercentCategory).toFixed(2)}%
              </span>
            }
          </div>
        </div>
      })}
    </div>
  </div>

}

export { ProfitLossBalanceCell }
