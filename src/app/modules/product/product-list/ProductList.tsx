import {KTCard} from '../../../../_metronic/helpers'
import {ProductListHeader} from './components/header/ProductListHeader'
import {ListViewProvider} from './../core/ListViewProvider'
import {QueryRequestProvider} from './../core/QueryRequestProvider'
import {QueryResponseProvider} from './../core/QueryResponseProvider'
import {ProductTable} from './table/ProductListTable'

const ProductList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <ProductListHeader />
        <ProductTable />
      </KTCard>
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
