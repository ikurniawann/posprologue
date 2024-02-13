import moment from 'moment'
import { FC } from 'react'
import { ClosingShiftHistory } from '../../core/_models'

type Props = {
  data: ClosingShiftHistory
}

const OrderDateCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-items-center'>
      {data.created_at ? moment(data.created_at).format('DD MMMM yyyy') : '-'}
    </div>
  )
}

export { OrderDateCell }

