import { KTCard } from '../../../../_metronic/helpers'
import { RawMaterialListHeader } from './components/header/RawMaterialListHeader'
import { ListViewProvider } from './../core/ListViewProvider'
import { QueryRequestProvider } from './../core/QueryRequestProvider'
import { QueryResponseProvider } from './../core/QueryResponseProvider'
import { RawMaterialTable } from './table/RawMaterialListTable'
import { PriceProvider } from '../core/PriceProvider'

const RawMaterialList = () => {
  return (
    <>
      <KTCard>
        <RawMaterialListHeader />
        <RawMaterialTable />
      </KTCard>
    </>
  )
}

const RawMaterialListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <PriceProvider>
          <RawMaterialList />
        </PriceProvider>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { RawMaterialListWrapper }
