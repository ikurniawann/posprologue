/* eslint-disable jsx-a11y/anchor-is-valid */
import {useSwal} from '@/app/core/SwalProvider'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon, QUERIES} from '@/_metronic/helpers'
import {FC, useEffect, useMemo, useState} from 'react'
import {useMutation, useQueryClient} from 'react-query'
import {Link} from 'react-router-dom'
import {toast} from 'react-toastify'
import {ModifierBom} from '../../../core/_models'

type Props = {
  id: string
  product: ModifierBom
}

const ModifierBomActionsCell: FC<Props> = ({id = 'asdf', product}) => {
  // const {setItemIdForUpdate} = useListView()
  //   const {request} = useQueryResponse()
  const queryClient = useQueryClient()
  console.log({product})

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  //   const deleteItem = useMutation(() => deleteModifierBom(id), {
  //     // 💡 response of the mutation is passed to onSuccess
  //     onSuccess: () => {
  //       // ✅ update detail view directly
  //       queryClient.invalidateQueries([`${QUERIES.PRODUCT_CATEGORY_LIST}-${JSON.stringify(request)}`])
  //       toast.success('Category berhasil dihapus')
  //     },
  //   })

  const redirectTo = useMemo(() => {
    if (product?.status === 'TIDAK') {
      return `/product/modifier/bill-of-material/add/${product?.guid_modifier_detail}?product_id=${product?.guid}&product_name=${product?.name} - ${product.sub_modifier}`
    }
    return `/product/modifier/bill-of-material/edit/${product?.guid_modifier_detail}?product_name=${product?.name} - ${product.sub_modifier}`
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

export {ModifierBomActionsCell}
