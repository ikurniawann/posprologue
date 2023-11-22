import {KTCard} from '../../../../_metronic/helpers'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {PriceProvider} from '../core/PriceProvider'
import {ListViewProvider} from './../core/ListViewProvider'
import {QueryRequestProvider} from './../core/QueryRequestProvider'
import {QueryResponseProvider} from './../core/QueryResponseProvider'
import {ProductPriceListHeader} from './components/header/ProductPriceListHeader'
import {ProductTable} from './table/ProductListTable'

const ProductPriceList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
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
