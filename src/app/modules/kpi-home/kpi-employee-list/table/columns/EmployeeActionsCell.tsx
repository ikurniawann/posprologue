/* eslint-disable jsx-a11y/anchor-is-valid */
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon, QUERIES} from '@/_metronic/helpers'
import {useSwal} from '@/app/core/SwalProvider'
import {deleteEmployee} from '@/app/modules/human-resources/employee/core/_requests'
import {FC, useEffect, useMemo, useRef} from 'react'
import {useQueryClient, useMutation} from 'react-query'
import {Link} from 'react-router-dom'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {toast} from 'react-toastify'
import {useQueryRequest} from '../../../core/QueryRequestProvider'

type Props = {
  id: string
}

const EmployeeActionCell: FC<Props> = ({id}) => {
  const {filterValue} = useQueryRequest()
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
  console.log({filterValue})

  const url = useMemo(() => {
    let url = `/apps/KPI/kpi-employee/detail/${id}`
    if (filterValue?.outlet_id) {
      const outletName = filterValue?.outlet_id?.map((x) => x?.label) || []
      const outletId = filterValue?.outlet_id?.map((x) => x?.value) || []
      if (outletId.length && outletName.length) {
        url += `?outlet_id=${outletId?.join(',')}&outlet_name=${outletName?.join(',')}`
      }
    }
    if (filterValue?.month) {
      const monthName = filterValue?.month?.map((x) => x?.label) || []
      const monthId = filterValue?.month?.map((x) => x.value) || []
      if (monthName.length && monthId.length) {
        if (url?.includes('?')) {
          url += `&month_name=${monthName?.join(',')}&month=${monthId?.join(',')}`
        } else {
          url += `?month_name=${monthName?.join(',')}&month=${monthId?.join(',')}`
        }
      }
    }
    if (filterValue?.year) {
      let year = ''
      if (typeof filterValue?.year === 'string') {
        year = filterValue?.year
      } else {
        year = filterValue?.year?.value?.toString()
      }
      if (year?.length) {
        if (url?.includes('?')) {
          url += `&year=${year}`
        } else {
          url += `?year=${year}`
        }
      }
    }
    return url
  }, [filterValue])

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <Link to={url} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='eye' className='fs-3 text-info' />
          </a>
        </Link>
      </div>
    </>
  )
}

export {EmployeeActionCell}
