import moment from 'moment'
import {FC} from 'react'
import {KpiEmployee} from '../../../core/_models'

type Props = {
  employee: KpiEmployee
}

const JoinDateCell: FC<Props> = ({employee}) => {
  return (
    <div className='d-flex align-items-center min-w-150px'>
      {moment(employee?.job?.join_date).format('DD MMMM yyyy') || '-'}
    </div>
  )
}

export {JoinDateCell}
