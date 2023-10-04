/* eslint-disable react/jsx-no-target-blank */
import {useIntl} from 'react-intl'
import {AsideMenuItem} from './AsideMenuItem'
import {AsideMenuItemWithSub} from './AsideMenuItemWithSub'

export function AsideMenuMain() {
  const intl = useIntl()

  return (
    <>
      <AsideMenuItem
        to='/dashboard'
        icon='element-11'
        title={intl.formatMessage({id: 'MENU.DASHBOARD'})}
      />
      {/* <AsideMenuItem to='/sales-forecast' icon='element-11' title='Sales vs Forecast' /> */}
      <AsideMenuItemWithSub to='/human-resource/employee' icon='element-11' title='Human Resources'>
        <AsideMenuItem to='/human-resource/employee' icon='people' title='Employee' />
        <AsideMenuItem
          to='/human-resource/contract-employee'
          icon='people'
          title='Contract Employee'
        />
      </AsideMenuItemWithSub>
      <AsideMenuItem
        to='/apps/partner-organization/partners'
        icon='element-11'
        title='Partner Organization'
      />
      <AsideMenuItem to='/outlet/outlet-list' icon='element-11' title='Outlet' />

      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>Report</span>
        </div>
      </div>
      <AsideMenuItemWithSub to='/report/sales' icon='element-11' title='Sales'>
        <AsideMenuItem to='/report/sales/revenue-sharing' icon='dollar' title='Revenue Sharing' />
        <AsideMenuItem to='/report/sales/sales-forecast' icon='dollar' title='Sales vs Forevast' />
        <AsideMenuItem to='/report/sales/rush-hour' icon='dollar' title='Rush Hour' />
        <AsideMenuItem to='/report/sales/trend-analysis' icon='dollar' title='Trend Analysis' />
      </AsideMenuItemWithSub>

      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>User Management</span>
        </div>
      </div>
      <AsideMenuItem to='/apps/user-management/users' icon='people' title='User management' />

      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>Store Management</span>
        </div>
      </div>
      <AsideMenuItem to='/apps/store/pos' icon='finance-calculator' title='Point of Sale' />
      <AsideMenuItem to='/apps/transaction-history' icon='cheque' title='Transaction History' />
      <AsideMenuItem to='/apps/report-transaction' icon='cheque' title='Transaction Report' />
      <AsideMenuItem to='/apps/order/book-order' icon='lots-shopping' title='Book Order' />
      <AsideMenuItem to='/apps/order/list' icon='lots-shopping' title='Order List' />

      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>Master Data</span>
        </div>
      </div>
      <AsideMenuItemWithSub
        to='/master-data/product/list'
        icon='finance-calculator'
        title='Product'
      >
        <AsideMenuItem to='/master-data/product/list' icon='finance-calculator' title='Product' />
        <AsideMenuItem
          to='/master-data/product/category/list'
          icon='finance-calculator'
          title='Category'
        />
      </AsideMenuItemWithSub>
      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>KPI</span>
        </div>
      </div>
      <AsideMenuItem to='/apps/KPI/Home' title='KPI' icon='bi-shop' />
      <AsideMenuItem to='/apps/KPI/therapist' title='KPI Therapist' icon='bi-shop' />
      <AsideMenuItem to='/apps/KPI/manager' title='KPI Manager' icon='bi-shop' />

      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>
            Sales & Marketing
          </span>
        </div>
      </div>
      <AsideMenuItem to='/sales-marketing/customer/customer-list' icon='people' title='Customer' />
    </>
  )
}
