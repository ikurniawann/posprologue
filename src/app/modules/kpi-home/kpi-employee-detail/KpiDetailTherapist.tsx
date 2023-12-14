import { BarChart } from '@/_metronic/partials/content/chart/BarChart'
import { ChartHorizontal } from '../components/ChartHorizontal'
import { ProfileHeader } from '../components/ProfileHeader'
import { FC } from 'react'
import { DetailResponseProvider, useDetailResponse, useDetailResponseData } from '@/app/modules/kpi-home/core/DetailResponseProvider'
import { DetailResponseProvider as EmployeeDetailResponseProvider, useDetailResponse as useEmployeeDetailResponse } from '@/app/modules/human-resources/employee/core/DetailResponseProvider'
import { AchievementSummary } from '@/app/modules/kpi-home/components/AchievementSummary'
import { formatRupiah } from '@/app/utils'
import { FormattedNumber } from 'react-intl'
import { DetailRequestProvider } from '@/app/modules/kpi-home/core/DetailRequestProvider'
import { RevenueStreamRequestProvider } from '@/app/modules/kpi-home/core/RevenueStreamRequestProvider'
import { RevenueStreamOutletResponseProvider, useRevenueStreamOutletResponseData } from '@/app/modules/kpi-home/core/RevenueStreamOutletResponseProvider'
import { RevenueStreamCityResponseProvider, useRevenueStreamCityResponseData } from '@/app/modules/kpi-home/core/RevenueStreamCityResponseProvider'
import { RevenueStreamAreaResponseProvider, useRevenueStreamAreaResponseData } from '@/app/modules/kpi-home/core/RevenueStreamAreaResponseProvider'
import { RevenueStreamRatingResponseProvider, useRevenueStreamRatingResponseData } from '@/app/modules/kpi-home/core/RevenueStreamRatingResponseProvider'
import { KpiRevenueStream } from '@/app/modules/kpi-home/core/_models'

const KpiDetailTherapist = () => {
  const kpiData = useDetailResponseData()
  const employeeData = useEmployeeDetailResponse()
  const revenueStreamOutlet = useRevenueStreamOutletResponseData()
  const revenueStreamCity = useRevenueStreamCityResponseData()
  const revenueStreamArea = useRevenueStreamAreaResponseData()
  const revenueStreamRating = useRevenueStreamRatingResponseData()

  return (
    <>
      <div className='app-container  container-xxxl '>
        <div className='row g-5 g-xl-8'>
          <ProfileHeader
            nama={employeeData.data?.fullname}
            jabatan={employeeData.data?.job?.job_name}
            targetPersen={kpiData?.summary_sales_achievement?.completion_rate?.origin}
            foto={employeeData?.data?.url_profile_picture}
            brand={employeeData?.data?.outlet?.brand_name}
            outlet={employeeData.data?.outlet?.outlet_name}
            target_sales={kpiData?.summary_sales_achievement?.sales_target || 0}
            actual_sales={kpiData?.summary_sales_achievement?.actual_sales || 0}
          />
        </div>

        <div className='row g-5 g-xl-8'>
          <div className='col-xl-4'>
            <AchievementSummary
              className='primary shadow-wit'
              chartColor='primary'
              chartHeight='250'
              title='Sales Achievement'
              subTitle='Compared to your target'
              bar={kpiData?.summary_sales_achievement?.completion_rate?.origin}
              actual={`Rp. ${formatRupiah(kpiData?.summary_sales_achievement?.actual_sales as number || 0)}`}
              target={`Rp. ${formatRupiah(kpiData?.summary_sales_achievement?.sales_target as number || 0)}`}
            />
          </div>

          <div className='col-xl-4'>
            <AchievementSummary
              className='info shadow-wit'
              chartColor='info'
              chartHeight='250'
              title='Treatment Achievement'
              subTitle='Compared to your target'
              bar={kpiData?.summary_treatment_achievement?.completion_rate?.origin}
              actual={formatRupiah(kpiData?.summary_treatment_achievement?.actual_treatment as number || 0)}
              target={formatRupiah(kpiData?.summary_treatment_achievement?.treatment_target as number || 0)}
            />
          </div>

          <div className='col-xl-4'>
            <AchievementSummary
              className='success shadow-wit'
              chartColor='success'
              chartHeight='250'
              title='Working Hour'
              subTitle='Compared to your target'
              bar={kpiData?.summary_working_hour?.completion_rate?.origin}
              actual={kpiData?.summary_working_hour?.actual_working_hour + ' hour'}
              target={kpiData?.summary_working_hour?.target_working_hour + ' hour'}
            />
          </div>
        </div>

        <div className='row g-5 g-xl-8'>
          <div className='col-xl-12'>
            <BarChart
              className='shadow-wit mb-5'
              color='info'
              title='Actual vs Target (Sales)'
              subtitle=''
              height='400px'
              series={[
                {
                  name: 'Actual Sales',
                  data: kpiData?.monthly_sales_and_treatment?.map((item) => item.actual_sales),
                },
                {
                  name: 'Sales Target',
                  data: kpiData?.monthly_sales_and_treatment?.map((item) => item.sales_target),
                },
              ]}
              categories={kpiData?.monthly_sales_and_treatment?.map((item) => item.month_value)}
              total={kpiData?.summary_sales_achievement?.actual_sales}
            />
          </div>
        </div>

        <div className='row g-5 g-xl-8'>
          <div className='col-xl-12'>
            <BarChart
              className='shadow-wit mb-5'
              color='info'
              title='Actual vs Target (Treatment)'
              subtitle=''
              height='400px'
              isCurrency={false}
              series={[
                {
                  name: 'Actual Treatment',
                  data: kpiData?.monthly_sales_and_treatment?.map((item) => item.actual_treatment),
                },
                {
                  name: 'Treatment Target',
                  data: kpiData?.monthly_sales_and_treatment?.map((item) => item.treatment_target),
                },
              ]}
              categories={kpiData?.monthly_sales_and_treatment?.map((item) => item.month_value)}
              total={kpiData?.summary_treatment_achievement?.actual_treatment}
            />
          </div>
        </div>

        <div className='row g-5 g-xl-8 pt-10'>
          <div className='col-xl-6'>
            <ChartHorizontal data={revenueStreamOutlet} className='card-flush' category='Outlet' />
          </div>
          <div className='col-xl-6'>
            <ChartHorizontal data={revenueStreamCity} className='card-flush' category='City' />
          </div>
        </div>

        <div className='row g-5 g-xl-8 pt-10'>
          <div className='col-xl-9'>
            <ChartHorizontal data={revenueStreamArea} className='card-flush' category='Area' />
          </div>
          <div className='col-xl-3'>
            <div className='card card-flush h-xl-100'>
              <div className='card-header pt-7'>
                <h3 className='card-title align-items-start flex-column'>
                  <span className='card-label fw-bold text-gray-800'>Ratings</span>

                  <span className='text-gray-400 mt-1 fw-semibold fs-6'>Total {revenueStreamRating?.reduce((acc, val) => acc + val.qty, 0)} Transaction</span>
                </h3>
              </div>

              <div className='card-body pt-3 pb-4'>
                <div className='table-responsive'>
                  <table className='table table-row-dashed align-middle gs-0 gy-4 my-0'>
                    <thead>
                      <tr className='fs-7 fw-bold text-gray-500 border-bottom-0'>
                        <th className='p-0 min-w-100px'></th>
                        <th className='p-0 min-w-100px'></th>
                        <th className='p-0 w-75px'></th>
                      </tr>
                    </thead>

                    <tbody>
                      {
                        revenueStreamRating ? revenueStreamRating?.map((item) => (
                          <tr>
                            <td className='float-end text-end border-0'>
                              <div className='rating'>
                                <div className={`rating-label ${item?.rating >= 1 ? 'checked' : ''}`}>
                                  <i className='ki-duotone ki-star fs-6'></i>{' '}
                                </div>
                                <div className={`rating-label ${item?.rating >= 2 ? 'checked' : ''}`}>
                                  <i className='ki-duotone ki-star fs-6'></i>{' '}
                                </div>
                                <div className={`rating-label ${item?.rating >= 3 ? 'checked' : ''}`}>
                                  <i className='ki-duotone ki-star fs-6'></i>{' '}
                                </div>
                                <div className={`rating-label ${item?.rating >= 4 ? 'checked' : ''}`}>
                                  <i className='ki-duotone ki-star fs-6'></i>{' '}
                                </div>
                                <div className={`rating-label ${item?.rating >= 5 ? 'checked' : ''}`}>
                                  <i className='ki-duotone ki-star fs-6'></i>{' '}
                                </div>
                              </div>

                              <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                {item?.rating} Stars Rating
                              </span>
                            </td>
                            <td className='text-end'>
                              <a
                                href='#'
                                className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                              >
                                {item?.qty}
                              </a>
                            </td>

                            {/* <td className='text-end'>
                              <a
                                href='#'
                                className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                              >
                                <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                              </a>
                            </td> */}
                          </tr>
                        )) : ''
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

const KpiDetailTherapistWrapper: FC = () => {
  return (
    <DetailRequestProvider>
      <RevenueStreamRequestProvider>
        <RevenueStreamOutletResponseProvider>
          <RevenueStreamCityResponseProvider>
            <RevenueStreamAreaResponseProvider>
              <RevenueStreamRatingResponseProvider>
                <EmployeeDetailResponseProvider>
                  <DetailResponseProvider>
                    <KpiDetailTherapist />
                  </DetailResponseProvider>
                </EmployeeDetailResponseProvider>
              </RevenueStreamRatingResponseProvider>
            </RevenueStreamAreaResponseProvider>
          </RevenueStreamCityResponseProvider>
        </RevenueStreamOutletResponseProvider>
      </RevenueStreamRequestProvider>
    </DetailRequestProvider>
  )
}

export default KpiDetailTherapistWrapper
