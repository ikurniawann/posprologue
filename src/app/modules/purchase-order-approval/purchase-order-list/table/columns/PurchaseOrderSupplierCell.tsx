import {FC} from 'react'
import {PurchaseOrderApproval, PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderApproval
}

const PurchaseOrderSupplierCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center min-w-200px'>
      {po.request_value_data?.supplier_name || '-'}
    </div>
  )
}

export {PurchaseOrderSupplierCell}
