import {FC} from 'react'
import {PurchaseOrderApproval, PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderApproval
}

const PurchaseOrderPoNumberCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center min-w-200px'>
      {po.request_value_data?.po_number || '-'}
    </div>
  )
}

export {PurchaseOrderPoNumberCell}
