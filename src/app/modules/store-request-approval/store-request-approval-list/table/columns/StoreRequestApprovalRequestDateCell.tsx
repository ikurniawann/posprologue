import moment from 'moment'
import { FC } from 'react'
import { StoreRequestApproval } from '../../../core/_models'

type Props = {
  po: StoreRequestApproval
}

const StoreRequestApprovalRequestDateCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>
      {po.request_value_data?.request_date
        ? moment(po.request_value_data?.request_date).format('DD MMMM yyyy')
        : '-'}
    </div>
  )
}

export { StoreRequestApprovalRequestDateCell }

