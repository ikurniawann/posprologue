import { RESP } from '@/_metronic/helpers/network/network-consts'
import { Toggle } from '@/_metronic/partials/content/toggle/Toggle'
import { FC } from 'react'
import { toast } from 'react-toastify'
import { TableGroup } from '../../../core/_models'
import { updateTableGroupStatus } from '../../../core/_requests'
import { useQueryResponse } from '../../../core/QueryResponseProvider'

type Props = {
  product: TableGroup
}

const PrinterStatusCell: FC<Props> = ({product}) => {
  const {refetch} = useQueryResponse()
  const handleChange = async () => {
    if (product.guid) {
      try {
        const res = await updateTableGroupStatus(product.guid ?? '')
        if (res.response?.status === RESP.MSG_SUCCESS) {
          toast.success(`${product.name} successfully updated`)
          refetch()
        }
      } catch (error) {
        toast.error("There's problem for this request")
      }
    }
  }

  return <Toggle
  // label="Is Active"
  id={`${product.guid}`}
  checked={product.status?.toLowerCase() === 'active'}
  onChange={() => handleChange()}
/>
}

export { PrinterStatusCell }

