import {FC} from 'react'
import { KpiEmployee } from '../../../core/_models'

type Props = {
  employee: KpiEmployee
}

const JobTitleCell: FC<Props> = ({employee}) => {
  return <div className='d-flex align-items-center'>{employee?.job?.job_name || '-'}</div>
}

export {JobTitleCell}
