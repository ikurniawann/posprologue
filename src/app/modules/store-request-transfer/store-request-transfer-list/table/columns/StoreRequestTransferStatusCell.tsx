import { capitalizeEachWord } from '@/app/utils'
import { FC } from 'react'
import { StoreRequestTransfer } from '../../../core/_models'

type Props = {
  data: StoreRequestTransfer
}

const StoreRequestTransferStatusCell: FC<Props> = ({data}) => {
  const renderStatus = () => {
    let className = 'badge badge-secondary'

    switch (data?.status_store_request?.toLowerCase()) {
      case 'request':
        className = 'badge badge-dark'
        break
      case 'rejected':
        className = 'badge badge-danger'
        break
      case 'draft request':
        className = 'badge badge-secondary'
        break
      case 'draft transfer':
        className = 'badge badge-secondary'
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

    return <span className={className}>{capitalizeEachWord(data?.status_store_request || '')}</span>
  }
  return <div className='d-flex align-items-center text-nowrap'>{renderStatus()}</div>
}

export { StoreRequestTransferStatusCell }

