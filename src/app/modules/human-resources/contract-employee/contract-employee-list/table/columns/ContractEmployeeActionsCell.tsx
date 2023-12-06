/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useEffect} from 'react'
import {Link} from 'react-router-dom'
import {MenuComponent} from '../../../../../../../_metronic/assets/ts/components'
import {ID, KTIcon, QUERIES} from '../../../../../../../_metronic/helpers'
import {useSwal} from '@/app/core/SwalProvider'
import {useQueryClient, useMutation} from 'react-query'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {useQueryResponse as useExprQueryResponse} from '../../../expiring_contract-list/core/QueryResponseProvider'
import {deleteContractEmployee} from '../../../core/_requests'
import {toast} from 'react-toastify'

type Props = {
  id: string
}

const ContractEmployeeActionCell: FC<Props> = ({id}) => {
  const {request} = useQueryResponse()
  const queryClient = useQueryClient()
  const {request: exprRequest} = useExprQueryResponse()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  const deleteItem = useMutation(() => deleteContractEmployee(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([
        `${QUERIES.CONTRACT_EMPLOYEE_LIST}-${JSON.stringify(request)}`,
      ])
      queryClient.invalidateQueries([
        `${QUERIES.CONTRACT_EMPLOYEE_LIST}-${JSON.stringify(exprRequest)}`,
      ])

      toast.update('deleteContract', {
        type: toast.TYPE.SUCCESS,
        isLoading: false,
        render: 'Contract berhasil dihapus',
        hideProgressBar: false,
        autoClose: 3000,
      })
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <Link to={`/human-resources/contract-employee/detail/${id}`} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='eye' className='fs-3 text-info' />
          </a>
        </Link>
        <Link to={`/human-resources/contract-employee/edit/${id}`} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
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
                  toast.loading('Deleting...', {toastId: 'deleteContract'})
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

export {ContractEmployeeActionCell}
