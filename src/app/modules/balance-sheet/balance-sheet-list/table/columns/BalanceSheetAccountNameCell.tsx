import { FC } from 'react'
import { Datum } from '../../../core/_models'

type Props = {
  datum: Datum
}

const BalanceSheetAccountNameCell: FC<Props> = ({ datum }) => {

  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100' style={{ paddingLeft: '0.75rem' }}>
    <div className='d-flex flex-column align-items-center h-100'>
      {datum.accounts?.map((detail, i) => {
        if (i < (datum.accounts || []).length - 1) {
          return (
            <div
              key={detail?.id}
              className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
              style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
            >
              {'(' + detail.account_code + ') ' + detail?.account_name?.en}
            </div>
          )
        }
        return (
          <div key={detail?.id} className='w-100 py-3 d-flex align-items-center' style={{ flex: 1 }}>
            {'(' + detail.account_code + ') ' + detail?.account_name?.en}
          </div>
        )
      })}
    </div>
  </div>

}

export { BalanceSheetAccountNameCell }
