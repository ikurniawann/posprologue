/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC, useEffect } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { ID, QUERIES } from '../../../../../../_metronic/helpers'
import { Link } from 'react-router-dom'
import { deletePartnerOrganization } from '../../../core/_requests'
import { useListView } from '../../../core/ListViewProvider'
import { useQueryResponse } from '../../../core/QueryResponseProvider'

type Props = {
  id: string
}

const PartnerActionsCell: FC<Props> = ({ id }) => {
  const { setItemIdForUpdate } = useListView()
  // const { query } = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const openEditModal = () => {
    // setItemIdForUpdate(id)
  }

  const deleteItem = useMutation(() => deletePartnerOrganization(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      // queryClient.invalidateQueries([`${QUERIES.USERS_LIST}-${query}`])
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <Link to='/apps/partner-organization/partners/partner-detail' className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <i className='ki-duotone ki-switch fs-3'>
              <span className='path1' />
              <span className='path2' />
            </i>
          </a>
        </Link>
        <Link to='/apps/partner-organization/partners/partner-edit' className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <i className='ki-duotone ki-pencil fs-3'>
              <span className='path1' />
              <span className='path2' />
            </i>
          </a>
        </Link>
        <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'>
          <i className='ki-duotone ki-trash fs-3'>
            <span className='path1' />
            <span className='path2' />
            <span className='path3' />
            <span className='path4' />
            <span className='path5' />
          </i>
        </a>
      </div>
    </>
  )
}

export { PartnerActionsCell }
