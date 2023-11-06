import moment from 'moment'
import {FC} from 'react'
import {PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderDummy
}

const PurchaseOrderDateCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center'>{moment(po.created_at).format('DD MMMM yyyy')}</div>
  )
}

export {PurchaseOrderDateCell}
