import { KTCard } from '../../../../_metronic/helpers'
import { ListViewProvider } from '../../user-management/user-management-list/core/ListViewProvider'
import { CategoryProductQueryRequestProvider } from '../category-list/core/CategoryProductQueryRequestProvider'
import { CategoryProductQueryResponseProvider } from '../category-list/core/CategoryProductQueryResponseProvider'
import { ProductListHeader } from './components/header/ProductListHeader'
import { QueryRequestProvider } from './core/QueryRequestProvider'
import { QueryResponseProvider } from './core/QueryResponseProvider'
import { ProductGrid } from './grid/ProductGrid'

const ProductList = () => {
  return (
    <> 
        <ProductGrid />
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

export { ProductListWrapper }

