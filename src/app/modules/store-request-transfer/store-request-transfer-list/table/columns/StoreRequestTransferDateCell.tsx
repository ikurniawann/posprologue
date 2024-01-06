import moment from 'moment'
import { FC } from 'react'
import { StoreRequestTransfer } from '../../../core/_models'

type Props = {
  data: StoreRequestTransfer,
}

const StoreRequestTransferDateCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-items-center'>
      {data.transfer_date ? moment(data.transfer_date).format('DD MMMM yyyy') : '-'}
    </div>
  )
}

export { StoreRequestTransferDateCell }

