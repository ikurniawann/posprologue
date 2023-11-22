import {FC} from 'react'
import {PurchaseOrderDummy, ReceivePurchaseOrder} from '../../../core/_models'

type Props = {
  po: ReceivePurchaseOrder
}

const PurchaseOrderPoNumberCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center min-w-200px'>{po?.po_number || '-'}</div>
}

export {PurchaseOrderPoNumberCell}
