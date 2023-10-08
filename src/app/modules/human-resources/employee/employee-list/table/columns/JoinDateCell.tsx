import {FC} from 'react'
import { Employee } from '../../../core/_models'

type Props = {
  employee: Employee
}

const JoinDateCell: FC<Props> = ({employee}) => {
  return <div className='d-flex align-items-center'>{employee?.job?.join_date || '-'}</div>
}

export {JoinDateCell}
