import {useQuery} from 'react-query'
import {MappingOutletPicEditModalForm} from './MappingOutletPicEditModalForm'
import {useListView} from '../core/ListViewProvider'
import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { getUserById } from '../../user-management/users-list/core/_requests'

const MappingOutletPicEditModalFormWrapper = () => {
  const {itemIdForUpdate, setItemIdForUpdate} = useListView()
  const enabledQuery: boolean = isNotEmpty(itemIdForUpdate)
  const {
    isLoading,
    data: user,
    error,
  } = useQuery(
    `${QUERIES.USERS_LIST}-user-${itemIdForUpdate}`,
    () => {
      return getUserById(itemIdForUpdate)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
      onError: (err) => {
        setItemIdForUpdate(undefined)
        console.error(err)
      },
    }
  )

  if (!itemIdForUpdate) {
    return <MappingOutletPicEditModalForm isUserLoading={isLoading} user={{id: undefined}} />
  }

  if (!isLoading && !error && user) {
    return <MappingOutletPicEditModalForm isUserLoading={isLoading} user={user} />
  }

  return null
}

export {MappingOutletPicEditModalFormWrapper}
