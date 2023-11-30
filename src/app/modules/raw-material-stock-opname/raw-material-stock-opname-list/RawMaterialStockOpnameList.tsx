import {KTCard} from '../../../../_metronic/helpers'
import {ProductPriceListHeader} from './components/header/ProductPriceListHeader'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {ProductTable} from './table/ProductListTable'
import {StockOpnameDetailProvider} from '../core/StockOpnameDetailProvider'
import {DetailResponseProvider} from '../core/DetailResponseProvider'

const RawMaterialStockOpnameList = () => {
  return (
    <>
      <KTCard>
        <ProductPriceListHeader />
        <ProductTable />
      </KTCard>
    </>
  )
}

const RawMaterialStockOpnameListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <DetailResponseProvider>
          <RawMaterialStockOpnameList />
        </DetailResponseProvider>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {RawMaterialStockOpnameListWrapper}
