import {FC} from 'react'
import {PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderDummy
}

const PurchaseOrderPoNumberCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center'>{po?.po_number || '-'}</div>
}

export {PurchaseOrderPoNumberCell}
