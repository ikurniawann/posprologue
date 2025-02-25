import { RESP } from '@/_metronic/helpers/network/network-consts'
import { Toggle } from '@/_metronic/partials/content/toggle/Toggle'
import { FC } from 'react'
import { toast } from 'react-toastify'
import { Printer } from '../../../core/_models'
import { updatePrinterIsMain, updatePrinterStatus } from '../../../core/_requests'
import { useQueryResponse } from '../../../core/QueryResponseProvider'

type Props = {
  product: Printer
}

const PrinterIsMainCell: FC<Props> = ({product}) => {
  const {refetch} = useQueryResponse()
  const handleChange = async () => {
    if (product.guid) {
      try {
        const res = await updatePrinterIsMain(product.guid ?? '')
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
  checked={product.is_main}
  onChange={() => handleChange()}
/>
}

export { PrinterIsMainCell }

