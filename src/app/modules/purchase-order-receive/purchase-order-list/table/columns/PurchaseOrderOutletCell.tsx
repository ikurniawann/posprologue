import {FC} from 'react'
import {PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderDummy
}

const PurchaseOrderOutletCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center'>{po?.outlet.name || '-'}</div>
}

export {PurchaseOrderOutletCell}
