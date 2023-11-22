import {FC} from 'react'
import {PurchaseOrderDummy, ReceivePurchaseOrder} from '../../../core/_models'

type Props = {
  po: ReceivePurchaseOrder
}

const PurchaseOrderSupplierCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center min-w-150px'>{po?.supplier_name || '-'}</div>
}

export {PurchaseOrderSupplierCell}
