import { FC } from 'react'
import { StoreRequestTransfer } from '../../../core/_models'

type Props = {
  data: StoreRequestTransfer
}

const StoreRequestTransferOutletRequestCell: FC<Props> = ({data}) => {
  return <div className='col-auto'>
    <div className='d-flex align-items-center fw-bold'>{data?.outlet_request_name || '-'}</div>
    <div className='d-flex align-items-center'>{data?.pic_request_name || '-'}</div>
  </div>
}

export { StoreRequestTransferOutletRequestCell }

