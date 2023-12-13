import { FC } from 'react'
import { CashFlow } from '../../../core/_models'
import { IntlProvider, FormattedNumber } from 'react-intl'

type Props = {
  cashFlow: CashFlow
}

const CashFlowBalanceCell: FC<Props> = ({ cashFlow }) => {

  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div className='d-flex flex-column align-items-center h-100'>
      {cashFlow.transaction?.map((detail, i) => {
        if (i < (cashFlow.transaction || []).length - 1) {
          return (
            <div
              key={detail.id}
              className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
              style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
            >
               <label style={{ paddingLeft: '0.75rem'}}>{<IntlProvider locale='id'>
              <FormattedNumber
                value={
                  detail?.balance || 0
                }
              />
            </IntlProvider>}
            </label>
            </div>
          )
        }
        return (
          <div key={detail.id} className='w-100 py-3 d-flex align-items-center' style={{ flex: 1 }}>
             <label style={{ paddingLeft: '0.75rem'}}>{<IntlProvider locale='id'>
              <FormattedNumber
                value={
                  detail?.balance || 0
                }
              />
            </IntlProvider>}
            </label>
          </div>
        )
      })}
    </div>
  </div>

}

export { CashFlowBalanceCell }
