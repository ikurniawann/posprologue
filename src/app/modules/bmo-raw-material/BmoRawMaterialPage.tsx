import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes, useSearchParams} from 'react-router-dom'
import {BmoRawMaterialList} from './bmo-raw-material-list/BmoRawMaterialList'
import BmoRawMaterialEditWrapper from './bmo-raw-material-edit/BmoRawMaterialEdit'
// import ProductCategoryEditWrapper from './product-category-edit/ProductCategoryEdit'
// import {ProductCategoryListWrapper} from './product-category-list/ProductCategoryList'

const bmoRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material Bill of Material',
    path: '/raw-material/bill-of-material/list',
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

const addBmoRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material Bill of Material',
    path: '/raw-material/bill-of-material/list',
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
    title: 'Raw Material Bill of Material List',
    path: '/raw-material/bill-of-material/list',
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

const BmoRawMaterialPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/bill-of-material/list'
          element={
            <>
              <PageTitle breadcrumbs={bmoRawMaterialBreadcrumbs}>
                Raw Material Bill of Material List
              </PageTitle>
              <BmoRawMaterialList />
            </>
          }
        />
        <Route
          path='/bill-of-material/add'
          element={
            <>
              <Detail title='Edit Raw Material Bill of Material' />
            </>
          }
        />
        <Route
          path='/bill-of-material/edit/:id'
          element={
            <>
              <Detail title='Edit Raw Material Bill of Material' />
            </>
          }
        />
        <Route
          path='/bill-of-material/detail/:id'
          element={
            <>
              <Detail title='Detail Raw Material Bill of Material' />
            </>
          }
        />
        <Route index element={<Navigate to='/bill-of-material/list' />} />
      </Route>
    </Routes>
  )
}

const Detail = ({title}: {title: string}) => {
  const [param] = useSearchParams()

  return (
    <>
      <PageTitle breadcrumbs={addBmoRawMaterialBreadcrumbs}>
        {`${title} (${param.get('raw_material_name')})`}
      </PageTitle>
      <BmoRawMaterialEditWrapper />
    </>
  )
}

export default BmoRawMaterialPage
