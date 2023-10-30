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
      <AsideMenuItemWithSub to='/human-resources/employee' icon='people' title='Human Resources'>
        <AsideMenuItem to='/human-resources/employee/list' icon='profile-user' title='Employee' />
        <AsideMenuItem
          to='/human-resources/contract-employee/list'
          icon='book-open'
          title='Contract Employee'
        />
        <AsideMenuItem
          to='/human-resources/attendance/list'
          icon='delivery-door'
          title='Attendance'
        />
      </AsideMenuItemWithSub>
      <AsideMenuItem
        to='/apps/partner-organization/partner/list'
        icon='delivery-door'
        title='Partner Organization'
      />

      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>Report</span>
        </div>
      </div>
      <AsideMenuItemWithSub to='/report/sales' icon='chart-simple-3' title='Sales'>
        <AsideMenuItem to='/report/sales/revenue-sharing' icon='dollar' title='Revenue Sharing' />
        <AsideMenuItem to='/report/sales/sales-forecast' icon='dollar' title='Sales vs Forevast' />
        <AsideMenuItem to='/report/sales/rush-hour' icon='dollar' title='Rush Hour' />
        <AsideMenuItem to='/report/sales/trend-analysis' icon='dollar' title='Trend Analysis' />
        <AsideMenuItem
          to='/report/sales/sales-by-product/list'
          icon='dollar'
          title='Sales By Product'
        />
        <AsideMenuItem
          to='/report/sales/sales-payment-channel/list'
          icon='dollar'
          title='Sales by Payment Channel'
        />
      </AsideMenuItemWithSub>

      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>User Management</span>
        </div>
      </div>
      <AsideMenuItem to='/apps/user-management/users' icon='setting' title='User management' />
      <AsideMenuItem
        to='/apps/user-management/approval-configuration/list'
        icon='setting'
        title='Approval Configuration'
      />
      <AsideMenuItem
        to='/user-management/assistance-therapist/list'
        icon='profile-user'
        title='Perbantuan Therapist'
      />
      <AsideMenuItem
        to='/user-management/mapping-outlet-pic/list'
        icon='setting'
        title='Mapping Outlet PIC'
      />

      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>Store Management</span>
        </div>
      </div>
      <AsideMenuItem to='/apps/store/pos' icon='finance-calculator' title='Point of Sale' />
      <AsideMenuItem to='/apps/transaction-history' icon='note-2' title='Transaction History' />
      <AsideMenuItem to='/apps/report-transaction' icon='book' title='Transaction Report' />
      <AsideMenuItem to='/apps/order/book-order' icon='tablet-book' title='Book Order' />
      <AsideMenuItem to='/apps/order/list' icon='notepad' title='Order List' />

      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>Master Data</span>
        </div>
      </div>
      <AsideMenuItemWithSub to='/master-data/product/list' icon='package' title='Product'>
        <AsideMenuItem to='/master-data/product/list' icon='tag' title='Product' />
        <AsideMenuItem to='/master-data/product/category/list' icon='category' title='Category' />
        <AsideMenuItem
          to='/master-data/product/collection/list'
          icon='category'
          title='Collection'
        />
        <AsideMenuItem to='/master-data/product/product-price' icon='category' title='Price' />
      </AsideMenuItemWithSub>
      <AsideMenuItemWithSub
        to='/master-data/product/product-stock/list'
        icon='package'
        title='Stock Product'
      >
        <AsideMenuItem to='/master-data/product/product-stock/list' icon='category' title='Stock' />
        <AsideMenuItem
          to='/master-data/product/product-stock/stock-opname'
          icon='category'
          title='Stock Opname'
        />
      </AsideMenuItemWithSub>
      <AsideMenuItemWithSub to='/master-data/raw-material/list' icon='package' title='Raw Material'>
        <AsideMenuItem to='/master-data/raw-material/list' icon='package' title='Raw Material' />
        <AsideMenuItem
          to='/master-data/raw-material/category/list'
          icon='category'
          title='Category'
        />
      </AsideMenuItemWithSub>

      <AsideMenuItemWithSub to='/master-data/outlet/list' icon='package' title='Outlet'>
        <AsideMenuItem to='/master-data/outlet/list' icon='shop' title='Outlet' />
        <AsideMenuItem
          to='/master-data/outlet/partnership-contract/list'
          icon='book-open'
          title='Patnership Contract'
        />
      </AsideMenuItemWithSub>
      <AsideMenuItem to='/sales-marketing/cms/list' icon='book' title='CMS' />
      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>Raw Material</span>
        </div>
      </div>
      <AsideMenuItemWithSub
        to='/raw-material/stock-raw-material/list'
        icon='package'
        title='Stock Raw Material'
      >
        <AsideMenuItem
          to='/raw-material/stock-raw-material/stock/list'
          icon='category'
          title='Stock'
        />
        <AsideMenuItem
          to='/raw-material/stock-raw-material/stock-opname'
          icon='category'
          title='Stock Opname'
        />
      </AsideMenuItemWithSub>
      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>KPI</span>
        </div>
      </div>
      <AsideMenuItem to='/apps/KPI/Home' title='KPI' icon='chart-line' />
      <AsideMenuItem to='/apps/KPI/therapist' title='KPI Therapist' icon='chart-line-up' />
      <AsideMenuItem to='/apps/KPI/manager' title='KPI Manager' icon='chart-line-down' />

      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>
            Sales & Marketing
          </span>
        </div>
      </div>
      <AsideMenuItem to='/sales-marketing/customer/list' icon='people' title='Customer' />
      <AsideMenuItem
        to='/sales-marketing/forecast-target-sales/list'
        icon='people'
        title='Forecast & Target Sales Configuration'
      />
      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>
            Finance & Accounting
          </span>
        </div>
      </div>
      <AsideMenuItem
        to='/finance-of-accounting/chart-of-account/list'
        icon='book'
        title='Chart of Account'
      />
      <AsideMenuItem to='/finance-of-accounting/journal-entry' icon='book' title='Journal Entry' />
      <AsideMenuItem
        to='/finance-of-accounting/journal-history/list'
        icon='chart-simple-3'
        title='Journal History'
      />
      <AsideMenuItemWithSub to='/invoice' icon='dollar' title='Invoice'>
        <AsideMenuItem
          to='/invoice/purchase-order-invoice/list'
          icon='dollar'
          title='Purchase Order Invoice'
        />
        <AsideMenuItem to='/invoice/sales-invoice/list' icon='dollar' title='Sales Invoice' />
      </AsideMenuItemWithSub>
    </>
  )
}
