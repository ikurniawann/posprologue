import {FC, lazy, Suspense} from 'react'
import {Navigate, Route, Routes} from 'react-router-dom'
import {MasterLayout} from '../../_metronic/layout/MasterLayout'
import TopBarProgress from 'react-topbar-progress-indicator'
import {MenuTestPage} from '../pages/MenuTestPage'
import {getCSSVariableValue} from '../../_metronic/assets/ts/_utils'
import {WithChildren} from '../../_metronic/helpers'
import BuilderPageWrapper from '../pages/layout-builder/BuilderPageWrapper'
import {DashboardWrapper} from '../modules/apps/dashboard/DashboardWrapper'
import OutletListWrapper from '../modules/outlet/outlet-list/OutletList'
import AddOutletWrapper from '../modules/outlet/outlet-add/AddOutlet'
import EditOutletWrapper from '../modules/outlet/outlet-edit/EditOutlet'
import {DashboardForecastWrapper} from '../modules/dashboard-forecast/DashboardForecastWrapper'
import PartnerOrganizationPage from '../modules/partner-organization/PartnerOrganizationPage'
import CustomerListWrapper from '../modules/sales-marketing/customer/customer-list/CustomerList'
import AddCustomerWrapper from '../modules/sales-marketing/customer/customer-add/AddCustomer'
import EditCustomerWrapper from '../modules/sales-marketing/customer/customer-edit/CustomerEdit'
import RevenueSharingWrapper from '../modules/revenue-sharing/RevenueSharingWrapper'
import {RushHourWrapper} from '../modules/report-rush-hour/RushHourWrapper'
import {TrendAnalysisWrapper} from '../modules/report-trend-analysis/TrendAnalysisWrapper'
import OutletPage from '../modules/outlet/OutletPage'
import EmployeePage from '../modules/human-resources/employee/EmployeePage'

const PrivateRoutes = () => {
  const UsersPage = lazy(() => import('../modules/apps/user-management/UsersPage'))
  const PosPage = lazy(() => import('../modules/pos/PosPage'))
  const OrderPage = lazy(() => import('../modules/apps/order-list/OrderPage'))
  const TransactionHistoryPage = lazy(
    () => import('../modules/transaction-history/TransactionHistoryPage')
  )
  const TransactionReportPage = lazy(
    () => import('../modules/report-transaction/TransactionReportPage')
  )
  const BookOrderPage = lazy(() => import('../modules/apps/book-order/BookOrder'))
  const KpiDashboard = lazy(() => import('../../app/modules/kpi-home/KpiDashboard'))
  const KpiDetailTherapist = lazy(() => import('../modules/kpi-home/KpiDetailTherapist'))
  const KpiDetailManager = lazy(() => import('../modules/kpi-home/KpiDetailManager'))
  const KpiEmployeeDetail = lazy(() => import('../modules/kpi-home/KpiEmployeeDetail'))
  const ProductPage = lazy(() => import('../modules/product/ProductPage'))
  const ProductCategoryPage = lazy(() => import('../modules/product-category/ProductCategoryPage'))
  const ContractEmployeePage = lazy(
    () => import('../modules/human-resources/contract-employee/ContractEmployeePage')
  )
  const OutletPage = lazy(() => import('../modules/outlet/OutletPage'))
  const ProductCollectionPage = lazy(
    () => import('../modules/product-collection/ProductCollectionPage')
  )
  const ChartOfAccountPage = lazy(
    () => import('../modules/chart-of-account/ChartOfAccountPage')
  )
  const SalesInvoicePage = lazy(
    () => import('../modules/sales-invoice/SalesInvoicePage')
  )
  const PurchaseOrderInvoicePage = lazy(
    () => import('../modules/purchase-order-invoice/PurchaseOrderInvoicePage')
  )
  const ApprovalConfigurationPage = lazy(() => import('../modules/approval-configuration/ApprovalConfigurationPage'))

  const ForcaseTargetSalesPage = lazy(() => import('../modules/forecast-target-sales/ForecastTargetSalesPage'))

  return (
    <Routes>
      <Route element={<MasterLayout />}>
        {/* Redirect to Dashboard after success login/registartion */}
        <Route path='auth/*' element={<Navigate to='/dashboard' />} />
        {/* Pages */}
        <Route path='dashboard' element={<DashboardWrapper />} />
        <Route path='book-order' element={<BookOrderPage />} />
        <Route path='builder' element={<BuilderPageWrapper />} />
        <Route path='menu-test' element={<MenuTestPage />} />
        <Route path='outlet/outlet-list' element={<OutletListWrapper />} />
        <Route path='outlet/outlet-list/add' element={<AddOutletWrapper />} />
        <Route path='outlet/outlet-list/edit/:isView' element={<EditOutletWrapper />} />
        <Route path='sales-marketing/customer/customer-list' element={<CustomerListWrapper />} />
        <Route path='sales-marketing/customer/customer-list/add' element={<AddCustomerWrapper />} />
        <Route
          path='sales-marketing/customer/customer-list/edit/:isView'
          element={<EditCustomerWrapper />}
        />
        <Route path='report/sales/revenue-sharing' element={<RevenueSharingWrapper />} />
        <Route path='report/sales/sales-forecast' element={<DashboardForecastWrapper />} />
        <Route path='report/sales/rush-hour' element={<RushHourWrapper />} />
        <Route path='report/sales/trend-analysis' element={<TrendAnalysisWrapper />} />
        <Route
          path='master-data/product/*'
          element={
            <SuspensedView>
              <ProductPage />
              <ProductCategoryPage />
              <ProductCollectionPage />
            </SuspensedView>
          }
        />
        <Route
          path='human-resources/*'
          element={
            <SuspensedView>
              <EmployeePage />
              <ContractEmployeePage />
            </SuspensedView>
          }
        />
        <Route
          path='master-data/outlet/*'
          element={
            <SuspensedView>
              <OutletPage />
            </SuspensedView>
          }
        />
         <Route
          path='finance-of-accounting/*'
          element={
            <SuspensedView>
              <ChartOfAccountPage />
            </SuspensedView>
          }
        />
         <Route
          path='invoice/*'
          element={
            <SuspensedView>
              <PurchaseOrderInvoicePage />
              <SalesInvoicePage />
            </SuspensedView>
          }
        />
         <Route
          path='sales-marketing/*'
          element={
            <SuspensedView>
              <ForcaseTargetSalesPage />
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
          path='apps/order/*'
          element={
            <SuspensedView>
              <OrderPage />
            </SuspensedView>
          }
        />
        <Route
          path='apps/*'
          element={
            <SuspensedView>
              <TransactionReportPage />
              <TransactionHistoryPage />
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

        {/* Lazy Modules */}
        <Route
          path='apps/user-management/*'
          element={
            <SuspensedView>
              <UsersPage />
              <ApprovalConfigurationPage />
            </SuspensedView>
          }
        />
        <Route
          path='apps/KPI/home'
          element={
            <SuspensedView>
              <KpiDashboard />
            </SuspensedView>
          }
        />
        <Route
          path='apps/KPI/therapist'
          element={
            <SuspensedView>
              <KpiDetailTherapist />
            </SuspensedView>
          }
        />
        <Route
          path='apps/KPI/manager'
          element={
            <SuspensedView>
              <KpiDetailManager />
            </SuspensedView>
          }
        />
        <Route
          path='apps/KPI/manager/detail'
          element={
            <SuspensedView>
              <KpiEmployeeDetail />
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
