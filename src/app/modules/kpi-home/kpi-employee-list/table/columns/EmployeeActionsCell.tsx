/* eslint-disable jsx-a11y/anchor-is-valid */
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon, QUERIES} from '@/_metronic/helpers'
import {useSwal} from '@/app/core/SwalProvider'
import {deleteEmployee} from '@/app/modules/human-resources/employee/core/_requests'
import {FC, useEffect, useRef} from 'react'
import {useQueryClient, useMutation} from 'react-query'
import {Link} from 'react-router-dom'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {toast} from 'react-toastify'

type Props = {
  id: string
}

const EmployeeActionCell: FC<Props> = ({id}) => {
  const {request} = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  const deleteItem = useMutation(() => deleteEmployee(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.EMPLOYEE_LIST}-${JSON.stringify(request)}`])
      toast.update('deleteEmployee', {
        type: toast.TYPE.SUCCESS,
        isLoading: false,
        render: 'Employee berhasil dihapus',
        hideProgressBar: false,
        autoClose: 3000,
      })
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <Link to={`/apps/KPI/kpi-employee/detail/${id}`} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='eye' className='fs-3 text-info' />
          </a>
        </Link>
      </div>
    </>
  )
}

export {EmployeeActionCell}
