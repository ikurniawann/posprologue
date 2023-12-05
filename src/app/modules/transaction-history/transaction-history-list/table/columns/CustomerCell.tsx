import { FC } from 'react'
import { Transfer } from '../../core/_models'

type Props = {
  data: Transfer
}

const CustomerCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.pic_request_name || '-'}</div>
}

export { CustomerCell }

