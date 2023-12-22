import moment from 'moment'
import {FC} from 'react'
import {StoreRequestReceive} from '../../../core/_models'

type Props = {
  po: StoreRequestReceive
}

const StoreRequestReceiveTransferDateCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>
      {po.transfer_date ? moment(po.transfer_date).format('DD MMMM yyyy') : '-'}
    </div>
  )
}

export {StoreRequestReceiveTransferDateCell}
