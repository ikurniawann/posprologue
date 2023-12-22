import { FC } from 'react'
import { StoreRequestReceive } from '../../../core/_models'

type Props = {
  po: StoreRequestReceive
}

const StoreRequestReceiveOutletCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>{po?.outlet_request_name || '-'}</div>
  )
}

export { StoreRequestReceiveOutletCell }

