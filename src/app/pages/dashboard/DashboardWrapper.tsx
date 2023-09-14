/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useLayoutEffect} from 'react'
import {useIntl} from 'react-intl'
import {PageTitle, useLayout} from '../../../_metronic/layout/core'

import {MonthlyTransaction} from '../../../_metronic/partials/widgets/dashboard/MonthlyTransaction'
import {MonthlyQtyTransaction} from '../../../_metronic/partials/widgets/dashboard/MonthlyQtyTransaction'
import {AccountPayable} from '../../../_metronic/partials/widgets/dashboard/AccountPayable'
import {AccountMovable} from '../../../_metronic/partials/widgets/dashboard/AccountMovable'
import {TopEmployees} from '../../../_metronic/partials/widgets/dashboard/TopEmployee'
import {InventoryAsset} from '../../../_metronic/partials/widgets/dashboard/InventoryAsset'
import {InventoryCategory} from '../../../_metronic/partials/widgets/dashboard/InventoryCategory'
import {InventoryRestock} from '../../../_metronic/partials/widgets/dashboard/InventoryRestorck'

const DashboardPage: FC = () => {
  const {config, updateConfig} = useLayout()

  useLayoutEffect(() => {
    updateConfig({
      ...config,
      app: {
        ...config.app,
        toolbar: {
          ...config.app?.toolbar,
          daterangepickerButton: true,
          filterButton: true,
          primaryButton: false,
        },
        sidebar: {
          ...config.app?.sidebar,
          default: {
            ...config.app?.sidebar?.default,
            minimize: {
              ...config.app?.sidebar?.default?.minimize,
              desktop: {
                ...config.app?.sidebar?.default?.minimize?.desktop,
                default: true,
              },
            },
          },
        },
      },
    })
  }, [])
  return (
    <>
      {/* begin::Row */}
      <div className='row g-5 g-xl-10 mb-5 mb-xl-10'>
        {/* begin::Col */}
        <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-3'>
          <MonthlyTransaction className='col-12' />
        </div>
        {/* end::Col */}

        {/* begin::Col */}
        <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-3'>
          <MonthlyQtyTransaction className='col-12' />
        </div>
        {/* end::Col */}

        {/* begin::Col */}
        <div className='col-12 mb-md-5 mb-xl-3'>
          <TopEmployees className='card-xxl-stretch mb-3 mb-xl-8' />
        </div>
        {/* end::Col */}

        {/* begin::Col */}
        <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-3 mt-0'>
          <AccountPayable />
        </div>
        {/* end::Col */}

        {/* begin::Col */}
        <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-3 mt-0'>
          <AccountMovable />
        </div>
        {/* end::Col */}

        <div className='col-4 mb-md-5 mb-xl-3'>
          {/* begin::Col */}
          <InventoryAsset
            className='card-xl mb-xl-8'
            // className='card-xl-stretch mb-xl-8'
            svgIcon='chart-simple'
            color='white'
            iconColor='primary'
            title='Rp500M'
            description='Inventory Asset'
          />
          <InventoryCategory className='mb-5 mb-xl-10' />
          {/*   end::Col */}
        </div>
        <div className='col-8 mb-md-5 mb-xl-3'>
          <InventoryRestock className='card-xxl-stretch mb-3 mb-xl-8' />
        </div>
      </div>
      {/* end::Row */}
    </>
  )
}
const DashboardWrapper: FC = () => {
  const intl = useIntl()
  return (
    <>
      <PageTitle breadcrumbs={[]}>{intl.formatMessage({id: 'MENU.HOME'})}</PageTitle>
      <DashboardPage />
    </>
  )
}

export {DashboardWrapper}
