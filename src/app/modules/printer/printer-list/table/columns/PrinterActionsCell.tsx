/* eslint-disable jsx-a11y/anchor-is-valid */
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon, QUERIES } from '@/_metronic/helpers'
import { useSwal } from '@/app/core/SwalProvider'
import { FC, useEffect } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { deletePrinter } from '../../../core/_requests'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { useListView } from '../../../core/ListViewProvider'

type Props = {
  id: string
}

const PrinterActionsCell: FC<Props> = ({id}) => {
  // const {setItemIdForUpdate} = useListView()
  const {request} = useQueryResponse()
  const queryClient = useQueryClient()

  const {setItemId, setItemIdForUpdate} = useListView()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  const deleteItem = useMutation(() => deletePrinter(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.PRINTER_LIST}-${JSON.stringify(request)}`])
      toast.update('deletePrinter', {
        type: toast.TYPE.SUCCESS,
        isLoading: false,
        render: 'Printer berhasil dihapus',
        hideProgressBar: false,
        autoClose: 3000,
      })
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        {/* <Link to={`/master-data/outlet/printer/${id}`} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='eye' className='fs-3 text-info' />
          </a>
        </Link> */}
         <button
          className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'
          onClick={() => {
            setItemId!(id)
          }}
        >
          <KTIcon iconName='eye' className='fs-3 text-info' />
        </button>
        {/* <Link to={`/master-data/outlet/printer/edit/${id}`} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='pencil' className='fs-3 text-primary' />
          </a>
        </Link> */}
        <button
          className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'
          onClick={() => {
            setItemId!(id)
          }}
        >
          <KTIcon iconName='pencil' className='fs-3 text-primary' />
        </button>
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
                  toast.loading('Deleting...', {toastId: 'deleteOutlet'})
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
      </div>
      {/* end::Menu */}
    </>
  )
}

export { PrinterActionsCell }

