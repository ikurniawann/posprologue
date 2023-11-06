import { ListViewProvider } from '../user-management-list/core/ListViewProvider'
import { QueryRequestProvider } from '../user-management-list/core/QueryRequestProvider'
import { QueryResponseProvider } from '../user-management-list/core/QueryResponseProvider'
import { UserEditBody } from './components/body/UserEditBody'
import { UserEditHeader } from './components/header/UserEditHeader'

const UserManagementEdit = () => {
  return (
    <>
      <UserEditHeader />
      <UserEditBody />
    </>
  )
}

const UserManagementEditWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <UserManagementEdit />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { UserManagementEditWrapper }

