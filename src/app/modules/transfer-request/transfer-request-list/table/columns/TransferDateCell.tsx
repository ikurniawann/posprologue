import {FC} from 'react'
import {Transfer} from '../../../core/_models'
import moment from 'moment'

type Props = {
  data: Transfer
}

const TransferDateCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-items-center'>
      {data.transfer_date ? moment(data.transfer_date).format('DD MMMM yyyy') : '-'}
    </div>
  )
}

export {TransferDateCell}
