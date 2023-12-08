import moment from 'moment'
import { FC } from 'react'
import { TransactionHistory } from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const OrderDateCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-items-center'>
      {data.created_at ? moment(data.created_at).format('DD MMMM yyyy') : '-'}
    </div>
  )
}

export { OrderDateCell }

