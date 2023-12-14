import moment from 'moment'
import {FC} from 'react'
import {KpiEmployee} from '../../../core/_models'

type Props = {
  employee: KpiEmployee
}

const EmployeeAccountInfoCell: FC<Props> = ({employee}) => {
  return (
    <div className='d-flex flex-column min-w-150px'>
      <span className='fw-bold'>{employee.full_name}</span>
    </div>
  )
}

export {EmployeeAccountInfoCell}
