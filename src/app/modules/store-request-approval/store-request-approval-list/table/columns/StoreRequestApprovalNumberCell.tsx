import { FC } from 'react'
import { StoreRequestApproval } from '../../../core/_models'

type Props = {
  po: StoreRequestApproval
}

const StoreRequestApprovalNumberCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center text-nowrap'>{po?.request_value_data?.store_request_number || '-'}</div>
}

export { StoreRequestApprovalNumberCell }

