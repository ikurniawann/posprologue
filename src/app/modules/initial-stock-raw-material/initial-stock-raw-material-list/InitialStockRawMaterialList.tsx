import { KTCard } from '../../../../_metronic/helpers'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { PriceProvider } from '../core/PriceProvider'
import { InitialStockRawMaterialTable } from './table/InitialStockRawMaterialListTable'
import { InitialStockRawMaterialListHeader } from './components/header/InitialStockRawMaterialListHeader'

const InitialStockRawMaterialList = () => {
  return (
    <>
      <KTCard>
        <InitialStockRawMaterialListHeader />
        <InitialStockRawMaterialTable />
      </KTCard>
    </>
  )
}

const InitialStockRawMaterialListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <PriceProvider>
          <InitialStockRawMaterialList />
        </PriceProvider>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { InitialStockRawMaterialListWrapper }
