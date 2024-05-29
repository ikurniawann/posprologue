/* eslint-disable jsx-a11y/anchor-is-valid */
import { useSwal } from '@/app/core/SwalProvider'
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon, QUERIES } from '@/_metronic/helpers'
import { FC, useEffect, useMemo, useState } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { BmoProduct } from '../../../core/_models'

type Props = {
  id: string
  product: BmoProduct
}

const BmoProductActionsCell: FC<Props> = ({ id = 'asdf', product }) => {
  // const {setItemIdForUpdate} = useListView()
  //   const {request} = useQueryResponse()
  const queryClient = useQueryClient()
  console.log({ product })

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const { swal } = useSwal()

  //   const deleteItem = useMutation(() => deleteBmoProduct(id), {
  //     // 💡 response of the mutation is passed to onSuccess
  //     onSuccess: () => {
  //       // ✅ update detail view directly
  //       queryClient.invalidateQueries([`${QUERIES.PRODUCT_CATEGORY_LIST}-${JSON.stringify(request)}`])
  //       toast.success('Category berhasil dihapus')
  //     },
  //   })

  const redirectTo = useMemo(() => {
    if (Boolean(id)) {
      return `/product/bill-of-material/edit/${id}?product_name=${product?.product_name}`
    }

    return `/product/bill-of-material/add?product_id=${product?.product_id}&product_name=${product?.product_name}&variant_id=${product?.product_variant_id}&sku=${product?.product_variant_sku}&variant_name=${product?.product_variant_name}`
  }, [id, product])

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        {/* <Link
          to={`/raw-material/production-raw-material-in-house/detail/${id}`}
          className='link-primary'
        >
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='eye' className='fs-3 text-info' />
          </a>
        </Link> */}
        <Link to={redirectTo} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='pencil' className='fs-3 text-primary' />
          </a>
        </Link>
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

export { BmoProductActionsCell }
