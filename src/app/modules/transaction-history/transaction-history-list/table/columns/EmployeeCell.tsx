import { FC } from 'react'
import { TransactionHistory } from '../../core/_models'
import { capitalizeEachWord } from '@/app/utils'

type Props = {
  data: TransactionHistory
}

const EmployeeCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{capitalizeEachWord(data?.created_by?.name || '-')}</div>
}

export { EmployeeCell }

