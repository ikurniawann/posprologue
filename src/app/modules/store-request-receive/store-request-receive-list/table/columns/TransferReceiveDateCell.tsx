import {FC} from 'react'
import {Transfer} from '../../../core/_models'
import moment from 'moment'

type Props = {
  data: Transfer
}

const TransferReceivedDateCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-items-center'>
      {data.received_date ? moment(data.received_date).format('DD MMMM yyyy') : '-'}
    </div>
  )
}

export {TransferReceivedDateCell}
