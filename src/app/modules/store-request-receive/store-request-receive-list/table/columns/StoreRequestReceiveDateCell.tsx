import moment from 'moment'
import { FC } from 'react'
import { StoreRequestReceive } from '../../../core/_models'

type Props = {
  po: StoreRequestReceive
}

const StoreRequestReceiveDateCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>
      {po.received_date ? moment(po.received_date).format('DD MMMM yyyy') : '-'}
    </div>
  )
}

export { StoreRequestReceiveDateCell }

