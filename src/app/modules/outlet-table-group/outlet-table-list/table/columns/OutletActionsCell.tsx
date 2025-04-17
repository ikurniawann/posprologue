/* eslint-disable jsx-a11y/anchor-is-valid */
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon, QUERIES } from '@/_metronic/helpers'
import { useSwal } from '@/app/core/SwalProvider'
import { FC, useEffect } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { deleteOutlet } from '../../../core/_requests'
import { useListView } from '../../../core/ListViewProvider'
import { useQueryResponse } from '../../../core/QueryResponseProvider'

type Props = {
  id: string
}

const OutletActionsCell: FC<Props> = ({id}) => {
  // const {setItemIdForUpdate} = useListView()
  const {request} = useQueryResponse()
  const queryClient = useQueryClient()

  const {setItemId, setItemIdForUpdate} = useListView()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  const deleteItem = useMutation(() => deleteOutlet(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.OUTLET_LIST}-${JSON.stringify(request)}`])
      toast.update('deleteOutlet', {
        type: toast.TYPE.SUCCESS,
        isLoading: false,
        render: 'Outlet berhasil dihapus',
        hideProgressBar: false,
        autoClose: 3000,
      })
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <Link to={`/master-data/outlet-table-group/table-management/${id}`} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='element-1' className='fs-3 text-success' />
          </a>
        </Link>
      </div>
      {/* end::Menu */}
    </>
  )
}

export { OutletActionsCell }

