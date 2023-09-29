import {ListViewProvider} from '../users-list/core/ListViewProvider'
import {QueryRequestProvider} from '../users-list/core/QueryRequestProvider'
import {QueryResponseProvider} from '../users-list/core/QueryResponseProvider'
import {UserEditBody} from './components/body/UserEditBody'
import {UserEditHeader} from './components/header/UserEditHeader'

const UserEdit = () => {
  return (
    <>
      <UserEditHeader />
      <UserEditBody />
    </>
  )
}

const UserEditWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <UserEdit />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {UserEditWrapper}
