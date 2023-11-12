import { FC, useEffect, useLayoutEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { KTCard, KTSVG, QUERIES, isNotEmpty, toAbsoluteUrl } from '../../../../_metronic/helpers'
import { PageLink, PageTitle } from '../../../../_metronic/layout/core'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { ApprovalConfigurationFormLevel } from './ApprovalConfigurationFormLevel'
import { useQuery } from 'react-query'
import { createApprovalConfiguration, getApprovalConfigurationById, updateApprovalConfiguration } from '../core/_requests'
import * as Yup from 'yup'
import { useFormik } from 'formik'
const outletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Approval Configuration',
    path: '/apps/user-management/approval-configuration/list',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

const approvalConfigurationScheme = Yup.object().shape({
  activity_type: Yup.string().required('Transaction type tidak boleh kosong'),
})

const initialApprovalConfiguration = {
  activity_type: '',
  root_path_approved: '',
  root_path_rejected: '',
  is_sequential: false,
  approval_user: [
    {
      approval_order_number: 1,
      approval_user_id: '',
      full_name: '',
    }
  ]
}

const optionsTransactionType = [
  { value: 'Stock Opname Raw Material', label: 'Stock Opname Raw Material' },
  { value: 'Stock Opname Product', label: 'Stock Opname Product' },
  { value: 'Purchase Order', label: 'Purchase Order' },
]

const ApprovalConfigurationForm: FC = () => {
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const location = useLocation()
  const { id } = useParams()
  const navigate = useNavigate()
  const enabledQuery: boolean = isNotEmpty(id)
  const [approvaUsers, setApprovaUsers] = useState<any>([])
  

  const { data: response } = useQuery(
    `${QUERIES.APPROVAL_CONFIGURATION_LIST}-approval-configuration-${id}`,
    () => {
      return getApprovalConfigurationById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const { handleChange, handleBlur, values, errors, handleSubmit, setValues } = useFormik({
    validationSchema: approvalConfigurationScheme,
    initialValues: initialApprovalConfiguration,
    onSubmit: async (values) => {
      if (!id) {
        createApprovalConfiguration(values)
          .then((data) => {
            navigate('/apps/user-management/approval-configuration/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateApprovalConfiguration(id, values)
        .then((data) => {
          navigate('/apps/user-management/approval-configuration/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      const approval_users = data?.approval_users? data?.approval_users?.map((item, index) => (
        {
          approval_order_number: item.approval_order_number || 0,
          approval_user_id: item.approval_user_id?.id || '',
          full_name: item.approval_user_id?.full_name || '',
        }
      )) : []
      const value = {
        activity_type: data?.activity_type || '',
        root_path_approved: data?.root_path_approved || '',
        root_path_rejected: data?.root_path_rejected || '',
        is_sequential: data?.is_sequential || false,
        approval_user: approval_users
      }
      setValues(value)
      setApprovaUsers(approval_users)
    }
  }, [response])

  return (
    <>
      <form className='form d-flex flex-column flex-lg-row'>
        <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
          <div className='card card-flush py-4'>
            <div className='card-header'>
              <div className='card-title'>
                <h2>General Information</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <div className='row'>
                <div className='col-6'>
                  <label className='required form-label'>Transaction Type</label>
                  <DropdownSelect
                    options={optionsTransactionType}
                    placeholder='Select Transaction Type'
                    isDisabled={isReadOnly}
                    value={
                      values.activity_type ? {label: values.activity_type, value: values.activity_type} : null
                    }
                    onChange={(e: any) => setValues({...values, activity_type: e.label})}
                  />
                </div>
                <div className='col-6'>
                  <ApprovalConfigurationFormLevel 
                    readOnly={isReadOnly}
                    currents={approvaUsers}
                    onChange={(value: any) => {
                      setValues({...values, approval_user: value})
                    }} />
                </div>
              </div>
            </div>
          </div>
          {!isReadOnly && (
            <div className='d-flex justify-content-end'>
              <Link to='/apps/user-management/approval-configuration/list'>
                <a href='#' className='btn btn-light me-5'>
                  Cancel
                </a>
              </Link>
              <button className='btn btn-primary'type='button'  onClick={()=>handleSubmit()}>Save Changes</button>
            </div>
          )}
        </div>
      </form>
    </>
  )
}

const ApprovalConfigurationWrapper: FC = () => {
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [isEdit, setIsEdit] = useState<boolean>(false)
  const location = useLocation()

  return (
    <>
      <PageTitle breadcrumbs={outletBreadcrumbs}>
        'Add Approval Configuration'
      </PageTitle>
      <ApprovalConfigurationForm />
    </>
  )
}

export default ApprovalConfigurationWrapper
