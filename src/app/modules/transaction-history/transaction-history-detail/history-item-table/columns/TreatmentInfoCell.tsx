import moment from 'moment'
import {FC} from 'react'
import {TransactionItem} from '../../../transaction-history-list/core/_models'
import {TreatmentImageCell} from './TreatmentImageCell'
import {formatRupiah} from '@/app/utils'

type Props = {
  transactionItem: TransactionItem
}

const TreatmentInfoCell: FC<Props> = ({transactionItem}) => {
  return (
    <div className='d-flex flex-row align-items-start'>
      <TreatmentImageCell data={transactionItem.product_thumbnail!} />
      <div className='d-flex flex-column min-w-150px justify-content-md-center'>
        <span className='fw-bold'>{transactionItem.product_name}</span>
        {Boolean(transactionItem?.modifier?.length) && (
          <>
            {transactionItem?.modifier?.map((modifier) => (
              <div key={modifier.guid} className='d-flex gap-2 text-muted'>
                <span>{modifier?.qty || 0}x</span>
                <span>{modifier?.modifier_name || ''}</span>
                {Boolean(modifier?.price) && <span>({formatRupiah(modifier?.price || 0)})</span>}
              </div>
            ))}
          </>
        )}

        {transactionItem.remarks && (
          <span>
            <b className='me-1'>Notes:</b>
            <span className='text-muted fst-italic'>{transactionItem?.remarks}</span>
          </span>
        )}
      </div>
    </div>
  )
}

export {TreatmentInfoCell}
