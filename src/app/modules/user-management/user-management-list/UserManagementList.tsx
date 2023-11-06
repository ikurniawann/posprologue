import { KTCard } from '../../../../_metronic/helpers'
import { UsersListHeader } from './components/header/UsersListHeader'
import { ListViewProvider } from './core/ListViewProvider'
import { QueryRequestProvider } from './core/QueryRequestProvider'
import { QueryResponseProvider } from './core/QueryResponseProvider'
import { UserManagementTable } from './table/UserManagementTable'

const UserManagementList = () => {
  return (
    <>
      <KTCard>
        <UsersListHeader />
        <UserManagementTable />
      </KTCard>
    </>
  )
}

const UserManagementListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <UserManagementList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { UserManagementListWrapper }

