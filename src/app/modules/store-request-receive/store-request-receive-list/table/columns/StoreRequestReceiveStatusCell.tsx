import {capitalizeEachWord} from '@/app/utils'
import {FC} from 'react'
import {StoreRequestReceive} from '../../../core/_models'

type Props = {
  po: StoreRequestReceive
}

const StoreRequestReceiveStatusCell: FC<Props> = ({po}) => {
  const renderStatus = () => {
    let className = 'badge badge-secondary'

    switch (po.status_store_request?.toLowerCase()) {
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

    return <span className={className}>{capitalizeEachWord(po.status_store_request || '')}</span>
  }
  return <div className='d-flex align-items-center text-nowrap'>{renderStatus()}</div>
}

export {StoreRequestReceiveStatusCell}
