import {KTCard} from '../../../../_metronic/helpers'
import {ProductPriceListHeader} from './components/header/ProductPriceListHeader'
import {ListViewProvider} from './../core/ListViewProvider'
import {QueryRequestProvider} from './../core/QueryRequestProvider'
import {QueryResponseProvider} from './../core/QueryResponseProvider'
import {ProductTable} from './table/ProductListTable'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {StockProvider} from '../core/StockProvider'

const ProductStockList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <ProductPriceListHeader />
        <ProductTable />
      </KTCard>
    </>
  )
}

const ProductStockListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <StockProvider>
          <DetailResponseProvider>
            <ProductStockList />
          </DetailResponseProvider>
        </StockProvider>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {ProductStockListWrapper}
