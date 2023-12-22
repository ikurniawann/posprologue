import moment from 'moment'
import { FC } from 'react'
import { StoreRequestTransfer } from '../../../core/_models'

type Props = {
  data: StoreRequestTransfer
}

const StoreRequestReceiveDateCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-items-center'>
      {data.received_date ? moment(data.received_date).format('DD MMMM yyyy') : '-'}
    </div>
  )
}

export { StoreRequestReceiveDateCell }

