import { FC } from 'react'
import { StoreRequest } from '../../../core/_models'

type Props = {
  po: StoreRequest
}

const StoreRequestNumberCell: FC<Props> = ({po}) => {
  return <div className='d-flex align-items-center text-nowrap'>{po?.store_request_number || '-'}</div>
}

export { StoreRequestNumberCell }

