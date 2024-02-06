import { FC } from 'react'
import { BalanceSheetCell } from './BalanceSheetCell'
import { IntlProvider, FormattedNumber } from 'react-intl'
import { BalanceSheet } from '@/app/modules/balance-sheet/core/_models'
import { useBeginningBalance } from '@/app/modules/journal-entry/core/BeginningBalanceProvider'

type Props = {
  balanceSheet: BalanceSheet
}

const BalanceSheetBalanceCategoryCell: FC<Props> = ({ balanceSheet }) => {

  const { accountCurrents } = useBeginningBalance()

  return <div key={balanceSheet.assets_liability_number+'-balance'} className='left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div className='d-flex flex-column align-items-center h-100'>
      {balanceSheet.data?.map((detail, i) => {
        
        const filteredList = accountCurrents?.filter((item) =>
            item.account_category_id === detail.category?.guid
        )

        const sumTotal = filteredList?.reduce(
          (accumulator, currentValue) => accumulator + currentValue.debit + currentValue.credit,
          0
        )

        if (i < (balanceSheet.data || []).length - 1) {
          return (
            <>
              <div
                key={detail.category?.guid+'-balance'}
                className='border-bottom-dashed w-100 py-3 d-flex align-items-center fw-bold'
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1, color: 'rgba(0, 0, 0, 0)' }}
              >
                {detail?.category?.category_name?.en}
              </div>
              <BalanceSheetCell datum={detail} />
              <div
                key={detail.category?.guid+'-balance-last'}
                className={`border-bottom-dashed w-100 py-3 d-flex align-items-center fw-bold ${sumTotal! < 0 ? 'text-danger' : ''}`}
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1, paddingLeft: '1.25rem' }}
              >
                <IntlProvider locale='id'>
                  <FormattedNumber
                    value={
                      sumTotal || 0
                    }
                  />
                </IntlProvider>
              </div>
            </>
          )
        }
        return (
          <>
            <div key={detail.category?.guid+'-balance-total'} className='w-100 py-3 d-flex align-items-center fw-bold' style={{ flex: 1, color: 'rgba(0, 0, 0, 0)' }}>
              {detail?.category?.category_name?.en}
            </div>
            <BalanceSheetCell datum={detail} />
            <div
              key={detail.category?.guid}
              className={`border-bottom-dashed w-100 py-3 d-flex align-items-center fw-bold ${sumTotal! < 0 ? 'text-danger' : ''}`}
              style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1, paddingLeft: '1.25rem' }}
            >
              <IntlProvider locale='id'>
                <FormattedNumber
                  value={
                    sumTotal || 0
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
