import { FC } from 'react'
import { StoreRequestReceive } from '../../../core/_models'

type Props = {
  po: StoreRequestReceive
}

const StoreRequestReceiveNumberCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center text-nowrap'>{po?.store_request_number || '-'}</div>
}

export { StoreRequestReceiveNumberCell }

