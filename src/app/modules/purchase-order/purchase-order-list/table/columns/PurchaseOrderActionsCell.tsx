/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useEffect} from 'react'
import {useMutation, useQueryClient} from 'react-query'
import {Link} from 'react-router-dom'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {ID, KTIcon, QUERIES} from '@/_metronic/helpers'
// import {useListView} from '../../../core/ListViewProvider'
// import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {useSwal} from '@/app/core/SwalProvider'
import {deletePurchaseOrder} from '../../../core/_requests'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {toast} from 'react-toastify'
// import {deleteProduct} from '../../../core/_requests'
// import {deleteUser} from '../../core/_requests'

type Props = {
  id: string
  status: string
}

const actionEditDeleteStatus = ['draft']

const PurchaseOrderActionsCell: FC<Props> = ({id, status}) => {
  // const {setItemIdForUpdate} = useListView()
  const {request} = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  const deleteItem = useMutation(() => deletePurchaseOrder(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.PURCHASE_ORDER_LIST}-${JSON.stringify(request)}`])
      toast.success('PO berhasil dihapus')
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <Link to={`/raw-material/purchase-order/detail/${id}`} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'>
            <KTIcon iconName='eye' className='fs-3 text-info' />
          </a>
        </Link>
        {actionEditDeleteStatus.includes(status) && (
          <>
            <Link to={`/raw-material/purchase-order/edit/${id}`} className='link-primary ms-5'>
              <a
                href='#'
                className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'
              >
                <KTIcon iconName='pencil' className='fs-3 text-primary' />
              </a>
            </Link>
            <button
              className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'
              type='button'
              onClick={() => {
                swal
                  ?.fire({
                    html: 'Apakah anda yakin ingin menghapus data ini?',
                    icon: 'warning',
                    buttonsStyling: false,
                    confirmButtonText: 'Ya, hapus!',
                    cancelButtonText: 'Tidak, batal',
                    showCancelButton: true,
                    customClass: {
                      confirmButton: 'btn fw-bold btn-danger',
                      cancelButton: 'btn fw-bold btn-active-light-primary',
                    },
                  })
                  .then(async (value) => {
                    if (value.isConfirmed) {
                      await deleteItem.mutateAsync()
                      // swal.fire({
                      //   title: 'Data berhasil dihapus',
                      //   icon: 'success',
                      //   buttonsStyling: false,
                      //   confirmButtonText: 'Ok, mengerti!',
                      //   customClass: {
                      //     confirmButton: 'btn fw-bold btn-primary',
                      //   },
                      // })
                    }
                  })
              }}
            >
              <KTIcon iconName='trash' className='fs-3 text-danger' />
            </button>
          </>
        )}
      </div>
      {/* end::Menu */}
    </>
  )
}

export {PurchaseOrderActionsCell}
