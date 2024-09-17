import { capitalizeEachWord } from '@/app/utils'
import { FieldArrayRenderProps, useFormikContext } from 'formik'
import { FC, useMemo } from 'react'

type Props = {
  isReadOnly?: boolean
  arrayHelpers: FieldArrayRenderProps
  index: number
}
const RowItemApproval: FC<Props> = ({isReadOnly, arrayHelpers, index}) => {
  const {values, handleChange, handleBlur, touched, errors, setFieldValue} = useFormikContext<any>()

  const x = useMemo(() => {
    return values.approval_users?.[index]
  }, [values])
  const i = useMemo(() => index, [])

  const renderStatus = () => {
    let className = 'badge badge-secondary'

    switch (x.status_approval && x.status_approval.toLowerCase()) {
      case 'waiting for approval':
        className = 'badge badge-dark'
        break
      case 'rejected':
        className = 'badge badge-danger'
        break
      case 'approved':
        className = 'badge badge-info'
        break
      case 'in process':
        className = 'badge badge-primary'
        break
      case 'finished':
        className = 'badge badge-success'
        break
      default:
        break
    }

    return <span className={className}>{capitalizeEachWord(x.status_approval || '')}</span>
  }

  return (
    <>
      <tr key={x.id || ''}>
        <td>{i + 1}</td>
        <td className='min-w-150px'>{x.job_title || ''}</td>
        <td className='min-w-150px'>{x.name || ''}</td>
        <td className='d-flex align-items-center min-w-150px'>{renderStatus()}</td>
      </tr>
    </>
  )
}

export { RowItemApproval }

