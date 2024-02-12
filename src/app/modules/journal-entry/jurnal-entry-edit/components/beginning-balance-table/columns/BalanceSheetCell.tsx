import { useDebounce } from '@/_metronic/helpers'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { Account, Datum } from '@/app/modules/balance-sheet/core/_models'
import { useBeginningBalance } from '@/app/modules/journal-entry/core/BeginningBalanceProvider'
import { FC, useEffect, useState } from 'react'
import { FormattedNumber, IntlProvider } from 'react-intl'

type Props = {
  datum: Datum
}

const BalanceSheetCell: FC<Props> = ({ datum }) => {

  const { accountCurrents, setAccountCurrents } = useBeginningBalance()

  const [balanceTerm, setBalanceTerm] = useState('');
  let [accountDetail, setAccountDetail] = useState<Account>();
  const debouncedSearchTerm = useDebounce(balanceTerm, 1000)

  const handleChange = async (detail: Account, e: any) => {

    if(!detail?.id){
      return
    } 
    
    if (!e) {
      const newValues = accountCurrents?.filter((item) =>
        item.account_id !== detail.id
      )

      setAccountCurrents(newValues)

      return
    }


    const value = parseInt(e)

    let current = accountCurrents.find((item) =>
      item.account_id === detail.id
    )
    if (current) {
      current.debit = detail.normal_balance === 1 ? value : 0
      current.credit = detail.normal_balance !== 1 ? value : 0

      const newValues = accountCurrents.filter((item) =>
        item.account_id !== detail.id
      )
      newValues.push(current)

      setAccountCurrents(newValues)
    } else {
      current = {
        account_id: detail.id,
        account_category_id: datum?.category?.guid ?? '',
        account_name: detail.account_name?.en,
        debit: detail.normal_balance === 1 ? value : 0,
        credit: detail.normal_balance !== 1 ? value : 0,
        assets_liability: detail.assets_liability,
        remarks: '',
      }
      setAccountCurrents([...accountCurrents, current])
    }
  }

  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined) {
        handleChange(accountDetail!, balanceTerm)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [debouncedSearchTerm] // Only call effect if debounced search term changes
  )


  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100' style={{ paddingLeft: '0.75rem' }}>
    <div className='d-flex flex-column align-items-center h-100'>
      {datum.accounts?.map((detail, i) => {
        if (i < (datum.accounts || []).length - 1) {
          return (
            <div
              key={detail?.id + '-balance'}
              className={`border-bottom-dashed w-100 py-3 d-flex align-items-center ${detail.balance! < 0 ? 'text-danger' : ''}`}
              style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
            >
              <div style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}>
                <IntlProvider locale='id' >
                  <FormattedNumber
                    value={
                      0
                    }
                  />
                </IntlProvider>
              </div>
              <input
                type='number'
                className='form-control py-2'
                placeholder='Balance'
                value={detail.balance}
                onChange={(e) => {
                  detail!.balance = e.target.value? parseInt(e.target.value) : null!
                  accountDetail = detail
                  handleChange(detail, e.target.value)
                  // setAccountDetail(accountDetail)
                  // setBalanceTerm(e.target.value)
                }}
                style={{ minHeight: '40px' }}
              />
            </div>
          )
        }
        return (
          <div key={detail?.id + '-balance-last'} className={`w-100 py-3 d-flex align-items-center ${detail.balance! < 0 ? 'text-danger' : ''}`}
            style={{ flex: 1 }}>
            <div style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}>
              <IntlProvider locale='id' >
                <FormattedNumber
                  value={
                    0
                  }
                />
              </IntlProvider>
            </div>
            <input
              type='number'
              className='form-control py-2'
              placeholder='Balance'
              value={detail.balance}
              onChange={(e) => {
                detail!.balance = e.target.value? parseInt(e.target.value) : null!
                accountDetail = detail
                handleChange(detail, e.target.value)
                // setAccountDetail(accountDetail)
                // setBalanceTerm(e.target.value)
              }}
              style={{ minHeight: '40px' }}
            />
          </div>
        )
      })}
    </div>
  </div>

}

export { BalanceSheetCell }
