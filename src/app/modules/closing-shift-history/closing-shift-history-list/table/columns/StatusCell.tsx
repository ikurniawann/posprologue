import { capitalizeEachWord } from '@/app/utils'
import { FC } from 'react'
import { ClosingShiftHistory } from '../../core/_models'

type Props = {
  data: ClosingShiftHistory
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
      default:
        break
    }

    return <span className={className}>{capitalizeEachWord(data?.status_transaction || '')}</span>
  }
  return <div className='d-flex align-items-center text-nowrap'>{renderStatus()}</div>
}

export { StatusCell }

