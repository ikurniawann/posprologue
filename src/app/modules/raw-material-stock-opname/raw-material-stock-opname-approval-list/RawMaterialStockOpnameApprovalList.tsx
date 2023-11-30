import {KTCard} from '../../../../_metronic/helpers'
import {RawMaterialStockOpnameApprovalListHeader} from './components/header/RawMaterialStockOpnameApprovalListHeader'
import {RawMaterialStockOpnameApprovalTable} from './table/RawMaterialStockOpnameApprovalTable'
import {StockOpnameDetailProvider} from '../core/StockOpnameDetailProvider'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import { QueryRequestProvider } from '@/app/modules/approval-user/core/QueryRequestProvider'
import { QueryResponseProvider } from '@/app/modules/approval-user/core/QueryResponseProvider'
import { ListViewProvider } from '@/app/modules/approval-user/core/ListViewProvider'

const RawMaterialStockOpnameApprovalList = () => {
  return (
    <>
      <KTCard>
        <RawMaterialStockOpnameApprovalListHeader />
        <RawMaterialStockOpnameApprovalTable />
      </KTCard>
    </>
  )
}

const RawMaterialStockOpnameApprovalListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <RawMaterialStockOpnameApprovalList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {RawMaterialStockOpnameApprovalListWrapper}
