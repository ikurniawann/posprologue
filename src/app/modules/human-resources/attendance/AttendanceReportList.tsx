import {FC, useState} from 'react'
import Select from 'react-select'
import {PageLink, PageTitle} from '../../../../_metronic/layout/core'
import {
  optionEmployee,
  optionsBrand,
  optionsMonth,
  optionsOutlet,
  optionsSubBrand,
  optionsYear,
} from '../../../utils'
import {Daily} from './Daily'
import Monthly from './Monthly'
import {ListViewProvider} from './core/ListViewProvider'
import {MonthlyQueryRequestProvider, DailyQueryRequestProvider} from './core/QueryRequestProvider'
import {
  MonthlyQueryResponseProvider,
  DailyQueryResponseProvider,
} from './core/QueryResponseProvider'

const AttendanceReportListPage: FC = () => {
  const [activeTab, setActiveTab] = useState<string>('overview')

  const usersBreadcrumbs: Array<PageLink> = [
    {
      title: 'Human Resources',
      path: '',
      isSeparator: false,
      isActive: false,
    },
    {
      title: '',
      path: '',
      isSeparator: true,
      isActive: false,
    },
  ]

  return (
    <>
      <PageTitle breadcrumbs={usersBreadcrumbs}>Attendance</PageTitle>
      <div className='bg-white px-8'>
        <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold'>
          <li className='nav-item mt-2'>
            <a
              onClick={() => setActiveTab('overview')}
              className={`cursor-pointer nav-link text-active-primary ms-0 me-10 py-5 ${
                activeTab === 'overview' ? 'active' : ''
              }`}
            >
              Monthly
            </a>
          </li>
          <li className='nav-item mt-2'>
            <a
              onClick={() => setActiveTab('detail')}
              className={`cursor-pointer nav-link text-active-primary ms-0 me-10 py-5 ${
                activeTab === 'detail' ? 'active' : ''
              }`}
            >
              Daily
            </a>
          </li>
        </ul>
      </div>

      <div className='bg-white p-8 border border-secondary rounded-4 mt-8 mb-8'>
        <div className='d-flex align-items-center'>
          {/* <div>
          <div className='me-4 text-primary fs-3'>
            <span
              className='bi fs-3 bi-chevron-left'
            />
            Back
          </div>
        </div> */}
          <div className='me-4'>
            <Select options={optionsBrand} placeholder='All Brand' />
          </div>
          <div className='me-4'>
            <Select options={optionsSubBrand} placeholder='All Sub Brand' />
          </div>
          <div className='me-4'>
            <Select options={optionsOutlet} placeholder='All Outlet' />
          </div>
          <div className='me-4'>
            <Select options={optionsMonth} placeholder='Select Month' />
          </div>
          <div className='me-4'>
            <Select options={optionsYear} placeholder='Select Year' />
          </div>
          <div className='me-4'>
            <Select options={optionEmployee} placeholder='Select Employee' />
          </div>
          <div className='me-4'>
            <button className='border border-primary py-2 px-6 bg-primary rounded-1 text-white'>
              Search
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'overview' ? <Monthly /> : <Daily />}
    </>
  )
}

const AttendanceReportListWrapper: FC = () => {
  return (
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
  )
}

export default AttendanceReportListWrapper
