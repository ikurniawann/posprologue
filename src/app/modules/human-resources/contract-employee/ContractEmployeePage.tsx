import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import ContractEmployeeListWrapper from './contract-employee-list/ContractEmployeeList'
import ContractEmployeeEditWrapper from './contract-employee-edit/ContractEmployeeEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Product',
    path: '/human-resources/contract-employee/list',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

const addProductCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Product',
    path: '/human-resources/contract-employee/list',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
  {
    title: 'Category',
    path: '/human-resources/contract-employee/contract-employee/list',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

const ContractEmployeePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/contract-employee/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Product Category List
              </PageTitle>
              <ContractEmployeeListWrapper />
            </>
          }
        />
        <Route
          path='/contract-employee/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Category</PageTitle>
              <ContractEmployeeEditWrapper />
            </>
          }
        />
        <Route
          path='/contract-employee/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Category</PageTitle>
              <ContractEmployeeEditWrapper />
            </>
          }
        />
        <Route
          path='/contract-employee/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Category Detail</PageTitle>
              <ContractEmployeeEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/human-resources/contract-employee/list' />} />
      </Route>
    </Routes>
  )
}

export default ContractEmployeePage
