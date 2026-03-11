import {FC} from 'react'
import {Employee} from '../../../core/_models'
import {EmployeeImageCell} from './EmployeeImageCell'

type Props = {
  employee: Employee
}

const FullnameCell: FC<Props> = ({employee}) => {
  return (
    <div className='d-flex align-items-center'>
      <EmployeeImageCell data={employee?.url_profile_picture ?? ''} />
      <div className='d-flex flex-column ms-3'>
        <span className='fw-bold text-dark'>{employee?.fullname || '-'}</span>
        <span className='text-muted fs-7'>{employee?.email || '-'}</span>
      </div>
    </div>
  )
}

export {FullnameCell}
