import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { Spinner } from 'react-bootstrap'
import { useQuery } from 'react-query'
import { getProductById } from '../../product-price/core/_requests'
import { SetupPrinterModalForm } from './SetupPrinterModalForm'
import { useListView } from '../core/ListViewProvider'
import { getPrinterById } from '../core/_requests'
// import {getUserById} from '../core/_requests'

const SetupPrinterModalFormWrapper = () => {
  const { itemId, setItemId } = useListView()
  const enabledQuery: boolean = isNotEmpty(itemId)
  const {
    isLoading,
    data: response,
    error,
  } = useQuery(
    `${QUERIES.PRINTER_LIST}-detail-${itemId}`,
    () => {
      return getPrinterById(itemId)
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
    return <SetupPrinterModalForm data={undefined!} />
  }

  if (isLoading) {
    return <div className="d-flex justify-content-center align-items-center">
      <Spinner animation="border" size="sm" style={{ width: "50px", height: "50px" }}/> {/* Adjust size here */}
    </div>
  }

  if (!isLoading && !error && response) {
    return <SetupPrinterModalForm isLoading={isLoading} data={response?.response?.data!} />
  }

  return null
}

export { SetupPrinterModalFormWrapper }
