import {KTCard} from '../../../../_metronic/helpers'
import {UserManagementListHeader} from './components/header/UserManagementListHeader'
import {ListViewProvider} from './core/ListViewProvider'
import {QueryRequestProvider} from './core/QueryRequestProvider'
import {QueryResponseProvider} from './core/QueryResponseProvider'
import {UserManagementTable} from './table/UserManagementTable'

const UserManagementList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <UserManagementListHeader />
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

export {UserManagementListWrapper}
