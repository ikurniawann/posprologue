import { FC } from 'react'
import { ClosingShiftHistory } from '../../core/_models'

type Props = {
  data: ClosingShiftHistory
}

const CustomerCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.customer_name || '-'}</div>
}

export { CustomerCell }

