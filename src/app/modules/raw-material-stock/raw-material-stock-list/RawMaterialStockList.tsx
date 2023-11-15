import {KTCard} from '../../../../_metronic/helpers'
import {RawMaterialStockListHeader} from './components/header/RawMaterialStockListHeader'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {RawMaterialStockTable} from './table/RawMaterialStockListTable'
import {DetailResponseProvider} from '../core/DetailResponseProvider'

const RawMaterialStockList = () => {
  return (
    <>
      <KTCard>
        <RawMaterialStockListHeader />
        <RawMaterialStockTable />
      </KTCard>
    </>
  )
}

const RawMaterialStockListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
          <DetailResponseProvider>
            <RawMaterialStockList />
          </DetailResponseProvider>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {RawMaterialStockListWrapper}
