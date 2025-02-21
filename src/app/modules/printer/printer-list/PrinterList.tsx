import { FC } from 'react'
import { KTCard } from '../../../../_metronic/helpers'
import { DetailResponseProvider } from '../../product-price/core/DetailResponseProvider'
import { ProductPriceRequestProvider } from '../../product-price/core/ProductPriceRequestProvider'
import { ProductPriceResponseProvider } from '../../product-price/core/ProductPriceResponseProvider'
import { SetupPrinterModal } from '../setup-printer-modal/SetupPrinterModal'
import { PrinterListHeader } from './components/header/PrinterListHeader'
import { PrinterTable } from './table/PrinterListTable'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { ListViewProvider, useListView } from '../core/ListViewProvider'

const PrinterListPage: FC = () => {
  const {itemId, setItemId} = useListView()
  return (
    <>
      <KTCard>
        <PrinterListHeader />
        <PrinterTable />
        {itemId !== undefined && (
          <DetailResponseProvider>
            <ProductPriceRequestProvider>
              <ProductPriceResponseProvider>
                <SetupPrinterModal />
              </ProductPriceResponseProvider>
            </ProductPriceRequestProvider>
          </DetailResponseProvider>
        )}
      </KTCard>
    </>
  )
}

const PrinterListWrapper: FC = () => {
  return (
     <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <PrinterListPage />
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default PrinterListWrapper
