import moment from 'moment'
import {FC} from 'react'
import {ReceivePurchaseOrder} from '../../../core/_models'

type Props = {
  po: ReceivePurchaseOrder
}

const PurchaseOrderDateCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center min-w-200px'>
      {moment(po.created_at).format('DD MMMM yyyy')}
    </div>
  )
}

export {PurchaseOrderDateCell}
