import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { Spinner } from 'react-bootstrap'
import { useQuery } from 'react-query'
import { useListView } from '../core/ListViewProvider'
import { getTableGroupById } from '../core/_requests'
import { SetupTableGroupModalForm } from './SetupTableGroupForm'
// import {getUserById} from '../core/_requests'

const SetupTableGroupModalFormWrapper = () => {
  const { itemId, setItemId } = useListView()
  const enabledQuery: boolean = isNotEmpty(itemId)
  const {
    isLoading,
    data: response,
    error,
  } = useQuery(
    `${QUERIES.TABLE_GROUP_LIST}-detail-${itemId}`,
    () => {
      return getTableGroupById(itemId)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
      onError: (err) => {
        setItemId!(undefined!)
        console.error(err)
      },
    }
  )

  if (!itemId) {
    return <SetupTableGroupModalForm data={undefined!} />
  }

  if (isLoading) {
    return <div className="d-flex justify-content-center align-items-center">
      <Spinner animation="border" size="sm" style={{ width: "50px", height: "50px" }}/> {/* Adjust size here */}
    </div>
  }

  if (!isLoading && !error && response) {
    return <SetupTableGroupModalForm isLoading={isLoading} data={response?.response?.data!} />
  }

  return null
}

export { SetupTableGroupModalFormWrapper }
