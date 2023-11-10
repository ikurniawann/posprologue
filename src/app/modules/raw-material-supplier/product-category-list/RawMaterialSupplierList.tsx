import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {KTCard} from '@/_metronic/helpers'
import {RawMaterialSupplierTable} from './table/RawMaterialSupplierListTable'
import {RawMaterialSupplierListHeader} from './components/header/RawMaterialSupplierListHeader'

const RawMaterialSupplierList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <RawMaterialSupplierListHeader />
        <RawMaterialSupplierTable />
      </KTCard>
    </>
  )
}

const RawMaterialSupplierListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <RawMaterialSupplierList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {RawMaterialSupplierListWrapper}
