import { FC } from 'react'
import { Transfer } from '../../../core/_models'

type Props = {
  data: Transfer
}

const TransferOutletDestinationCell: FC<Props> = ({data}) => {
  return <div className='col-auto'>
    <div className='d-flex align-items-center fw-bold'>{data?.outlet_destination_name || '-'}</div>
    <div className='d-flex align-items-center mt-4'>{data?.pic_destination_name || '-'}</div>
  </div>
}

export { TransferOutletDestinationCell }

