import moment from 'moment'
import {FC} from 'react'
import {Employee} from '../../../core/_models'

type Props = {
  employee: Employee
}

const JoinDateCell: FC<Props> = ({employee}) => {
  return (
    <div className='d-flex flex-column min-w-150px'>
    <span className='fw-bold'>{employee.outlet?.outlet_name || ''}</span>
    <span className='text-muted fst-italic'>{moment(employee?.job?.join_date).format('DD MMMM yyyy') || '-'}</span>
  </div>
  )
}

export {JoinDateCell}
