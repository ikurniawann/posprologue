import {KTCard} from '../../../../_metronic/helpers'
import {ProductPriceListHeader} from './components/header/ProductPriceListHeader'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {ProductTable} from './table/ProductListTable'
import {PriceProvider} from '../core/PriceProvider'
import {ProductPriceForm} from './components/price/ProductPriceForm'
import {DetailResponseProvider} from '../core/DetailResponseProvider'

const RawMaterialStockList = () => {
  return (
    <>
      <KTCard>
        <ProductPriceListHeader />
        <ProductTable />
      </KTCard>
    </>
  )
}

const RawMaterialStockListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <PriceProvider>
          <DetailResponseProvider>
            <RawMaterialStockList />
          </DetailResponseProvider>
        </PriceProvider>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {RawMaterialStockListWrapper}
