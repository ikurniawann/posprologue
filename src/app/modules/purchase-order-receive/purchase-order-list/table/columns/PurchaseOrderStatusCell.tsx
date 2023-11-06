import {FC} from 'react'
import {PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderDummy
}

const PurchaseOrderStatusCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center'>{po?.status || '-'}</div>
}

export {PurchaseOrderStatusCell}
