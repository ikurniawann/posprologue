/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { QUERIES, KTIcon } from '@/_metronic/helpers'
import { useSwal } from '@/app/core/SwalProvider'
import { useQueryClient, useMutation } from 'react-query'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { TableOutlet } from '../../../core/_models'
import { updateStatusTableOutlet } from '../../../core/_requests'
// import { deleteVoucherCategory, updateVoucherCategory } from '../../../core/_requests'
// import { VoucherCategory } from '../../../core/_models'

type Props = {
  data: TableOutlet
}

const TableOutletStatusCell: FC<Props> = ({ data }) => {
  const { request } = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const updateStatus = useMutation(() => updateStatusTableOutlet(request.filter?.outlet_guid_value ?? '', data), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.TABLE_OUTLET_LIST}-${JSON.stringify(request)}`])
    },
  })

  return (
    <>
      <div className='switch switch-icon'>
        <div className='form-check form-check-custom form-check-solid form-switch mb-2'>
          <input
            className='form-check-input'
            type='checkbox'
            name='layout-builder[layout][aside][minimize]'
            checked={data.status?.toLowerCase() === 'active' ? true : false}
            onChange={() => updateStatus.mutateAsync()}
          />
        </div>
      </div>
    </>
  )
}

export { TableOutletStatusCell }
