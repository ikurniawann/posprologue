import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import EmployeeListWrapper from './employee-list/EmployeeList'
import EmployeeEditWrapper from './employee-edit/EmployeeEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Human Resource',
    path: '/human-resources/employee/list',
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
    title: 'Human Resource',
    path: '/human-resources/employee/list',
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
    title: ' Employee',
    path: '/human-resources/employee/list',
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

const EmployeePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/employee/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Employee List
              </PageTitle>
              <EmployeeListWrapper />
            </>
          }
        />
        <Route
          path='/employee/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add  Employee</PageTitle>
              <EmployeeEditWrapper />
            </>
          }
        />
        <Route
          path='/employee/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit  Employee</PageTitle>
              <EmployeeEditWrapper />
            </>
          }
        />
        <Route
          path='/employee/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Employee Detail</PageTitle>
              <EmployeeEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/human-resources/employee/list' />} />
      </Route>
    </Routes>
  )
}

export default EmployeePage
