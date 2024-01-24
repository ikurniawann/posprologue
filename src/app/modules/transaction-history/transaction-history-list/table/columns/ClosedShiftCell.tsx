import { capitalizeEachWord } from '@/app/utils'
import { FC } from 'react'
import { TransactionHistory } from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const ClosedShiftCell: FC<Props> = ({data}) => {
  const renderStatus = () => {
    let className = 'badge badge-muted text-white'

    if (!data?.is_closed_shift) {
      className = 'badge badge-muted text-white'
    } else {
      className = 'badge badge-success'
    }

    return (
      <span className={className}>
        {capitalizeEachWord(data?.is_closed_shift ? 'Closed' : 'Open')}
      </span>
    )
  }
  return <div className='d-flex align-items-center text-nowrap'>{renderStatus()}</div>
}

export { ClosedShiftCell }

