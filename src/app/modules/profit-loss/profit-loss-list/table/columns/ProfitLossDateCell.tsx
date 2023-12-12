import { FC } from 'react'
import { ProfitLoss } from '../../../core/_models'
import moment from 'moment'

type Props = {
  profitLoss: ProfitLoss
}

const ProfitLossDateCell: FC<Props> = ({ profitLoss }) => {

  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div className='d-flex flex-column align-items-center h-100'>
      {profitLoss.accounts?.map((detail, i) => {
        if (i < (profitLoss.accounts || []).length - 1) {
          return (
            <div
              key={detail.id}
              className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
              style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
            >
              <div className='me-8'>
                {detail?.account_code!}
              </div>
              <div className='text-primary'>
                {detail?.account_name?.en!}
              </div>
            </div>
          )
        }
        return (
          <div key={detail.id} className='w-100 py-3 d-flex align-items-center' style={{ flex: 1 }}>
            <div className='me-8'>
              {detail?.account_code!}
            </div>
            <div className='text-primary'>
              {detail?.account_name?.en!}
            </div>

          </div>
        )
      })}
    </div>
  </div>

}

export { ProfitLossDateCell }
