import { FC } from 'react'
import { TransactionHistory } from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const IdTransactionCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.transaction_number || '-'}</div>
}

export { IdTransactionCell }

