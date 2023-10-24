import {KTCard} from '../../../../_metronic/helpers'
import {ProductPriceListHeader} from './components/header/ProductPriceListHeader'
import {ListViewProvider} from './../core/ListViewProvider'
import {QueryRequestProvider} from './../core/QueryRequestProvider'
import {QueryResponseProvider} from './../core/QueryResponseProvider'
import {ProductTable} from './table/ProductListTable'
import {PriceProvider} from '../core/PriceProvider'
import {ProductPriceForm} from './components/price/ProductPriceForm'
import {DetailResponseProvider} from '../core/DetailResponseProvider'

const ProductPriceList = () => {
  return (
    <>
      <KTCard>
        <ProductPriceListHeader />
        <ProductTable />
      </KTCard>
    </>
  )
}

const ProductPriceListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <PriceProvider>
          <DetailResponseProvider>
            <ProductPriceList />
          </DetailResponseProvider>
        </PriceProvider>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {ProductPriceListWrapper}
