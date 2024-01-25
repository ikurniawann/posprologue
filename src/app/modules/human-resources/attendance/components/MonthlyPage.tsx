import { KTCard } from '@/_metronic/helpers'
import { AttendanceReportListSearchComponent } from '../monthly-list/components/header/AttendanceReportListSearchComponent'
import { AttendanceReportMonthlyTable } from '../monthly-list/table/AttendanceReportMonthlyListTable'
import FilterMonthly from './FilterMonthly'
import { RevenueSharingChart } from './RevenueSharingChart'

const MonthlyPage = () => {
  return (
    <>
      <FilterMonthly />
      {/* <div className='mt-8'>
        <h4>Summary Information</h4>
        <div className='d-flex flex-row gap-4'>
          <div className='flex-fill'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='bank'
              color='dark'
              iconColor='white'
              title='Rp 346.500.000'
              titleColor='white'
              descriptionColor='white'
              description='Average '
            />
          </div>
          <div className='flex-fill'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='briefcase'
              color='success'
              iconColor='white'
              title='Rp 260.330.578,51'
              titleColor='white'
              descriptionColor='white'
              description='Services'
            />
          </div>
          <div className='flex-fill'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='chart-pie-simple'
              color='warning'
              iconColor='white'
              title='Rp 2.603.305.785,12'
              titleColor='white'
              descriptionColor='white'
              description='Revenue After Taxes Services'
            />
          </div>
        </div>
      </div> */}

      {/* <div className='row g-5 g-xl-8'>
        <div className='col-xl-12'>
          <RevenueSharingChart
            className='area-wib shadow-wit mb-5'
            color='info'
            title='Attendance Trends'
            series={[
              {
                name: 'Actual Working Hours',
                data: [70, 135, 17, 140, 160, 100],
              },
              {
                name: 'Target Working Hours',
                data: [160, 160, 160, 160, 160, 160],
              },
            ]}
            categories={['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']}
            total={622}
          />
        </div>
      </div> */}

      {/* <div className='row g-5 g-xl-8 pt-10'>
        <div className='col-xl-12'>
          <TablesMonthly className='mb-5 mb-xl-8' />
        </div>
      </div> */}

      <div className='row g-5 g-xl-8'>
        <div className='col-xl-12'>
          <KTCard>
            <div className='card-header border-0 pt-6'>
              <AttendanceReportListSearchComponent />
            </div>
            <AttendanceReportMonthlyTable />
          </KTCard>
        </div>
      </div>
    </>
  )
}

export default MonthlyPage
