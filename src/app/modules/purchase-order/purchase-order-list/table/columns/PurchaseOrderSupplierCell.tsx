import {FC} from 'react'
import {PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderDummy
}

const PurchaseOrderSupplierCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center'>{po?.supplier.name || '-'}</div>
}

export {PurchaseOrderSupplierCell}
