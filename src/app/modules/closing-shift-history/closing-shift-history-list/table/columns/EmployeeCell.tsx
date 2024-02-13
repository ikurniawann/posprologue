import { FC } from 'react'
import { ClosingShiftHistory } from '../../core/_models'
import { capitalizeEachWord } from '@/app/utils'

type Props = {
  data: ClosingShiftHistory
}

const EmployeeCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{capitalizeEachWord(data?.created_by?.name || '-')}</div>
}

export { EmployeeCell }

