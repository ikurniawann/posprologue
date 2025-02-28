import { FC } from 'react'
import { KTCard } from '../../../../_metronic/helpers'
import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { ListViewProvider, useListView } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { SetupTableGroupModal } from '../setup-table-group-modal/SetupTableGroupModal'
import { TableManagementGroupListHeader } from './components/header/TableManagementGroupListHeader'
import { TableManagementGroupTable } from './table/TableManagementGroupListTable'

const TableManagementGroupListPage: FC = () => {
  const {itemId, setItemId} = useListView()
  return (
    <>
      <KTCard>
        <TableManagementGroupListHeader />
        <TableManagementGroupTable />
        {itemId !== undefined && (
          <DetailResponseProvider>
             <SetupTableGroupModal />
          </DetailResponseProvider>
        )}
      </KTCard>
    </>
  )
}

const TableManagementGroupListWrapper: FC = () => {
  return (
     <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <TableManagementGroupListPage />
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default TableManagementGroupListWrapper
