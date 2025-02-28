import { FC } from 'react'
import { KTCard } from '../../../../_metronic/helpers'
import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { ListViewProvider, useListView } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { SetupTableOutletModal } from '../setup-table-outlet-modal/SetupTableOutletModal'
import { TableManagementOutletListHeader } from './components/header/TableManagementOutletListHeader'
import { TableManagementOutletTable } from './table/TableManagementOutletListTable'

const TableManagementOutletListPage: FC = () => {
  const {itemId, setItemId} = useListView()
  return (
    <>
      <KTCard>
        <TableManagementOutletListHeader />
        <TableManagementOutletTable />
        {itemId !== undefined && (
          <DetailResponseProvider>
             <SetupTableOutletModal />
          </DetailResponseProvider>
        )}
      </KTCard>
    </>
  )
}

const TableManagementOutletListWrapper: FC = () => {
  return (
     <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <TableManagementOutletListPage />
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default TableManagementOutletListWrapper
