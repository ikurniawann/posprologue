import {KTCard} from '../../../../_metronic/helpers'
import {ProductPriceListHeader} from './components/header/ProductPriceListHeader'
import {ListViewProvider} from './../core/ListViewProvider'
import {QueryRequestProvider} from './../core/QueryRequestProvider'
import {QueryResponseProvider} from './../core/QueryResponseProvider'
import {ProductTable} from './table/ProductListTable'
import {PriceProvider} from '../core/PriceProvider'
import {ProductPriceForm} from './components/price/ProductPriceForm'
import {DetailResponseProvider} from '../core/DetailResponseProvider'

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
        <PriceProvider>
          <DetailResponseProvider>
            <ProductStockList />
          </DetailResponseProvider>
        </PriceProvider>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {ProductStockListWrapper}
