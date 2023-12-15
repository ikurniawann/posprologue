import { FC } from 'react'
import { CashFlow } from '../../../core/_models'

type Props = {
  cashFlow: CashFlow
}

const CashFlowTransactionCell: FC<Props> = ({ cashFlow }) => {

  return <div className='left-0 right-0 top-0 bottom-0 w-100 h-100'>
    <div className='d-flex flex-column align-items-center h-100'>
      {cashFlow.transaction?.map((detail, i) => {

        const color =
          detail?.journal_type === 'Journal Entry' ? 'primary' :
            detail?.journal_type === 'Purchase Order (Raw Material)' ? 'info' :
              detail?.journal_type === 'Purchase Order (Raw Material) Payment' ? 'info' : 'warning'

        if (i < (cashFlow.transaction || []).length - 1) {

          return (
            <div
              key={detail.id}
              className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
              style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}
            >
              <label
                className={`badge text-${color} bg-light-${color}`}
                style={{ paddingLeft: '0.75rem' }}>{detail?.journal_type}</label>
            </div>
          )
        }
        return (
          <div
            key={detail.id}
            className='w-100 py-3 d-flex align-items-center'
            style={{ flex: 1 }}>
            <label
              className={`badge text-${color} bg-light-${color}`}
              style={{ paddingLeft: '0.75rem' }}>{detail?.journal_type}
            </label>
          </div>
        )
      })}
    </div>
  </div>

}

export { CashFlowTransactionCell }
