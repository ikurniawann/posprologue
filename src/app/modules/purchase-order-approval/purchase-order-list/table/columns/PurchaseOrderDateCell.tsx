import moment from 'moment'
import {FC} from 'react'
import {PurchaseOrderApproval, PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderApproval
}

const PurchaseOrderDateCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center' style={{whiteSpace: 'nowrap'}}>
      {moment(po.created_at).format('DD MMMM yyyy HH:mm:ss')}
    </div>
  )
}

export {PurchaseOrderDateCell}
