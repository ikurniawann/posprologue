/* eslint-disable jsx-a11y/anchor-is-valid */
import {useSwal} from '@/app/core/SwalProvider'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon, QUERIES} from '@/_metronic/helpers'
import {FC, useEffect, useMemo, useState} from 'react'
import {useMutation, useQueryClient} from 'react-query'
import {Link} from 'react-router-dom'
import {toast} from 'react-toastify'
// import { deleteProductionInHouseRawMaterial } from '../../../core/_request'
// import { useProductionRawMaterialInHouseRequest } from '../../../core/_store'

type Props = {
  id: string
  status: string
}

const ActionCell: FC<Props> = ({id = 'asdf', status = 'draft'}) => {
  // const {setItemIdForUpdate} = useListView()
  //   const {request} = useQueryResponse()
  const queryClient = useQueryClient()
  //   const { state } = useProductionRawMaterialInHouseRequest()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  //   const deleteItem = useMutation(() => deleteProductionInHouseRawMaterial(id), {
  //     // 💡 response of the mutation is passed to onSuccess
  //     onSuccess: () => {
  //       // ✅ update detail view directly
  //       queryClient.invalidateQueries([
  //         `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE}-${JSON.stringify(state)}`,
  //       ])
  //       toast.success('Production In House berhasil dihapus')
  //     },
  //   })

  const isDraft = useMemo(() => {
    return status === 'draft'
  }, [status])

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        {/* <Link
          to={`/raw-material/production-raw-material-in-house/detail/${id}`}
          className='link-primary'
        > */}
        <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
          <KTIcon iconName='eye' className='fs-3 text-info' />
        </a>
        {/* </Link> */}
        {isDraft && (
          //   <Link
          //     to={`/raw-material/production-raw-material-in-house/edit/${id}`}
          //     className='link-primary'
          //   >
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='pencil' className='fs-3 text-primary' />
          </a>
          //   {/* </Link>  */}
        )}
        {isDraft && (
          <button
            className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'
            type='button'
            // onClick={() => {
            //   swal
            //     ?.fire({
            //       html: 'Apakah anda yakin ingin menghapus data ini?',
            //       icon: 'warning',
            //       buttonsStyling: false,
            //       confirmButtonText: 'Ya, hapus!',
            //       cancelButtonText: 'Tidak, batal',
            //       showCancelButton: true,
            //       customClass: {
            //         confirmButton: 'btn fw-bold btn-danger',
            //         cancelButton: 'btn fw-bold btn-active-light-primary',
            //       },
            //     })
            //     .then(async (value) => {
            //       if (value.isConfirmed) {
            //         await deleteItem.mutateAsync()
            //         // swal.fire({
            //         //   title: 'Data berhasil dihapus',
            //         //   icon: 'success',
            //         //   buttonsStyling: false,
            //         //   confirmButtonText: 'Ok, mengerti!',
            //         //   customClass: {
            //         //     confirmButton: 'btn fw-bold btn-primary',
            //         //   },
            //         // })
            //       }
            //     })
            // }}
          >
            <KTIcon iconName='trash' className='fs-3 text-danger' />
          </button>
        )}
      </div>
      {/* end::Menu */}
    </>
  )
}

export {ActionCell}
