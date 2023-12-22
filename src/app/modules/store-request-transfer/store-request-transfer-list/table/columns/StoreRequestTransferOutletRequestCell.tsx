import { FC } from 'react'
import { StoreRequestTransfer } from '../../../core/_models'

type Props = {
  data: StoreRequestTransfer
}

const StoreRequestTransferOutletRequestCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>{data?.outlet_request_name || '-'}</div>
  )
}

export { StoreRequestTransferOutletRequestCell }

