/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import {useIntl} from 'react-intl'
import {PageTitle} from '../../../_metronic/layout/core'

import {MonthlyTransaction} from '../../../_metronic/partials/widgets/dashboard/MonthlyTransaction'
import {MonthlyQtyTransaction} from '../../../_metronic/partials/widgets/dashboard/MonthlyQtyTransaction'
import {AccountPayable} from '../../../_metronic/partials/widgets/dashboard/AccountPayable'
import {AccountMovable} from '../../../_metronic/partials/widgets/dashboard/AccountMovable'
import {TopEmployees} from '../../../_metronic/partials/widgets/dashboard/TopEmployee'

const DashboardPage: FC = () => (
  <>
    {/* begin::Row */}
    <div className='row g-5 g-xl-10 mb-5 mb-xl-10'>
      {/* begin::Col */}
      <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-10'>
        <MonthlyTransaction className='col-12' />
      </div>
      {/* end::Col */}

      {/* begin::Col */}
      <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-10'>
        <MonthlyQtyTransaction className='col-12' />
      </div>
      {/* end::Col */}

      {/* begin::Col */}
      <div className='col-12 mb-md-5 mb-xl-10'>
        <TopEmployees className='card-xxl-stretch mb-5 mb-xxl-8' />
      </div>
      {/* end::Col */}

      {/* begin::Col */}
      <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-10'>
        <AccountPayable />
      </div>
      {/* end::Col */}

      {/* begin::Col */}
      <div className='col-md-6 col-lg-6 col-xl-6 mb-md-5 mb-xl-10'>
        <AccountMovable />
      </div>
      {/* end::Col */}
    </div>
    {/* end::Row */}
  </>
)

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
