import { FC } from 'react'
import { AttendanceReportListSearchComponent } from './AttendanceReportListSearchComponent'

type Props = {
  show: boolean
  closeModal: () => void
  outlet_id: string | undefined
  onSuccess: () => void
}

const AttendanceReportListHeader: FC = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <AttendanceReportListSearchComponent />
      {/* <div className='card-toolbar'>
        <AssistanceTherapistListToolbar />
      </div> */}
    </div>
  )
}

export { AttendanceReportListHeader }

