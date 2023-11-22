import {FC} from 'react'
import {PurchaseOrderDummy, ReceivePurchaseOrder} from '../../../core/_models'

type Props = {
  po: ReceivePurchaseOrder
}

const PurchaseOrderPicCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center min-w-150px'>{po?.pic_name || '-'}</div>
}

export {PurchaseOrderPicCell}
