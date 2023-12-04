import moment from 'moment'
import {FC} from 'react'
import {Employee} from '../../../core/_models'

type Props = {
  employee: Employee
}

const EmployeeAccountInfoCell: FC<Props> = ({employee}) => {
  return (
    <div className='d-flex flex-column min-w-150px'>
      <span className='fw-bold'>{employee.nickname}</span>
      <span className='text-muted fst-italic'>{employee.email}</span>
      <span className='text-muted fst-italic'>{employee.phone_number}</span>
    </div>
  )
}

export {EmployeeAccountInfoCell}
