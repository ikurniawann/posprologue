import {ListViewProvider} from '../../user-management/users-list/core/ListViewProvider'
import {KTCard} from '../../../../_metronic/helpers'
import {ProductGrid} from './grid/ProductGrid'
import {ProductListHeader} from './components/header/ProductListHeader'
import { CategoryProductQueryRequestProvider } from '../category-list/core/CategoryProductQueryRequestProvider'
import { CategoryProductQueryResponseProvider } from '../category-list/core/CategoryProductQueryResponseProvider'
import { QueryResponseProvider } from './core/QueryResponseProvider'
import { QueryRequestProvider } from './core/QueryRequestProvider'

const ProductList = () => {
  return (
    <>
      <KTCard>
        <ProductListHeader />
        <ProductGrid />
      </KTCard>
    </>
  )
}

const ProductListWrapper = () => (
  <CategoryProductQueryRequestProvider>
  <QueryRequestProvider>
    <CategoryProductQueryResponseProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <ProductList />
      </ListViewProvider>
    </QueryResponseProvider>
    </CategoryProductQueryResponseProvider>
  </QueryRequestProvider>
  </CategoryProductQueryRequestProvider>
)

export {ProductListWrapper}
