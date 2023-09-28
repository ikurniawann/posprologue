/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useEffect} from 'react'
import {useMutation, useQueryClient} from 'react-query'
import {MenuComponent} from '../../../../../../../_metronic/assets/ts/components'
import {ID, KTIcon, QUERIES} from '../../../../../../../_metronic/helpers'
import {useListView} from '../../core/ListViewProvider'
import {useQueryResponse} from '../../core/QueryResponseProvider'
import {deleteUser} from '../../core/_requests'

type Props = {
  id: ID
}

const UserActionsCell: FC<Props> = ({id}) => {
  const {setItemIdForUpdate} = useListView()
  const {query} = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const openEditModal = () => {
    setItemIdForUpdate(id)
  }

  const deleteItem = useMutation(() => deleteUser(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.USERS_LIST}-${query}`])
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
          <i className='ki-duotone ki-eye fs-3'>
            <span className='path1'></span>
            <span className='path2'></span>
            <span className='path3'></span>
          </i>
        </a>
        <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
          <i className='ki-duotone ki-pencil fs-3'>
            <span className='path1' />
            <span className='path2' />
          </i>
        </a>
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

export {UserActionsCell}
