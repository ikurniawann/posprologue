import moment from 'moment'
import {FC} from 'react'
import {Employee} from '../../../core/_models'

type Props = {
  employee: Employee
}

const JoinDateCell: FC<Props> = ({employee}) => {
  const date = employee?.job?.join_date ? moment(employee.job.join_date).format('D MMMM YYYY') : '-'
  return <span className='text-gray-800'>{date}</span>
}

export {JoinDateCell}
