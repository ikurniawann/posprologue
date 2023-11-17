import {FC} from 'react'
import {PurchaseOrder, PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrder
}

const PurchaseOrderPoNumberCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center text-nowrap'>{po?.po_number || '-'}</div>
}

export {PurchaseOrderPoNumberCell}
