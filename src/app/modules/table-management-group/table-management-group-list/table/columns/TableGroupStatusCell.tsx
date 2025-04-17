/* eslint-disable jsx-a11y/anchor-is-valid */
import { QUERIES } from '@/_metronic/helpers'
import { FC, useEffect } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { TableGroup } from '../../../core/_models'
import { updateTableStatusGroup } from '../../../core/_requests'
import { useParams } from 'react-router-dom'

type Props = {
  data: TableGroup
}

const TableGroupStatusCell: FC<Props> = ({ data }) => {

  const { request } = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const updateStatus = useMutation(() => updateTableStatusGroup(request.filter?.outlet_guid_value ?? '', data), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.TABLE_GROUP_LIST}-${JSON.stringify(request)}`])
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

export { TableGroupStatusCell }
