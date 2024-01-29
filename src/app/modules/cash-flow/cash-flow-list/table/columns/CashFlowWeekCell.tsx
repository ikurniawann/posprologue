import { FC } from 'react'
import { CashFlow } from '../../../core/_models'
import { FormattedNumber, IntlProvider } from 'react-intl'

type Props = {
  cashFlow: CashFlow,
  weekNumber: number
}

const CashFlowWeekCell: FC<Props> = ({ cashFlow, weekNumber }) => {

  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div className='d-flex flex-column align-items-center h-100'>
      {cashFlow?.tag?.map((data, i) => {
        return <div className='w-100'>
          {data?.account?.map((detail, i) => {
            return (
              <div
                key={detail.account_code}
                className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
                style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
              >
                <label className={(detail?.value![weekNumber - 1].value || 0) < 0 ? 'text-danger' : ''} style={{ paddingLeft: '0.75rem' }}>
                  <IntlProvider locale='id'>
                    <FormattedNumber
                      value={
                        detail?.value![weekNumber - 1].value || 0
                      }
                    />
                  </IntlProvider>
                </label>
              </div>
            )
          })}
        </div>
      })}
    </div>
  </div>

}

export { CashFlowWeekCell }
