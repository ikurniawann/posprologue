import {FC} from 'react'
import {PurchaseOrderApproval} from '../../../core/_models'

type Props = {
  po: PurchaseOrderApproval
}

const PurchaseOrderOutletCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center min-w-200px'>
      {po.request_value_data?.outlet_name || '-'}
    </div>
  )
}

export {PurchaseOrderOutletCell}
