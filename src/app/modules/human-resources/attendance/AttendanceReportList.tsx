import { FC } from 'react'
import { AttendanceContent } from './components/AttendanceContent'
import { AttendanceHeader } from './components/AttendanceHeader'
import { DailyQueryRequestProvider } from './core/DailyQueryRequestProvider'
import { DailyQueryResponseProvider } from './core/DailyQueryResponseProvider'
import { ListViewProvider } from './core/ListViewProvider'
import { MonthlyQueryRequestProvider } from './core/QueryRequestProvider'
import { MonthlyQueryResponseProvider } from './core/QueryResponseProvider'
import { TabProvider } from './core/TabProvider'

const AttendanceReportListPage: FC = () => {
  return (
    // <>
    //   <div className='bg-white px-8'>
    //     <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold'>
    //       <li className='nav-item mt-2'>
    //         <a
    //           onClick={() => setActiveTab('overview')}
    //           className={`cursor-pointer nav-link text-active-primary ms-0 me-10 py-5 ${
    //             activeTab === 'overview' ? 'active' : ''
    //           }`}
    //         >
    //           Monthly
    //         </a>
    //       </li>
    //       <li className='nav-item mt-2'>
    //         <a
    //           onClick={() => setActiveTab('detail')}
    //           className={`cursor-pointer nav-link text-active-primary ms-0 me-10 py-5 ${
    //             activeTab === 'detail' ? 'active' : ''
    //           }`}
    //         >
    //           Daily
    //         </a>
    //       </li>
    //     </ul>
    //   </div>

    // <div className='bg-white p-8 border border-secondary rounded-4 mt-8 mb-8'>
    //   <div className='d-flex align-items-center'>
    //     {/* <div>
    //     <div className='me-4 text-primary fs-3'>
    //       <span
    //         className='bi fs-3 bi-chevron-left'
    //       />
    //       Back
    //     </div>
    //   </div> */}
    //     <div className='me-4'>
    //       <Select options={optionsBrand} placeholder='All Brand' />
    //     </div>
    //     <div className='me-4'>
    //       <Select options={optionsSubBrand} placeholder='All Sub Brand' />
    //     </div>
    //     <div className='me-4'>
    //       <Select options={optionsOutlet} placeholder='All Outlet' />
    //     </div>
    //     <div className='me-4'>
    //       <Select options={optionsMonth} placeholder='Select Month' />
    //     </div>
    //     <div className='me-4'>
    //       <Select options={optionsYear} placeholder='Select Year' />
    //     </div>
    //     <div className='me-4'>
    //       <Select options={optionEmployee} placeholder='Select Employee' />
    //     </div>
    //     <div className='me-4'>
    //       <button className='border border-primary py-2 px-6 bg-primary rounded-1 text-white'>
    //         Search
    //       </button>
    //     </div>
    //   </div>
    // </div>

    //   {activeTab === 'overview' ? <Monthly /> : <Daily />}
    // </>
    <>
      <AttendanceHeader />
      <AttendanceContent />
    </>
  )
}

const AttendanceReportListWrapper: FC = () => {
  return (
    <TabProvider>
      <MonthlyQueryRequestProvider>
        <DailyQueryRequestProvider>
          <MonthlyQueryResponseProvider>
            <DailyQueryResponseProvider>
              <ListViewProvider>
                <AttendanceReportListPage />
              </ListViewProvider>
            </DailyQueryResponseProvider>
          </MonthlyQueryResponseProvider>
        </DailyQueryRequestProvider>
      </MonthlyQueryRequestProvider>
    </TabProvider>
  )
}

export default AttendanceReportListWrapper
