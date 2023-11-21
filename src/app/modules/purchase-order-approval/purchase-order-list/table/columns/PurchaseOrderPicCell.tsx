import {FC} from 'react'
import {PurchaseOrderApproval, PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderApproval
}

const PurchaseOrderPicCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center min-w-125px'>
      {po.request_value_data?.pic_name || '-'}
    </div>
  )
}

export {PurchaseOrderPicCell}
