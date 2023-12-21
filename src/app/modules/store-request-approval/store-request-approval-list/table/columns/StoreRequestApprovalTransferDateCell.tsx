import moment from 'moment'
import { FC } from 'react'
import { StoreRequestApproval } from '../../../core/_models'

type Props = {
  po: StoreRequestApproval
}

const StoreRequestApprovalTransferDateCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>
      {po.request_value_data?.due_date_receive
        ? moment(po.request_value_data?.due_date_receive).format('DD MMMM yyyy')
        : '-'}
    </div>
  )
}

export { StoreRequestApprovalTransferDateCell }

