/* eslint-disable react/jsx-no-target-blank */
import { useIntl } from 'react-intl'
import { SidebarMenuItem } from './SidebarMenuItem'

const SidebarMenuMain = () => {
  const intl = useIntl()

  return (
    <>
      <SidebarMenuItem
        to='/dashboard'
        icon='element-11'
        title={intl.formatMessage({id: 'MENU.HOME'})}
        fontIcon='bi-app-indicator'
      />
      <SidebarMenuItem
        to='/sales-forecast'
        icon='element-11'
        title='Sales vs Forecast'
        fontIcon='bi-app-indicator'
      />
      <SidebarMenuItem
        to='/human-resource/employee'
        icon='element-11'
        title='Human Resources'
        fontIcon='bi-app-indicator'
      />
      <SidebarMenuItem
        to='/apps/partner-organization/partners'
        icon='element-11'
        title='Partner Organization'
        fontIcon='bi-app-indicator'
      />
      <SidebarMenuItem
        to='/outlet/outlet-list'
        icon='element-11'
        title='Outlet'
        fontIcon='bi-app-indicator'
      />
      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>User Management</span>
        </div>
      </div>
      <SidebarMenuItem
        to='/apps/user-management/users'
        icon='people'
        title='User management'
        fontIcon='bi-layers'
      />
      <div className='menu-item'>
        <div className='menu-content pt-8 pb-2'>
          <span className='menu-section text-muted text-uppercase fs-8 ls-1'>Store Management</span>
        </div>
      </div>
      <SidebarMenuItem
        to='/apps/store/pos'
        icon='finance-calculator'
        title='Point of Sale'
        fontIcon='bi-shop'
      />
      <SidebarMenuItem to='/book-order' icon='finance-calculator' title='Book Order' />
      <SidebarMenuItem
        to='/apps/transaction-history'
        icon='cheque'
        title='Transaction History'
        fontIcon='bi-shop'
      />
      <SidebarMenuItem
        to='/apps/report-transaction'
        icon='cheque'
        title='Transaction Report'
        fontIcon='bi-shop'
      />
      <SidebarMenuItem to='/apps/order/list' icon='cheque' title='Order List' fontIcon='bi-shop' />
    </>
  )
}

export { SidebarMenuMain }

