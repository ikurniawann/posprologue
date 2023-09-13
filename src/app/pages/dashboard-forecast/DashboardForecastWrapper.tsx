/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useEffect, useLayoutEffect} from 'react'
import {PageTitle, useLayout} from '../../../_metronic/layout/core'

import {ChartsWidget1} from '../../../_metronic/partials/widgets'

const DashboardForecastPage: FC = () => {
  return (
    <>
      {/* begin::Row */}
      <div className='row g-5 g-xl-10 mb-5 mb-xl-10'>
        {/* begin::Col */}
        <div className='col-12 mb-md-5 mb-xl-10'>
          <ChartsWidget1 className='card-xl-stretch mb-xl-8' />
        </div>
        {/* end::Col */}
      </div>
      {/* end::Row */}
    </>
  )
}

const DashboardForecastWrapper: FC = () => {
  //   const intl = useIntl()
  const {config, updateConfig} = useLayout()

  useLayoutEffect(() => {
    updateConfig({
      ...config,
      app: {
        ...config.app,
        toolbar: {
          ...config.app?.toolbar,
          daterangepickerButton: false,
          filterButton: false,
          primaryButton: false,
        },
      },
    })
  }, [])

  return (
    <>
      <PageTitle breadcrumbs={[]}>Sales vs Forecast</PageTitle>
      <DashboardForecastPage />
    </>
  )
}

export {DashboardForecastWrapper}
