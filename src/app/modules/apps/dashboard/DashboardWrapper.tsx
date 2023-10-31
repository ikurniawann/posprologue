/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useLayoutEffect} from 'react'
import {useIntl} from 'react-intl'

import {MonthlyTransaction} from './components/MonthlyTransaction'
import {MonthlyQtyTransaction} from './components/MonthlyQtyTransaction'
import {AccountPayable} from './components/AccountPayable'
import {AccountMovable} from './components/AccountMovable'
import {TopEmployees} from './components/TopEmployee'
import {InventoryAsset} from './components/InventoryAsset'
import {InventoryCategory} from './components/InventoryCategory'
import {InventoryRestock} from './components/InventoryRestorck'
import {PageTitle} from '../../../../_metronic/layout/core'

const DashboardPage: FC = () => {
  return (
    <>
      {/* begin::Row */}
      <div className='row g-5 g-xl-10 mb-5 mb-xl-10'>
        {/* begin::Col */}
        <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-3'>
          <MonthlyTransaction className='col-12 shadow-wit' />
        </div>
        {/* end::Col */}

        {/* begin::Col */}
        <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-3'>
          <MonthlyQtyTransaction className='col-12 shadow-wit' />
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
            className='card-xl mb-xl-8 shadow-wit-2'
            // className='card-xl-stretch mb-xl-8'
            svgIcon='chart-simple'
            color='white'
            iconColor='primary'
            title='Rp 500.000.000'
            description='Inventory Asset'
          />
          <InventoryCategory className='mb-5 mb-xl-10 shadow-wit-2' />
          {/*   end::Col */}
        </div>
        <div className='col-8 mb-md-5 mb-xl-3'>
          <InventoryRestock className='card-xxl-stretch mb-3 mb-xl-8 shadow-wit-2' />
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
