import moment from 'moment'
import {FC} from 'react'
import {StoreRequest} from '../../../core/_models'

type Props = {
  po: StoreRequest
}

const StoreRequestApprovalRequestDateCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>
      {moment(po.request_date).format('DD MMMM yyyy')}
    </div>
  )
}

export {StoreRequestApprovalRequestDateCell}
