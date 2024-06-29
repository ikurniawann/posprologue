import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes, useSearchParams} from 'react-router-dom'
import BmoProductEditWrapper from './bmo-product-edit/ModifierBomEdit'
import {ModifierBomList} from './bmo-product-list/ModifierBomList'
// import ProductCategoryEditWrapper from './product-category-edit/ProductCategoryEdit'
// import {ProductCategoryListWrapper} from './product-category-list/ProductCategoryList'

const bmoRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'Modifier Bill of Material',
    path: '/product/modifier/bill-of-material/list',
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

const addBmoProductBreadcrumbs: Array<PageLink> = [
  {
    title: 'Modifier Bill of Material',
    path: '/product/modifier/bill-of-material/list',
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
    title: 'Modifier Bill of Material List',
    path: '/product/modifier/bill-of-material/list',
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

const BmoProductPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/modifier/bill-of-material/list'
          element={
            <>
              <PageTitle breadcrumbs={bmoRawMaterialBreadcrumbs}>
                Modifier Bill of Material List
              </PageTitle>
              <ModifierBomList />
            </>
          }
        />
        <Route
          path='/modifier/bill-of-material/add/:id'
          element={<Detail title='Edit Modifier Bill of Material' />}
        />
        <Route
          path='/modifier/bill-of-material/edit/:id'
          element={<Detail title='Edit Modifier Bill of Material' />}
        />
        <Route
          path='/modifier/bill-of-material/detail/:id'
          element={<Detail title='Detail Modifier Bill of Material' />}
        />
        <Route index element={<Navigate to='/product/modifier/bill-of-material/list' />} />
      </Route>
    </Routes>
  )
}

const Detail = ({title}: {title: string}) => {
  const [param] = useSearchParams()

  return (
    <>
      <PageTitle breadcrumbs={addBmoProductBreadcrumbs}>
        {`${title} (${param.get('product_name')})`}
      </PageTitle>
      <BmoProductEditWrapper />
    </>
  )
}

export default BmoProductPage
