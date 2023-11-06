import {FC} from 'react'
import {PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderDummy
}

const PurchaseOrderPicCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center'>{po?.pic || '-'}</div>
}

export {PurchaseOrderPicCell}
