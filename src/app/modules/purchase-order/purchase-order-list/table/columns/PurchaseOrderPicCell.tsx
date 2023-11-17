import {FC} from 'react'
import {PurchaseOrder} from '../../../core/_models'

type Props = {
  po: PurchaseOrder
}

const PurchaseOrderPicCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center text-nowrap'>{po?.pic_name || '-'}</div>
}

export {PurchaseOrderPicCell}
