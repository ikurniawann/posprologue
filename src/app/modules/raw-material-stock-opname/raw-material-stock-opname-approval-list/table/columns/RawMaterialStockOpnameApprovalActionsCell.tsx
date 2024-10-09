/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useEffect} from 'react'
import {useMutation, useQueryClient} from 'react-query'
import {Link} from 'react-router-dom'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {ID, KTIcon, QUERIES} from '@/_metronic/helpers'
import {useListView} from '../../../core/ListViewProvider'
import {useSwal} from '@/app/core/SwalProvider'
import {
  deleteRawMaterialStockOpname,
  deleteRawMaterialStockOpnameWithDetail,
} from '../../../core/_requests'
import {
  approveApprovalLogUser,
  rejectApprovalLogUser,
} from '@/app/modules/approval-user/core/_requests'
import {useQueryResponse} from '@/app/modules/approval-user/core/QueryResponseProvider'
// import {deleteUser} from '../../core/_requests'

type Props = {
  id: string
  status: string
}

const RawMaterialStockOpnameApprovalActionsCell: FC<Props> = ({id, status}) => {
  // const {setItemIdForUpdate} = useListView()
  const {request} = useQueryResponse()
  const queryClient = useQueryClient()

  const {response: data} = useQueryResponse()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  const deleteItem = useMutation(() => rejectApprovalLogUser(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([
        `${QUERIES.RAW_MATERIAL_STOCK_OPNAME_LIST}-${JSON.stringify(request)}`,
      ])
    },
  })

  const approveItem = useMutation(() => approveApprovalLogUser(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([
        `${QUERIES.RAW_MATERIAL_STOCK_OPNAME_LIST}-${JSON.stringify(request)}`,
      ])
    },
  })

  return (
    <>
      <Link to={`/raw-material/stock-raw-material/approval/detail/${id}`} className='link-primary'>
        <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'>
          <KTIcon iconName='eye' className='fs-3 text-info' />
        </a>
      </Link>
      {/* {status.toLowerCase() === 'waiting for approval' ? (
        <div className='d-flex justify-content-end flex-shrink-0'>
          <button
            className='btn btn-bg-light btn-active-color-primary btn-sm me-5'
            type='button'
            onClick={() => {
              swal
                ?.fire({
                  html: 'Apakah anda yakin ingin menerima data ini?',
                  icon: 'success',
                  buttonsStyling: false,
                  confirmButtonText: 'Ya, terima!',
                  cancelButtonText: 'Tidak, batal',
                  showCancelButton: true,
                  customClass: {
                    confirmButton: 'btn fw-bold btn-success',
                    cancelButton: 'btn fw-bold btn-active-light-primary',
                  },
                })
                .then(async (value) => {
                  if (value.isConfirmed) {
                    await approveItem.mutateAsync()
                    swal.fire({
                      title: 'Data berhasil diterima',
                      icon: 'success',
                      buttonsStyling: false,
                      confirmButtonText: 'Ok, mengerti!',
                      customClass: {
                        confirmButton: 'btn fw-bold btn-primary',
                      },
                    })
                  }
                })
            }}
          >
            <label className='text-success cursor-pointer'>Approve</label>
          </button>
          <button
            className='btn btn-bg-light btn-active-color-primary btn-sm'
            type='button'
            onClick={() => {
              swal
                ?.fire({
                  html: 'Apakah anda yakin ingin menolak data ini?',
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
                    swal.fire({
                      title: 'Data berhasil ditolak',
                      icon: 'success',
                      buttonsStyling: false,
                      confirmButtonText: 'Ok, mengerti!',
                      customClass: {
                        confirmButton: 'btn fw-bold btn-primary',
                      },
                    })
                  }
                })
            }}
          >
            <label className='text-danger cursor-pointer'>Reject</label>
          </button>
        </div>
      ) : (
        ''
      )} */}
      {/* end::Menu */}
    </>
  )
}

export {RawMaterialStockOpnameApprovalActionsCell}
