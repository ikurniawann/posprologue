import { FC } from 'react'
import { CashFlow } from '../../../core/_models'
import { IntlProvider, FormattedNumber } from 'react-intl'

type Props = {
  cashFlow: CashFlow
}

const CashFlowTotalCell: FC<Props> = ({ cashFlow }) => {

  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div className='d-flex flex-column align-items-center h-100'>
      {cashFlow?.tag?.map((data, i) => {
        return <div className='w-100'>
          {/* {data?.account?.map((detail, i) => {

            const total = detail?.value?.reduce((accumulator, currentValue) => accumulator + currentValue?.value! ?? 0, 0);

            return (
              <div
                key={detail.account_code}
                className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
              >
                <label className={total! < 0 ? 'fw-bold text-danger' : 'fw-bold'} style={{ paddingLeft: '0.75rem' }}>
                  <IntlProvider locale='id'>
                    <FormattedNumber
                      value={
                        total || 0
                      }
                    />
                  </IntlProvider>
                </label>
              </div>
            )
          })} */}
        </div>
      })}
    </div>
  </div>

}

export { CashFlowTotalCell }
