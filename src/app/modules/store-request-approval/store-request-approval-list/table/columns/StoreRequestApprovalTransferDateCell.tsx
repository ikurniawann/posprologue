import moment from 'moment'
import { FC } from 'react'
import { StoreRequest } from '../../../core/_models'

type Props = {
  po: StoreRequest
}

const StoreRequestApprovalTransferDateCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>
      {moment(po.transfer_date).format('DD MMMM yyyy')}
    </div>
  )
}

export { StoreRequestApprovalTransferDateCell }

