import { FC } from 'react'
import { StoreRequest } from '../../../core/_models'

type Props = {
  po: StoreRequest
}

const StoreRequestApprovalNumberCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center text-nowrap'>{po?.transfer_number || '-'}</div>
}

export { StoreRequestApprovalNumberCell }

