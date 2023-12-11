/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { KTIcon, QUERIES } from '../../../../../../_metronic/helpers'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { useMutation, useQueryClient } from 'react-query'
import { useSwal } from '@/app/core/SwalProvider'
import { deleteSalesInvoice } from '../../../core/_requests'
import { SalesInvoice } from '../../../core/_models'

type Props = {
  id: string,
  salesInvoice: SalesInvoice,
}

const SalesInvoiceActionsCell: FC<Props> = ({ id, salesInvoice }) => {

  const { request } = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const { swal } = useSwal()

  const deleteItem = useMutation(() => deleteSalesInvoice(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.SALES_INVOICE_LIST}-${JSON.stringify(request)}`])
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        {salesInvoice.status === 'submited' && <button
          className='btn btn-icon btn-bg-light btn-active-color-success btn-sm me-5'
          type='button'
          onClick={() => {
            
          }}
        >
          <KTIcon iconName='dollar' className='fs-3 text-success' />
        </button>}
        <Link to={`/invoice/sales-invoice/detail/${id}`} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='eye' className='fs-3 text-info' />
          </a>
        </Link>
        {salesInvoice.status !== 'deleted' && <Link to={`/invoice/sales-invoice/edit/${id}`} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='pencil' className='fs-3 text-primary' />
          </a>
        </Link>}
        {salesInvoice.status !== 'deleted' && <button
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
                  swal.fire({
                    title: 'Data berhasil dihapus',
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
          <KTIcon iconName='trash' className='fs-3 text-danger' />
        </button>}
      </div>
    </>
  )
}

export { SalesInvoiceActionsCell }
