import moment from 'moment'
import {FC} from 'react'
import {PurchaseOrder} from '../../../core/_models'

type Props = {
  po: PurchaseOrder
}

const PurchaseOrderDateCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>
      {moment(po.po_date).format('DD MMMM yyyy')}
    </div>
  )
}

export {PurchaseOrderDateCell}
