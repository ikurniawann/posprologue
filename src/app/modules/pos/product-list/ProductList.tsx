import {ListViewProvider} from '../../user-management/users-list/core/ListViewProvider'
import {QueryRequestProvider} from '../../user-management/users-list/core/QueryRequestProvider'
import {QueryResponseProvider} from '../../user-management/users-list/core/QueryResponseProvider'
import {KTCard} from '../../../../_metronic/helpers'
import {ProductGrid} from './grid/ProductGrid'
import {ProductListHeader} from './components/header/ProductListHeader'

const ProductList = () => {
  return (
    <>
      <KTCard>
        <ProductListHeader />
        <ProductGrid />
      </KTCard>
      {/* {itemIdForUpdate !== undefined && <UserEditModal />} */}
    </>
  )
}

const ProductListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <ProductList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {ProductListWrapper}
