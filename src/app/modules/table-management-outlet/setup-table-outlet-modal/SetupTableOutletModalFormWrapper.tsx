import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { Spinner } from 'react-bootstrap'
import { useQuery } from 'react-query'
import { useListView } from '../core/ListViewProvider'
import { getTableOutletById } from '../core/_requests'
import { SetupTableOutletModalForm } from './SetupTableOutletForm'

const SetupTableOutletModalFormWrapper = () => {
  const { itemId, setItemId } = useListView()
  const enabledQuery: boolean = isNotEmpty(itemId)
  const {
    isLoading,
    data: response,
    error,
  } = useQuery(
    `${QUERIES.TABLE_OUTLET_LIST}-detail-${itemId}`,
    () => {
      return getTableOutletById(itemId)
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
    return <SetupTableOutletModalForm data={undefined!} />
  }

  if (isLoading) {
    return <div className="d-flex justify-content-center align-items-center">
      <Spinner animation="border" size="sm" style={{ width: "50px", height: "50px" }}/> {/* Adjust size here */}
    </div>
  }

  if (!isLoading && !error && response) {
    return <SetupTableOutletModalForm isLoading={isLoading} data={response?.response?.data!} />
  }

  return null
}

export { SetupTableOutletModalFormWrapper }
