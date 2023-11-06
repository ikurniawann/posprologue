import {ListViewProvider} from './../core/ListViewProvider'
import {QueryRequestProvider} from './../core/QueryRequestProvider'
import {QueryResponseProvider} from './../core/QueryResponseProvider'
import {KTCard} from '@/_metronic/helpers'
import {ProductCollectionTable} from './table/ProductCollectionListTable'
import {ProductCollectionListHeader} from './components/header/ProductCollectionListHeader'

const ProductCollectionList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <ProductCollectionListHeader />
        <ProductCollectionTable />
      </KTCard>
    </>
  )
}

const ProductCollectionListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <ProductCollectionList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {ProductCollectionListWrapper}
