import { FC } from 'react'
import { TransactionHistory } from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const EmployeeCell: FC<Props> = ({data}) => {
  // return <div className='d-flex align-data-center'>{data?.employee_name || '-'}</div>
  return <div className='d-flex align-data-center'>-</div>
}

export { EmployeeCell }

