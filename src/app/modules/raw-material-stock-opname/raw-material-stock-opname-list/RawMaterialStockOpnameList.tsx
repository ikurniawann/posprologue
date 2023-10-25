import {KTCard} from '../../../../_metronic/helpers'
import {ProductPriceListHeader} from './components/header/ProductPriceListHeader'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {ProductTable} from './table/ProductListTable'
import {PriceProvider} from '../core/PriceProvider'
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
        <PriceProvider>
          <DetailResponseProvider>
            <RawMaterialStockOpnameList />
          </DetailResponseProvider>
        </PriceProvider>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {RawMaterialStockOpnameListWrapper}
