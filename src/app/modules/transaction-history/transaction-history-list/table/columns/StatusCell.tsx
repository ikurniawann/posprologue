import {capitalizeEachWord} from '@/app/utils'
import {FC} from 'react'
import {TransactionHistory} from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const StatusCell: FC<Props> = ({data}) => {
  const renderStatus = () => {
    let className = 'badge badge-info'

    switch (data?.status_transaction?.toLowerCase()) {
      case 'awaiting payment':
        className = 'badge badge-info'
        break
      case 'partialy paid':
        className = 'badge badge-primary'
        break
      case 'completed':
        className = 'badge badge-success'
        break
      case 'canceled':
        className = 'badge badge-danger'
        break
      default:
        break
    }

    return <span className={className}>{capitalizeEachWord(data?.status_transaction || '')}</span>
  }
  return <div className='d-flex align-items-center text-nowrap'>{renderStatus()}</div>
}

export {StatusCell}
