import {FC} from 'react'
import {PurchaseOrderDummy, ReceivePurchaseOrder} from '../../../core/_models'

type Props = {
  po: ReceivePurchaseOrder
}

const PurchaseOrderOutletCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center min-w-200px'>{po?.outlet_name || '-'}</div>
}

export {PurchaseOrderOutletCell}
