import {capitalizeEachWord, capitalizeFirst} from '@/app/utils'
import {FC} from 'react'
import {PurchaseOrderApproval, PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderApproval
}

const PurchaseOrderStatusCell: FC<Props> = ({po}) => {
  const renderStatus = () => {
    let className = 'badge badge-secondary'

    switch (po.status?.toLowerCase()) {
      case 'waiting for approval':
        className = 'badge badge-dark'
        break
      case 'rejected':
        className = 'badge badge-danger'
        break
      case 'approved':
        className = 'badge badge-info'
        break
      case 'in process':
        className = 'badge badge-primary'
        break
      case 'finished':
        className = 'badge badge-success'
        break
      default:
        break
    }

    return <span className={className}>{capitalizeEachWord(po.status || '')}</span>
  }
  return <div className='d-flex align-items-center min-w-150px'>{renderStatus()}</div>
}

export {PurchaseOrderStatusCell}
