/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useEffect} from 'react'
import {Link} from 'react-router-dom'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { useSwal } from '@/app/core/SwalProvider'
import { KTIcon, QUERIES } from '@/_metronic/helpers'
import { useMutation, useQueryClient } from 'react-query'
import { deleteChartofAccount } from '../../../core/_requests'
import { ChartofAccount } from '../../../core/_models'

type Props = {
  chartofAccount: ChartofAccount
} 

const ChartOfAccountActionsCell: FC<Props> = ({chartofAccount}) => {
  const {request} = useQueryResponse()
  const queryClient = useQueryClient()
  const id = chartofAccount?.id!
  const is_locked = chartofAccount?.is_looked!

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  const deleteItem = useMutation(() => deleteChartofAccount(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.CHART_OF_ACCOUNT_LIST}-${JSON.stringify(request)}`])
    },
  })

  return (
    <>
       <div className='d-flex justify-content-end flex-shrink-0'>
      <Link to={`/finance-of-accounting/chart-of-account/detail/${id}`} className='link-primary'>
        <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
          <KTIcon iconName='eye' className='fs-3 text-info'/>
        </a>
      </Link>
      {!is_locked && <Link to={`/finance-of-accounting/chart-of-account/edit/${id}`} className='link-primary'>
        <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
          <KTIcon iconName='pencil' className='fs-3 text-primary' />
        </a>
      </Link>}
      {!is_locked && <button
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
      </button>
      }
    </div>
    </>
  )
}


export {ChartOfAccountActionsCell}
