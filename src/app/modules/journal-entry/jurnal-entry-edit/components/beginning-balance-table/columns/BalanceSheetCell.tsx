import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { Datum } from '@/app/modules/balance-sheet/core/_models'
import { FC } from 'react'
import { FormattedNumber, IntlProvider } from 'react-intl'

type Props = {
  datum: Datum
}

const BalanceSheetCell: FC<Props> = ({ datum }) => {

  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100' style={{ paddingLeft: '0.75rem' }}>
    <div className='d-flex flex-column align-items-center h-100'>
      {datum.accounts?.map((detail, i) => {
        if (i < (datum.accounts || []).length - 1) {
          return (
            <div
              key={detail?.id}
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
                // value={'Rp.'}
                style={{ minHeight: '40px' }}
              />
            </div>
          )
        }
        return (
          <div key={detail?.id} className={`w-100 py-3 d-flex align-items-center ${detail.balance! < 0 ? 'text-danger' : ''}`}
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
              // value={'Rp.'}
              style={{ minHeight: '40px' }}
            />
          </div>
        )
      })}
    </div>
  </div>

}

export { BalanceSheetCell }
