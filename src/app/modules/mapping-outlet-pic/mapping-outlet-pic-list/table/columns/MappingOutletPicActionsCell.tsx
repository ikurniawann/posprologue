/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { ID, KTIcon, QUERIES } from '../../../../../../_metronic/helpers'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { deleteMappingOutletPic } from '../../../core/_requests'
import { useSwal } from '@/app/core/SwalProvider'
import { useQueryClient, useMutation } from 'react-query'
import { useListView } from '../../../core/ListViewProvider'

type Props = {
  id: string
}

const MappingOutletPicActionsCell: FC<Props> = ({ id }) => {
  const { request } = useQueryResponse()
  const queryClient = useQueryClient()
  const { setItemId, setItemIdForUpdate } = useListView()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const { swal } = useSwal()

  const deleteItem = useMutation(() => deleteMappingOutletPic(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.FORECAST_TARGET_SALES}-${JSON.stringify(request)}`])
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <div onClick={() => {
          localStorage.setItem('id_mapping_outlet_pic', id)
          setItemId!(id!)
          setItemIdForUpdate(1)

        }}
          className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='eye' className='fs-3 text-info' />
          </a>
        </div>
        <div onClick={() => {
          localStorage.setItem('id_mapping_outlet_pic', id)
          setItemId!(id)
          setItemIdForUpdate(2)

        }}
          className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='pencil' className='fs-3 text-primary' />
          </a>
        </div>
      </div>
    </>
  )
}

export { MappingOutletPicActionsCell }
