import { FC, useEffect, useLayoutEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { KTCard, KTSVG, QUERIES, isNotEmpty, toAbsoluteUrl } from '../../../../_metronic/helpers'
import { PageLink, PageTitle } from '../../../../_metronic/layout/core'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { ApprovalConfigurationFormLevel } from './ApprovalConfigurationFormLevel'
import { useQuery } from 'react-query'
import { createApprovalConfiguration, getApprovalConfigurationById, updateApprovalConfiguration } from '../core/_requests'
import * as Yup from 'yup'
import { useFormik } from 'formik'
import { getApprovalConfigurationUserDropdown } from '@/app/core/user-management/approval=configuration-user/_requests'
import { initialFilterApprovalConfigurationUser } from '@/app/core/user-management/approval=configuration-user/_model'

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
      approval_user_id: ''
    }
  ]
}

const optionsTransactionType = [
  { value: 'Type 1', label: 'Stock Opname Raw Material' },
  { value: 'Type 2', label: 'Stock Opname Product' },
  { value: 'Type 3', label: 'Purchase Order' },
]

const ApprovalConfigurationForm: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  const { id } = useParams()
  const navigate = useNavigate()
  const enabledQuery: boolean = isNotEmpty(id)
  const date = new Date()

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
            navigate('/user-management/approval-configuration/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateApprovalConfiguration(id, values)
        .then((data) => {
          navigate('/user-management/approval-configuration/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        activity_type: data?.activity_type || '',
        root_path_approved: data?.root_path_approved || '',
        root_path_rejected: data?.root_path_rejected || '',
        is_sequential: data?.is_sequential || false,
        approval_user: [
          {
            approval_order_number: 1,
            approval_user_id: ''
          }
        ]
      })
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
                    isDisabled={isView === 'true'}
                  />
                </div>
                <div className='col-6'>
                  <ApprovalConfigurationFormLevel readOnly={isView === 'true'} />
                </div>
              </div>
            </div>
          </div>
          {isView !== 'true' && (
            <div className='d-flex justify-content-end'>
              <Link to='/apps/user-management/approval-configuration/list'>
                <a href='#' className='btn btn-light me-5'>
                  Cancel
                </a>
              </Link>
              <button className='btn btn-primary'>Save Changes</button>
            </div>
          )}
        </div>
      </form>
    </>
  )
}

const ApprovalConfigurationWrapper: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  return (
    <>
      <PageTitle breadcrumbs={outletBreadcrumbs}>
        {isView === 'false' ? 'Edit Approval Configuration' : 'Add Approval Configuration'}
      </PageTitle>
      <ApprovalConfigurationForm />
    </>
  )
}

export default ApprovalConfigurationWrapper
