// import { RevenueListWrapper } from './users-list/RevenueList'

import { KTCard } from '@/_metronic/helpers'
import { AttendanceReportListSearchComponent } from './daily-list/components/header/AttendanceReportListSearchComponent'
import { AttendanceReportDailyTable } from './daily-list/table/AttendanceReportDailyListTable'

const Daily = () => {
  return (
    <div className='row g-5 g-xl-8'>
      <div className='col-xl-12'>
        <KTCard>
          <div className='card-header border-0 pt-6'>
            <AttendanceReportListSearchComponent />
          </div>
          <AttendanceReportDailyTable />
        </KTCard>
      </div>
    </div>
  )
}

export { Daily }

