import { FC } from 'react'
import { BalanceSheet } from '../../../core/_models'
import { BalanceSheetCell } from './BalanceSheetCell'
import { IntlProvider, FormattedNumber } from 'react-intl'

type Props = {
  balanceSheet: BalanceSheet
}

const BalanceSheetBalanceCategoryCell: FC<Props> = ({ balanceSheet }) => {

  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div className='d-flex flex-column align-items-center h-100'>
      {balanceSheet.data?.map((detail, i) => {
        if (i < (balanceSheet.data || []).length - 1) {
          return (
            <>
              <div
                key={detail.category?.guid}
                className='border-bottom-dashed w-100 py-3 d-flex align-items-center fw-bold'
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1, color: 'rgba(0, 0, 0, 0)' }}
              >
                {detail?.category?.category_name?.en}
              </div>
              <BalanceSheetCell datum={detail} />
              <div
                key={detail.category?.guid}
                className={`border-bottom-dashed w-100 py-3 d-flex align-items-center fw-bold ${detail?.total_balance_category! < 0? 'text-danger' : ''}`}
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1, paddingLeft: '0.75rem' }}
              >
                <IntlProvider locale='id'>
                  <FormattedNumber
                    value={ 
                      detail.total_balance_category || 0
                    }
                  />
                </IntlProvider>
              </div>
            </>
          )
        }
        return (
          <>
            <div key={detail.category?.guid} className='w-100 py-3 d-flex align-items-center fw-bold' style={{ flex: 1, color: 'rgba(0, 0, 0, 0)' }}>
              {detail?.category?.category_name?.en}
            </div>
            <BalanceSheetCell datum={detail} />
            <div
              key={detail.category?.guid}
              className={`border-bottom-dashed w-100 py-3 d-flex align-items-center fw-bold ${detail?.total_balance_category! < 0? 'text-danger' : ''}`}
              style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 , paddingLeft: '0.75rem' }}
            >
              <IntlProvider locale='id'>
                <FormattedNumber
                  value={
                    detail.total_balance_category || 0
                  }
                />
              </IntlProvider>
            </div>
          </>
        )
      })}
    </div>
  </div>

}

export { BalanceSheetBalanceCategoryCell }
