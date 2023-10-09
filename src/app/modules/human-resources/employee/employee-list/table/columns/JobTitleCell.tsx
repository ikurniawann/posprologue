import {FC} from 'react'
import { Employee } from '../../../core/_models'

type Props = {
  employee: Employee
}

const JobTitleCell: FC<Props> = ({employee}) => {
  return <div className='d-flex align-items-center'>{employee?.job?.job_name || '-'}</div>
}

export {JobTitleCell}
