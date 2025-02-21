import { useEffect } from 'react'
import {KTCard} from '../../../../_metronic/helpers'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {PriceProvider} from '../core/PriceProvider'
import { ProductPriceRequestProvider } from '../core/ProductPriceRequestProvider'
import { ProductPriceResponseProvider } from '../core/ProductPriceResponseProvider'
import {ListViewProvider, useListView} from './../core/ListViewProvider'
import {QueryRequestProvider} from './../core/QueryRequestProvider'
import {QueryResponseProvider} from './../core/QueryResponseProvider'
import {ProductPriceListHeader} from './components/header/ProductPriceListHeader'
import { ProductPriceModal } from './components/product-variant-modal/ProductPriceModal'
import {ProductTable} from './table/ProductListTable'

const ProductPriceList = () => {
  const {itemId, setItemId} = useListView()
  console.log("itemId", itemId)
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <ProductPriceListHeader />
        <ProductTable />
        {itemId !== undefined && (
          <DetailResponseProvider>
            <ProductPriceRequestProvider>
              <ProductPriceResponseProvider>
                <ProductPriceModal />
              </ProductPriceResponseProvider>
            </ProductPriceRequestProvider>
          </DetailResponseProvider>
        )}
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
