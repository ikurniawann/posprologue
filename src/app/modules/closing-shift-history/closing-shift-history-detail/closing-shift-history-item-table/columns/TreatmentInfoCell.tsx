import moment from 'moment'
import {FC} from 'react'
import { TransactionItem } from '../../../closing-shift-history-list/core/_models'
import { TreatmentImageCell } from './TreatmentImageCell'

type Props = {
  transactionItem: TransactionItem
}

const TreatmentInfoCell: FC<Props> = ({transactionItem}) => {
  return (
    <div className='d-flex flex-row'>
      <TreatmentImageCell data={transactionItem.product_thumbnail!}/>
      <div className='d-flex flex-column min-w-150px justify-content-md-center'>
      <span className='fw-bold'>{transactionItem.product_name}</span>
      {transactionItem.remarks && <span className='text-muted fst-italic'>{transactionItem.remarks}</span>}
    </div>
    </div>
  )
}

export {TreatmentInfoCell}
