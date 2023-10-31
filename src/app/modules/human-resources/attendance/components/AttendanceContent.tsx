import { useAttendanceTab } from '../core/TabProvider'
import { DailyPage } from './DailyPage'
import MonthlyPage from './MonthlyPage'

const AttendanceContent = () => {
  const {selectedTab} = useAttendanceTab()
  return (
    <>
      {selectedTab === 0 && <MonthlyPage />}
      {selectedTab === 1 && <DailyPage />}
    </>
  )
}

export { AttendanceContent }

