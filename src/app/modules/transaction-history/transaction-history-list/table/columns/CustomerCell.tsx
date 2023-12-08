import { FC } from 'react'
import { TransactionHistory } from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const CustomerCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.customer_name || '-'}</div>
}

export { CustomerCell }

