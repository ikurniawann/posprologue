import { FC } from 'react'
import { Transfer } from '../../../core/_models'

type Props = {
  data: Transfer
}

const TransferNumberCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.transfer_number || '-'}</div>
}

export { TransferNumberCell }

