/* eslint-disable jsx-a11y/anchor-is-valid */
import {useSwal} from '@/app/core/SwalProvider'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon, QUERIES} from '@/_metronic/helpers'
import {FC, useEffect, useState} from 'react'
import {useMutation, useQueryClient} from 'react-query'
import {Link} from 'react-router-dom'
import {toast} from 'react-toastify'

type Props = {
  id: string
}

const ProductionRawMaterialInHouseProcessActionsCell: FC<Props> = ({id}) => {
  // const {setItemIdForUpdate} = useListView()
  //   const {request} = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  //   const deleteItem = useMutation(() => deleteProductionRawMaterialInHouse(id), {
  //     // 💡 response of the mutation is passed to onSuccess
  //     onSuccess: () => {
  //       // ✅ update detail view directly
  //       queryClient.invalidateQueries([`${QUERIES.PRODUCT_CATEGORY_LIST}-${JSON.stringify(request)}`])
  //       toast.success('Category berhasil dihapus')
  //     },
  //   })

  console.log('ID: ', id)

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <Link
          to={`/raw-material/production-raw-material-in-house-process/detail/0`}
          className='link-primary'
        >
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='eye' className='fs-3 text-info' />
          </a>
        </Link>
        {/* <Link
          to={`/production-raw-material-in-house-process/detail/${id}`}
          className='link-primary'
        >
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='pencil' className='fs-3 text-primary' />
          </a>
        </Link> */}
        {/* <button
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
        </button> */}
      </div>
      {/* end::Menu */}
    </>
  )
}

export {ProductionRawMaterialInHouseProcessActionsCell}
