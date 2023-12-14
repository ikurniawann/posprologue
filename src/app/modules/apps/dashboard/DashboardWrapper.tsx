/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC, useEffect } from 'react'
import { useIntl } from 'react-intl'

import { BarChart } from '@/_metronic/partials/content/chart/BarChart'
import { PageTitle } from '../../../../_metronic/layout/core'
import { AccountMovable } from './components/AccountMovable'
import { AccountPayable } from './components/AccountPayable'
import { InventoryAsset } from './components/InventoryAsset'
import { InventoryCategory } from './components/InventoryCategory'
import { InventoryRestock } from './components/InventoryRestorck'
import { TopEmployees } from './components/TopEmployee'
import { QueryResponseProvider, useQueryResponseData } from '@/app/modules/report-trend-analysis/core/QueryResponseProvider'
import { QueryRequestProvider, useQueryRequest } from '@/app/modules/report-trend-analysis/core/QueryRequestProvider'
import { QueryResponseProvider as RatingQueryResponseProvider, useQueryResponseData as useRatingQueryResponseData } from '@/app/modules/rating-by-therapist/core/QueryResponseProvider'
import { QueryRequestProvider as RatingQueryRequestProvider, useQueryRequest as userRatingQueryRequest } from '@/app/modules/rating-by-therapist/core/QueryRequestProvider'

const DashboardPage: FC = () => {
  const {updateState} = useQueryRequest()
  const data = useQueryResponseData()
  const currentDate = new Date()
  const arrayMonth = [(currentDate.getMonth() - 4).toString(), (currentDate.getMonth() - 3).toString(), (currentDate.getMonth() - 2).toString(), (currentDate.getMonth() - 1).toString(), (currentDate.getMonth()).toString(), (currentDate.getMonth() + 1).toString()]

  useEffect(() => {
    updateState({
      month: arrayMonth
    })
  }, [])

  return (
    <>
      {/* begin::Row */}
      <div className='row g-5 g-xl-10 mb-5 mb-xl-10'>
        {/* begin::Col */}
        <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-3'>
          <BarChart
            className='area-wib shadow-wit'
            color='primary'
            title='Sales'
            series={[
              {
                name: 'Sales',
                data: data?.trend_transaction?.map((item) => item.total_sales),
              },
            ]}
            categories={data?.trend_transaction?.map((item) => item.month?.split("2023")[0].substring(0, 3).trim())}
            total={data?.summary_trend?.sales}
          />
        </div>
        {/* end::Col */}

        {/* begin::Col */}
        <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-3'>
          <BarChart
            className='area-wib shadow-wit'
            color='success'
            title='Treatmens'
            series={[
              {
                name: 'Quantity',
                data: data?.trend_product?.map((item) => item.total_qty),
              },
            ]}
            categories={data?.trend_product?.map((item) => item.month?.split("2023")[0].substring(0, 3).trim())}
            total={data?.summary_trend?.product}
            isCurrency={false}
          />
        </div>
        {/* end::Col */}

        {/* begin::Col */}
        <div className='col-12 mb-md-5 mb-xl-3'>
          <TopEmployees className='card-xxl-stretch mb-3 mb-xl-8' />
        </div>
        {/* end::Col */}

        {/* begin::Col */}
        {/* <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-3 mt-0'>
          <AccountPayable />
        </div> */}
        {/* end::Col */}

        {/* begin::Col */}
        {/* <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-3 mt-0'>
          <AccountMovable />
        </div> */}
        {/* end::Col */}

        {/* <div className='col-4 mb-md-5 mb-xl-3'> */}
          {/* begin::Col */}
          {/* <InventoryAsset
            className='card-xl mb-xl-8 shadow-wit-2'
            // className='card-xl-stretch mb-xl-8'
            svgIcon='chart-simple'
            color='white'
            iconColor='primary'
            title='Rp 500.000.000'
            description='Inventory Asset'
          />
          <InventoryCategory className='mb-5 mb-xl-10 shadow-wit-2' /> */}
          {/*   end::Col */}
        {/* </div> */}
        {/* <div className='col-8 mb-md-5 mb-xl-3'>
          <InventoryRestock className='card-xxl-stretch mb-3 mb-xl-8 shadow-wit-2' />
        </div> */}
      </div>
      {/* end::Row */}
    </>
  )
}
const DashboardWrapper: FC = () => {
  const intl = useIntl()
  return (
    <>
      <RatingQueryRequestProvider>
        <QueryRequestProvider>
          <RatingQueryResponseProvider>
            <QueryResponseProvider>
              <PageTitle breadcrumbs={[]}>{intl.formatMessage({id: 'MENU.HOME'})}</PageTitle>
              <DashboardPage />
            </QueryResponseProvider>
          </RatingQueryResponseProvider>
        </QueryRequestProvider>
      </RatingQueryRequestProvider>
    </>
  )
}

export { DashboardWrapper }