import {lazy, FC, Suspense} from 'react'
import {Route, Routes, Navigate} from 'react-router-dom'
import {MasterLayout} from '../../_metronic/layout/MasterLayout'
import TopBarProgress from 'react-topbar-progress-indicator'
import {DashboardWrapper} from '../pages/dashboard/DashboardWrapper'
import {MenuTestPage} from '../pages/MenuTestPage'
import {getCSSVariableValue} from '../../_metronic/assets/ts/_utils'
import {WithChildren} from '../../_metronic/helpers'
import BuilderPageWrapper from '../pages/layout-builder/BuilderPageWrapper'
import {DashboardForecastWrapper} from '../pages/dashboard-forecast/DashboardForecastWrapper'
import PartnerOrganizationPage from '../modules/apps/partner-organization/PartnerOrganizationPage'
import EmployeeListWrapper from '../modules/apps/human-resources/employee/EmployeeList'
import AddEmployeeWrapper from '../modules/apps/human-resources/employee/add/AddEmployee'
import EditEmployeeWrapper from '../modules/apps/human-resources/employee/edit/EditEmployee'
import OutletListWrapper from '../modules/apps/outlet/outlet-list/OutletList'
import EditOutletWrapper from '../modules/apps/outlet/outlet-edit/EditOutlet'
import AddOutletWrapper from '../modules/apps/outlet/outlet-add/AddOutlet'

const PrivateRoutes = () => {
  const ProfilePage = lazy(() => import('../modules/profile/ProfilePage'))
  const WizardsPage = lazy(() => import('../modules/wizards/WizardsPage'))
  const AccountPage = lazy(() => import('../modules/accounts/AccountPage'))
  const WidgetsPage = lazy(() => import('../modules/widgets/WidgetsPage'))
  const ChatPage = lazy(() => import('../modules/apps/chat/ChatPage'))
  const UsersPage = lazy(() => import('../modules/apps/user-management/UsersPage'))
  const PosPage = lazy(() => import('../modules/apps/pos/PosPage'))
  const BookOrderPage = lazy(() => import('../../app/modules/book-order/BookOrder'))
  const TransactionHistoryPage = lazy(
    () => import('../modules/apps/transaction-history/TransactionHistoryPage')
  )
  const TransactionReportPage = lazy(
    () => import('../modules/apps/report-transaction/TransactionReportPage')
  )
  const OrderPage = lazy(() => import('../../app/modules/order-list/OrderPage'))

  return (
    <Routes>
      <Route element={<MasterLayout />}>
        {/* Redirect to Dashboard after success login/registartion */}
        <Route path='auth/*' element={<Navigate to='/dashboard' />} />
        {/* Pages */}
        <Route path='dashboard' element={<DashboardWrapper />} />
        <Route path='sales-forecast' element={<DashboardForecastWrapper />} />
        <Route path='builder' element={<BuilderPageWrapper />} />
        <Route path='menu-test' element={<MenuTestPage />} />
        <Route path='book-order' element={<BookOrderPage />} />
        <Route path='human-resource/employee' element={<EmployeeListWrapper />} />
        <Route path='human-resource/employee/add' element={<AddEmployeeWrapper />} />
        <Route path='human-resource/employee/edit/:isView' element={<EditEmployeeWrapper />} />
        <Route path='outlet/outlet-list' element={<OutletListWrapper />} />
        <Route path='outlet/outlet-list/add' element={<AddOutletWrapper />} />
        <Route path='outlet/outlet-list/edit/:isView' element={<EditOutletWrapper />} />
        {/* Lazy Modules */}
        <Route
          path='crafted/pages/profile/*'
          element={
            <SuspensedView>
              <ProfilePage />
            </SuspensedView>
          }
        />
        <Route
          path='crafted/pages/wizards/*'
          element={
            <SuspensedView>
              <WizardsPage />
            </SuspensedView>
          }
        />
        <Route
          path='crafted/widgets/*'
          element={
            <SuspensedView>
              <WidgetsPage />
            </SuspensedView>
          }
        />
        <Route
          path='crafted/account/*'
          element={
            <SuspensedView>
              <AccountPage />
            </SuspensedView>
          }
        />
        <Route
          path='apps/chat/*'
          element={
            <SuspensedView>
              <ChatPage />
            </SuspensedView>
          }
        />
        <Route
          path='apps/user-management/*'
          element={
            <SuspensedView>
              <UsersPage />
            </SuspensedView>
          }
        />
        <Route
          path='apps/store/*'
          element={
            <SuspensedView>
              <PosPage />
            </SuspensedView>
          }
        />
        <Route
          path='apps/*'
          element={
            <SuspensedView>
              {/* Transaction */}
              <TransactionReportPage />
              <TransactionHistoryPage />
            </SuspensedView>
          }
        />
        <Route
          path='apps/order/*'
          element={
            <SuspensedView>
              <OrderPage />
            </SuspensedView>
          }
        />
         <Route
          path='apps/partner-organization/*'
          element={
            <SuspensedView>
              <PartnerOrganizationPage />
            </SuspensedView>
          }
        />
        {/* Page Not Found */}
        <Route path='*' element={<Navigate to='/error/404' />} />
      </Route>
    </Routes>
  )
}

const SuspensedView: FC<WithChildren> = ({children}) => {
  const baseColor = getCSSVariableValue('--bs-primary')
  TopBarProgress.config({
    barColors: {
      '0': baseColor,
    },
    barThickness: 1,
    shadowBlur: 5,
  })
  return <Suspense fallback={<TopBarProgress />}>{children}</Suspense>
}

export {PrivateRoutes}
