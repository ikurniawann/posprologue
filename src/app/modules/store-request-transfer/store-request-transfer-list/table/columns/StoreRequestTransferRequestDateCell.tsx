import moment from 'moment'
import { FC } from 'react'
import { StoreRequestTransfer } from '../../../core/_models'

type Props = {
  data: StoreRequestTransfer
}

const StoreRequestTransferRequestDateCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-items-center'>
      {data.request_date ? moment(data.request_date).format('DD MMMM yyyy') : '-'}
    </div>
  )
}

export { StoreRequestTransferRequestDateCell }

