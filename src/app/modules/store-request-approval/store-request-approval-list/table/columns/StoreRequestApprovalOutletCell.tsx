import {FC} from 'react'
import {StoreRequestApproval} from '../../../core/_models'

type Props = {
  po: StoreRequestApproval
}

const StoreRequestApprovalOutletCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center text-nowrap'>{po?.request_value_data?.outlet_name || '-'}</div>
}

export {StoreRequestApprovalOutletCell}
