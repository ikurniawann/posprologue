import {FC} from 'react'
import {PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderDummy
}

const PurchaseOrderReceiveNumberCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center'>{po?.receive_number || '-'}</div>
}

export {PurchaseOrderReceiveNumberCell}
