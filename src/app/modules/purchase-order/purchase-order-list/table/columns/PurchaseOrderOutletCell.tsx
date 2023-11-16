import {FC} from 'react'
import {PurchaseOrder} from '../../../core/_models'

type Props = {
  po: PurchaseOrder
}

const PurchaseOrderOutletCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center text-nowrap'>{po?.outlet_name || '-'}</div>
}

export {PurchaseOrderOutletCell}
