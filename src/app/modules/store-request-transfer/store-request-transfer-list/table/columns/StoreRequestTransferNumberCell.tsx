import { FC } from 'react'
import { StoreRequestTransfer } from '../../../core/_models'

type Props = {
  data: StoreRequestTransfer
}

const StoreRequestTransferNumberCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.store_request_number || '-'}</div>
}

export { StoreRequestTransferNumberCell }

