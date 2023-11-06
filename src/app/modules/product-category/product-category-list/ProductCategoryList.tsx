import {ListViewProvider} from './../core/ListViewProvider'
import {QueryRequestProvider} from './../core/QueryRequestProvider'
import {QueryResponseProvider} from './../core/QueryResponseProvider'
import {KTCard} from '@/_metronic/helpers'
import {ProductCategoryTable} from './table/ProductCategoryListTable'
import {ProductCategoryListHeader} from './components/header/ProductCategoryListHeader'

const ProductCategoryList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <ProductCategoryListHeader />
        <ProductCategoryTable />
      </KTCard>
    </>
  )
}

const ProductCategoryListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <ProductCategoryList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {ProductCategoryListWrapper}
