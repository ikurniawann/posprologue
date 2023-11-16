import {FC} from 'react'
import {PurchaseOrder} from '../../../core/_models'

type Props = {
  po: PurchaseOrder
}

const PurchaseOrderSupplierCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center text-nowrap'>{po?.supplier_name || '-'}</div>
}

export {PurchaseOrderSupplierCell}
