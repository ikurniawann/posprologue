import { FC } from 'react'
import { ClosingShiftHistory } from '../../core/_models'

type Props = {
  data: ClosingShiftHistory
}

const IdTransactionCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.transaction_number || '-'}</div>
}

export { IdTransactionCell }

