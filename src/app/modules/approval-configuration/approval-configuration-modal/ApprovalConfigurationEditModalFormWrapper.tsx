import {useQuery} from 'react-query'
import {useListView} from '../core/ListViewProvider'
import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { getApprovalConfigurationById } from '../core/_requests'
import ApprovalConfigurationForm from '../approval-configuration-edit/ApprovalConfigurationForm'
// import {getUserById} from '../core/_requests'

const ApprovalConfigurationEditModalFormWrapper = () => {
  const {itemId, setItemId} = useListView()
  const enabledQuery: boolean = isNotEmpty(itemId)
  const {
    isLoading,
    data: response,
    error,
  } = useQuery(
    `${QUERIES.APPROVAL_CONFIGURATION_LIST}-approval-configuration-${itemId}`,
    () => {
      return getApprovalConfigurationById(itemId)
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
    return <ApprovalConfigurationForm data={undefined!} />
  }

  if (!isLoading && !error && response) {
    return <ApprovalConfigurationForm isLoading={isLoading} data={response?.response?.data!} />
  }

  return null
}

export {ApprovalConfigurationEditModalFormWrapper}
