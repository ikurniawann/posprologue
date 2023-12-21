import {FC} from 'react'
import {StoreRequest} from '../../../core/_models'

type Props = {
  po: StoreRequest
}

const StoreRequestOutletCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center text-nowrap'>{po?.outlet_request_name || '-'}</div>
}

export {StoreRequestOutletCell}
